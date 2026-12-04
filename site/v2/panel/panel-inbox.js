/* صندوق پیام‌های فرم تماس — خواندن و حذف با کلید انتشار */
(function () {
  'use strict';
  var API = '/api/contact';
  var list = document.getElementById('inboxList');
  var msg = document.getElementById('inboxMsg');
  var btn = document.getElementById('btnInboxReload');
  if (!list) return;

  function key() {
    try { return localStorage.getItem('rc-pubkey') || ''; } catch (e) { return ''; }
  }
  function say(t) { if (msg) msg.textContent = t; }
  function when(iso) {
    try { return new Date(iso).toLocaleString('fa-IR'); } catch (e) { return iso; }
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function paint(items) {
    if (!items.length) { list.innerHTML = '<p class="hint">هنوز پیامی نرسیده است.</p>'; return; }
    list.innerHTML = items.map(function (m) {
      return '<article class="msg' + (m.read ? '' : ' unread') + '" data-id="' + esc(m.id) + '">' +
        '<div class="msg-head">' +
          '<span class="msg-name">' + esc(m.name) + ' · <a href="mailto:' + esc(m.email) + '">' + esc(m.email) + '</a></span>' +
          '<span>' + esc(when(m.at)) + '</span>' +
        '</div>' +
        '<div class="msg-body">' + esc(m.message) + '</div>' +
        '<div class="msg-acts">' +
          '<button type="button" class="mini danger" data-del="' + esc(m.id) + '">حذف</button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function load() {
    var k = key();
    if (!k) { say('اول یک بار «انتشار روی سرور» را بزن تا کلید ثبت شود.'); list.innerHTML = ''; return; }
    say('در حال بارگذاری…');
    fetch(API, { headers: { 'x-publish-key': k }, cache: 'no-store' })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok) { say(res.j && res.j.error ? res.j.error : 'خوانده نشد'); return; }
        var items = res.j.items || [];
        say(items.length + ' پیام');
        paint(items);
      })
      .catch(function () { say('خوانده نشد'); });
  }

  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-del]');
    if (!b) return;
    if (!confirm('این پیام حذف شود؟')) return;
    fetch(API + '?id=' + encodeURIComponent(b.getAttribute('data-del')), {
      method: 'DELETE', headers: { 'x-publish-key': key() }
    }).then(function (r) { return r.json(); }).then(function () { load(); }).catch(function () { say('حذف نشد'); });
  });

  if (btn) btn.addEventListener('click', load);
  /* وقتی تب پیام‌ها باز شد، تازه‌سازی شود */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab="inbox"]');
    if (t) setTimeout(load, 60);
  });
  setTimeout(load, 500);
})();
