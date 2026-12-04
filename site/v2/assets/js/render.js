/* ============================================================
   RyanCV v2 — رندرکنندهٔ قالب
   محتوا از data/site.json خوانده می‌شود و با همان کلاس‌های
   style.css اصلی قالب ساخته می‌شود.
   ============================================================ */
(function () {
	'use strict';

	var esc = function (s) {
		return String(s == null ? '' : s)
			.replace(/&/g, '&amp;').replace(/</g, '&lt;')
			.replace(/>/g, '&gt;').replace(/"/g, '&quot;');
	};
	var el = function (id) { return document.getElementById(id); };
	var fa = function (n) {
		return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[+d]; });
	};

	function renderHeader(data) {
		var v = data.vcard;
		var social = (v.social || []).map(function (s) {
			return '<a href="' + esc(s.url) + '" aria-label="social"><i class="' + esc(s.icon) + '"></i></a>';
		}).join('');
		var buttons = (v.buttons || []).map(function (b) {
			return '<a class="lnk' + (b.style === 'solid' ? ' solid-style' : '') + '" href="' + esc(b.url) + '">' +
				'<span class="text">' + esc(b.text) + '</span>' +
				'<span class="ion ' + esc(b.icon) + '"></span></a>';
		}).join('');

		el('header-profile').innerHTML =
			(v.photo ? '<div class="image"><a href="#home-card"><img src="' + esc(v.photo) + '" alt="' + esc(v.title) + '"></a></div>' : '') +
			'<div class="title">' + esc(v.title) + '</div>' +
			'<div class="subtitle">' + esc(v.subtitles[0]) + '</div>' +
			(social ? '<div class="social">' + social + '</div>' : '') +
			(buttons ? '<div class="lnks">' + buttons + '</div>' : '');

		el('top-menu').innerHTML = '<nav class="rc-rail" aria-label="منوی اصلی">' + data.menu.map(function (m, i) {
			return '<a href="' + esc(m.href) + '"' + (i === 0 ? ' class="on"' : '') + '>' +
				'<span class="ion ' + esc(m.icon || 'ion-ios-more') + '"></span>' +
				'<span class="text">' + esc(m.label) + '</span></a>';
		}).join('') + '</nav>';
	}


	function renderVcard(data) {
		var v = data.vcard;
		var social = (v.social || []).map(function (s) {
			return '<a href="' + esc(s.url) + '" aria-label="social"><i class="' + esc(s.icon) + '"></i></a>';
		}).join('');
		var buttons = (v.buttons || []).map(function (b) {
			return '<a class="lnk' + (b.style === 'solid' ? ' solid-style' : '') + '" href="' + esc(b.url) + '">' +
				'<span class="text">' + esc(b.text) + '</span>' +
				'<span class="ion ' + esc(b.icon) + '"></span></a>';
		}).join('');

		el('vcard').innerHTML =
			'<div class="profile-content">' +
				(v.background ? '<div class="slide"><img class="slide-img" src="' + esc(v.background) + '" alt="' + esc(v.title) + '"></div>' : '') +
				(v.photo && !v.background ? '<div class="image"><a href="#home-card"><img src="' + esc(v.photo) + '" alt="' + esc(v.title) + '"></a></div>' : '') +
				'<div class="title">' + esc(v.title) + '</div>' +
				'<div class="subtitle subtitle-typed"><div class="typing-title">' +
					v.subtitles.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
				'</div><span class="r-typed"></span></div>' +
				(social ? '<div class="social">' + social + '</div>' : '') +
			'</div>' +
			(buttons ? '<div class="lnks">' + buttons + '</div>' : '');
	}

	/* ---------- ماژول‌ها ---------- */

	function about(s) {
		return '<div class="content about" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<div class="row">' +
				'<div class="col col-d-6 col-t-12 col-m-12 border-line-v">' +
					'<div class="text-box"><p>' + esc(s.text) + '</p></div></div>' +
				'<div class="col col-d-6 col-t-12 col-m-12 border-line-v">' +
					'<div class="info-list"><ul>' + s.info.map(function (i) {
						return '<li><strong>' + esc(i.label) + '</strong> ' + esc(i.value) + '</li>';
					}).join('') + '</ul></div></div>' +
			'</div><div class="clear"></div></div>';
	}

	function services(s) {
		return '<div class="content services" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<div class="row service-items border-line-v">' + s.items.map(function (i) {
				return '<div class="col col-d-6 col-t-6 col-m-12 border-line-h">' +
					'<div class="service-item">' +
						'<div class="icon"><span class="' + esc(i.icon) + '"></span></div>' +
						'<div class="name">' + esc(i.title) + '</div>' +
						'<p>' + esc(i.text) + '</p>' +
					'</div></div>';
			}).join('') + '</div><div class="clear"></div></div>';
	}

	function facts(s) {
		return '<div class="content fuct" id="' + s.id + '">' +
			'<div class="row fuct-items">' + s.items.map(function (i) {
				return '<div class="col col-d-3 col-t-3 col-m-6 border-line-v">' +
					'<div class="fuct-item">' +
						'<div class="icon"><span class="ion ion-ios-star"></span></div>' +
						'<div class="name" data-count="' + i.value + '">۰</div>' +
						'<span class="fuct-label">' + esc(i.label) + '</span>' +
					'</div></div>';
			}).join('') + '</div><div class="clear"></div></div>';
	}

	function history(s) {
		var cols = s.blocks.map(function (b) {
			return '<div class="col col-d-6 col-t-12 col-m-12 border-line-v">' +
				'<div class="resume-title border-line-h"><div class="icon"><i class="ion ion-ios-bookmarks"></i></div>' +
					'<div class="name">' + esc(b.title) + '</div></div>' +
				'<div class="resume-items">' + b.items.map(function (it) {
					return '<div class="resume-item border-line-h active">' +
						'<div class="date">' + esc(it.date) + '</div>' +
						'<div class="name">' + esc(it.title) + '</div>' +
						'<div class="company">' + esc(it.place) + '</div>' +
						'<p>' + esc(it.text) + '</p></div>';
				}).join('') + '</div></div>';
		}).join('');
		return '<div class="content resume" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2><div class="row">' + cols + '</div>' +
			'<div class="clear"></div></div>';
	}

	function skills(s) {
		var cols = s.groups.map(function (g) {
			return '<div class="col col-d-6 col-t-12 col-m-12 border-line-v">' +
				'<div class="skill-title border-line-h"><div class="icon"><i class="ion ion-ios-checkmark"></i></div>' +
					'<div class="name">' + esc(g.title) + '</div></div>' +
				'<div class="skills-list">' + g.items.map(function (it) {
					return '<div class="border-line-h">' +
						'<div class="name">' + esc(it.name) + '</div>' +
						'<div class="progress"><div class="percentage" style="width:' + it.value + '%"></div></div>' +
						'<span class="skill-value">' + fa(it.value) + '٪</span></div>';
				}).join('') + '</div></div>';
		}).join('');
		return '<div class="content skills" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2><div class="row">' + cols + '</div>' +
			'<div class="clear"></div></div>';
	}

	function portfolio(s) {
		var filters = s.filters.map(function (f, i) {
			return '<div class="f_btn' + (i === 0 ? ' active' : '') + '" data-filter="' + (i === 0 ? '*' : esc(f)) + '">' + esc(f) + '</div>';
		}).join('');
		var items = s.items.map(function (it) {
			return '<div class="col col-d-6 col-t-6 col-m-12 border-line-h grid-item" data-cat="' + esc(it.category) + '">' +
				'<div class="box-item">' +
					'<div class="image"><a href="' + esc(it.image) + '" class="has-popup-image">' +
						'<img src="' + esc(it.image) + '" alt="' + esc(it.title) + '">' +
						'<span class="info"><span class="ion ion-ios-eye"></span></span></a></div>' +
					'<div class="desc"><div class="category">' + esc(it.category) + '</div>' +
						'<div class="name">' + esc(it.title) + '</div></div>' +
				'</div></div>';
		}).join('');
		return '<div class="content works" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<div class="filter-menu filter-button-group">' + filters + '</div>' +
			'<div class="row grid-items border-line-v">' + items + '</div><div class="clear"></div></div>';
	}

	function testimonials(s) {
		var items = s.items.map(function (t) {
			return '<div class="col col-d-12 col-t-12 col-m-12 border-line-v">' +
				'<div class="revs-item"><div class="text"><p>' + esc(t.text) + '</p></div>' +
					'<div class="info"><div class="img"></div>' +
						'<div class="name">' + esc(t.name) + '</div>' +
						'<div class="company">' + esc(t.role) + '</div></div></div></div>';
		}).join('');
		return '<div class="content testimonials" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<div class="row testimonial-items">' + items + '</div><div class="clear"></div></div>';
	}

	function contact(s) {
		var list = s.items.map(function (i) {
			return '<li><strong><i class="' + esc(i.icon) + '"></i></strong> ' + esc(i.label) + '</li>';
		}).join('');
		return '<div class="content contacts" id="' + s.id + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<div class="row">' +
				'<div class="col col-d-12 col-t-12 col-m-12 border-line-v">' +
					'<div class="info-list"><ul>' + list + '</ul></div>' +
					'<p class="contact-note">' + esc(s.text) + '</p>' +
					'<div class="contact_form">' +
						'<form id="contactForm" novalidate>' +
							'<div class="row">' +
								'<div class="col col-d-6 col-t-12 col-m-12"><label for="cf-name">نام</label>' +
									'<input id="cf-name" name="name" type="text" required></div>' +
								'<div class="col col-d-6 col-t-12 col-m-12"><label for="cf-email">ایمیل</label>' +
									'<input id="cf-email" name="email" type="email" required></div>' +
								'<div class="col col-d-12 col-t-12 col-m-12"><label for="cf-msg">پیام</label>' +
									'<textarea id="cf-msg" name="message" rows="5" required></textarea></div>' +
							'</div>' +
							'<button type="submit" class="button">ارسال پیام</button>' +
							'<p class="form-msg" id="formMsg" role="status"></p>' +
						'</form>' +
					'</div>' +
				'</div>' +
			'</div><div class="clear"></div></div>';
	}

	var RENDER = {
		about: about, services: services, facts: facts,
		history: history, skills: skills, portfolio: portfolio,
		testimonials: testimonials, contact: contact
	};

	/* ---------- تعامل‌ها ---------- */

	function animateCounters() {
		var nodes = document.querySelectorAll('[data-count]');
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (!e.isIntersecting) return;
				var node = e.target, target = +node.getAttribute('data-count'), cur = 0;
				var step = Math.max(1, Math.round(target / 40));
				var t = setInterval(function () {
					cur += step;
					if (cur >= target) { cur = target; clearInterval(t); }
					node.textContent = fa(cur);
				}, 24);
				io.unobserve(node);
			});
		}, { threshold: 0.4 });
		nodes.forEach(function (n) { io.observe(n); });
	}

	function initFilters() {
		document.querySelectorAll('.filter-button-group').forEach(function (group) {
			group.addEventListener('click', function (ev) {
				var btn = ev.target.closest('.f_btn');
				if (!btn) return;
				group.querySelectorAll('.f_btn').forEach(function (b) { b.classList.remove('active'); });
				btn.classList.add('active');
				var f = btn.getAttribute('data-filter');
				document.querySelectorAll('.grid-items .grid-item').forEach(function (item) {
					var show = f === '*' || item.getAttribute('data-cat') === f;
					item.style.display = show ? '' : 'none';
				});
			});
		});
	}

	function initMode() {
		var radio = el('mode-switch-radio');
		if (!radio) return;
		var saved = localStorage.getItem('rc-mode');
		if (saved === 'dark') { document.body.classList.add('body-style-dark'); radio.checked = true; }
		radio.addEventListener('change', function () {
			document.body.classList.toggle('body-style-dark', radio.checked);
			localStorage.setItem('rc-mode', radio.checked ? 'dark' : 'light');
		});
	}

	function initForm() {
		var form = el('contactForm');
		if (!form) return;
		form.addEventListener('submit', function (ev) {
			ev.preventDefault();
			var msg = el('formMsg');
			if (!form.checkValidity()) { msg.textContent = 'همهٔ فیلدها را کامل کنید.'; return; }
			msg.textContent = 'پیام ثبت شد (نسخهٔ آزمایشی — ارسال واقعی در فاز بک‌اند).';
			form.reset();
		});
	}

	function initNav() {
		document.querySelectorAll('.top-menu a[href^="#"]').forEach(function (a) {
			a.addEventListener('click', function (ev) {
				var t = document.querySelector(a.getAttribute('href'));
				if (!t) return;
				ev.preventDefault();
				t.scrollIntoView({ behavior: 'smooth', block: 'start' });
			});
		});
	}

	/* ---------- اجرا ---------- */

	fetch('data/site.json', { cache: 'no-cache' })
		.then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
		.then(function (data) {
			/* اولویت با محتوای ذخیره‌شده در پنل (همان مرورگر) است */
			try {
				var saved = localStorage.getItem('rc-content');
				if (saved) {
					var over = JSON.parse(saved);
					if (over && over.sections && over.sections.length) data = over;
				}
			} catch (e) { /* دادهٔ خراب: نسخهٔ فایل */ }

			document.documentElement.lang = data.lang || 'fa';
			document.documentElement.dir = data.dir || 'rtl';
			/* اگر تمی انتخاب شده باشد، رنگ فقط از فایل تم می‌آید؛ site.json تنها برای حالت بدون تم است */
			var themed = !!document.querySelector('link[href*="assets/css/themes/"]');
			if (data.accent && !themed) document.documentElement.style.setProperty('--rc-accent', data.accent);
			if (data.vcard && data.vcard.title) document.title = data.vcard.title + ' — ' + (data.vcard.subtitles[0] || '');

			renderHeader(data);
			renderVcard(data);
			el('sections').innerHTML = data.sections.map(function (s) {
				var fn = RENDER[s.type];
				return fn ? fn(s) : '';
			}).join('');

			animateCounters();
			initFilters();
			initMode();
			initForm();
			initNav();
		})
		.catch(function (err) {
			el('sections').innerHTML = '<div class="content about"><p>خطا در بارگذاری محتوا: ' + esc(err.message) + '</p></div>';
		});
})();
