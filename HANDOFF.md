# HANDOFF — deepseek-ryancv (بستهٔ انتقال به چت جدید)

> این فایل را در چت جدید بچسبان. کلید ادامه، همین فایل + `STATE.md` است.
> تاریخ: ۲۰۲۶-۱۲-۰۴ · ۱۶:۵۴ به وقت ایران

## ۱) جمله‌ای که در چت جدید باید بگویی

```
ادامه بده از /data/work/deepseek-ryancv — اول STATE.md و HANDOFF.md را بخوان، بعد F3 (اتصال پنل به موتور v2) را شروع کن.
```

## ۲) چه چیزی ساخته و زنده است

| مورد | مسیر / مقدار | وضعیت |
|---|---|---|
| پوشهٔ کار | `/data/work/deepseek-ryancv` | — |
| سورس قالب (بازشده) | `/data/work/theme-src/unpacked/ryancv` | دست‌نخورده |
| ریپو | `fastvpn98/deepseek-ryancv` | — |
| ورکر | `deepseek-ryancv` | زنده |
| آدرس | https://deepseek-ryancv.javad98pn.workers.dev | ۲۰۰ |
| موتور جدید | `/v2/` | زنده |
| گالری تم‌ها | `/v2/themes/` | زنده |
| سایت قدیمی | `/` و `/rtl/` | دست‌نخورده |

## ۳) معماری v2 (مهم — این را عوض نکن)

```
site/v2/
├── index.html                  پوستهٔ خالی؛ همه‌چیز با JS رندر می‌شود
├── data/site.json              محتوای فارسی (جدا از قالب)
├── data/themes.json            فهرست ۲۵ تم + پالت هر کدام
├── themes/index.html           گالری انتخاب تم
└── assets/
    ├── css/style.css           ★ style.css واقعی قالب، توکنایزشده (۲۶۶KB)
    ├── css/rtl.css             ★ rtl.css واقعی قالب (۳۸KB)
    ├── css/extra.css           لایهٔ ما: فونت فارسی، اسکرول، دسترس‌پذیری
    ├── css/themes/*.css        ۲۵ فایل ۶–۱۰ خطی (فقط متغیرهای رنگ)
    ├── css/rail.css            ریل ناوبری
    ├── js/render.js            رندرکنندهٔ ماژول‌ها
    ├── webfonts/               ۱۹ فونت FontAwesome + Ionicons
    └── css/assets/             مسیر دارایی‌هایی که style.css صدا می‌زند (pat.svg، quote.svg…)
```

**قاعدهٔ طلایی رنگ:** فقط یک منبع رنگ وجود دارد: `--accent` (و `--accent-rgb`, `--accent2`, `--bg-tint`, `--bg-tint2`). هیچ‌جای دیگری رنگ هاردکد نشود. تم‌ها فقط همین متغیرها را در `:root` ست می‌کنند.

## ۴) توکنایز کردن style.css (چرا و چطور)

`style.css` اصلی ۱۰۳ بار `#78cc6d` و ۱۰۳ بار `#2eca7f` داشت (به‌صورت hex و rgba). با `tools/build-themes.py` به متغیر تبدیل شد. اگر `style.css` را از سورس دوباره کپی کردی، **باید دوباره توکنایز شود** وگرنه تم‌ها کار نمی‌کنند:

```bash
cd /data/work/deepseek-ryancv && python3 tools/build-themes.py
```

خروجی: `style.css` توکنایز + `themes/*.css` بازسازی‌شده + `data/themes.json`.

## ۵) تم‌ها — واقعیت داده

| یافته | مقدار |
|---|---|
| پریست‌ها | ۲۵ فایل در `inc/acf-options/*.json` |
| کلید رنگ اصلی | `options_theme_color` |
| کلید رنگ پس‌زمینه | `options_theme_bg` (=`flat` در همه) |
| کلید پس‌زمینهٔ صفحه | `_options_theme_bg_color` = همه `#50a3a2` |
| نتیجه | تنها تفاوت واقعی تم‌ها **رنگ اکسنت** است؛ چند پریست تیره/خاکستری‌اند |

## ۶) سه باگی که حل شد (تکرار نکن)

1. **آیکون‌های شبکهٔ اجتماعی خالی** → مسیر `webfonts/` در CSS قالب گم بود؛ کپی شد.
2. **دکمه‌های پایین کارت دیده نمی‌شدند** → کلاس واقعی `.lnks`/`.lnk` است نه `.profile-buttons`.
3. **تم اعمال نمی‌شد** → `render.js` با `style.setProperty('--rc-accent', data.accent)` همه‌چیز را بازنویسی می‌کرد. حالا فقط وقتی تمی انتخاب نشده باشد اعمال می‌شود.

## ۷) کارهای مانده — به ترتیب

| # | کار | جزئیات | تخمین |
|---|---|---|---|
| F1-ب | حذف `.profile` مرده از DOM | بلوک مخفی از رندر اولیهٔ هدر | ۱۰ دقیقه |
| F2-ب | ذخیرهٔ تم انتخابی در `localStorage` | `?theme=` کار می‌کند، ولی با رفرش می‌پرد | ۲۰ دقیقه |
| F2-ج | گالری تم: پیش‌نمایش زنده | الان فقط لینک است | ۳۰ دقیقه |
| F3 | **اتصال پنل به موتور v2** | پنل فعلی `/panel` روی موتور قدیم است؛ باید `data/site.json` را ویرایش کند و `/v2/` را rerender | ۲–۳ روز |
| F4 | ذخیرهٔ سمت سرور | D1 + R2 یا KV | ۲ روز |
| F5 | صفحات بلاگ/محصولات | ماژول‌های `blog.php`, `products.php` پورت نشده‌اند | ۱ روز |
| F6 | دروازه‌های کیفیت | axe، Lighthouse، رگرسیون بصری | ۲ روز |

## ۸) دستورهای سریع

```bash
cd /data/work/deepseek-ryancv
npx wrangler deploy                    # دیپلوی
python3 tools/build-themes.py          # بازسازی تم‌ها
git add -A && git commit -m "..." && git tag v1.4 && git push && git push --tags
curl -s -o /dev/null -w "%{http_code}" https://deepseek-ryancv.javad98pn.workers.dev/v2/
```

توکن کلادفلر: از Vault با `request_credential` (label: Cloudflare API token) گرفته می‌شود و در فایل خصوصی می‌نشیند.

## ۹) تصمیم‌های ثابت (برنگرد)

- محتوا همیشه در JSON، هرگز داخل HTML.
- CSS/فونت/JS با `cp` کپی می‌شود، نوشته نمی‌شود.
- مارک‌آپ از `modules/*.php` پورت می‌شود، از دمو حدس زده نمی‌شود.
- نسخه = تگ گیت (`v1.1 … v1.100` بعد `v2.1`).
- هیچ فایلی بیش از ۲۰۰ خط در یک نوبت خوانده نمی‌شود.
- تنها منبع رنگ: `--accent`. هیچ رنگ هاردکد.
