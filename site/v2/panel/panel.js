/* پنل مدیریت v2 — ویرایشگر عمومی JSON + انتخاب تم
   بدون بک‌اند: ذخیره در localStorage همان مرورگر (تا فاز F4) */
(function () {
  'use strict';

  var LS_CONTENT = 'rc-content';
  var LS_THEME = 'rc-theme';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var S = {
    data: null,
    themes: [],
    theme: localStorage.getItem(LS_THEME) || 'default',
    base: null
  };

  /* ---------- برچسب‌های فارسی ---------- */
  var K = {
    title: 'عنوان', subtitles: 'عنوان‌های شغلی', photo: 'عکس پروفایل', background: 'تصویر پس‌زمینه',
    social: 'شبکه‌های اجتماعی', icon: 'آیکون', url: 'نشانی', buttons: 'دکمه‌ها', text: 'متن',
    style: 'سبک', menu: 'منوی سایت', label: 'برچسب', href: 'پیوند', info: 'اطلاعات',
    value: 'مقدار', items: 'آیتم‌ها', name: 'نام', suffix: 'پسوند', blocks: 'گروه‌ها',
    date: 'تاریخ', place: 'محل', groups: 'گروه‌ها', filters: 'دسته‌ها', category: 'دسته',
    image: 'تصویر', role: 'سمت', type: 'نوع', id: 'شناسه', lang: 'زبان', dir: 'جهت'
  };
  var ROOT = { vcard: 'کارت پروفایل', menu: 'منوی سایت', sections: 'بخش‌های صفحه' };

  /* ---------- ابزار ---------- */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function get(path) {
    var o = S.data;
    for (var i = 0; i < path.length; i++) o = o[path[i]];
    return o;
  }
  function set(path, v) {
    var o = S.data;
    for (var i = 0; i < path.length - 1; i++) o = o[path[i]];
    o[path[path.length - 1]] = v;
  }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function status(msg) { $('#status').textContent = msg; }

  /* ---------- کنترل‌ها ---------- */
  function control(key, val, path) {
    if (typeof val === 'number') {
      var n = el('input');
      n.type = 'number';
      n.value = val;
      n.className = 'fa-num';
      n.addEventListener('input', function () {
        set(path, n.value === '' ? 0 : Number(n.value));
      });
      return n;
    }

    if (typeof val === 'string') {
      var long = val.length > 70 || val.indexOf('\n') > -1;
      var e = el(long ? 'textarea' : 'input');
      if (!long) e.type = 'text';
      e.value = val;
      e.addEventListener('input', function () { set(path, e.value); });
      return e;
    }

    if (Array.isArray(val)) {
      var box = el('div', 'list');

      val.forEach(function (v, idx) {
        var p = path.concat(idx);
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          box.appendChild(group(labelOf(key, idx), objBody(v, p), 'شیء', true));
        } else {
          var row = el('div', 'item');
          var g = el('div', 'grow');
          g.appendChild(control(key, v, p));
          row.appendChild(g);
          row.appendChild(delBtn(path, idx));
          box.appendChild(row);
        }
      });

      var add = el('button', 'add', '+ افزودن');
      add.type = 'button';
      add.addEventListener('click', function () {
        var arr = get(path);
        var sample = arr.length ? clone(arr[arr.length - 1]) : (typeof arr[0] === 'string' ? '' : {});
        if (typeof sample === 'string') sample = 'متن جدید';
        arr.push(sample);
        build();
        markDirty();
      });
      box.appendChild(add);
      return box;
    }

    if (val && typeof val === 'object') return objBody(val, path);

    return el('span', null, String(val == null ? '' : val));
  }

  function delBtn(path, idx) {
    var b = el('button', 'del', '×');
    b.type = 'button';
    b.title = 'حذف';
    b.setAttribute('aria-label', 'حذف این مورد');
    b.addEventListener('click', function () {
      get(path).splice(idx, 1);
      build();
      markDirty();
    });
    return b;
  }

  function labelOf(key, idx) {
    return (K[key] || key) + ' ' + (idx + 1);
  }

  function field(key, val, path) {
    var w = el('div', 'f');
    var lab = el('label', null, K[key] || key);
    var code = el('code', null, key);
    lab.appendChild(code);
    w.appendChild(lab);
    w.appendChild(control(key, val, path));
    return w;
  }

  function objBody(obj, path) {
    var body = el('div', 'body');
    Object.keys(obj).forEach(function (k) {
      if (k === 'type' || k === 'id') return; /* فنی، نه محتوایی */
      body.appendChild(field(k, obj[k], path.concat(k)));
    });
    return body;
  }

  function group(title, body, tagText, open) {
    var d = el('details', 'grp');
    if (open) d.open = true;
    var sm = el('summary');
    sm.appendChild(el('span', null, title));
    if (tagText) sm.appendChild(el('span', 'tag', tagText));
    d.appendChild(sm);
    d.appendChild(body);
    return d;
  }

  /* ---------- ساخت ویرایشگر ---------- */
  function build() {
    var host = $('#editor');
    host.innerHTML = '';

    Object.keys(ROOT).forEach(function (rootKey) {
      var val = S.data[rootKey];
      if (val === undefined) return;

      if (rootKey === 'sections' && Array.isArray(val)) {
        val.forEach(function (sec, i) {
          var t = (sec.title || sec.type || 'بخش') + ' — ' + (i + 1);
          host.appendChild(group(t, objBody(sec, [rootKey, i]), sec.type || '', i < 2));
        });
        return;
      }
      host.appendChild(group(ROOT[rootKey], objBody(val, [rootKey]), '', rootKey === 'vcard'));
    });

    $('#sizeInfo').textContent = 'حجم داده: ' +
      (JSON.stringify(S.data).length / 1024).toFixed(1) + ' کیلوبایت · ' +
      (S.data.sections || []).length + ' بخش';
    $('#rawJson').value = JSON.stringify(S.data, null, 2);
  }

  /* ---------- تم‌ها ---------- */
  function buildThemes() {
    var grid = $('#themeGrid');
    grid.innerHTML = '';

    S.themes.forEach(function (t) {
      var b = el('button', 'tcard' + (t.slug === S.theme ? ' on' : ''));
      b.type = 'button';

      var sw = el('div', 'swatch');
      var a = el('i'); a.style.background = t.accent; sw.appendChild(a);
      var c = el('i'); c.style.background = t.bg || '#50a3a2'; sw.appendChild(c);
      var d = el('i'); d.style.background = t.accent2 || t.accent; sw.appendChild(d);
      b.appendChild(sw);

      var meta = el('div', 'meta');
      meta.appendChild(el('b', null, t.slug));
      meta.appendChild(el('code', null, t.accent));
      b.appendChild(meta);

      b.addEventListener('click', function () {
        S.theme = t.slug;
        localStorage.setItem(LS_THEME, t.slug);
        $$('.tcard', grid).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        reloadPreview();
        toast('تم «' + t.slug + '» اعمال شد');
      });

      grid.appendChild(b);
    });
  }

  /* ---------- ذخیره / بازنشانی / خروجی ---------- */
  function markDirty() { status('تغییرات ذخیره نشده'); }

  function save() {
    try {
      localStorage.setItem(LS_CONTENT, JSON.stringify(S.data));
      localStorage.setItem(LS_THEME, S.theme);
      status('ذخیره شد · ' + new Date().toLocaleTimeString('fa-IR'));
      toast('ذخیره شد — پیش‌نمایش به‌روز شد');
      reloadPreview();
    } catch (err) {
      toast('ذخیره نشد: حافظهٔ مرورگر پر است');
    }
  }

  function reset() {
    if (!S.base) return;
    if (!confirm('همهٔ تغییرات به نسخهٔ اصلی برگردد؟')) return;
    S.data = clone(S.base);
    localStorage.removeItem(LS_CONTENT);
    build();
    reloadPreview();
    toast('به نسخهٔ اصلی برگشت');
  }

  function reloadPreview() {
    var f = $('#preview');
    try { f.contentWindow.location.reload(); }
    catch (e) { f.src = '../?t=' + Date.now(); }
  }

  function download() {
    var blob = new Blob([JSON.stringify(S.data, null, 2)], { type: 'application/json' });
    var a = el('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'site.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('فایل site.json آماده شد');
  }

  /* ---------- راه‌اندازی ---------- */
  function boot() {
    Promise.all([
      fetch('../data/site.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
      fetch('../data/themes.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
    ]).then(function (res) {
      S.base = res[0];
      S.themes = res[1];

      var saved = localStorage.getItem(LS_CONTENT);
      S.data = clone(S.base);
      if (saved) {
        try {
          var parsed = JSON.parse(saved);
          if (parsed && parsed.sections) S.data = parsed;
        } catch (e) { /* دادهٔ خراب: نسخهٔ اصلی */ }
      }

      buildThemes();
      build();
      status('آماده · ' + S.themes.length + ' تم');
    }).catch(function (e) {
      status('خطا در بارگذاری داده');
      toast('دادهٔ سایت خوانده نشد');
    });
  }

  /* ---------- رویدادها ---------- */
  $$('#tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#tabs button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      $$('.pane').forEach(function (p) { p.classList.remove('on'); });
      $('#pane-' + b.dataset.tab).classList.add('on');
    });
  });

  $$('.devices button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.devices button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var w = Number(b.dataset.w);
      $('#preview').style.width = w ? w + 'px' : '100%';
    });
  });

  $('#btnSave').addEventListener('click', save);
  $('#btnReset').addEventListener('click', reset);
  $('#btnDownload').addEventListener('click', download);

  $('#fileInput').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var j = JSON.parse(rd.result);
        if (!j.sections) throw new Error('ساختار نامعتبر');
        S.data = j;
        build();
        save();
        toast('فایل بارگذاری شد');
      } catch (err) {
        toast('فایل JSON معتبر نیست');
      }
    };
    rd.readAsText(f);
    e.target.value = '';
  });

  $('#rawJson').addEventListener('change', function (e) {
    try {
      var j = JSON.parse(e.target.value);
      S.data = j;
      build();
      toast('JSON اعمال شد — ذخیره را بزن');
    } catch (err) {
      toast('JSON نامعتبر است');
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); save(); }
  });

  boot();
})();
