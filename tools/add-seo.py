import json, collections, io, os
p = "/data/work/deepseek-ryancv/site/v2/data/site.json"
d = json.load(open(p, encoding="utf-8"), object_pairs_hook=collections.OrderedDict)

out = collections.OrderedDict()
for k, v in d.items():
    out[k] = v
    if k == "dir":
        out["skin"] = d.get("skin", "light")
        out["seo"] = collections.OrderedDict([
            ("title", "آرش نیک‌پور — طراح محصول و توسعه‌دهندهٔ فرانت‌اند"),
            ("description", "رزومهٔ حرفه‌ای آرش نیک‌پور: طراحی محصول، توسعهٔ فرانت‌اند و نمونه‌کارهای واقعی. تجربه، مهارت‌ها و راه‌های تماس."),
            ("image", "assets/img/man5_big.jpeg"),
            ("url", "https://deepseek-ryancv.javad98pn.workers.dev/v2/"),
            ("index", True),
        ])
if "skin" not in out:
    out["skin"] = "light"
if "seo" not in out:
    out["seo"] = collections.OrderedDict([("index", True)])

json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("keys:", list(out.keys())[:12])
print("size:", os.path.getsize(p))
