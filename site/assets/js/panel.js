/* RyanCV rebuild — panel logic */
(function () {
  "use strict";
  const KEY = "ryancv.state.v1";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const faNum = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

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
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const demo = () => window.DEMOS.find((d) => d.id === state.demo) || window.DEMOS[0];

  function paintTheme() {
    document.documentElement.dataset.skin = state.skin;
    document.documentElement.style.setProperty("--accent", state.accent);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
  }

  function renderDemos(filter) {
    const q = (filter || "").trim().toLowerCase();
    const list = window.DEMOS.filter((d) => !q || (d.fa + " " + d.en + " " + d.roleFa + " " + d.roleEn + " " + d.id).toLowerCase().includes(q));
    $("#demoGrid").innerHTML = list.map((d) => `
      <button class="demo-card ${d.id === state.demo ? "on" : ""}" data-demo="${d.id}" style="--demo-accent:${d.accent}">
        <div class="demo-preview">
          <span class="badge">${d.id === state.demo ? "فعال" : d.skin}</span>
          <span class="bar-a"></span><span class="bar-b"></span><span class="bar-c"></span>
        </div>
        <div class="demo-meta">
          <strong><span class="dot" style="background:${d.accent}"></span>${d.fa}</strong>
          <small>${d.roleFa} · ${d.en}</small>
        </div>
      </button>`).join("");
    $("#demoCount").textContent = faNum(window.DEMOS.length);
  }

  function renderPill() {
    const d = demo();
    $("#activePill").textContent = "دموی فعال: " + d.fa;
    $("#activePill").style.color = d.accent;
  }

  function fillProfile() {
    const p = state.profile || {};
    const form = $("#profileForm");
    ["name", "role", "bio", "email", "phone", "location", "freelance", "initials", "avatar"].forEach((k) => {
      if (form.elements[k]) form.elements[k].value = p[k] || "";
    });
  }

  function renderSettings() {
    $$("#langSeg button").forEach((b) => b.classList.toggle("on", b.dataset.lang === state.lang));
    $$("#skinSeg button").forEach((b) => b.classList.toggle("on", b.dataset.skin === state.skin));
    const accents = ["#78cc6d", "#4aa8ff", "#a970ff", "#ff7a59", "#ffc044", "#2ed3a8", "#ff5f8f", "#00b8d9", "#ef4444", "#f7931a", "#64748b", "#14b8a6"];
    $("#swatches").innerHTML = accents.map((c) =>
      `<button data-accent="${c}" style="background:${c}" class="${c.toLowerCase() === state.accent.toLowerCase() ? "on" : ""}"></button>`
    ).join("");
  }

  function refresh() { paintTheme(); renderDemos($("#demoSearch").value); renderPill(); fillProfile(); renderSettings(); }

  /* tabs */
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (!b) return;
    $$("#tabs button").forEach((x) => x.classList.toggle("on", x === b));
    $$(".panel-tab").forEach((s) => s.classList.toggle("is-active", s.dataset.panel === b.dataset.tab));
  });

  /* pick demo */
  $("#demoGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-demo]");
    if (!card) return;
    const d = window.DEMOS.find((x) => x.id === card.dataset.demo);
    state.demo = d.id;
    state.skin = d.skin;
    state.accent = d.accent;
    state.profile = null;
    save();
    refresh();
    const note = document.createElement("div");
    note.className = "saved";
    note.style.cssText = "position:fixed;inset-block-end:22px;inset-inline-start:22px;background:var(--accent);color:#111;padding:10px 16px;border-radius:10px;font-weight:600;z-index:50";
    note.textContent = "دموی «" + d.fa + "» اعمال شد";
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 2200);
  });

  $("#demoSearch").addEventListener("input", (e) => renderDemos(e.target.value));

  /* profile form */
  $("#profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, p = Object.assign({}, state.profile || {});
    ["name", "role", "bio", "email", "phone", "location", "freelance", "initials", "avatar"].forEach((k) => {
      const v = (f.elements[k].value || "").trim();
      if (v) p[k] = v; else delete p[k];
    });
    state.profile = Object.keys(p).length ? p : null;
    save();
    $("#savedNote").textContent = "ذخیره شد ✓";
    setTimeout(() => { $("#savedNote").textContent = ""; }, 2500);
  });
  $("#clearProfile").addEventListener("click", () => {
    state.profile = null; save(); fillProfile();
    $("#savedNote").textContent = "به محتوای دمو برگشت";
    setTimeout(() => { $("#savedNote").textContent = ""; }, 2500);
  });

  /* settings */
  $("#langSeg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b) return;
    state.lang = b.dataset.lang; save(); refresh();
  });
  $("#skinSeg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-skin]"); if (!b) return;
    state.skin = b.dataset.skin; save(); refresh();
  });
  $("#swatches").addEventListener("click", (e) => {
    const b = e.target.closest("[data-accent]"); if (!b) return;
    state.accent = b.dataset.accent; save(); refresh();
  });

  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ryancv-settings.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  });
  $("#importFile").addEventListener("change", (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== "object") throw new Error("bad");
        state = { demo: data.demo || state.demo, lang: data.lang === "en" ? "en" : "fa", skin: data.skin || state.skin, accent: data.accent || state.accent, profile: data.profile || null };
        if (!window.DEMOS.some((d) => d.id === state.demo)) state.demo = "default";
        save(); refresh();
      } catch (err) { alert("فایل معتبر نیست."); }
    };
    reader.readAsText(file);
  });
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("همهٔ تنظیمات به حالت اولیه برگردد؟")) return;
    localStorage.removeItem(KEY);
    state = load(); refresh();
  });

  refresh();
})();
