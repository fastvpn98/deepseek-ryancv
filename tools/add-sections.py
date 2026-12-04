import json, io

P = '/data/work/deepseek-ryancv/site/v2/data/site.json'
d = json.load(open(P, encoding='utf-8'))

blog = {
    "type": "blog",
    "id": "blog",
    "title": "بلاگ",
    "cols": 6,
    "items": [
        {
            "title": "چطور یک سیستم طراحی را از صفر بسازیم",
            "slug": "design-system",
            "date": "۱۲ آذر ۱۴۰۴",
            "category": "طراحی",
            "excerpt": "یک سیستم طراحی خوب از رنگ و فونت شروع نمی‌شود؛ از تصمیم‌هایی شروع می‌شود که نمی‌خواهی دوباره بگیری.",
            "image": "assets/img/blog1.jpeg",
            "url": "#post-design-system"
        },
        {
            "title": "سرعت سایت: چیزی که کاربر حس می‌کند",
            "slug": "performance",
            "date": "۴ آذر ۱۴۰۴",
            "category": "توسعه",
            "excerpt": "کاربر عدد Lighthouse را نمی‌بیند؛ فقط می‌بیند بعد از کلیک، صفحه آمد یا نیامد.",
            "image": "assets/img/blog2.jpeg",
            "url": "#post-performance"
        },
        {
            "title": "تایپوگرافی فارسی در رابط کاربری",
            "slug": "typography",
            "date": "۲۱ آبان ۱۴۰۴",
            "category": "تایپوگرافی",
            "excerpt": "فاصلهٔ خط، ارتفاع اعداد و کشیدگی حروف فارسی، سه چیزی که طراحی لاتین هیچ‌وقت به تو نمی‌گوید.",
            "image": "assets/img/blog3.jpeg",
            "url": "#post-typography"
        }
    ],
    "more": {"text": "همهٔ نوشته‌ها", "url": "#blog"}
}

products = {
    "type": "products",
    "id": "products",
    "title": "محصولات",
    "columns": 2,
    "items": [
        {"name": "تی‌شرت RyanCV", "price": "۱۸۹٬۰۰۰ تومان", "image": "assets/img/t-shirt-with-logo-1-300x300.jpg", "url": "#product-tshirt", "cta": "افزودن به سبد"},
        {"name": "پولوشرت RyanCV", "price": "۲۴۹٬۰۰۰ تومان", "image": "assets/img/polo-2-300x300.jpg", "url": "#product-polo", "cta": "افزودن به سبد"},
        {"name": "کلاه بافت RyanCV", "price": "۱۴۹٬۰۰۰ تومان", "image": "assets/img/beanie-with-logo-1-300x300.jpg", "url": "#product-beanie", "cta": "افزودن به سبد"},
        {"name": "هودی زیپ‌دار RyanCV", "price": "۴۲۹٬۰۰۰ تومان", "image": "assets/img/hoodie-with-zipper-2-300x300.jpg", "url": "#product-hoodie", "cta": "افزودن به سبد"}
    ],
    "more": {"text": "همهٔ محصولات", "url": "#products"}
}

secs = [s for s in d['sections'] if s.get('id') not in ('blog', 'products')]
out = []
for s in secs:
    out.append(s)
    if s.get('id') == 'works':
        out.append(blog)
out.append(products)
d['sections'] = out

json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent='\t')
print('sections:', [s['id'] for s in d['sections']])
