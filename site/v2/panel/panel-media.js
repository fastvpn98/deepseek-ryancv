/* رسانه — بارگذاری تصویر روی KV از طریق API ورکر
   مستقل از panel.js تا با ویرایشگر محتوا قاطی نشود. */
(function () {
  'use strict';
  var API = '/api/media';
  var LS_PUBKEY = 'rc-pubkey';
  var $ = function (s) { return document.querySelector(s); };
  var grid, msg;

  function key() {
    var inp = document.getElementById('pubKey');
    var v = (inp && inp.value ? inp.value : '').trim();
    if (!v) { try { v = (localStorage.getItem(LS_PUBKEY) || '').trim(); } catch (e) { v = ''; } }
    return v;
  }
  function say(t) { if (msg) msg.textContent = t; }
  function kb(n) { return (n / 1024).toFixed(0) + ' KB'; }

  function render(items) {
    if (!grid) return;
    if (!items.length) {
      grid.innerHTML = '<p class="hint">هنوز تصویری بارگذاری نشده است.</p>';
      return;
    }
    grid.innerHTML = items.map(function (m) {
      var url = '/media/' + m.id;
      return '<figure class="m-item" data-id="' + m.id + '">' +
        '<img src="' + url + '" alt="' + m.name + '" loading="lazy">' +
        '<figcaption><span title="' + m.name + '">' + m.name + '</span><small>' + kb(m.size) + '</small></figcaption>' +
        '<div class="m-act">' +
          '<button type="button" class="mini" data-copy="' + url + '">کپی نشانی</button>' +
          '<button type="button" class="mini danger" data-del="' + m.id + '">حذف</button>' +
        '</div>' +
      '</figure>';
    }).join('');
  }

  function load() {
    fetch(API, { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { render(j.items || []); })
      .catch(function () { say('فهرست رسانه خوانده نشد'); });
  }

  function upload(files) {
    var k = key();
    if (k.length < 16) { say('اول در تب «داده و خروجی» یک کلید انتشار بساز یا وارد کن'); return; }
    var list = Array.prototype.slice.call(files || []);
    if (!list.length) return;
    var done = 0, fail = 0;
    say('در حال بارگذاری ' + list.length + ' فایل…');
    list.reduce(function (chain, f) {
      return chain.then(function () {
        var fd = new FormData();
        fd.append('file', f);
        return fetch(API, { method: 'POST', headers: { 'x-publish-key': k }, body: fd })
          .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (res) {
            if (res.ok) { done++; render(res.j.items || []); }
            else { fail++; say(res.j.error || 'بارگذاری نشد'); }
          })
          .catch(function () { fail++; });
      });
    }, Promise.resolve()).then(function () {
      say(fail ? (done + ' بارگذاری شد · ' + fail + ' ناموفق') : (done + ' تصویر بارگذاری شد'));
    });
  }

  function boot() {
    grid = $('#mediaGrid');
    msg = $('#mediaMsg');
    if (!grid) return;
    var input = $('#mediaInput');
    var drop = $('#drop');

    $('#btnPick').addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () { upload(input.files); input.value = ''; });

    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) upload(e.dataTransfer.files);
    });

    grid.addEventListener('click', function (e) {
      var t = e.target;
      if (t.dataset.copy) {
        var abs = location.origin + t.dataset.copy;
        (navigator.clipboard ? navigator.clipboard.writeText(abs) : Promise.reject())
          .then(function () { say('نشانی کپی شد: ' + abs); })
          .catch(function () { say(abs); });
      }
      if (t.dataset.del) {
        if (!confirm('این تصویر حذف شود؟')) return;
        fetch(API + '?id=' + encodeURIComponent(t.dataset.del), {
          method: 'DELETE',
          headers: { 'x-publish-key': key() },
        })
          .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (res) {
            if (res.ok) { render(res.j.items || []); say('حذف شد'); }
            else say(res.j.error || 'حذف نشد');
          });
      }
    });

    load();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
