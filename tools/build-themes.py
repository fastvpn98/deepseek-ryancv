#!/usr/bin/env python3
"""
ساخت تم‌ها از پریست‌های واقعی قالب.

روش: style.css یک‌بار «توکنایز» می‌شود (رنگ‌های سخت‌کد → متغیر CSS) و بعد
هر پریست فقط چند متغیر را مقدار می‌دهد. نتیجه: به‌جای ۲۵ کپی ۲۶۵KB،
۲۵ فایل ۶ خطی + یک استایل پایه.
"""
import json, glob, os, re, sys

ROOT = "/data/work"
SRC = f"{ROOT}/theme-src/unpacked/ryancv"
OUT = f"{ROOT}/deepseek-ryancv/site/v2"

# رنگ‌های پایهٔ قالب که باید توکن شوند
BASE = {
    "accent": ("#78cc6d", "120, 204, 109"),
    "accent2": ("#2eca7f", "46, 202, 127"),
}

FONT_MAP = {
    "Play": "Playfair Display",
    "Plus Jakarta Sans": "Plus Jakarta Sans",
    "Poppins": "Poppins",
    "Outfit": "Outfit",
}

FA_NAMES = {
    "default": "پیش‌فرض", "dataops": "داده‌مدار", "app-developer": "توسعه‌دهندهٔ اپ",
    "product-designer": "طراح محصول", "project-manager": "مدیر پروژه",
    "product-manager": "مدیر محصول", "ml-engineer": "مهندس یادگیری ماشین",
    "game-developer": "توسعه‌دهندهٔ بازی", "sysadmin": "مدیر سیستم",
    "ui-ux-designer": "طراح رابط و تجربه", "cybersecurity": "امنیت سایبری",
    "seo-specialist": "متخصص سئو", "developer": "برنامه‌نویس",
    "business": "مشاور کسب‌وکار", "marketing": "مدیر بازاریابی",
    "digital": "دیجیتال", "digital-2": "دیجیتال ۲", "designer": "طراح",
    "designer-2": "طراح ۲", "writer": "نویسنده", "streamer": "تولیدکنندهٔ محتوا",
    "crypto": "رمزارز", "lawyer": "وکیل", "dark": "تاریک", "cyberpunk": "سایبرپانک",
}

EN_NAMES = {
    "default": "Default", "dataops": "DataOps", "app-developer": "App Developer",
    "product-designer": "Product Designer", "project-manager": "Project Manager",
    "product-manager": "Product Manager", "ml-engineer": "ML Engineer",
    "game-developer": "Game Developer", "sysadmin": "System Engineer",
    "ui-ux-designer": "UI/UX Designer", "cybersecurity": "Cybersecurity",
    "seo-specialist": "SEO Specialist", "developer": "Developer",
    "business": "Business Consultant", "marketing": "Marketing Manager",
    "digital": "Digital", "digital-2": "Digital 2", "designer": "Designer",
    "designer-2": "Designer 2", "writer": "Copywriter", "streamer": "Content Creator",
    "crypto": "Cryptocurrency", "lawyer": "Lawyer", "dark": "Dark", "cyberpunk": "Cyberpunk",
}


def hex_to_rgb(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def tokenize():
    """style.css را یک‌بار به نسخهٔ متغیردار تبدیل می‌کند."""
    css = open(f"{SRC}/style.css", encoding="utf-8").read()
    before = len(css)
    for key, (hexv, rgbv) in BASE.items():
        css = re.sub(re.escape(hexv), f"var(--{key})", css, flags=re.I)
        css = re.sub(r"rgba\(\s*" + re.escape(rgbv) + r"\s*,", f"rgba(var(--{key}-rgb),", css)
    open(f"{OUT}/assets/css/style.css", "w", encoding="utf-8").write(css)
    n_var = css.count("var(--accent")
    print(f"tokenized style.css: {before} -> {len(css)} bytes, {n_var} tokens")
    return n_var


def read_preset(path):
    d = json.load(open(path, encoding="utf-8"))
    rows = d.get("data", [])
    m = {r["option_name"]: r["option_value"] for r in rows
         if not r["option_name"].startswith("_")}
    g = lambda k, dv="": m.get("options_" + k, dv)
    return {
        "accent": (g("theme_color") or "#78cc6d").strip(),
        "bg1": (g("theme_bg_color1") or "#50a3a2").strip(),
        "bg2": (g("theme_bg_color2") or "").strip(),
        "ui": g("theme_ui", "0"),
        "style": g("theme_style", "0"),
        "heading_font": g("heading_font_family", ""),
        "text_font": g("text_font_family", ""),
        "icons": g("icons_type", "0"),
        "layout": g("layout_type", "0"),
    }


def build():
    os.makedirs(f"{OUT}/assets/css/themes", exist_ok=True)
    os.makedirs(f"{OUT}/data", exist_ok=True)
    tokenize()

    themes = []
    for p in sorted(glob.glob(f"{SRC}/inc/acf-options/*.json")):
        slug = os.path.basename(p)[:-5]
        cfg = read_preset(p)
        r, g_, b = hex_to_rgb(cfg["accent"])
        lines = [
            f"/* theme: {slug} — از پریست واقعی قالب */",
            ":root{",
            f"  --accent:{cfg['accent']};",
            f"  --rc-accent:{cfg['accent']};",
            f"  --accent-rgb:{r}, {g_}, {b};",
            f"  --accent2:{cfg['accent']};",
            f"  --accent2-rgb:{r}, {g_}, {b};",
        ]
        if cfg["bg1"] and cfg["bg1"].startswith("#"):
            r2, g2, b2 = hex_to_rgb(cfg["bg1"])
            lines += [f"  --bg-tint:{cfg['bg1']};", f"  --bg-tint-rgb:{r2}, {g2}, {b2};"]
        # رنگ دوم پس‌زمینه: اگر پریست داده باشد همان، وگرنه سایهٔ تیره‌تر رنگ اول
        bg2 = cfg["bg2"] if cfg["bg2"].startswith("#") else None
        if not bg2 and cfg["bg1"].startswith("#"):
            r3, g3, b3 = hex_to_rgb(cfg["bg1"])
            bg2 = "#%02x%02x%02x" % (max(0, r3 - 34), max(0, g3 - 30), max(0, b3 - 26))
        if bg2:
            r4, g4, b4 = hex_to_rgb(bg2)
            lines += [f"  --bg-tint2:{bg2};", f"  --bg-tint2-rgb:{r4}, {g4}, {b4};"]
        lines.append("}")
        # فونت: بعضی پریست‌ها شناسهٔ عددی می‌دهند (ایندکس لیست پنل وردپرس) که
        # در CSS بی‌معنی است؛ فقط نام واقعی اعمال می‌شود. فونت فارسی همیشه
        # Vazirmatn می‌ماند تا متن فارسی سالم بماند.
        def font_stack(v):
            v = "" if v is None else str(v).strip()
            if not v or v.isdigit():
                return None
            return f"'{FONT_MAP.get(v, v)}','Vazirmatn',sans-serif"

        hf = font_stack(cfg["heading_font"])
        tf = font_stack(cfg["text_font"])
        if hf:
            lines.append(f"h1,h2,h3,h4,h5,h6,.title,.heading-font{{font-family:{hf};}}")
        if tf:
            lines.append(f"body{{font-family:{tf};}}")
        open(f"{OUT}/assets/css/themes/{slug}.css", "w", encoding="utf-8").write("\n".join(lines) + "\n")

        themes.append({
            "slug": slug,
            "name": {"fa": FA_NAMES.get(slug, slug), "en": EN_NAMES.get(slug, slug.title())},
            "accent": cfg["accent"],
            "bg": cfg["bg1"],
            "ui": "dark" if cfg["ui"] == "1" else "light",
            "style": cfg["style"],
            "font": FONT_MAP.get(cfg["heading_font"], cfg["heading_font"] or ""),
        })

    json.dump(themes, open(f"{OUT}/data/themes.json", "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
    print(f"themes built: {len(themes)}")
    print(", ".join(f"{t['slug']}:{t['accent']}" for t in themes[:8]), "...")


if __name__ == "__main__":
    build()
