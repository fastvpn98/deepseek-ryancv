/* ============================================================
   خروجی ZIP — بستهٔ کامل سایت برای انتشار روی هر میزبان
   بدون کتابخانهٔ بیرونی: ZIP با روش store (بدون فشرده‌سازی)
   ============================================================ */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };

  /* ---------- CRC32 ---------- */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256), c, n, k;
    for (n = 0; n < 256; n++) {
      c = n;
      for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(buf) {
    var c = 0xffffffff, i, len = buf.length;
    for (i = 0; i < len; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  /* ---------- زمان DOS ---------- */
  function dosTime(d) {
    return ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xffff;
  }
  function dosDate(d) {
    return (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xffff;
  }

  /* ---------- سازندهٔ ZIP ---------- */
  function makeZip(entries) {
    var now = new Date();
    var time = dosTime(now), date = dosDate(now);
    var parts = [], central = [], offset = 0;
    entries.forEach(function (e) {
      var nameBytes = new TextEncoder().encode(e.name);
      var data = e.data;
      var crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true);
      lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true);   // UTF-8 name
      lh.setUint16(8, 0, true);        // store
      lh.setUint16(10, time, true);
      lh.setUint16(12, date, true);
      lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true);
      lh.setUint32(22, data.length, true);
      lh.setUint16(26, nameBytes.length, true);
      lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), nameBytes, data);

      var cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true);
      cd.setUint16(4, 20, true);
      cd.setUint16(6, 20, true);
      cd.setUint16(8, 0x0800, true);
      cd.setUint16(10, 0, true);
      cd.setUint16(12, time, true);
      cd.setUint16(14, date, true);
      cd.setUint32(16, crc, true);
      cd.setUint32(20, data.length, true);
      cd.setUint32(24, data.length, true);
      cd.setUint16(28, nameBytes.length, true);
      cd.setUint32(42, offset, true);
      central.push(new Uint8Array(cd.buffer), nameBytes);

      offset += 30 + nameBytes.length + data.length;
    });

    var cdSize = central.reduce(function (s, p) { return s + p.length; }, 0);
    var eocd = new DataView(new ArrayBuffer(22));
    eocd.setUint32(0, 0x06054b50, true);
    eocd.setUint16(8, entries.length, true);
    eocd.setUint16(10, entries.length, true);
    eocd.setUint32(12, cdSize, true);
    eocd.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [new Uint8Array(eocd.buffer)]), { type: 'application/zip' });
  }

  /* ---------- گرفتن فایل‌ها با محدودیت هم‌زمانی ---------- */
  function fetchAll(list, onProgress) {
    var out = new Array(list.length);
    var idx = 0, done = 0, CONC = 6;
    return new Promise(function (resolve, reject) {
      function next() {
        if (done === list.length) return resolve(out);
        while (idx < list.length && CONC > 0) {
          (function (i) {
            CONC--;
            fetch('../' + list[i], { cache: 'no-store' })
              .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
              .then(function (buf) {
                out[i] = buf ? { name: list[i], data: new Uint8Array(buf) } : null;
              })
              .catch(function () { out[i] = null; })
              .then(function () {
                CONC++; done++;
                onProgress(done, list.length);
                next();
              });
          })(idx++);
        }
      }
      try { next(); } catch (e) { reject(e); }
    });
  }

  /* ---------- رابط ---------- */
  function boot() {
    var btn = $('#btnZip');
    if (!btn) return;
    var info = $('#zipInfo');

    btn.addEventListener('click', function () {
      btn.disabled = true;
      var label = btn.textContent;
      if (info) info.textContent = 'در حال آماده‌سازی…';
      fetch('../assets/js/filelist.json', { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (list) {
          return fetchAll(list, function (d, t) {
            if (info) info.textContent = 'دریافت فایل‌ها: ' + d + ' از ' + t;
          });
        })
        .then(function (raw) {
          var entries = raw.filter(Boolean);
          var zip = makeZip(entries);
          var a = document.createElement('a');
          a.href = URL.createObjectURL(zip);
          var d = new Date();
          a.download = 'site-' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') +
            String(d.getDate()).padStart(2, '0') + '.zip';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 30000);
          if (info) info.textContent = 'بسته آماده شد: ' + entries.length + ' فایل · ' +
            (zip.size / 1048576).toFixed(1) + ' مگابایت';
          btn.disabled = false;
          btn.textContent = label;
        })
        .catch(function () {
          if (info) info.textContent = 'ساخت بسته ناموفق بود';
          btn.disabled = false;
          btn.textContent = label;
        });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
