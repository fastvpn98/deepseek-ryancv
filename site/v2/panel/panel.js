/* پنل مدیریت v2 — ویرایشگر عمومی JSON + انتخاب تم
   بدون بک‌اند: ذخیره در localStorage همان مرورگر (تا فاز F4) */
(function () {
  'use strict';

  var LS_CONTENT = 'rc-content';
  var LS_THEME = 'rc-theme';
  var LS_SKIN = 'rc-skin';
  var LS_HIST = 'rc-history';
  var HIST_MAX = 20;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[+d]; }); };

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
  /* ---------- انتخاب تصویر از کتابخانهٔ رسانه ---------- */
  function isImgKey(key) { return /image|photo|background|avatar|logo|thumb|img/i.test(key); }

  function picker(cb) {
    var back = el('div', 'pick-back');
    var box = el('div', 'pick-box');
    var head = el('div', 'pick-head');
    head.appendChild(el('strong', null, 'کتابخانهٔ رسانه'));
    var x = el('button', 'mini', 'بستن');
    x.type = 'button';
    x.addEventListener('click', function () { back.remove(); });
    head.appendChild(x);
    box.appendChild(head);
    var gridbox = el('div', 'pick-grid');
    gridbox.innerHTML = '<p class="hint">در حال بارگذاری…</p>';
    box.appendChild(gridbox);
    var foot = el('p', 'hint', 'تصویر جدید را از تب «رسانه» بارگذاری کن، بعد همین‌جا انتخابش کن.');
    box.appendChild(foot);
    back.appendChild(box);
    document.body.appendChild(back);
    back.addEventListener('click', function (e) { if (e.target === back) back.remove(); });

    fetch('/api/media', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var items = (j && j.items) || [];
        if (!items.length) { gridbox.innerHTML = '<p class="hint">هنوز تصویری بارگذاری نشده است.</p>'; return; }
        gridbox.innerHTML = '';
        items.forEach(function (m) {
          var url = '/media/' + m.id;
          var b = el('button', 'pick-item');
          b.type = 'button';
          b.innerHTML = '<img src="' + url + '" alt="' + (m.name || '') + '" loading="lazy"><span>' + (m.name || '') + '</span>';
          b.addEventListener('click', function () { cb(url); back.remove(); });
          gridbox.appendChild(b);
        });
      })
      .catch(function () { gridbox.innerHTML = '<p class="hint">کتابخانه خوانده نشد.</p>'; });
  }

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

    if (typeof val === 'string' && isImgKey(key)) {
      var wrap = el('div', 'img-row');
      var inp = el('input');
      inp.type = 'text';
      inp.value = val;
      inp.addEventListener('input', function () { set(path, inp.value); });
      var pick = el('button', 'mini', 'انتخاب');
      pick.type = 'button';
      pick.addEventListener('click', function () {
        picker(function (url) { inp.value = url; set(path, url); });
      });
      wrap.appendChild(inp);
      wrap.appendChild(pick);
      return wrap;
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
  /* ---------- ابزار بخش‌ها: جابه‌جایی، حذف، افزودن ---------- */
  var SEC_TYPES = ['about', 'services', 'facts', 'pricing', 'history', 'skills', 'portfolio', 'quote', 'clients', 'blog', 'testimonials', 'contact', 'products', 'text'];
  var SEC_TITLES = { about: 'درباره من', services: 'خدمات', facts: 'شمارنده‌ها', pricing: 'تعرفه', history: 'رزومه', skills: 'مهارت‌ها', portfolio: 'نمونه‌کارها', quote: 'نقل‌قول', clients: 'مشتریان', blog: 'بلاگ', testimonials: 'نظر مشتریان', contact: 'تماس', products: 'محصولات', text: 'متن آزاد' };

  /* پیش‌نمایش باید ترتیب جدید را نشان دهد؛ چون سایت از localStorage می‌خواند، ترتیب فعلی به‌عنوان پیش‌نویس نوشته می‌شود */
  function draft() {
    try { localStorage.setItem(LS_CONTENT, JSON.stringify(S.data)); } catch (e) { }
    if (typeof reloadPreview === 'function') reloadPreview();
  }

  function moveSection(i, dir) {
    var a = S.data.sections, j = i + dir;
    if (j < 0 || j >= a.length) return;
    var t = a[i]; a[i] = a[j]; a[j] = t;
    markDirty(); build(); draft();
  }

  function delSection(i) {
    if (!confirm('بخش «' + ((S.data.sections[i].title || S.data.sections[i].type)) + '» حذف شود؟')) return;
    S.data.sections.splice(i, 1);
    markDirty(); build(); draft();
  }

  function addSection(type) {
    S.data.sections.push({ type: type, id: type + '-' + Date.now().toString(36).slice(-4), title: SEC_TITLES[type] || type, items: [] });
    markDirty(); build(); draft();
  }

  function sectionTools(i, details) {
    var sm = details.querySelector('summary');
    var box = el('span', 'sec-tools');
    [['↑', -1], ['↓', 1]].forEach(function (pair) {
      var b = el('button', 'mini', pair[0]);
      b.type = 'button';
      b.title = pair[1] < 0 ? 'یک پله بالا' : 'یک پله پایین';
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); moveSection(i, pair[1]); });
      box.appendChild(b);
    });
    var d = el('button', 'mini danger', '✕');
    d.type = 'button';
    d.title = 'حذف بخش';
    d.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); delSection(i); });
    box.appendChild(d);
    sm.appendChild(box);
  }

  function addSectionBar(host) {
    var wrap = el('div', 'sec-add');
    var sel = el('select');
    SEC_TYPES.forEach(function (t) { var o = el('option', null, SEC_TITLES[t] || t); o.value = t; sel.appendChild(o); });
    var b = el('button', 'mini', '+ افزودن بخش');
    b.type = 'button';
    b.addEventListener('click', function () { addSection(sel.value); });
    wrap.appendChild(sel); wrap.appendChild(b);
    host.appendChild(wrap);
  }

  function build() {
    var host = $('#editor');
    host.innerHTML = '';

    Object.keys(ROOT).forEach(function (rootKey) {
      var val = S.data[rootKey];
      if (val === undefined) return;

      if (rootKey === 'sections' && Array.isArray(val)) {
        val.forEach(function (sec, i) {
          var t = (sec.title || sec.type || 'بخش') + ' — ' + (i + 1);
          var g = group(t, objBody(sec, [rootKey, i]), sec.type || '', i < 2);
          sectionTools(i, g);
          host.appendChild(g);
        });
        addSectionBar(host);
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
      pushHistory('ذخیرهٔ دستی');
      status('ذخیره شد · ' + new Date().toLocaleTimeString('fa-IR'));
      toast('ذخیره شد — پیش‌نمایش به‌روز شد');
      reloadPreview();
    } catch (err) {
      toast('ذخیره نشد: حافظهٔ مرورگر پر است');
    }
  }

  /* ---------- تاریخچهٔ نسخه‌ها ---------- */
  function readHist() {
    try { return JSON.parse(localStorage.getItem(LS_HIST) || '[]'); }
    catch (e) { return []; }
  }
  function writeHist(h) {
    try { localStorage.setItem(LS_HIST, JSON.stringify(h)); }
    catch (e) { /* حافظه پر: نسخه‌های قدیمی‌تر را می‌ریزیم */ }
  }
  function pushHistory(reason) {
    var h = readHist();
    h.unshift({
      t: Date.now(),
      reason: reason || 'ذخیره',
      sections: (S.data.sections || []).length,
      theme: S.theme,
      skin: localStorage.getItem(LS_SKIN) || 'light',
      json: JSON.stringify(S.data)
    });
    if (h.length > HIST_MAX) h = h.slice(0, HIST_MAX);
    writeHist(h);
    buildHistory();
  }
  function buildHistory() {
    var box = $('#histList');
    if (!box) return;
    var h = readHist();
    box.innerHTML = '';
    if (!h.length) {
      box.appendChild(el('div', 'hist-empty', 'هنوز نسخه‌ای ذخیره نشده. اول «ذخیره» را بزن.'));
      return;
    }
    h.forEach(function (v, i) {
      var row = el('div', 'hrow' + (i === 0 ? ' cur' : ''));
      var txt = el('div');
      txt.appendChild(el('div', 'when', new Date(v.t).toLocaleString('fa-IR')));
      txt.appendChild(el('div', 'meta', v.reason + ' · ' + v.sections + ' بخش · تم ' + v.theme + (i === 0 ? ' · نسخهٔ فعال' : '')));
      row.appendChild(txt);

      var acts = el('div', 'acts');
      if (i !== 0) {
        var rb = el('button', 'btn ghost', 'بازگردانی');
        rb.type = 'button';
        rb.addEventListener('click', function () {
          if (!confirm('این نسخه جای محتوای فعلی بنشیند؟')) return;
          try {
            var j = JSON.parse(v.json);
            S.data = j;
            S.theme = v.theme || S.theme;
            localStorage.setItem(LS_THEME, S.theme);
            localStorage.setItem(LS_SKIN, v.skin || 'light');
            localStorage.setItem(LS_CONTENT, JSON.stringify(j));
            build(); buildThemes(); buildLook();
            reloadPreview();
            toast('نسخهٔ ' + new Date(v.t).toLocaleTimeString('fa-IR') + ' بازگردانده شد');
          } catch (err) { toast('این نسخه خوانده نشد'); }
        });
        acts.appendChild(rb);
      }
      var db = el('button', 'btn ghost', 'دانلود');
      db.type = 'button';
      db.addEventListener('click', function () {
        var blob = new Blob([v.json], { type: 'application/json' });
        var a = el('a'); a.href = URL.createObjectURL(blob);
        a.download = 'site-' + new Date(v.t).toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.json';
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      });
      acts.appendChild(db);
      row.appendChild(acts);
      box.appendChild(row);
    });
  }

  /* ---------- ظاهر و SEO ---------- */
  function seo() {
    if (!S.data.seo) S.data.seo = {};
    return S.data.seo;
  }
  function buildLook() {
    var s = seo();
    if ($('#seoTitle')) $('#seoTitle').value = s.title || '';
    if ($('#seoDesc')) $('#seoDesc').value = s.description || '';
    if ($('#seoImage')) $('#seoImage').value = s.image || '';
    if ($('#seoUrl')) $('#seoUrl').value = s.url || '';
    if ($('#seoIndex')) $('#seoIndex').checked = s.index !== false;
    updateSeoCount();

    var skin = localStorage.getItem(LS_SKIN) || 'light';
    $$('.skincard').forEach(function (b) {
      b.classList.toggle('on', b.dataset.skin === skin);
    });
  }
  function updateSeoCount() {
    var d = $('#seoDesc'), c = $('#seoCount');
    if (!d || !c) return;
    c.textContent = fa(d.value.length) + ' / ۱۸۰';
    c.style.color = d.value.length > 180 ? '#c0392b' : '';
  }
  function bindLook() {
    if ($('#seoTitle')) $('#seoTitle').addEventListener('input', function (e) { seo().title = e.target.value; markDirty(); });
    if ($('#seoDesc')) $('#seoDesc').addEventListener('input', function (e) { seo().description = e.target.value; updateSeoCount(); markDirty(); });
    if ($('#seoImage')) $('#seoImage').addEventListener('input', function (e) { seo().image = e.target.value; markDirty(); });
    if ($('#seoUrl')) $('#seoUrl').addEventListener('input', function (e) { seo().url = e.target.value; markDirty(); });
    if ($('#seoIndex')) $('#seoIndex').addEventListener('change', function (e) { seo().index = e.target.checked; markDirty(); });

    $$('.skincard').forEach(function (b) {
      b.addEventListener('click', function () {
        localStorage.setItem(LS_SKIN, b.dataset.skin);
        $$('.skincard').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        reloadPreview();
        toast('حالت «' + b.textContent.trim() + '» اعمال شد');
      });
    });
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
      buildLook();
      buildHistory();
      bindLook();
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

  /* ---------- انتشار در سرور (KV) ---------- */
  var LS_PUBKEY = 'rc-pubkey';

  function pubInfo(msg) {
    var el = $('#pubInfo');
    if (el) el.textContent = msg;
  }

  function getKey() {
    var v = ($('#pubKey') && $('#pubKey').value ? $('#pubKey').value : '').trim();
    return v || (localStorage.getItem(LS_PUBKEY) || '');
  }

  function genKey() {
    var bytes = new Uint8Array(24);
    crypto.getRandomValues(bytes);
    var key = Array.prototype.map.call(bytes, function (b) {
      return b.toString(16).padStart(2, '0');
    }).join('');
    localStorage.setItem(LS_PUBKEY, key);
    if ($('#pubKey')) $('#pubKey').value = key;
    pubInfo('کلید ساخته شد و در همین مرورگر ذخیره شد. برای دستگاه دیگر، همین کلید را کپی کن.');
    toast('کلید انتشار ساخته شد');
  }

  function copyKey() {
    var key = getKey();
    if (!key) { toast('اول کلید بساز'); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(key).then(function () { toast('کلید کپی شد'); });
    else toast('کپی ممکن نشد');
  }

  function publish() {
    var key = getKey();
    if (key.length < 16) { toast('کلید انتشار لازم است — دکمهٔ «ساخت کلید» را بزن'); return; }
    localStorage.setItem(LS_PUBKEY, key);
    pubInfo('در حال انتشار…');
    fetch('/api/content', {
      method: 'PUT',
      headers: { 'content-type': 'application/json', 'x-publish-key': key },
      body: JSON.stringify(S.data),
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (res) {
        if (!res.ok) { pubInfo('انتشار نشد: ' + (res.j.error || res.status)); toast('انتشار نشد'); return; }
        pushHistory('انتشار روی سرور');
        pubInfo('منتشر شد · ' + fa(res.j.sections) + ' بخش · ' + new Date(res.j.updatedAt).toLocaleString('fa-IR'));
        toast('روی سرور منتشر شد');
      }).catch(function () { pubInfo('شبکه در دسترس نیست'); toast('انتشار نشد'); });
  }

  function publishLoad() {
    pubInfo('در حال خواندن از سرور…');
    fetch('/api/content', { cache: 'no-store' })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.j || !res.j.sections) { pubInfo('محتوایی روی سرور نیست'); toast('چیزی برای بارگذاری نیست'); return; }
        S.data = res.j;
        localStorage.setItem(LS_CONTENT, JSON.stringify(S.data));
        build();
        reloadPreview();
        pubInfo('از سرور بارگذاری شد · ' + fa(res.j.sections.length) + ' بخش');
        toast('محتوای سرور بارگذاری شد');
      }).catch(function () { pubInfo('شبکه در دسترس نیست'); });
  }

  function publishStatus() {
    fetch('/api/status', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        pubInfo(j.claimed
          ? 'سایت ثبت شده است' + (j.updatedAt ? ' · آخرین انتشار: ' + new Date(j.updatedAt).toLocaleString('fa-IR') : '')
          : 'هنوز چیزی منتشر نشده — اولین انتشار، کلید فعلی را ثبت می‌کند');
      }).catch(function () { pubInfo('وضعیت خوانده نشد'); });
  }

  $('#btnSave').addEventListener('click', save);
  $('#btnPublish').addEventListener('click', publish);
  $('#btnGenKey').addEventListener('click', genKey);
  $('#btnCopyKey').addEventListener('click', copyKey);
  $('#btnPubSave').addEventListener('click', publish);
  $('#btnPubLoad').addEventListener('click', publishLoad);
  $('#btnPubCheck').addEventListener('click', publishStatus);
  (function initPub() {
    var k = localStorage.getItem(LS_PUBKEY);
    if (k && $('#pubKey')) $('#pubKey').value = k;
    if ($('#pubKey')) $('#pubKey').addEventListener('change', function () {
      var v = $('#pubKey').value.trim();
      if (v) localStorage.setItem(LS_PUBKEY, v);
    });
    publishStatus();
  })();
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
