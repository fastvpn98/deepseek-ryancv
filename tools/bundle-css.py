#!/usr/bin/env python3
"""ساخت bundle-index.css از فایل‌های CSS قالب + لایه‌های خودمان.

چرا: ۱۰ درخواست CSS به ۱ می‌رسد و FCP جلو می‌آید. ترتیب مهم است:
اول فونت‌ها و آیکون‌ها، بعد style.css قالب، بعد rtl و لایه‌های ما.
اجرا: python3 tools/bundle-css.py
"""
import os

CSS = "site/v2/assets/css"
ORDER = [
    "fonts.css",        # فونت‌های محلی (Vazirmatn/Poppins)
    "fontawesome-5.css",
    "ionicons.css",
    "animate.css",
    "style.css",        # استایل اصلی قالب (توکنایزشده)
    # rtl.css عمداً اینجا نیست: فقط در حالت فارسی و به‌صورت شرطی بارگذاری می‌شود
    "extra.css",        # لایهٔ ما: فونت فارسی، اسکرول، کاروسل
    "wc-custom.css",    # محصولات ووکامرس
    "rail.css",         # ریل ناوبری
    "cart.css",         # سبد خرید
]


def main():
    parts = [
        "/* RyanCV v2 bundle — ساخته‌شده با tools/bundle-css.py؛ دستی ویرایش نکنید */\n"
    ]
    total = 0
    for name in ORDER:
        path = os.path.join(CSS, name)
        if not os.path.exists(path):
            print(f"skip (missing): {name}")
            continue
        with open(path, encoding="utf-8") as f:
            body = f.read()
        parts.append(f"\n/* ===== {name} ===== */\n{body}\n")
        total += len(body)
        print(f"  {name:22s} {len(body)/1024:7.1f} KB")
    out = os.path.join(CSS, "bundle-index.css")
    with open(out, "w", encoding="utf-8") as f:
        f.write("".join(parts))
    size = os.path.getsize(out)
    print(f"\nbundle-index.css = {size/1024:.1f} KB از {len(ORDER)} فایل")


if __name__ == "__main__":
    main()
