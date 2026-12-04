/* RyanCV rebuild — app engine */
(function () {
  "use strict";
  const KEY = "ryancv.state.v1";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const li = (pair) => (Array.isArray(pair) ? (state.lang === "fa" ? pair[0] : pair[1]) : pair);

  const ICONS = {
    about: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    resume: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    works: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/>',
    blog: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 18h5"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
    products: '<path d="M4 7h16l-1.5 12.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5z"/><path d="M9 7V5.5A3 3 0 0 1 15 5.5V7"/>'
  };
  const SOCIALS = [
    ["github", '<path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 4.5-1.8 4.5-5a4 4 0 0 0-1.1-2.8 3.7 3.7 0 0 0-.1-2.8s-1.2-.4-3.8 1.4a9.3 9.3 0 0 0-5 0C6.4 3.7 5.2 4.1 5.2 4.1a3.7 3.7 0 0 0-.1 2.8A4 4 0 0 0 4 9.7c0 3.2 1.7 4.7 4.5 5-.6.6-.6 1.2-.5 2V21"/>'],
    ["linkedin", '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4"/>'],
    ["twitter", '<path d="M4 4l7.5 9.5L4.5 20h2l6-6.5L17.5 20H20l-7.8-10L19.5 4h-2l-5.6 6L7 4z"/>'],
    ["dribbble", '<circle cx="12" cy="12" r="9"/><path d="M5 7c4 3 9 3.5 14 1M4 14c5-2 9-1 12 3M9 3.5c4 5 6 10 6.5 17"/>'],
    ["mail", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>']
  ];
  const ACCENTS = ["#78cc6d", "#4aa8ff", "#a970ff", "#ff7a59", "#ffc044", "#2ed3a8", "#ff5f8f", "#00b8d9", "#ef4444", "#f7931a", "#64748b", "#14b8a6"];

  let state = load();

  function load() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
    const demo = window.DEMOS.find((d) => d.id === saved.demo) || window.DEMOS[0];
    return {
      demo: demo.id,
      lang: saved.lang === "en" ? "en" : "fa",
      skin: saved.skin || demo.skin,
      accent: saved.accent || demo.accent,
      profile: saved.profile || null
    };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function demo() { return window.DEMOS.find((d) => d.id === state.demo) || window.DEMOS[0]; }
  function T() { return window.I18N[state.lang]; }

  /* profile = demo persona + optional user overrides */
  function profile() {
    const d = demo(), b = window.BASE, fa = state.lang === "fa";
    const base = {
      name: fa ? d.nameFa : d.nameEn,
      role: fa ? d.roleFa : d.roleEn,
      bio: fa ? d.bioFa : d.bioEn,
      initials: d.initials,
      location: fa ? "تهران، ایران" : "Tehran, Iran",
      email: "hello@" + d.id + ".dev",
      phone: fa ? "۰۹۱۲ ۰۰۰ ۰۰۰۰" : "+98 912 000 0000",
      birthday: fa ? "۲۲ مرداد ۱۳۷۰" : "Aug 13, 1991",
      freelance: fa ? "در دسترس" : "Available",
      skills: d.skills.map((s) => { const p = s.split(":"); return { name: p[0], value: +p[1] }; }),
      works: d.works.map((w) => ({ title: fa ? w[0] : w[1], cat: w[2] })),
      stats: b.stats.map((s) => ({ value: s[0], label: T().stats[s[1]] })),
      experience: b.experience.map((e) => ({ period: li(e.period), title: li(e.title), where: li(e.where), text: li(e.text) })),
      education: b.education.map((e) => ({ period: li(e.period), title: li(e.title), where: li(e.where), text: li(e.text) })),
      languages: b.languages.map((l) => ({ name: l[0], value: l[1] })),
      posts: b.posts.map((p) => ({ title: li(p.title), tag: li(p.tag), date: li(p.date) })),
      products: b.products.map((p) => ({ name: li(p.name), price: li(p.price), mono: p.mono })),
      services: b.services.map((s) => ({ title: li(s.title), text: li(s.text) }))
    };
    return Object.assign(base, state.profile || {});
  }

  /* ---------- render ---------- */
  function render() {
    const t = T(), p = profile();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t.dir;
    document.documentElement.dataset.skin = state.skin;
    document.documentElement.style.setProperty("--accent", state.accent);
    document.title = p.name + " — " + p.role;

    $("#name").textContent = p.name;
    $("#role").textContent = p.role;
    $("#avatar").textContent = p.initials || p.name.slice(0, 2);
    $("#avatar").style.backgroundImage = p.avatar ? `url("${p.avatar}")` : "";
    const yr = state.lang === "fa" ? "۱۴۰۴" : "2026";
    $("#sidebarFoot").textContent = "© " + yr + " " + p.name + " — " + t.rights;
    $("#langLabel").textContent = state.lang === "fa" ? "EN" : "فا";
    $("#accentDot").style.background = state.accent;

    $("#nav").innerHTML = Object.keys(t.nav).map((k) =>
      `<a href="#${k}" data-nav="${k}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg><span>${esc(t.nav[k])}</span></a>`
    ).join("");

    $("#socials").innerHTML = SOCIALS.map(([n, path]) =>
      `<a href="#" data-social="${n}" title="${n}" aria-label="${n}"><svg viewBox="0 0 24 24">${path}</svg></a>`
    ).join("");

    const cv = $("#cvBtn"); cv.textContent = t.downloadCv;
    $("#contactBtn").textContent = t.contactMe;

    renderAbout(p, t);
    renderResume(p, t);
    renderWorks(p, t);
    renderBlog(p, t);
    renderContact(p, t);
    renderProducts(p, t);

    renderAccentTray();
    setPage(location.hash.replace("#", "") || "about");
    observeBars();
  }

  function head(kicker, title, lead) {
    return `<div class="page-head"><span class="kicker">${esc(kicker)}</span><h2>${esc(title)}</h2><p class="lead">${esc(lead)}</p></div>`;
  }

  function renderAbout(p, t) {
    const el = $("#page-about");
    el.innerHTML = `
      <div class="about-hero">
        <div class="about-copy">
          <h2>${esc(t.title.about.replace("{name}", p.name))}</h2>
          <p>${esc(p.bio)}</p>
          <div class="about-facts">
            <div class="fact"><span>${esc(t.facts.location)}</span><strong>${esc(p.location)}</strong></div>
            <div class="fact"><span>${esc(t.facts.email)}</span><strong>${esc(p.email)}</strong></div>
            <div class="fact"><span>${esc(t.facts.phone)}</span><strong>${esc(p.phone)}</strong></div>
            <div class="fact"><span>${esc(t.facts.freelance)}</span><strong style="color:var(--accent)">${esc(p.freelance)}</strong></div>
          </div>
        </div>
        <div class="about-photo"><span class="mono">${esc(p.initials || "")}</span></div>
      </div>
      <div class="stats">${p.stats.map((s) => `<div class="stat card"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
      <div class="services grid grid-3">${p.services.map((s) => `
        <div class="card service">
          <div class="ico"><svg viewBox="0 0 24 24">${ICONS.works}</svg></div>
          <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
        </div>`).join("")}</div>`;
  }

  function tl(items) {
    return `<div class="timeline">${items.map((i) => `
      <div class="tl-item">
        <div class="tl-period">${esc(i.period)}</div>
        <h4>${esc(i.title)}</h4>
        <div class="where">${esc(i.where)}</div>
        <p>${esc(i.text)}</p>
      </div>`).join("")}</div>`;
  }

  function renderResume(p, t) {
    const el = $("#page-resume");
    el.innerHTML = head(t.kicker.resume, t.title.resume, t.lead.resume) + `
      <div class="grid grid-2">
        <div class="resume-block"><h3>${esc(t.resume.experience)}</h3>${tl(p.experience)}</div>
        <div class="resume-block"><h3>${esc(t.resume.education)}</h3>${tl(p.education)}</div>
      </div>
      <div class="card" style="margin-top:10px">
        <div class="resume-block" style="margin:0"><h3>${esc(t.resume.skills)}</h3>
          <div class="skills">${p.skills.map((s) => `
            <div class="skill"><div class="skill-head"><b>${esc(s.name)}</b><span>${esc(s.value)}%</span></div>
            <div class="bar"><i data-w="${esc(s.value)}"></i></div></div>`).join("")}</div>
        </div>
        <div class="resume-block" style="margin:26px 0 0"><h3>${esc(t.resume.languages)}</h3>
          <div class="skills">${p.languages.map((s) => `
            <div class="skill"><div class="skill-head"><b>${esc(s.name)}</b><span>${esc(s.value)}%</span></div>
            <div class="bar"><i data-w="${esc(s.value)}"></i></div></div>`).join("")}</div>
        </div>
      </div>`;
  }
  function renderWorks(p, t) {
    const cats = ["all", ...Array.from(new Set(p.works.map((w) => w.cat)))];
    const label = (c) => (c === "all" ? t.works.all : c);
    $("#page-works").innerHTML = head(t.kicker.works, t.title.works, t.lead.works) +
      `<div class="filters">${cats.map((c, i) => `<button data-filter="${esc(c)}" class="${i === 0 ? "on" : ""}">${esc(label(c))}</button>`).join("")}</div>
       <div class="works">${p.works.map((w, i) => `
        <article class="work" data-cat="${esc(w.cat)}">
          <div class="work-thumb">${String(i + 1).padStart(2, "0")}</div>
          <div class="work-body"><span class="cat">${esc(w.cat)}</span><h3>${esc(w.title)}</h3>
          <p>${esc(t.kicker.works)} — ${esc(p.name)}</p></div>
        </article>`).join("")}</div>`;
  }

  function renderBlog(p, t) {
    $("#page-blog").innerHTML = head(t.kicker.blog, t.title.blog, t.lead.blog) +
      `<div class="posts">${p.posts.map((post, i) => `
        <article class="card post">
          <div class="post-cover">${String(i + 1).padStart(2, "0")}</div>
          <div class="post-body">
            <div class="meta">${esc(post.date)} · ${esc(post.tag)} · ۵ ${esc(t.blog.minRead)}</div>
            <h3>${esc(post.title)}</h3>
            <p>${esc(t.lead.blog)}</p>
            <span class="more">${esc(t.blog.readMore)} →</span>
          </div>
        </article>`).join("")}</div>`;
  }

  function renderContact(p, t) {
    $("#page-contact").innerHTML = head(t.kicker.contact, t.title.contact, t.lead.contact) + `
      <div class="contact-wrap">
        <div class="card contact-info">
          <div class="row"><svg viewBox="0 0 24 24">${ICONS.contact}</svg><div><span>${esc(t.facts.email)}</span><strong>${esc(p.email)}</strong></div></div>
          <div class="row"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg><div><span>${esc(t.facts.phone)}</span><strong>${esc(p.phone)}</strong></div></div>
          <div class="row"><svg viewBox="0 0 24 24"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg><div><span>${esc(t.facts.location)}</span><strong>${esc(p.location)}</strong></div></div>
          <div class="row"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg><div><span>${esc(t.facts.freelance)}</span><strong style="color:var(--accent)">${esc(p.freelance)}</strong></div></div>
        </div>
        <form class="card" id="contactForm" novalidate>
          <div class="form-row">
            <div class="field"><label for="cName">${esc(t.contact.name)}</label><input id="cName" required></div>
            <div class="field"><label for="cEmail">${esc(t.contact.email)}</label><input id="cEmail" type="email" required></div>
          </div>
          <div class="field"><label for="cSubject">${esc(t.contact.subject)}</label><input id="cSubject"></div>
          <div class="field"><label for="cMsg">${esc(t.contact.message)}</label><textarea id="cMsg" required></textarea></div>
          <button class="btn btn-accent" type="submit">${esc(t.contact.send)}</button>
          <div class="form-note" id="formNote"></div>
        </form>
      </div>`;
  }

  function renderProducts(p, t) {
    $("#page-products").innerHTML = head(t.kicker.products, t.title.products, t.lead.products) +
      `<div class="grid grid-3">${p.products.map((pr) => `
        <div class="card product">
          <div class="thumb">${esc(pr.mono)}</div>
          <h3>${esc(pr.name)}</h3>
          <div class="price">${esc(pr.price)}</div>
          <button class="btn btn-ghost">${esc(t.products.buy)}</button>
        </div>`).join("")}</div>`;
  }

  function renderAccentTray() {
    $("#accentTray").innerHTML = ACCENTS.map((c) =>
      `<button data-accent="${c}" class="${c.toLowerCase() === state.accent.toLowerCase() ? "on" : ""}" style="background:${c}"></button>`
    ).join("");
  }

  /* ---------- behaviour ---------- */
  function setPage(page) {
    const valid = ["about", "resume", "works", "blog", "contact", "products"];
    if (!valid.includes(page)) page = "about";
    document.querySelectorAll(".page").forEach((s) => s.classList.toggle("is-active", s.dataset.page === page));
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === page));
    if (location.hash.replace("#", "") !== page) history.replaceState(null, "", "#" + page);
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    observeBars();
  }

  function observeBars() {
    const bars = document.querySelectorAll(".bar i[data-w]");
    const run = (b) => { b.style.width = b.dataset.w + "%"; };
    if (!("IntersectionObserver" in window)) { bars.forEach(run); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: .25 });
    bars.forEach((b) => { if (!b.style.width) io.observe(b); });
  }

  function closeSidebar() { $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on"); }

  function toggleSkin() {
    state.skin = state.skin === "dark" ? "light" : "dark";
    save();
    document.documentElement.dataset.skin = state.skin;
  }

  function toggleLang() {
    state.lang = state.lang === "fa" ? "en" : "fa";
    state.profile = null;           // demo content follows the language
    save();
    render();
  }

  function downloadCv() {
    const p = profile(), t = T();
    const row = (a, b) => `<tr><td style="color:#666;padding:4px 12px 4px 0">${esc(a)}</td><td><b>${esc(b)}</b></td></tr>`;
    const html = `<!DOCTYPE html><html lang="${state.lang}" dir="${t.dir}"><head><meta charset="utf-8">
<title>${esc(p.name)} — CV</title>
<style>body{font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 24px;color:#222;line-height:1.7}
h1{margin:0 0 4px;font-size:30px}h2{font-size:16px;letter-spacing:.14em;text-transform:uppercase;border-bottom:2px solid ${state.accent};padding-bottom:6px;margin:28px 0 12px}
.role{color:${state.accent};font-weight:600;margin:0 0 18px}ul{margin:0;padding-inline-start:18px}li{margin-bottom:6px}
.item{margin-bottom:12px}.item b{display:block}.item span{color:#666;font-size:13px}</style></head><body>
<h1>${esc(p.name)}</h1><p class="role">${esc(p.role)}</p>
<p>${esc(p.bio)}</p>
<table>${row(t.facts.email, p.email)}${row(t.facts.phone, p.phone)}${row(t.facts.location, p.location)}</table>
<h2>${esc(t.resume.experience)}</h2>
${p.experience.map((e) => `<div class="item"><b>${esc(e.title)} — ${esc(e.where)}</b><span>${esc(e.period)}</span><p>${esc(e.text)}</p></div>`).join("")}
<h2>${esc(t.resume.education)}</h2>
${p.education.map((e) => `<div class="item"><b>${esc(e.title)} — ${esc(e.where)}</b><span>${esc(e.period)}</span></div>`).join("")}
<h2>${esc(t.resume.skills)}</h2>
<ul>${p.skills.map((s) => `<li>${esc(s.name)} — ${esc(s.value)}%</li>`).join("")}</ul>
</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "CV-" + p.name.replace(/\s+/g, "-") + ".html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) { e.preventDefault(); setPage(nav.dataset.nav); return; }

    const social = e.target.closest("[data-social]");
    if (social) { e.preventDefault(); return; }

    const filter = e.target.closest("[data-filter]");
    if (filter) {
      const cat = filter.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b === filter));
      document.querySelectorAll(".work").forEach((w) => { w.style.display = cat === "all" || w.dataset.cat === cat ? "" : "none"; });
      return;
    }

    const accent = e.target.closest("[data-accent]");
    if (accent) {
      state.accent = accent.dataset.accent;
      save();
      document.documentElement.style.setProperty("--accent", state.accent);
      $("#accentDot").style.background = state.accent;
      document.querySelectorAll("[data-accent]").forEach((b) => b.classList.toggle("on", b === accent));
      return;
    }
  });

  $("#skinBtn").addEventListener("click", toggleSkin);
  $("#langBtn").addEventListener("click", toggleLang);
  $("#accentBtn").addEventListener("click", () => { const tray = $("#accentTray"); tray.hidden = !tray.hidden; });
  $("#cvBtn").addEventListener("click", (e) => { e.preventDefault(); downloadCv(); });
  $("#burger").addEventListener("click", () => {
    $("#sidebar").classList.toggle("open");
    $("#scrim").classList.toggle("on");
  });
  $("#scrim").addEventListener("click", closeSidebar);

  document.addEventListener("submit", (e) => {
    if (e.target.id !== "contactForm") return;
    e.preventDefault();
    const note = $("#formNote");
    const ok = $("#cName").value.trim() && $("#cEmail").value.trim() && $("#cMsg").value.trim();
    note.style.color = ok ? "var(--accent)" : "#ef4444";
    note.textContent = ok ? T().contact.sent : "—";
    if (ok) e.target.reset();
  });

  window.addEventListener("hashchange", () => setPage(location.hash.replace("#", "") || "about"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeSidebar(); $("#accentTray").hidden = true; }
  });

  render();
})();
