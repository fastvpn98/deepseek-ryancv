/* صفحهٔ تک‌مطلب بلاگ — محتوا از همان دادهٔ سایت خوانده می‌شود
   ترتیب: محتوای منتشرشده روی سرور → فایل data/site.json → نسخهٔ ذخیره‌شده در مرورگر */
(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };

  function getSlug() {
    var u = new URLSearchParams(location.search);
    return u.get('p') || u.get('slug') || '';
  }

  function applyTheme(data) {
    var theme = localStorage.getItem('rc-theme') || data.theme || '';
    if (!theme || theme === 'default') return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = '../assets/css/themes/' + theme + '.css';
    document.head.appendChild(l);
  }

  function applySkin(data) {
    var skin = localStorage.getItem('rc-skin') || data.skin || 'light';
    if (skin === 'dark') {
      document.body.classList.add('theme-style-dark', 'body-style-dark');
    } else if (skin === 'classic') {
      document.body.classList.add('theme-style-classic');
    }
  }

  function render(data, slug) {
    var blog = (data.sections || []).filter(function (s) { return s.type === 'blog'; })[0];
    var items = (blog && blog.items) || [];
    var i = -1;
    items.forEach(function (p, n) { if (p.slug === slug) i = n; });

    var root = $('#postRoot');

    if (i < 0) {
      root.innerHTML = '<div class="post-body"><h1 class="h-title">مطلب پیدا نشد</h1>' +
        '<div class="blog-content"><p>نشانی این مطلب معتبر نیست یا حذف شده است.</p></div>' +
        '<div class="post-nav"><a class="lnk solid-style" href="../#blog"><span class="text">همهٔ نوشته‌ها</span></a></div></div>';
      document.title = 'مطلب پیدا نشد';
      return;
    }

    var p = items[i];
    var body = p.body && p.body.length ? p.body : (p.excerpt ? [p.excerpt] : []);
    var paras = body.map(function (t) {
      return /^###\s/.test(t) ? '<h3>' + esc(t.replace(/^###\s/, '')) + '</h3>' : '<p>' + esc(t) + '</p>';
    }).join('');

    var prev = i > 0 ? items[i - 1] : null;
    var next = i < items.length - 1 ? items[i + 1] : null;
    var nav = '';
    if (next) nav += '<a class="lnk" href="?p=' + encodeURIComponent(next.slug) + '"><span class="ion ion-ios-arrow-forward"></span><span class="text">' + esc(next.title) + '</span></a>';
    if (prev) nav += '<a class="lnk" href="?p=' + encodeURIComponent(prev.slug) + '"><span class="text">' + esc(prev.title) + '</span><span class="ion ion-ios-arrow-back"></span></a>';

    root.innerHTML =
      '<div class="post-body">' +
        '<h1 class="h-title">' + esc(p.title) + '</h1>' +
        '<div class="blog-detail">' +
          '<span class="date">' + esc(p.date || '') + '</span>' +
          (p.category ? '<span class="tag">' + esc(p.category) + '</span>' : '') +
        '</div>' +
        (p.image ? '<div class="blog-image"><img src="../' + esc(p.image.replace(/^\.?\//, '')) + '" alt="' + esc(p.title) + '" decoding="async"></div>' : '') +
        '<div class="blog-content">' + paras + '</div>' +
        (nav ? '<div class="post-nav">' + nav + '</div>' : '') +
      '</div>';

    document.title = p.title + ' — بلاگ';
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', p.excerpt || p.title);
  }


  function renderEN(data, slug) {
    var blog = (data.sections || []).filter(function (s) { return s.type === 'blog'; })[0];
    var items = (blog && blog.items) || [];
    var i = -1;
    items.forEach(function (p, n) { if (p.slug === slug) i = n; });
    var root = $('#postRoot');
    if (i < 0) {
      root.innerHTML = '<h1 class="h-title">Post not found</h1><p><a class="lnk" href="../">Back to home</a></p>';
      document.title = 'Post not found';
      return;
    }
    var p = items[i];
    var paras = (p.body || []).map(function (t) {
      return /^###\s/.test(t) ? '<h3>' + esc(t.replace(/^###\s/, '')) + '</h3>' : '<p>' + esc(t) + '</p>';
    }).join('');
    var prev = i > 0 ? items[i - 1] : null;
    var next = i < items.length - 1 ? items[i + 1] : null;
    var nav = '';
    if (next) nav += '<a class="lnk" href="?p=' + encodeURIComponent(next.slug) + '"><span class="text">' + esc(next.title) + '</span><span class="ion ion-ios-arrow-forward"></span></a>';
    if (prev) nav += '<a class="lnk" href="?p=' + encodeURIComponent(prev.slug) + '"><span class="ion ion-ios-arrow-back"></span><span class="text">' + esc(prev.title) + '</span></a>';
    root.innerHTML =
      '<div class="post-body">' +
        '<h1 class="h-title">' + esc(p.title) + '</h1>' +
        '<div class="blog-detail">' +
          '<span class="date">' + esc(p.date || '') + '</span>' +
          (p.category ? '<span class="tag">' + esc(p.category) + '</span>' : '') +
        '</div>' +
        (p.image ? '<div class="blog-image"><img src="../' + esc(p.image.replace(/^\.?\//, '')) + '" alt="' + esc(p.title) + '" decoding="async"></div>' : '') +
        '<div class="blog-content">' + paras + '</div>' +
        (nav ? '<div class="post-nav">' + nav + '</div>' : '') +
      '</div>';
    document.title = p.title + ' — Blog';
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', p.excerpt || p.title);
  }

  function boot() {
    var slug = getSlug();
    var EN = false;
    try { EN = localStorage.getItem('rc-lang') === 'en'; } catch (e) { }
    if (EN) {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      var rtl = document.getElementById('rtlCss');
      if (rtl) rtl.remove();
    }
    /* نسخهٔ انگلیسی از فایل خودش می‌آید؛ محتوای سرور فارسی است */
    if (EN) {
      return fetch('../data/en.json', { cache: 'no-cache' })
        .then(function (r) { return r.json(); })
        .then(function (data) { applyTheme(data); applySkin(data); renderEN(data, slug); })
        .catch(function () { $('#postRoot').innerHTML = '<p class="post-loading">Could not load the post.</p>'; });
    }
    fetch('/api/content', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (server) {
        if (server && server.sections && server.sections.length) return server;
        return fetch('../data/site.json', { cache: 'no-cache' }).then(function (r) { return r.json(); });
      })
      .catch(function () {
        return fetch('../data/site.json', { cache: 'no-cache' }).then(function (r) { return r.json(); });
      })
      .then(function (data) {
        applyTheme(data);
        applySkin(data);
        render(data, slug);
      })
      .catch(function () {
        $('#postRoot').innerHTML = '<p class="post-loading">محتوا خوانده نشد.</p>';
      });
  }

  boot();
})();
