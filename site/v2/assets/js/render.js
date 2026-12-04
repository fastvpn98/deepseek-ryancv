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
	 /* تصاویر: srcset با نسخه‌های WebP (۸۰٪ سبک‌تر). اگر نسخه‌ای نبود، همان src اصلی می‌ماند. */
  function attrs(url) {
    var m = /assets\/img\/([^\/]+)\.(?:jpe?g|png)$/i.exec(url || '');
    var set = window.__IMGSET;
    if (!m || !set || !set[m[1]]) return 'src="' + esc(url) + '"';
    var w = set[m[1]], base = 'assets/img/opt/' + m[1];
    return 'src="' + esc(url) + '" srcset="' + w.map(function (x) { return base + '-' + x + '.webp ' + x + 'w'; }).join(', ') +
      '" sizes="(max-width: 680px) 92vw, 46vw"';
  }
var fa = function (n) {
		return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[+d]; });
	};

	/* ---------- زبان: رشته‌های ثابت رابط ---------- */
	var UI = {
		fa: {
			name: 'نام', email: 'ایمیل', message: 'پیام', send: 'ارسال پیام',
			all: 'همه', addCart: 'افزودن به سبد', cart: 'سبد خرید',
			empty: 'سبد خرید خالی است.', remove: 'حذف', order: 'ثبت سفارش',
			orderSubject: 'سفارش از سایت', total: 'جمع کل', currency: 'تومان',
			fillAll: 'همهٔ فیلدها را کامل کنید.',
			sent: 'پیامت رسید — ممنون از تماس.', sending: 'در حال ارسال…', sendFail: 'ارسال نشد؛ کمی بعد تلاش کن.',
			langBtn: 'EN', langTitle: 'تغییر زبان به انگلیسی'
		},
		en: {
			name: 'Name', email: 'Email', message: 'Message', send: 'Send message',
			all: 'All', addCart: 'Add to cart', cart: 'Cart',
			empty: 'Your cart is empty.', remove: 'Remove', order: 'Place order',
			orderSubject: 'Order from the website', total: 'Total', currency: 'USD',
			fillAll: 'Please fill in all fields.',
			sent: 'Thanks — your message was received.', sending: 'Sending…', sendFail: 'Could not send; please try again.',
			langBtn: 'فا', langTitle: 'Switch language to Persian'
		}
	};
	var LANG = 'fa';
	var T = function (k) {
		var t = UI[LANG] || UI.fa;
		return t[k] != null ? t[k] : UI.fa[k];
	};
	/* عدد فارسی فقط در حالت فارسی */
	var num = function (n) { return LANG === 'fa' ? fa(n) : String(n); };

	/* نام خوانا برای صفحه‌خوان از روی کلاس آیکون (fa-github → GitHub) */
	var SOCIAL_NAMES = {
		github: 'GitHub', twitter: 'توییتر', dribbble: 'دریبل', spotify: 'اسپاتیفای',
		linkedin: 'لینکدین', 'linkedin-in': 'لینکدین', instagram: 'اینستاگرام',
		telegram: 'تلگرام', 'telegram-plane': 'تلگرام', whatsapp: 'واتساپ',
		facebook: 'فیسبوک', youtube: 'یوتیوب', behance: 'بیهنس', pinterest: 'پینترست',
		skype: 'اسکایپ', vk: 'وی‌کی', medium: 'مدیوم', stack: 'استک اورفلو',
		'stack-overflow': 'استک اورفلو', gitlab: 'گیت‌لب', bitbucket: 'بیت‌باکت',
		discord: 'دیسکورد', reddit: 'ردیت', tumblr: 'تامبلر', flickr: 'فلیکر',
		vimeo: 'ویمیو', soundcloud: 'ساندکلاد', xing: 'زینگ', slack: 'اسلک'
	};
	function socialName(icon) {
		/* آخرین توکن کلاس را برمی‌داریم: "fab fa-linkedin-in" → "linkedin-in"
		   و پیشوندهای آیکون را جدا می‌کنیم: fa-/fas-/ion-/social- */
		var parts = String(icon || '').trim().toLowerCase().split(/\s+/);
		var key = (parts[parts.length - 1] || '')
			.replace(/^(fa[bsrl]?|ion|icon|ionicons)[-:]/, '')
			.replace(/^social[-:]/, '');
		return SOCIAL_NAMES[key] || 'شبکهٔ اجتماعی';
	}

	function renderHeader(data) {
		var v = data.vcard;

		/* مطابق header.php قالب: پروفایل سایدبار فقط عکس، عنوان و زیرعنوان دارد.
		   شبکه‌های اجتماعی و دکمه‌ها فقط در کارت شروع (#home-card) هستند.
		   سایدبار در این چیدمان به ریل باریک جمع می‌شود، پس h1 آن دیده نمی‌شد؛
		   تنها h1 صفحه در کارت شروع است. */
		el('header-profile').innerHTML =
			(v.photo ? '<div class="image"><a href="#home-card"><img ' + attrs(v.photo) + ' alt="' + esc(v.title) + '" fetchpriority="high" decoding="async"></a></div>' : '') +
			'<div class="title">' + esc(v.title) + '</div>' +
			'<div class="subtitle">' + esc(v.subtitles[0]) + '</div>';

		el('top-menu').innerHTML = '<nav class="rc-rail" aria-label="منوی اصلی">' + data.menu.map(function (m, i) {
			return '<a href="' + esc(m.href) + '"' + (i === 0 ? ' class="on"' : '') + '>' +
				'<span class="ion ' + esc(m.icon || 'ion-ios-more') + '"></span>' +
				'<span class="text">' + esc(m.label) + '</span></a>';
		}).join('') + '</nav>';
	}


	function renderVcard(data) {
		var v = data.vcard;
		var social = (v.social || []).map(function (s) {
			return '<a href="' + esc(s.url) + '" aria-label="' + esc(socialName(s.icon)) + '" title="' + esc(socialName(s.icon)) + '"><i class="' + esc(s.icon) + '" aria-hidden="true"></i></a>';
		}).join('');
		var buttons = (v.buttons || []).map(function (b) {
			return '<a class="lnk' + (b.style === 'solid' ? ' solid-style' : '') + '" href="' + esc(b.url) + '">' +
				'<span class="text">' + esc(b.text) + '</span>' +
				'<span class="ion ' + esc(b.icon) + '"></span></a>';
		}).join('');

		el('vcard').innerHTML =
			'<div class="profile-content">' +
				(v.background ? '<div class="slide"><img class="slide-img" ' + attrs(v.background) + ' alt="' + esc(v.title) + '" fetchpriority="high" decoding="async"></div>' : '') +
				(v.photo && !v.background ? '<div class="image"><a href="#home-card"><img ' + attrs(v.photo) + ' alt="' + esc(v.title) + '" fetchpriority="high" decoding="async"></a></div>' : '') +
				'<h1 class="title">' + esc(v.title) + '</h1>' +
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
						'<img ' + attrs(it.image) + ' alt="' + esc(it.title) + '" loading="lazy" decoding="async">' +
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

	/* ---------- نظرات: کاروسل با همان کلاس‌های modules/testimonials.php ---------- */
	function testimonials(s) {
		var slides = s.items.map(function (t) {
			return '<div class="swiper-slide">' +
				'<div class="col col-d-12 col-t-12 col-m-12 border-line-v">' +
				'<div class="revs-item"><div class="text"><p>' + esc(t.text) + '</p></div>' +
				'<div class="info">' + (t.image ? '<div class="img"><img ' + attrs(t.image) + ' alt="' + esc(t.name) + '" width="92" height="92" loading="lazy" decoding="async"></div>' : '<div class="img"></div>') +
				'<div class="name">' + esc(t.name) + '</div>' +
				'<div class="company">' + esc(t.role) + '</div></div></div></div></div>';
		}).join('');
		var dots = s.items.map(function (_, i) {
			return '<span class="swiper-pagination-bullet' + (i === 0 ? ' swiper-pagination-bullet-active' : '') +
				'" role="button" tabindex="0" aria-label="' + esc(String(i + 1)) + '"></span>';
		}).join('');
		return '<div class="content testimonials" id="' + esc(s.id) + '">' +
			(s.title ? '<h2 class="title">' + esc(s.title) + '</h2>' : '') +
			'<div class="revs-carousel">' +
			'<div class="swiper-container" data-rc-carousel>' +
			'<div class="swiper-wrapper">' + slides + '</div></div>' +
			'<div class="swiper-pagination">' + dots + '</div>' +
			'</div><div class="clear"></div></div>';
	}

	/* ---------- کاروسل: همان رفتار قالب (یک اسلاید، فاصله ۳۰، نقطه‌ها، چرخش خودکار) ---------- */
	function initCarousels() {
		document.querySelectorAll('[data-rc-carousel]').forEach(function (box) {
			if (box.dataset.ready) return;
			box.dataset.ready = '1';
			var track = box.querySelector('.swiper-wrapper');
			var slides = [].slice.call(track.children);
			if (slides.length < 2) return;
			var dots = [].slice.call((box.parentNode.querySelector('.swiper-pagination') || box).children);
			var i = 0, timer = null;
			var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			function go(n) {
				i = (n + slides.length) % slides.length;
				track.style.transform = 'translateX(' + (-i * 100) + '%)';
				dots.forEach(function (d, k) { d.classList.toggle('swiper-pagination-bullet-active', k === i); });
			}
			dots.forEach(function (d, k) {
				d.addEventListener('click', function () { go(k); restart(); });
				d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(k); restart(); } });
			});
			function restart() {
				if (reduce) return;
				clearInterval(timer);
				timer = setInterval(function () { go(i + 1); }, 6000);
			}
			box.parentNode.addEventListener('mouseenter', function () { clearInterval(timer); });
			box.parentNode.addEventListener('mouseleave', restart);
			/* کشیدن با انگشت */
			var x0 = null;
			box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
			box.addEventListener('touchend', function (e) {
				if (x0 === null) return;
				var dx = e.changedTouches[0].clientX - x0;
				if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); }
				x0 = null;
			}, { passive: true });
			restart();
		});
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
								'<div class="col col-d-6 col-t-12 col-m-12"><label for="cf-name">' + esc(T('name')) + '</label>' +
									'<input id="cf-name" name="name" type="text" required></div>' +
								'<div class="col col-d-6 col-t-12 col-m-12"><label for="cf-email">' + esc(T('email')) + '</label>' +
									'<input id="cf-email" name="email" type="email" required></div>' +
								'<div class="col col-d-12 col-t-12 col-m-12"><label for="cf-msg">' + esc(T('message')) + '</label>' +
									'<textarea id="cf-msg" name="message" rows="5" required></textarea></div>' +
							'</div>' +
							'<button type="submit" class="button">' + esc(T('send')) + '</button>' +
							'<input class="hp-field" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">' +
							'<p class="form-msg" id="formMsg" role="status"></p>' +
						'</form>' +
					'</div>' +
				'</div>' +
			'</div><div class="clear"></div></div>';
	}

	/* ---------- بلاگ: مارک‌آپ عین content-post.php ---------- */
	function blog(s) {
		var cols = s.cols === 12 ? 'col-d-12 col-t-12 col-m-12' : 'col-d-6 col-t-6 col-m-12';
		var items = (s.items || []).map(function (p, i) {
			var slug = 'bf-' + (p.slug || ('post-' + i));
			return '<div class="col ' + cols + ' grid-item ' + esc(slug) + '">' +
				'<div class="box-item"><div id="post-' + (i + 1) + '" class="post">' +
				'<div class="image"><a href="' + esc(p.url || '#') + '"><img ' + attrs(p.image) + ' alt="' + esc(p.title) + '" loading="lazy" decoding="async"></a></div>' +
				'<div class="desc">' +
				'<a href="' + esc(p.url || '#') + '"><span class="date">' + esc(p.date) + '</span></a>' +
				'<a href="' + esc(p.url || '#') + '" class="name">' + esc(p.title) + '</a>' +
				(p.category ? '<div class="category"><span class="category-name">' + esc(p.category) + '</span></div>' : '') +
				(p.excerpt ? '<div class="text">' + esc(p.excerpt) + '</div>' : '') +
				'</div></div></div></div>';
		}).join('');
		return '<div class="content blog" id="' + esc(s.id) + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<div class="row border-line-v">' + items + '<div class="clear"></div></div>' +
			(s.more ? '<div class="bts bts-center"><a class="lnk" href="' + esc(s.more.url) + '"><span class="text">' + esc(s.more.text) + '</span></a></div>' : '') +
			'</div>';
	}

	/* ---------- محصولات: مارک‌آپ ووکامرس با wc-custom.css قالب ---------- */
	function products(s) {
		var items = (s.items || []).map(function (p) {
			return '<li class="product">' +
				'<a href="' + esc(p.url || '#') + '" class="woocommerce-LoopProduct-link">' +
				(p.image ? '<img ' + attrs(p.image) + ' alt="' + esc(p.name) + '" loading="lazy" decoding="async">' : '') +
				'<h2 class="woocommerce-loop-product__title">' + esc(p.name) + '</h2>' +
				'<span class="price"><span class="woocommerce-Price-amount amount"><bdi>' + esc(p.price) + '</bdi></span></span>' +
				'</a>' +
				'<button type="button" class="button product_type_simple add_to_cart_button" data-cart' +
					' data-id="' + esc(p.id || p.name) + '" data-name="' + esc(p.name) + '"' +
					' data-price="' + esc(p.price) + '" data-image="' + esc(p.image || '') + '">' +
					esc(p.cta || T('addCart')) + '</button>' +
				'</li>';
		}).join('');
		return '<div class="content shops woocommerce" id="' + esc(s.id) + '">' +
			'<h2 class="title">' + esc(s.title) + '</h2>' +
			'<ul class="products columns-' + (s.columns || 2) + ' row border-line-v">' + items + '<div class="clear"></div></ul>' +
			(s.more ? '<div class="bts bts-center"><a class="button" href="' + esc(s.more.url) + '">' + esc(s.more.text) + '</a></div>' : '') +
			'</div>';
	}

	/* ---------- سبد خرید (بدون سرور: localStorage + ثبت سفارش با ایمیل) ---------- */
	var CART_KEY = 'rc-cart';

	function faDigits(n) {
		/* در حالت انگلیسی رقم لاتین می‌ماند */
		return LANG === 'fa' ? num(n) : String(n);
	}
	function money(n) {
		/* جداکنندهٔ هزارگان: فارسی «٬» و انگلیسی «,» */
		var sep = LANG === 'fa' ? '٬' : ',';
		return faDigits(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep));
	}
	function priceNum(s) {
		var t = String(s == null ? '' : s)
			.replace(/[۰-۹]/g, function (d) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); })
			.replace(/[^\d]/g, '');
		return t ? parseInt(t, 10) : 0;
	}
	function cartRead() {
		try {
			var a = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
			return Array.isArray(a) ? a : [];
		} catch (e) { return []; }
	}
	function cartSave(a) {
		try { localStorage.setItem(CART_KEY, JSON.stringify(a)); } catch (e) { }
		cartPaint();
	}
	function cartCount() {
		return cartRead().reduce(function (n, it) { return n + (it.q || 0); }, 0);
	}
	function cartBadge() {
		var b = el('rcCartCount');
		if (!b) return;
		var n = cartCount();
		b.textContent = faDigits(n);
		b.hidden = n === 0;
	}

	function cartPaint() {
		var a = cartRead();
		var body = el('rcCartBody');
		var total = el('rcCartTotal');
		var badge = el('rcCartCount');
		if (badge) {
			var n = cartCount();
			badge.textContent = faDigits(n);
			badge.hidden = n === 0;
		}
		if (!body) return;
		if (!a.length) {
			body.innerHTML = '<p class="rc-cart-empty">' + esc(T('empty')) + '</p>';
		} else {
			body.innerHTML = a.map(function (it, i) {
				return '<div class="rc-cart-item">' +
					(it.image ? '<img ' + attrs(it.image) + ' alt="" width="56" height="56" loading="lazy" decoding="async">' : '<span class="rc-cart-ph"></span>') +
					'<div class="rc-cart-info">' +
					'<strong>' + esc(it.name) + '</strong>' +
					'<span class="rc-cart-price">' + esc(it.price) + '</span>' +
					'<div class="rc-cart-qty">' +
					'<button type="button" data-q="-1" data-i="' + i + '" aria-label="' + esc(T('remove')) + '">−</button>' +
					'<span>' + num(it.q) + '</span>' +
					'<button type="button" data-q="1" data-i="' + i + '" aria-label="' + esc(T('addCart')) + '">+</button>' +
					'</div></div>' +
					'<button type="button" class="rc-cart-del" data-del="' + i + '" aria-label="' + esc(T('remove')) + '">✕</button>' +
					'</div>';
			}).join('');
		}
		var sum = a.reduce(function (n, it) { return n + (it.priceNum || 0) * (it.q || 0); }, 0);
		if (total) total.innerHTML = money(sum) + ' ' + esc(T('currency'));
	}

	function cartOpen(open) {
		var d = el('rcCart'), b = el('rcCartBack');
		if (!d) return;
		var isOpen = typeof open === 'boolean' ? open : !d.classList.contains('open');
		d.classList.toggle('open', isOpen);
		if (b) b.hidden = !isOpen;
		d.hidden = false;
		if (isOpen) cartPaint();
	}

	function cartAdd(p) {
		var a = cartRead();
		var hit = null;
		for (var i = 0; i < a.length; i++) if (a[i].id === p.id) hit = a[i];
		if (hit) hit.q = (hit.q || 0) + 1;
		else a.push({ id: p.id, name: p.name, price: p.price, priceNum: priceNum(p.price), image: p.image, q: 1 });
		cartSave(a);
		cartOpen(true);
	}

	function cartOrder() {
		var a = cartRead();
		if (!a.length) return;
		var sum = a.reduce(function (n, it) { return n + (it.priceNum || 0) * (it.q || 0); }, 0);
		var lines = a.map(function (it) {
			return '• ' + it.name + ' × ' + num(it.q) + ' — ' + it.price;
		});
		lines.push('', T('total') + ': ' + money(sum) + ' ' + T('currency'));
		var to = '';
		var d = window.__rcData;
		if (d) {
			if (d.vcard && d.vcard.email) to = d.vcard.email;
			/* قالب ایمیل را در آیتم‌های بخش تماس نگه می‌دارد: { icon: ion-ios-email, label: "hello@..." } */
			if (!to && d.sections) {
				d.sections.forEach(function (s) {
					if (to || s.type !== 'contact' || !s.items) return;
					s.items.forEach(function (it) {
						if (!to && it && typeof it.label === 'string' && it.label.indexOf('@') > 0) to = it.label.trim();
					});
				});
			}
		}
		/* encodeURI نه encodeURIComponent: @ باید در نشانی mailto خام بماند */
		var href = 'mailto:' + encodeURI(to) +
			'?subject=' + encodeURIComponent(T('orderSubject')) +
			'&body=' + encodeURIComponent(lines.join('\n'));
		/* برای بررسی و اشکال‌زدایی، آخرین سفارش ساخته‌شده روی خود دکمه می‌ماند */
		var btn = el('rcCartOrder');
		if (btn) btn.setAttribute('data-last-order', href);
		window.location.href = href;
	}

	function cartMount() {
		if (el('rcCart')) return;
		var wrap = document.createElement('div');
		wrap.className = 'rc-cart-wrap';
		wrap.innerHTML =
			'<button type="button" class="rc-cart-btn" id="rcCartBtn" aria-label="' + esc(T('cart')) + '">' +
			'<span class="ion ion-ios-cart"></span><b id="rcCartCount" hidden>۰</b></button>' +
			'<div class="rc-cart-back" id="rcCartBack" hidden></div>' +
			'<aside class="rc-cart" id="rcCart" aria-label="' + esc(T('cart')) + '" hidden>' +
			'<header><strong>' + esc(T('cart')) + '</strong>' +
			'<button type="button" class="rc-cart-x" id="rcCartClose" aria-label="' + esc(T('remove')) + '">✕</button></header>' +
			'<div class="rc-cart-body" id="rcCartBody"></div>' +
			'<footer><div>' + esc(T('total')) + ': <b id="rcCartTotal">۰</b></div>' +
			'<button type="button" class="button" id="rcCartOrder">' + esc(T('order')) + '</button></footer>' +
			'</aside>';
		document.body.appendChild(wrap);

		el('rcCartBtn').addEventListener('click', function () { cartOpen(); });
		el('rcCartClose').addEventListener('click', function () { cartOpen(false); });
		el('rcCartBack').addEventListener('click', function () { cartOpen(false); });
		el('rcCartOrder').addEventListener('click', cartOrder);

		el('rcCartBody').addEventListener('click', function (ev) {
			var t = ev.target.closest('[data-q],[data-del]');
			if (!t) return;
			var a = cartRead();
			if (t.hasAttribute('data-del')) {
				a.splice(Number(t.getAttribute('data-del')), 1);
			} else {
				var i = Number(t.getAttribute('data-i'));
				if (!a[i]) return;
				a[i].q = (a[i].q || 1) + Number(t.getAttribute('data-q'));
				if (a[i].q < 1) a.splice(i, 1);
			}
			cartSave(a);
		});

		document.addEventListener('keydown', function (ev) {
			if (ev.key === 'Escape') cartOpen(false);
		});

		document.addEventListener('click', function (ev) {
			var b = ev.target.closest('[data-cart]');
			if (!b) return;
			ev.preventDefault();
			cartAdd({
				id: b.getAttribute('data-id') || b.getAttribute('data-name'),
				name: b.getAttribute('data-name'),
				price: b.getAttribute('data-price'),
				image: b.getAttribute('data-image')
			});
		});

		cartBadge();
	}

	/* ---------- تعرفه: مارک‌آپ عین modules/pricing.php ---------- */
	function pricing(s) {
		var items = (s.items || []).map(function (p) {
			var feats = (p.features || []).map(function (f) {
				return '<li>' + esc(f) + '</li>';
			}).join('');
			return '<div class="col col-d-6 col-t-6 col-m-12 border-line-v">' +
				'<div class="pricing-item' + (p.featured ? '' : ' disable') + '">' +
				(p.icon ? '<div class="icon"><span class="icon-img ' + esc(p.icon) + '"></span></div>' : '') +
				'<div class="name">' + esc(p.name) + '</div>' +
				'<div class="amount"><span class="dollar">' + esc(p.currency || '$') + '</span>' +
				'<span class="number">' + esc(p.price) + '</span>' +
				'<span class="period">' + esc(p.period || '') + '</span></div>' +
				(feats ? '<ul class="feature-list">' + feats + '</ul>' : '') +
				(p.url ? '<div class="lnks"><a class="lnk" href="' + esc(p.url) + '">' +
					'<span class="text">' + esc(p.cta || T('addCart')) + '</span>' +
					'<span class="ion ion-ios-arrow-forward"></span></a></div>' : '') +
				'</div></div>';
		}).join('');
		return '<div class="content pricing" id="' + esc(s.id) + '">' +
			(s.title ? '<h2 class="title">' + esc(s.title) + '</h2>' : '') +
			'<div class="row pricing-items border-line-v">' + items + '</div>' +
			'<div class="clear"></div></div>';
	}

	/* ---------- نقل‌قول: مارک‌آپ عین modules/quote.php ---------- */
	function quote(s) {
		return '<div class="content quote" id="' + esc(s.id) + '">' +
			(s.title ? '<h2 class="title">' + esc(s.title) + '</h2>' : '') +
			'<div class="row"><div class="col col-d-12 col-t-12 col-m-12 border-line-v">' +
			'<div class="revs-item">' +
			(s.text ? '<div class="text">' + esc(s.text) + '</div>' : '') +
			'<div class="user">' +
			(s.image ? '<div class="img"><img src="' + esc(s.image) + '" alt="' + esc(s.name || '') + '" loading="lazy" decoding="async"></div>' : '') +
			'<div class="info">' +
			(s.name ? '<div class="name">' + esc(s.name) + '</div>' : '') +
			(s.subname ? '<div class="company">' + esc(s.subname) + '</div>' : '') +
			'</div></div></div></div></div><div class="clear"></div></div>';
	}

	/* ---------- مشتریان: مارک‌آپ عین modules/clients.php ---------- */
	function clients(s) {
		var items = (s.items || []).map(function (c) {
			return '<div class="col col-d-3 col-t-3 col-m-6 border-line-v">' +
				'<div class="client-item"><div class="image">' +
				'<a target="_blank" rel="noopener" href="' + esc(c.url || '#') + '">' +
				(c.image ? '<img src="' + esc(c.image) + '" alt="' + esc(c.name || '') + '" loading="lazy" decoding="async">' : '') +
				'</a></div></div></div>';
		}).join('');
		return '<div class="content clients" id="' + esc(s.id) + '">' +
			(s.title ? '<h2 class="title">' + esc(s.title) + '</h2>' : '') +
			'<div class="row client-items">' + items + '<div class="clear"></div></div></div>';
	}

	/* ---------- متن آزاد: مارک‌آپ عین modules/text.php ---------- */
	function customText(s) {
		var body = (s.paragraphs || []).map(function (p) {
			return '<p>' + esc(p) + '</p>';
		}).join('');
		return '<div class="content custom-text" id="' + esc(s.id) + '">' +
			(s.title ? '<h2 class="title">' + esc(s.title) + '</h2>' : '') +
			'<div class="row border-line-v">' +
			'<div class="col col-m-12 col-t-12 col-d-12">' +
			'<div class="post-box single-post-text blog-content">' + body + '</div>' +
			'</div></div></div>';
	}

	/* ---------- لایت‌باکس نمونه‌کار (کلاس‌های mfp همان CSS قالب، بدون jQuery) ---------- */
	function initLightbox() {
		if (el('rcLb')) return;
		var wrap = document.createElement('div');
		wrap.className = 'mfp-bg mfp-ready';
		wrap.id = 'rcLb';
		wrap.hidden = true;
		wrap.style.cssText = 'position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.9)';
		wrap.innerHTML =
			'<button type="button" class="mfp-close" aria-label="بستن"' +
			' style="position:absolute;top:16px;inset-inline-end:20px;font-size:34px;line-height:1;' +
			'background:none;border:0;color:#fff;cursor:pointer">×</button>' +
			'<div class="mfp-figure" style="max-width:92vw;max-height:88vh">' +
			'<img class="mfp-img" alt="" style="max-width:92vw;max-height:88vh;display:block"></div>';
		document.body.appendChild(wrap);
		var img = wrap.querySelector('.mfp-img');
		function close() {
			wrap.hidden = true;
			wrap.style.display = 'none';
			document.documentElement.style.overflow = '';
			img.removeAttribute('src');
		}
		wrap.addEventListener('click', function (e) {
			if (e.target === wrap || e.target.classList.contains('mfp-close')) close();
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && !wrap.hidden) close();
		});
		document.addEventListener('click', function (e) {
			var a = e.target.closest && e.target.closest('a.has-popup-image');
			if (!a) return;
			var href = a.getAttribute('href');
			if (!href || href === '#') return;
			e.preventDefault();
			img.src = href;
			img.alt = (a.querySelector('img') && a.querySelector('img').alt) || '';
			wrap.hidden = false;
			wrap.style.display = 'flex';
			document.documentElement.style.overflow = 'hidden';
		});
	}

	var RENDER = {
		about: about, services: services, facts: facts,
		history: history, skills: skills, portfolio: portfolio,
		testimonials: testimonials, contact: contact,
		blog: blog, products: products,
		pricing: pricing, quote: quote, clients: clients, text: customText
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
		/* حالت ذخیره‌شده باید خودِ dark.css را هم بارگذاری کند، نه فقط کلاس را */
		if (saved === 'dark') { radio.checked = true; try { localStorage.setItem('rc-skin', 'dark'); } catch (e) {} applySkin('dark'); }
		radio.addEventListener('change', function () {
			var skin = radio.checked ? 'dark' : 'light';
			try { localStorage.setItem('rc-skin', skin); } catch (e) {}
			applySkin(skin);
			localStorage.setItem('rc-mode', radio.checked ? 'dark' : 'light');
		});
	}

	function initForm() {
		var form = el('contactForm');
		if (!form) return;
		form.addEventListener('submit', function (ev) {
			ev.preventDefault();
			var msg = el('formMsg');
			if (!form.checkValidity()) { msg.textContent = T('fillAll'); return; }
			var btn = form.querySelector('button[type=submit]');
			var payload = {
				name: (el('cf-name') || {}).value || '',
				email: (el('cf-email') || {}).value || '',
				message: (el('cf-msg') || {}).value || '',
				company: (form.querySelector('input[name=company]') || {}).value || ''
			};
			if (btn) { btn.disabled = true; }
			msg.textContent = T('sending') || 'در حال ارسال…';
			fetch('/api/contact', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(payload)
			})
				.then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
				.then(function (res) {
					if (res.ok && res.j.ok) { msg.textContent = T('sent'); form.reset(); }
					else { msg.textContent = (res.j && res.j.error) ? res.j.error : (T('sendFail') || 'ارسال نشد'); }
				})
				.catch(function () { msg.textContent = T('sendFail') || 'ارسال نشد'; })
				.then(function () { if (btn) { btn.disabled = false; } });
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

	/* ---------- ظاهر: روشن / تاریک / کلاسیک ---------- */

	function applySkin(defaultSkin) {
		var skin = localStorage.getItem('rc-skin') || defaultSkin || 'light';

		/* قالب واقعی: theme_ui → dark.css + کلاس theme-style-dark؛ theme_style=1 → classic.css + theme-style-classic */
		var dark = skin === 'dark';
		var classic = skin === 'classic';

		document.body.classList.toggle('theme-style-dark', dark);
		document.body.classList.toggle('body-style-dark', dark);
		document.body.classList.toggle('theme-style-classic', classic);

		function setCss(id, href) {
			var old = document.getElementById(id);
			if (!href) { if (old) old.remove(); return; }
			if (old && old.getAttribute('href') === href) return;
			if (old) old.remove();
			var l = document.createElement('link');
			l.id = id;
			l.rel = 'stylesheet';
			l.href = href;
			document.head.appendChild(l);
		}
		setCss('skinDark', dark ? 'assets/css/dark.css' : null);
		setCss('skinClassic', classic ? 'assets/css/classic.css' : null);
	}

	/* ---------- SEO ---------- */

	function meta(name, content, prop) {
		if (!content) return;
		var sel = prop ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]';
		var m = document.head.querySelector(sel);
		if (!m) {
			m = document.createElement('meta');
			m.setAttribute(prop ? 'property' : 'name', name);
			document.head.appendChild(m);
		}
		m.setAttribute('content', content);
	}

	function applySeo(data) {
		var s = data.seo || {};
		var v = data.vcard || {};
		var title = s.title || (v.title ? v.title + ' — ' + (v.subtitles || [])[0] : document.title);
		if (title) document.title = title;

		var desc = s.description || '';
		if (desc) meta('description', desc);
		meta('robots', s.index === false ? 'noindex, nofollow' : 'index, follow');

		/* Open Graph و توییتر */
		meta('og:type', 'profile', true);
		meta('og:title', title, true);
		meta('og:description', desc, true);
		if (s.image) meta('og:image', s.image, true);
		if (s.url) meta('og:url', s.url, true);
		meta('twitter:card', s.image ? 'summary_large_image' : 'summary');
		meta('twitter:title', title);
		meta('twitter:description', desc);

		if (s.url) {
			var link = document.head.querySelector('link[rel="canonical"]');
			if (!link) {
				link = document.createElement('link');
				link.rel = 'canonical';
				document.head.appendChild(link);
			}
			link.href = s.url;
		}

		/* داده ساختاریافته */
		try {
			var ld = {
				'@context': 'https://schema.org',
				'@type': 'Person',
				name: v.title || '',
				jobTitle: (v.subtitles || [])[0] || '',
				description: desc,
				url: s.url || location.origin,
				image: s.image || v.photo || '',
				sameAs: (v.social || []).map(function (x) { return x.url; }).filter(function (u) { return u && u !== '#'; })
			};
			var old = document.getElementById('ldjson');
			if (old) old.remove();
			var sc = document.createElement('script');
			sc.type = 'application/ld+json';
			sc.id = 'ldjson';
			sc.textContent = JSON.stringify(ld);
			document.head.appendChild(sc);
		} catch (e) { /* داده ساختاریافته اختیاری است */ }
	}

	/* ---------- رنگ‌آمیزی صفحه با دادهٔ نهایی ---------- */
	function paint(data) {
		/* دادهٔ نهایی برای ماژول‌های دیگر (سبد خرید: ایمیل سفارش) */
		window.__rcData = data;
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
		initLightbox();
		initCarousels();
		cartMount();
	}

	/* ---------- ادغام پرسونای دمو با محتوا ---------- */
	function applyDemo(data) {
		var slug = (function () {
			try { return localStorage.getItem('rc-theme') || 'default'; } catch (e) { return 'default'; }
		})();
		if (!slug || slug === 'default') return Promise.resolve(data);
		return fetch('data/demos.json', { cache: 'no-cache' })
			.then(function (r) { return r.ok ? r.json() : []; })
			.then(function (list) {
				var d = (list || []).filter(function (x) { return x.slug === slug; })[0];
				if (!d) return data;
				data.vcard.title = d.name;
				data.vcard.subtitles = d.subtitles;
				data.sections.forEach(function (sec) {
					if (sec.type === 'services') {
						sec.items = d.services.map(function (it, i) {
							var base = (sec.items && sec.items[i]) || {};
							return { icon: base.icon || 'ion ion-ios-color-wand', title: it.title, text: it.text };
						});
					}
					if (sec.type === 'skills') {
						/* دو ستون مهارت: نیمی از فهرست در هر گروه */
						var half = Math.ceil(d.skills.length / 2);
						sec.groups = [
							{ title: (sec.groups && sec.groups[0] && sec.groups[0].title) || 'تخصص', items: d.skills.slice(0, half) },
							{ title: (sec.groups && sec.groups[1] && sec.groups[1].title) || 'ابزار', items: d.skills.slice(half) }
						].filter(function (g) { return g.items.length; });
					}
					if (sec.type === 'portfolio') {
						var cats = [];
						sec.items = d.works.map(function (w, i) {
							var base = (sec.items && sec.items[i]) || {};
							if (cats.indexOf(w.cat) === -1) cats.push(w.cat);
							return { title: w.title, category: w.cat, image: base.image, url: base.url || '#' };
						});
						if (cats.length) sec.filters = [T('all')].concat(cats);
					}
				});
				document.title = d.name + ' — ' + d.subtitles[0];
				return data;
			});
	}

	/* ---------- اجرا ---------- */

	/* زبان: پیش‌فرض فارسی؛ انتخاب کاربر در localStorage می‌ماند */
	try {
		if (localStorage.getItem('rc-lang') === 'en') LANG = 'en';
	} catch (e) { /* حالت خصوصی */ }

	/* جهت و فایل RTL: فارسی → rtl.css قالب، انگلیسی → بدون آن (چیدمان اصلی قالب که LTR است) */
	function applyDir() {
		var fa = LANG === 'fa';
		document.documentElement.lang = LANG;
		document.documentElement.dir = fa ? 'rtl' : 'ltr';
		var old = document.getElementById('rtlCss');
		if (fa) {
			if (!old) {
				var l = document.createElement('link');
				l.id = 'rtlCss'; l.rel = 'stylesheet'; l.href = 'assets/css/rtl.css?v=126';
				document.head.appendChild(l);
			}
		} else if (old) { old.remove(); }
	}

	function mountLangBtn() {
		if (el('rcLangBtn')) return;
		var b = document.createElement('button');
		b.type = 'button';
		b.id = 'rcLangBtn';
		b.className = 'rc-lang-btn';
		b.textContent = T('langBtn');
		b.title = T('langTitle');
		b.setAttribute('aria-label', T('langTitle'));
		b.addEventListener('click', function () {
			LANG = LANG === 'fa' ? 'en' : 'fa';
			try { localStorage.setItem('rc-lang', LANG); } catch (e) { }
			applyDir();
			window.location.reload();
		});
		document.body.appendChild(b);
	}

	function loadEn() {
		return fetch('data/en.json', { cache: 'no-cache' })
			.then(function (r) { return r.ok ? r.json() : null; })
			.catch(function () { return null; });
	}

	/* ادغام انگلیسی روی فارسی: کلیدهای en بر base می‌نشینند، آرایه‌ها به‌ترتیب ایندکس */
	function mergeDeep(base, over) {
		if (Array.isArray(base) && Array.isArray(over)) {
			return over.map(function (o, i) { return mergeDeep(base[i], o); });
		}
		if (base && over && typeof base === 'object' && typeof over === 'object') {
			var out = {};
			Object.keys(base).forEach(function (k) { out[k] = base[k]; });
			Object.keys(over).forEach(function (k) { out[k] = mergeDeep(base[k], over[k]); });
			return out;
		}
		return over === undefined || over === null ? base : over;
	}

	/* ترتیب بارگذاری محتوا:
	   ۱) محتوای منتشرشده روی سرور (KV) — برای همهٔ بازدیدکنندگان
	   ۲) فایل data/site.json
	   ۳) محتوای ذخیره‌شده در همین مرورگر (فقط برای نویسنده در پنل) */
	function loadServer() {
		return fetch('/api/content', { cache: 'no-store' })
			.then(function (r) { return r.ok ? r.json() : null; })
			.catch(function () { return null; });
	}

	function loadFile() {
		return fetch('data/site.json', { cache: 'no-cache' })
			.then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
	}

	mountLangBtn();

	loadServer()
		.then(function (srv) {
			if (srv && srv.sections && srv.sections.length) return srv;
			return loadFile();
		})
		.catch(function () { return loadFile(); })
		.then(function (data) {
			/* اولویت با محتوای ذخیره‌شده در پنل (همان مرورگر) است */
			try {
				var saved = localStorage.getItem('rc-content');
				if (saved) {
					var over = JSON.parse(saved);
					if (over && over.sections && over.sections.length) data = over;
				}
			} catch (e) { /* دادهٔ خراب: نسخهٔ فایل */ }

			if (LANG !== 'en') return data;
			return loadEn().then(function (en) {
				if (!en) return data;
				var merged = mergeDeep(data, en);
				merged.lang = 'en';
				merged.dir = 'ltr';
				return merged;
			});
		})
		.then(function (data) {
			document.documentElement.lang = data.lang || 'fa';
			document.documentElement.dir = data.dir || 'rtl';
			applySkin(data.skin);
			applySeo(data);
			/* اگر تمی انتخاب شده باشد، رنگ فقط از فایل تم می‌آید؛ site.json تنها برای حالت بدون تم است */
			var themed = !!document.querySelector('link[href*="assets/css/themes/"]');
			if (data.accent && !themed) document.documentElement.style.setProperty('--rc-accent', data.accent);
			if (data.vcard && data.vcard.title && !(data.seo && data.seo.title)) document.title = data.vcard.title + ' — ' + (data.vcard.subtitles[0] || '');

			/* محتوای اختصاصی دمو: هر تم، پرسونای خودش را دارد (data/demos.json) */
			/* در حالت انگلیسی پرسونای فارسی دمو اعمال نمی‌شود */
			if (LANG === 'en') { paint(data); return; }
			applyDemo(data).then(paint).catch(function () { paint(data); });
		})
		.catch(function (err) {
			var pre = LANG === 'en' ? 'Could not load content: ' : 'خطا در بارگذاری محتوا: ';
			el('sections').innerHTML = '<div class="content about"><p>' + esc(pre + err.message) + '</p></div>';
		});
})();
