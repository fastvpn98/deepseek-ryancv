#!/usr/bin/env python3
"""فونت‌های گوگل را محلی می‌کند: woff2 دانلود، @font-face محلی، حذف وابستگی به fonts.googleapis.com

چرا: کاربران ایرانی به سرور گوگل دسترسی کند/مسدود دارند و CSS بیرونی، رندر را بلاک می‌کند.
"""
import os
import re
import urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
BASE = "https://fonts.googleapis.com/css2"
OUT = "/data/work/deepseek-ryancv/site/v2/assets/fonts"
CSS_OUT = "/data/work/deepseek-ryancv/site/v2/assets/css/fonts.css"

FAMILIES = [
    ("Vazirmatn", "wght@300;400;500;700", {"arabic", "latin", "latin-ext"}),
    ("Poppins", "wght@300;400;500;600", {"latin", "latin-ext"}),
]


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=45) as r:
        return r.read().decode("utf-8")


def main():
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(os.path.dirname(CSS_OUT), exist_ok=True)
    out_css = ["/* فونت‌های میزبانی‌شدهٔ محلی — ساخته‌شده توسط tools/local-fonts.py */"]
    total_bytes = 0
    count = 0

    for family, spec, keep in FAMILIES:
        url = "%s?family=%s:%s&display=swap" % (BASE, family, spec)
        css = get(url)
        # بلوک‌ها با کامنت زیرمجموعه شروع می‌شوند: /* arabic */
        blocks = re.findall(r"/\*\s*([\w-]+)\s*\*/\s*(@font-face\s*\{[^}]*\})", css)
        if not blocks:
            print("!! هیچ بلوکی برای", family, "پیدا نشد")
            continue
        for subset, block in blocks:
            if subset not in keep:
                continue
            m = re.search(r"url\((https://[^)]+\.woff2)\)", block)
            if not m:
                continue
            src = m.group(1)
            weight = (re.search(r"font-weight:\s*(\d+)", block) or [None, "400"])[1]
            style = (re.search(r"font-style:\s*(\w+)", block) or [None, "normal"])[1]
            name = "%s-%s-%s.woff2" % (family.lower(), weight, subset)
            path = os.path.join(OUT, name)
            if not os.path.exists(path):
                req = urllib.request.Request(src, headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=45) as r:
                    data = r.read()
                open(path, "wb").write(data)
                total_bytes += len(data)
                count += 1
            local = block.replace(src, "../fonts/" + name)
            out_css.append("/* %s %s %s */\n%s" % (family, weight, subset, local))

    open(CSS_OUT, "w", encoding="utf-8").write("\n".join(out_css) + "\n")
    print("woff2 دانلودشده: %d فایل · %d کیلوبایت" % (count, total_bytes // 1024))
    print("css:", CSS_OUT, os.path.getsize(CSS_OUT), "بایت")


if __name__ == "__main__":
    main()
