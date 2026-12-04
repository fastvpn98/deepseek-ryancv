/* RyanCV RTL demo — interactions */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); };

  /* ---------- typing ---------- */
  var roles = ["طراح وب", "وبلاگ‌نویس", "فریلنسر", "عکاس"];
  var typed = $("#typed"), ri = 0, ci = 0, del = false;
  function tick() {
    if (!typed) return;
    var w = roles[ri];
    ci += del ? -1 : 1;
    typed.textContent = w.slice(0, ci);
    var wait = del ? 45 : 95;
    if (!del && ci === w.length) { del = true; wait = 1400; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 300; }
    setTimeout(tick, wait);
  }
  setTimeout(tick, 600);

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("rtl-theme"); } catch (e) {}
  if (saved) root.dataset.theme = saved;
  var themeBtn = $("#themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("rtl-theme", root.dataset.theme); } catch (e) {}
  });

  /* ---------- toast ---------- */
  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2200);
  }

  /* ---------- scroll spy ---------- */
  var links = $$(".rail-link");
  var secs = links.map(function (a) { return document.getElementById(a.dataset.sec); }).filter(Boolean);
  if ("IntersectionObserver" in window && secs.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("on", a.dataset.sec === en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* ---------- filters ---------- */
  function bindFilter(barId, itemSel) {
    var bar = $(barId);
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-f]");
      if (!b) return;
      $$("button", bar).forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      var f = b.dataset.f;
      $$(itemSel).forEach(function (item) {
        var show = f === "all" || item.dataset.cat === f;
        item.style.display = show ? "" : "none";
      });
    });
  }
  bindFilter("#workFilters", "#worksGrid .work");
  bindFilter("#blogFilters", "#posts .post");

  /* ---------- counters ---------- */
  function animate(el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    var start = performance.now(), dur = 1400;
    function step(t) {
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fa(Math.round(target * eased)) + (target >= 100 ? "+" : "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var facts = $$(".fact b[data-count]");
  if ("IntersectionObserver" in window && facts.length) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { animate(en.target); io2.unobserve(en.target); } });
    }, { threshold: .4 });
    facts.forEach(function (f) { io2.observe(f); });
  } else {
    facts.forEach(animate);
  }

  /* ---------- skills bars ---------- */
  var bars = $$(".bar u");
  if ("IntersectionObserver" in window && bars.length) {
    bars.forEach(function (b) { b.dataset.w = b.style.getPropertyValue("--v"); b.style.width = "0"; });
    var io3 = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.style.width = el.dataset.w || "0";
        io3.unobserve(el);
      });
    }, { threshold: .3 });
    bars.forEach(function (b) { io3.observe(b); });
  }

  /* ---------- cart ---------- */
  var cart = 0, cartEl = $("#cartCount");
  $$(".add-cart").forEach(function (btn) {
    btn.addEventListener("click", function () {
      cart += 1;
      if (cartEl) cartEl.textContent = fa(cart);
      toast("«" + btn.dataset.p + "» به سبد اضافه شد");
    });
  });

  /* ---------- contact form ---------- */
  var form = $("#contactForm"), msg = $("#formMsg");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), mail = form.email.value.trim(), text = form.message.value.trim();
    if (!name || !mail || !text) { msg.textContent = "همهٔ فیلدها را پر کنید."; msg.style.color = "#d9534f"; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { msg.textContent = "ایمیل معتبر نیست."; msg.style.color = "#d9534f"; return; }
    msg.style.color = "";
    msg.textContent = "پیام آماده شد — این نسخهٔ نمایشی است و ارسال واقعی ندارد.";
    toast("پیام ثبت شد");
    form.reset();
  });

  /* ---------- misc ---------- */
  var more = $("#loadMore");
  if (more) more.addEventListener("click", function (e) { e.preventDefault(); toast("نسخهٔ نمایشی — مطلب بیشتری نیست"); });

  var cv = $("#cvBtn");
  if (cv) cv.addEventListener("click", function (e) { e.preventDefault(); window.print(); });

  var menu = $("#menuBtn");
  if (menu) menu.addEventListener("click", function () {
    var nav = $("#railNav");
    if (nav) nav.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  });
})();
