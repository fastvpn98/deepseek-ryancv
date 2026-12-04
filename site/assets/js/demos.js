/* RyanCV rebuild — 23 demos (sample personas, same structure as the original theme) */
window.DEMOS = [
  {
    id: "default", fa: "پیش‌فرض", en: "Default", roleFa: "طراح محصول و توسعه‌دهنده", roleEn: "Product Designer & Developer",
    nameFa: "آرش نیک‌پور", nameEn: "Arash Nikpour", initials: "AN", accent: "#78cc6d", skin: "dark",
    bioFa: "طراح محصول و توسعه‌دهندهٔ فرانت‌اند با تمرکز روی تجربهٔ کاربری؛ از وایرفریم تا انتشار.",
    bioEn: "Product designer and front-end developer focused on UX, from wireframe to release.",
    skills: ["Figma:95", "UI/UX:92", "HTML/CSS:90", "JavaScript:88", "React:82", "Node.js:74", "Motion:70", "Git:85"],
    works: [["داشبورد تحلیل فروش", "Sales Analytics Dashboard", "web"], ["اپلیکیشن بانکداری همراه", "Mobile Banking App", "mobile"], ["سیستم طراحی آرکا", "Arka Design System", "ui"], ["فروشگاه آنلاین نوا", "Nova Online Store", "web"]]
  },
  {
    id: "dataops", fa: "داده و عملیات", en: "DataOps", roleFa: "مهندس DataOps", roleEn: "DataOps Engineer",
    nameFa: "سارا کاویانی", nameEn: "Sara Kaviani", initials: "SK", accent: "#4aa8ff", skin: "dark",
    bioFa: "مهندس داده با تمرکز روی خطوط لولهٔ داده، کیفیت داده و اتوماسیون استقرار.",
    bioEn: "Data engineer focused on pipelines, data quality and deployment automation.",
    skills: ["Airflow:94", "Python:92", "dbt:88", "SQL:90", "Docker:82", "Kubernetes:76", "Terraform:72", "Spark:78"],
    works: [["خط لولهٔ دادهٔ لحظه‌ای", "Realtime Data Pipeline", "data"], ["پلتفرم کیفیت داده", "Data Quality Platform", "data"], ["داشبورد KPI", "KPI Dashboard", "ui"], ["اتوماسیون استقرار", "Deploy Automation", "devops"]]
  },
  {
    id: "app-developer", fa: "توسعه‌دهندهٔ اپ", en: "App Developer", roleFa: "توسعه‌دهندهٔ موبایل", roleEn: "Mobile App Developer",
    nameFa: "مهدی رستگار", nameEn: "Mehdi Rastegar", initials: "MR", accent: "#a970ff", skin: "dark",
    bioFa: "توسعه‌دهندهٔ اپلیکیشن‌های iOS و اندروید با تجربهٔ انتشار بیش از ۲۰ اپ.",
    bioEn: "iOS and Android developer with 20+ shipped apps.",
    skills: ["Flutter:92", "Dart:90", "Swift:80", "Kotlin:84", "REST:88", "Firebase:82", "CI/CD:74", "UI:86"],
    works: [["اپ سلامت و تناسب", "Fitness & Health App", "mobile"], ["اپ سفارش غذا", "Food Ordering App", "mobile"], ["پنل مدیریت اپ", "App Admin Panel", "web"], ["اپ کیف پول", "Wallet App", "mobile"]]
  },
  {
    id: "product-designer", fa: "طراح محصول", en: "Product Designer", roleFa: "طراح محصول", roleEn: "Product Designer",
    nameFa: "نگار موسوی", nameEn: "Negar Mousavi", initials: "NM", accent: "#ff7a59", skin: "light",
    bioFa: "طراح محصول با رویکرد پژوهش‌محور؛ طراحی جریان‌ها، پروتوتایپ و آزمون با کاربر.",
    bioEn: "Research-driven product designer: flows, prototypes and user testing.",
    skills: ["Figma:96", "Prototyping:92", "User Research:88", "Design System:90", "Accessibility:82", "Illustration:76", "Motion:70", "HTML/CSS:65"],
    works: [["بازطراحی اپ سفر", "Travel App Redesign", "ui"], ["سیستم طراحی موج", "Moj Design System", "ui"], ["پژوهش کاربران B2B", "B2B User Research", "ux"], ["پروتوتایپ فروشگاه", "Store Prototype", "ux"]]
  },
  {
    id: "project-manager", fa: "مدیر پروژه", en: "Project Manager", roleFa: "مدیر پروژه", roleEn: "Project Manager",
    nameFa: "بابک شریفی", nameEn: "Babak Sharifi", initials: "BS", accent: "#ffc044", skin: "dark",
    bioFa: "مدیر پروژه با تجربهٔ رهبری تیم‌های چابک و تحویل بیش از ۴۰ پروژهٔ نرم‌افزاری.",
    bioEn: "Project manager leading agile teams and delivering 40+ software projects.",
    skills: ["Agile/Scrum:94", "Jira:90", "Roadmapping:88", "Risk:82", "Stakeholder:86", "Budgeting:76", "Reporting:84", "Leadership:88"],
    works: [["مهاجرت پلتفرم ابری", "Cloud Platform Migration", "pm"], ["راه‌اندازی تیم محصول", "Product Team Setup", "pm"], ["داشبورد مدیریت", "Management Dashboard", "web"], ["برنامهٔ عرضهٔ نسخه", "Release Program", "pm"]]
  },
  {
    id: "product-manager", fa: "مدیر محصول", en: "Product Manager", roleFa: "مدیر محصول", roleEn: "Product Manager",
    nameFa: "الهام صادقی", nameEn: "Elham Sadeghi", initials: "ES", accent: "#2ed3a8", skin: "dark",
    bioFa: "مدیر محصول با تمرکز روی کشف نیاز، تعریف متریک و رشد پایدار محصول.",
    bioEn: "Product manager focused on discovery, metrics and sustainable growth.",
    skills: ["Discovery:92", "Analytics:88", "A/B Testing:84", "Roadmap:90", "SQL:70", "Figma:72", "Growth:86", "Communication:90"],
    works: [["رشد فعال‌سازی ۳۰٪", "Activation Growth 30%", "pm"], ["کشف محصول B2C", "B2C Discovery", "pm"], ["داشبورد متریک", "Metrics Dashboard", "ui"], ["برنامهٔ اشتراک", "Subscription Program", "pm"]]
  },
  {
    id: "ml-engineer", fa: "مهندس یادگیری ماشین", en: "ML Engineer", roleFa: "مهندس یادگیری ماشین", roleEn: "Machine Learning Engineer",
    nameFa: "کاوه امیری", nameEn: "Kaveh Amiri", initials: "KA", accent: "#ff5f8f", skin: "dark",
    bioFa: "مهندس یادگیری ماشین؛ از داده تا استقرار مدل در محیط تولید.",
    bioEn: "ML engineer taking models from data to production.",
    skills: ["Python:95", "PyTorch:90", "MLOps:84", "NLP:88", "Computer Vision:80", "MLflow:76", "Docker:78", "SQL:82"],
    works: [["موتور پیشنهاددهنده", "Recommendation Engine", "ai"], ["تشخیص تصویر صنعتی", "Industrial Vision", "ai"], ["دستیار متنی فارسی", "Persian Text Assistant", "ai"], ["داشبورد مدل‌ها", "Model Dashboard", "ui"]]
  },
  {
    id: "game-developer", fa: "توسعه‌دهندهٔ بازی", en: "Game Developer", roleFa: "توسعه‌دهندهٔ بازی", roleEn: "Game Developer",
    nameFa: "سینا فراهانی", nameEn: "Sina Farahani", initials: "SF", accent: "#8b5cf6", skin: "dark",
    bioFa: "توسعه‌دهندهٔ بازی با تجربهٔ یونیتی و طراحی مکانیک‌های اعتیادآور.",
    bioEn: "Game developer with Unity experience and a feel for engaging mechanics.",
    skills: ["Unity:94", "C#:92", "Game Design:88", "Shader:74", "3D:80", "Blender:72", "Multiplayer:78", "Optimization:84"],
    works: [["بازی پلتفرمر موبایل", "Mobile Platformer", "game"], ["شبیه‌ساز مدیریت شهر", "City Builder", "game"], ["سیستم مولتی‌پلیر", "Multiplayer System", "game"], ["منوی بازی", "Game UI Kit", "ui"]]
  },
  {
    id: "system-engineer", fa: "مهندس سیستم", en: "System Engineer", roleFa: "مهندس سیستم و شبکه", roleEn: "System & Network Engineer",
    nameFa: "حسین کریمی", nameEn: "Hossein Karimi", initials: "HK", accent: "#00b8d9", skin: "dark",
    bioFa: "مهندس زیرساخت با تمرکز روی پایداری، مانیتورینگ و امنیت شبکه.",
    bioEn: "Infrastructure engineer focused on reliability, monitoring and network security.",
    skills: ["Linux:95", "Networking:92", "Ansible:86", "Prometheus:84", "Bash:88", "Security:80", "Virtualization:82", "AWS:76"],
    works: [["بازطراحی شبکهٔ اداری", "Office Network Redesign", "infra"], ["مانیتورینگ ۲۰۰ سرور", "200-Server Monitoring", "infra"], ["اتوماسیون پیکربندی", "Config Automation", "devops"], ["پنل وضعیت سرویس", "Service Status Panel", "ui"]]
  },
  {
    id: "uiux", fa: "طراح رابط و تجربه", en: "UI/UX Designer", roleFa: "طراح رابط و تجربهٔ کاربری", roleEn: "UI/UX Designer",
    nameFa: "مریم آذری", nameEn: "Maryam Azari", initials: "MA", accent: "#f472b6", skin: "light",
    bioFa: "طراح رابط کاربری با وسواس روی تایپوگرافی، فاصله‌ها و دسترس‌پذیری.",
    bioEn: "UI designer obsessed with typography, spacing and accessibility.",
    skills: ["Figma:96", "Typography:92", "Accessibility:88", "Design System:90", "Prototyping:86", "Illustration:78", "Webflow:70", "HTML/CSS:72"],
    works: [["اپلیکیشن سلامت", "Health App", "ui"], ["وب‌سایت شرکت", "Corporate Website", "web"], ["کیت رابط فارسی", "Persian UI Kit", "ui"], ["بازطراحی فرم ثبت‌نام", "Signup Redesign", "ux"]]
  },
  {
    id: "cybersecurity", fa: "امنیت سایبری", en: "Cybersecurity", roleFa: "متخصص امنیت سایبری", roleEn: "Cybersecurity Specialist",
    nameFa: "رضا تهرانی", nameEn: "Reza Tehrani", initials: "RT", accent: "#22c55e", skin: "dark",
    bioFa: "متخصص امنیت با تجربهٔ تست نفوذ، پاسخ به رخداد و سخت‌سازی زیرساخت.",
    bioEn: "Security specialist with pentest, incident response and hardening experience.",
    skills: ["Pentesting:94", "SIEM:86", "Network Security:90", "Python:82", "Forensics:78", "ISO 27001:74", "Cloud Security:80", "Linux:88"],
    works: [["تست نفوذ فروشگاه", "E-commerce Pentest", "security"], ["مرکز عملیات امنیت", "SOC Setup", "security"], ["سخت‌سازی زیرساخت", "Infra Hardening", "security"], ["داشبورد رخدادها", "Incident Dashboard", "ui"]]
  },
  {
    id: "seo", fa: "متخصص سئو", en: "SEO Specialist", roleFa: "متخصص سئو", roleEn: "SEO Specialist",
    nameFa: "پویا نادری", nameEn: "Pouya Naderi", initials: "PN", accent: "#f59e0b", skin: "light",
    bioFa: "متخصص سئو با تمرکز روی سئوی فنی، محتوا و رشد ارگانیک پایدار.",
    bioEn: "SEO specialist focused on technical SEO, content and durable organic growth.",
    skills: ["Technical SEO:94", "Content:88", "Analytics:90", "Link Building:80", "Schema:86", "CWV:84", "Keyword:88", "Reporting:82"],
    works: [["رشد ارگانیک ۱۸۰٪", "180% Organic Growth", "seo"], ["سئوی فنی فروشگاه", "Store Technical SEO", "seo"], ["استراتژی محتوا", "Content Strategy", "seo"], ["داشبورد سئو", "SEO Dashboard", "ui"]]
  },
  {
    id: "developer", fa: "توسعه‌دهنده", en: "Developer", roleFa: "توسعه‌دهندهٔ فول‌استک", roleEn: "Full-stack Developer",
    nameFa: "امیر قاسمی", nameEn: "Amir Ghasemi", initials: "AG", accent: "#3b82f6", skin: "dark",
    bioFa: "توسعه‌دهندهٔ فول‌استک با تمرکز روی TypeScript، API و معماری تمیز.",
    bioEn: "Full-stack developer focused on TypeScript, APIs and clean architecture.",
    skills: ["TypeScript:94", "Node.js:90", "React:92", "PostgreSQL:86", "GraphQL:80", "Docker:82", "Testing:84", "AWS:74"],
    works: [["پلتفرم SaaS چندمستأجری", "Multi-tenant SaaS", "web"], ["API پرداخت", "Payments API", "backend"], ["پنل ادمین", "Admin Panel", "web"], ["کتابخانهٔ کامپوننت", "Component Library", "ui"]]
  },
  {
    id: "business", fa: "مشاور کسب‌وکار", en: "Business Consultant", roleFa: "مشاور کسب‌وکار", roleEn: "Business Consultant",
    nameFa: "شیرین ملکی", nameEn: "Shirin Maleki", initials: "SM", accent: "#0ea5e9", skin: "light",
    bioFa: "مشاور کسب‌وکار با تجربهٔ مدل‌سازی مالی و بازطراحی فرایندها.",
    bioEn: "Business consultant with financial modelling and process redesign experience.",
    skills: ["Strategy:92", "Financial Modeling:88", "Process Design:86", "Market Research:84", "Excel:90", "Presentation:88", "OKR:80", "Analytics:78"],
    works: [["مدل مالی استارتاپ", "Startup Financial Model", "consulting"], ["بازطراحی فرایند فروش", "Sales Process Redesign", "consulting"], ["پژوهش بازار", "Market Research", "consulting"], ["داشبورد مدیریتی", "Executive Dashboard", "ui"]]
  },
  {
    id: "marketing", fa: "مدیر بازاریابی", en: "Marketing Manager", roleFa: "مدیر بازاریابی", roleEn: "Marketing Manager",
    nameFa: "نیما بهرامی", nameEn: "Nima Bahrami", initials: "NB", accent: "#ef4444", skin: "dark",
    bioFa: "مدیر بازاریابی با تمرکز روی رشد، کمپین‌های عملکردی و برندسازی.",
    bioEn: "Marketing manager focused on growth, performance campaigns and brand.",
    skills: ["Growth:92", "Paid Ads:88", "Content:86", "CRM:82", "Analytics:88", "Branding:84", "Email:80", "Copywriting:78"],
    works: [["کمپین رشد ۳ برابر", "3x Growth Campaign", "marketing"], ["لانچ برند جدید", "Brand Launch", "marketing"], ["اتوماسیون ایمیل", "Email Automation", "marketing"], ["داشبورد کمپین", "Campaign Dashboard", "ui"]]
  },
  {
    id: "digital", fa: "دیجیتال", en: "Digital", roleFa: "استراتژیست دیجیتال", roleEn: "Digital Strategist",
    nameFa: "لیلا حسینی", nameEn: "Leila Hosseini", initials: "LH", accent: "#06b6d4", skin: "dark",
    bioFa: "استراتژیست دیجیتال؛ اتصال محصول، محتوا و داده برای رشد.",
    bioEn: "Digital strategist connecting product, content and data for growth.",
    skills: ["Strategy:90", "Analytics:88", "SEO:84", "Automation:82", "Content:86", "CRO:80", "Tools:88", "Reporting:84"],
    works: [["نقشهٔ راه دیجیتال", "Digital Roadmap", "strategy"], ["بهینه‌سازی نرخ تبدیل", "CRO Program", "strategy"], ["اکوسیستم محتوا", "Content Ecosystem", "strategy"], ["داشبورد رشد", "Growth Dashboard", "ui"]]
  },
  {
    id: "classic", fa: "کلاسیک", en: "Classic", roleFa: "طراح گرافیک", roleEn: "Graphic Designer",
    nameFa: "فرزاد علوی", nameEn: "Farzad Alavi", initials: "FA", accent: "#c9a227", skin: "light",
    bioFa: "طراح گرافیک با تمرکز روی هویت بصری، تایپوگرافی و چاپ.",
    bioEn: "Graphic designer focused on visual identity, typography and print.",
    skills: ["Illustrator:94", "Photoshop:92", "Typography:90", "Branding:88", "InDesign:84", "Print:86", "Figma:76", "Photography:70"],
    works: [["هویت بصری کافه", "Cafe Brand Identity", "brand"], ["جلد کتاب", "Book Cover Series", "print"], ["پوستر نمایشگاه", "Exhibition Posters", "print"], ["بستهٔ برند", "Brand Kit", "brand"]]
  },
  {
    id: "designer", fa: "طراح", en: "Designer", roleFa: "طراح رابط کاربری", roleEn: "Interface Designer",
    nameFa: "سحر رحیمی", nameEn: "Sahar Rahimi", initials: "SR", accent: "#a855f7", skin: "dark",
    bioFa: "طراح رابط با تمرکز روی سیستم‌های طراحی و همکاری نزدیک با تیم مهندسی.",
    bioEn: "Interface designer focused on design systems and close collaboration with engineering.",
    skills: ["Figma:96", "Design System:92", "Components:90", "Prototyping:86", "Accessibility:84", "Handoff:88", "Motion:74", "CSS:70"],
    works: [["کیت رابط موبایل", "Mobile UI Kit", "ui"], ["سیستم طراحی", "Design System", "ui"], ["داشبورد تحلیل", "Analytics Dashboard", "web"], ["اپ رزرو", "Booking App", "mobile"]]
  },
  {
    id: "copywriter", fa: "کپی‌رایتر", en: "Copywriter", roleFa: "کپی‌رایتر و تولیدکنندهٔ محتوا", roleEn: "Copywriter & Content Writer",
    nameFa: "بهنام یوسفی", nameEn: "Behnam Yousefi", initials: "BY", accent: "#eab308", skin: "light",
    bioFa: "نویسندهٔ محتوای محصول و کمپین؛ جمله‌هایی که کار می‌کنند.",
    bioEn: "Product and campaign copywriter — sentences that do the job.",
    skills: ["Copywriting:95", "Content Strategy:88", "SEO Writing:86", "Editing:90", "Storytelling:84", "UX Writing:82", "Research:78", "Brand Voice:86"],
    works: [["بازنویسی صفحهٔ محصول", "Product Page Rewrite", "content"], ["کمپین ایمیل", "Email Campaign", "content"], ["راهنمای برند", "Brand Voice Guide", "content"], ["مجلهٔ آنلاین", "Online Magazine", "content"]]
  },
  {
    id: "creator", fa: "تولیدکنندهٔ محتوا", en: "Content Creator", roleFa: "تولیدکنندهٔ محتوای ویدیویی", roleEn: "Video Content Creator",
    nameFa: "کیان مرادی", nameEn: "Kian Moradi", initials: "KM", accent: "#f43f5e", skin: "dark",
    bioFa: "سازندهٔ محتوای ویدیویی؛ ایده، فیلم‌برداری، تدوین و رشد کانال.",
    bioEn: "Video creator: ideation, shooting, editing and channel growth.",
    skills: ["Premiere:92", "After Effects:84", "Storytelling:88", "Camera:86", "Color:78", "Sound:74", "YouTube SEO:82", "Thumbnails:80"],
    works: [["سری آموزشی ویدیویی", "Video Course Series", "video"], ["تیزر محصول", "Product Teaser", "video"], ["مستند کوتاه", "Short Documentary", "video"], ["کانال یوتیوب", "YouTube Channel", "video"]]
  },
  {
    id: "crypto", fa: "ارز دیجیتال", en: "Cryptocurrency", roleFa: "تحلیل‌گر و توسعه‌دهندهٔ بلاک‌چین", roleEn: "Blockchain Developer & Analyst",
    nameFa: "آیدین شکوهی", nameEn: "Aydin Shokouhi", initials: "AS", accent: "#f7931a", skin: "dark",
    bioFa: "توسعه‌دهندهٔ قرارداد هوشمند و تحلیل‌گر بازار با تمرکز روی امنیت.",
    bioEn: "Smart-contract developer and market analyst with a security focus.",
    skills: ["Solidity:92", "Web3:90", "Security Audit:84", "DeFi:86", "Python:80", "On-chain:82", "Trading:76", "React:74"],
    works: [["قرارداد استیکینگ", "Staking Contract", "blockchain"], ["داشبورد آن‌چین", "On-chain Dashboard", "ui"], ["کیف پول غیرمتمرکز", "Non-custodial Wallet", "blockchain"], ["گزارش تحلیل بازار", "Market Analysis Report", "crypto"]]
  },
  {
    id: "lawyer", fa: "وکیل", en: "Lawyer", roleFa: "وکیل دادگستری", roleEn: "Attorney at Law",
    nameFa: "پروین اکبری", nameEn: "Parvin Akbari", initials: "PA", accent: "#64748b", skin: "light",
    bioFa: "وکیل با تمرکز روی حقوق قراردادها، شرکت‌ها و حل اختلاف.",
    bioEn: "Attorney focused on contracts, corporate law and dispute resolution.",
    skills: ["Contracts:94", "Corporate Law:90", "Negotiation:88", "Legal Writing:92", "Compliance:84", "Litigation:82", "Research:86", "Advisory:88"],
    works: [["بازبینی قراردادها", "Contract Review", "legal"], ["ادغام دو شرکت", "Company Merger", "legal"], ["حل اختلاف تجاری", "Commercial Dispute", "legal"], ["پایگاه دانش حقوقی", "Legal Knowledge Base", "legal"]]
  },
  {
    id: "rtl", fa: "فارسی (راست‌به‌چپ)", en: "RTL Demo", roleFa: "طراح رابط فارسی", roleEn: "Persian UI Designer",
    nameFa: "زهرا امینی", nameEn: "Zahra Amini", initials: "ZA", accent: "#14b8a6", skin: "dark",
    bioFa: "دموی راست‌به‌چپ با فونت فارسی، اعداد فارسی و چیدمان آینه‌ای کامل.",
    bioEn: "Full RTL demo with Persian typography, Persian numerals and mirrored layout.",
    skills: ["RTL Layout:95", "Persian Type:92", "Figma:90", "Design System:86", "Localization:88", "HTML/CSS:80", "Accessibility:82", "Motion:74"],
    works: [["پنل مدیریت فارسی", "Persian Admin Panel", "ui"], ["اپلیکیشن بانکی", "Banking App", "mobile"], ["سایت خبری", "News Website", "web"], ["کیت فارسی", "Persian Kit", "ui"]]
  }
];

/* shared content used by every demo */
window.BASE = {
  stats: [[12, "years"], [86, "projects"], [54, "clients"], [9, "awards"]],
  experience: [
    { period: ["۱۳۹۹ — اکنون", "2020 — Present"], title: ["سرپرست تیم محصول", "Lead Product Team"], where: ["استودیو نوا", "Nova Studio"], text: ["رهبری تیم ۸ نفره، تعریف نقشهٔ راه و تحویل ۱۴ محصول دیجیتال.", "Led an 8-person team, defined roadmaps and shipped 14 digital products."] },
    { period: ["۱۳۹۶ — ۱۳۹۹", "2017 — 2020"], title: ["طراح و توسعه‌دهندهٔ ارشد", "Senior Designer & Developer"], where: ["شرکت آرکا", "Arka Inc."], text: ["ساخت سیستم طراحی و بازطراحی سه محصول اصلی شرکت.", "Built the design system and redesigned three core products."] },
    { period: ["۱۳۹۴ — ۱۳۹۶", "2015 — 2017"], title: ["طراح محصول", "Product Designer"], where: ["استارتاپ موج", "Moj Startup"], text: ["طراحی اولین نسخهٔ محصول و اجرای پژوهش کاربران.", "Designed the first product version and ran user research."] }
  ],
  education: [
    { period: ["۱۳۹۲ — ۱۳۹۴", "2013 — 2015"], title: ["کارشناسی ارشد طراحی تعاملی", "MA, Interaction Design"], where: ["دانشگاه تهران", "University of Tehran"], text: ["پایان‌نامه: طراحی تجربهٔ کاربری برای خدمات عمومی.", "Thesis: UX for public services."] },
    { period: ["۱۳۸۸ — ۱۳۹۲", "2009 — 2013"], title: ["کارشناسی مهندسی کامپیوتر", "BSc, Computer Engineering"], where: ["دانشگاه صنعتی شریف", "Sharif University"], text: ["تمرکز روی مهندسی نرم‌افزار و تعامل انسان و کامپیوتر.", "Focus on software engineering and HCI."] }
  ],
  languages: [["فارسی / Persian", 100], ["English", 85], ["العربية / Arabic", 55]],
  posts: [
    { title: ["چطور یک سیستم طراحی را از صفر بسازیم", "How to build a design system from scratch"], tag: ["طراحی", "Design"], date: ["۱۴۰۴/۰۹/۱۲", "Dec 3, 2026"] },
    { title: ["سرعت سایت: چیزی که کاربر حس می‌کند", "Web performance is what users feel"], tag: ["توسعه", "Development"], date: ["۱۴۰۴/۰۹/۰۴", "Nov 25, 2026"] },
    { title: ["تایپوگرافی فارسی در رابط کاربری", "Persian typography in interfaces"], tag: ["تایپوگرافی", "Typography"], date: ["۱۴۰۴/۰۸/۲۱", "Nov 12, 2026"] }
  ],
  products: [
    { name: ["قالب رزومهٔ RyanCV", "RyanCV Resume Theme"], price: ["۴۹۰,۰۰۰ تومان", "$39"], mono: "01" },
    { name: ["کیت رابط فارسی", "Persian UI Kit"], price: ["۳۲۰,۰۰۰ تومان", "$25"], mono: "02" },
    { name: ["سیستم طراحی آرکا", "Arka Design System"], price: ["۷۵۰,۰۰۰ تومان", "$59"], mono: "03" }
  ],
  services: [
    { title: ["مشاوره و استراتژی", "Strategy & Consulting"], text: ["شناخت مسئله، تعریف محدودهٔ کار و نقشهٔ راه رسیدن به نتیجه.", "Understanding the problem, scoping the work and a roadmap to the outcome."] },
    { title: ["طراحی و اجرا", "Design & Build"], text: ["اجرای دقیق و مرحله‌به‌مرحله، با تحویل‌های قابل بازبینی.", "Careful, step-by-step execution with reviewable deliverables."] },
    { title: ["بازبینی و بهبود", "Review & Improve"], text: ["بررسی نتیجهٔ موجود و پیشنهاد بهبودهای مشخص و قابل اندازه‌گیری.", "Auditing what exists and proposing concrete, measurable improvements."] }
  ]
};
