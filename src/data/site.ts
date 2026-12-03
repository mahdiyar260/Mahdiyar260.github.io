// Every piece of text on the site lives here. Edit this file to change content.

export const SITE = {
  url: 'https://mahdiyar260.github.io',
  name: 'مهدیار افسری',
  nameEn: 'Mahdiyar Afsari',
  title: 'توسعه‌دهنده‌ی فول‌استک',
  lead: 'سایت و نرم‌افزار اختصاصی برای کسب‌وکار شما؛ کارآمد، زیبا و امن.',
  description:
    'مهدیار افسری، توسعه‌دهنده‌ی فول‌استک و دانشجوی مهندسی کامپیوتر دانشگاه تهران. طراحی و ساخت سایت و نرم‌افزار اختصاصی برای کسب‌وکارها.',
};

export type ContactKey = 'email' | 'phone' | 'telegram' | 'whatsapp' | 'eitaa' | 'bale' | 'linkedin' | 'github';

export const CONTACTS: { key: ContactKey; label: string; value: string; href: string; ltr?: boolean }[] = [
  { key: 'phone', label: 'تماس', value: '۰۹۰۱ ۶۱۵ ۰۱۰۲', href: 'tel:+989016150102', ltr: true },
  { key: 'whatsapp', label: 'واتس‌اپ', value: '۰۹۰۱ ۶۱۵ ۰۱۰۲', href: 'https://wa.me/989016150102', ltr: true },
  { key: 'telegram', label: 'تلگرام', value: '@Afsari260', href: 'https://t.me/Afsari260', ltr: true },
  { key: 'eitaa', label: 'ایتا', value: '@Afsari260', href: 'https://eitaa.com/Afsari260', ltr: true },
  { key: 'bale', label: 'بله', value: '@Afsari260', href: 'https://ble.ir/Afsari260', ltr: true },
  { key: 'email', label: 'ایمیل', value: 'mahdiyar.afsari@gmail.com', href: 'mailto:mahdiyar.afsari@gmail.com', ltr: true },
  { key: 'linkedin', label: 'لینکدین', value: 'mahdiyar-afsari', href: 'https://www.linkedin.com/in/mahdiyar-afsari-79b591424', ltr: true },
  { key: 'github', label: 'گیت‌هاب', value: 'mahdiyar260', href: 'https://github.com/mahdiyar260', ltr: true },
];

/** The main projects. `theme` colours the card the way the project itself looks. */
export type Project = {
  slug: string;
  name: string;
  nameEn: string;
  kind: string;
  summary: string;
  tags: string[];
  url?: string;          // live address, when public
  status?: string;       // shown instead of the address when not live
  theme: { bg: string; ink: string; accent: string; soft: string };
  art: 'lens' | 'curtain' | 'clapper' | 'shelves' | 'curve' | 'dome';
  cover?: string;        // real screenshot for the card (in /public)
};

/** A project's own page: its opening (recorded from the real site), what it does, and a gallery. */
export type ProjectPage = {
  intro?: { video: string; poster: string; skip: string };
  headline: [string, string];          // two lines; the second is coloured
  label: string;                       // small vertical English label next to headings
  highlights: { t: string; d: string }[];
  shots: { src: string; cap: string }[];
  mobile: { src: string; cap: string }[];
  facts: { k: string; v: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'fava',
    name: 'فاوا نشر نوین',
    nameEn: 'FAVA Nashr Novin',
    kind: 'سایت شرکتی',
    summary: 'سایت معرفی یک شرکت اجرای شبکه، دوربین مداربسته و هوشمندسازی ساختمان؛ دوزبانه‌ی فارسی و عربی، با ورودی که از لنز دوربین شروع می‌شود.',
    tags: ['دوزبانه', 'سئو کامل', 'گالری و ویدیو'],
    url: 'https://favanashr.ir',
    theme: { bg: '#071a1c', ink: '#f4f7f6', accent: '#f2845c', soft: '#1b494e' },
    art: 'lens',
    cover: '/projects/fava/cover.webp',
  },
  {
    slug: 'mohsen',
    name: 'گروه فرهنگی هنری محسن',
    nameEn: 'Mohsen Cultural & Artistic Group',
    kind: 'سامانه‌ی رزرو بلیت',
    summary: 'معرفی نمایش‌ها و رزرو آنلاین بلیت با ورود پیامکی، انتخاب سانس، نظرسنجی تماشاگران و پنل مدیریت کامل برای گروه.',
    tags: ['رزرو آنلاین', 'پنل مدیریت', 'گزارش و نظرسنجی'],
    status: 'به‌زودی آنلاین',
    theme: { bg: '#15102a', ink: '#f1ecfb', accent: '#b89cf0', soft: '#3a2a66' },
    art: 'curtain',
  },
  {
    slug: 'aimprime',
    name: 'aimprime',
    nameEn: 'aimprime',
    kind: 'استودیوی تبلیغات ویدیویی',
    summary: 'برند شما را از روی سایتش می‌شناسد، ایده‌ی تبلیغ پیشنهاد می‌دهد، سناریوی ۱۵ ثانیه‌ای می‌نویسد و ویدیوی تبلیغاتی آماده تحویل می‌دهد.',
    tags: ['هوش مصنوعی', 'ساخت ویدیو', 'چند برند'],
    url: 'https://aimprime-v077.onrender.com',
    theme: { bg: '#f6f1ea', ink: '#1f1a2e', accent: '#6d28d9', soft: '#e7dcf7' },
    art: 'clapper',
  },
  {
    slug: 'kalano',
    name: 'کالانو',
    nameEn: 'Kalano',
    kind: 'نرم‌افزار انبارداری',
    summary: 'مدیریت انبار برای چند شرکت روی یک سامانه: موجودی، تاریخ انقضا، ورود و خروج کالا، هشدارها و دسترسی دقیق برای هر کارمند.',
    tags: ['چند شرکت', 'هشدار انقضا', 'گزارش حرکت کالا'],
    url: 'https://kandoo.brjp.onrender.com',
    theme: { bg: '#eef2fb', ink: '#14213d', accent: '#3d5ccc', soft: '#d6def5' },
    art: 'shelves',
  },
  {
    slug: 'viralizer',
    name: 'YouTube Viralizer',
    nameEn: 'YouTube Viralizer',
    kind: 'سیستم رشد کانال یوتیوب',
    summary: 'ویدیوهای موفق هر حوزه را بررسی می‌کند، عنوان و تامبنیل می‌سازد، ویدیو را منتشر می‌کند و بعد لحظه‌هایی را که بیننده می‌رود پیدا می‌کند.',
    tags: ['انتشار خودکار', 'تحلیل ویدیو', 'ساخت تامبنیل'],
    url: 'https://yv-tools.duckdns.org',
    theme: { bg: '#111418', ink: '#e7eaee', accent: '#ff4d4d', soft: '#262b33' },
    art: 'curve',
  },
  {
    slug: 'rowzeh',
    name: 'روضه آنلاین',
    nameEn: 'Rowzeh Online',
    kind: 'سایت جلسات آنلاین',
    summary: 'سایت معرفی و هماهنگی جلسات آنلاین برای یک مجموعه‌ی مذهبی.',
    tags: ['در حال ساخت'],
    status: 'در حال ساخت',
    theme: { bg: '#10201b', ink: '#f2efe6', accent: '#d9b46a', soft: '#1f3a31' },
    art: 'dome',
  },
];

export const EDUCATION = {
  degree: { title: 'کارشناسی مهندسی کامپیوتر', place: 'دانشگاه تهران', note: 'در حال تحصیل' },
  mentorship: { title: 'منتورینگ سه‌ماهه‌ی بک‌اند', place: 'باسلام', note: 'FastAPI · PostgreSQL · Redis' },
  courses: [
    { topic: 'پایتون', teachers: 'جادی، کاظم فولادی قلعه، راضیه قیاسی، فرشید شیرافکن، عرفان صابری' },
    { topic: 'HTML، CSS و JavaScript', teachers: 'امیر عبدالهی' },
    { topic: 'C++', teachers: 'کوئرا کالج، فرشید شیرافکن، کاظم فولادی قلعه، راضیه قیاسی' },
    { topic: 'Git', teachers: 'جادی میرمیرانی' },
  ],
};

export const SKILLS = {
  core: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'SQLAlchemy', 'Alembic', 'Redis', 'Docker', 'Git', 'HTML', 'CSS', 'JavaScript', 'C++'],
  used: ['Django', 'Next.js', 'React', 'TypeScript', 'Tailwind', 'Astro', 'Celery', 'Gemini API', 'OpenAI API', 'Google APIs', 'Cloudflare'],
};

export const PAGES: Record<string, ProjectPage> = {
  fava: {
    intro: { video: '/projects/fava/intro.mp4', poster: '/projects/fava/poster.webp', skip: 'رد کردن' },
    headline: ['سایتی که مثل', 'دوربین نگاه می‌کند'],
    label: 'CASE STUDY',
    highlights: [
      { t: 'ورودی به زبان خود کسب‌وکار', d: 'سایت با یک لنز دوربین باز می‌شود که اطراف را نگاه می‌کند، پلک می‌زند و به لوگوی فاوا تبدیل می‌شود. بازدیدکننده در همان چند ثانیه‌ی اول می‌فهمد این شرکت کارش امنیت و تصویر است.' },
      { t: 'فارسی و عربی، خودکار', d: 'زبان سایت بر اساس دستگاه بازدیدکننده انتخاب می‌شود؛ مشتری عراقی سایت را مستقیم به عربی می‌بیند و هر وقت خواست با یک دکمه زبان را عوض می‌کند.' },
      { t: 'نمونه‌کار واقعی، بدون کندی', d: 'ده‌ها عکس و ویدیوی اجرای پروژه در سایت هست، اما تا بازدیدکننده روی ویدیو نزند چیزی دانلود نمی‌شود؛ سایت روی اینترنت موبایل هم سریع باز می‌شود.' },
      { t: 'دیده شدن در گوگل', d: 'دو نشانی جدا برای فارسی و عربی، نقشه‌ی سایت همراه با عکس‌ها و ویدیوها، و اطلاعات ساختاریافته‌ی کسب‌وکار محلی برای گوگل.' },
      { t: 'به‌روزرسانی ساده', d: 'برای افزودن عکس یا ویدیوی جدید کافی است فایل در پوشه‌ی خودش گذاشته شود؛ کاور ویدیو، اندازه‌ی عکس‌ها و انتشار روی هاست خودکار انجام می‌شود.' },
    ],
    shots: [
      { src: '/projects/fava/hero.webp', cap: 'صفحه‌ی اول، بعد از ورودی لنز' },
      { src: '/projects/fava/services.webp', cap: 'خدمات تخصصی' },
      { src: '/projects/fava/nexio.webp', cap: 'خانه‌ی هوشمند' },
      { src: '/projects/fava/nexio2.webp', cap: 'ویدیوهای خانه‌ی هوشمند و دعوت به بازدید از شوروم' },
      { src: '/projects/fava/projects.webp', cap: 'فهرست پروژه‌های اجراشده، دسته‌بندی‌شده' },
      { src: '/projects/fava/brands.webp', cap: 'برندهایی که شرکت با آن‌ها کار می‌کند' },
      { src: '/projects/fava/gallery.webp', cap: 'گالری تصاویر اجرای پروژه' },
      { src: '/projects/fava/videos.webp', cap: 'ویدیوهای نمونه‌کار' },
      { src: '/projects/fava/ar-services.webp', cap: 'نسخه‌ی عربی سایت، برای مشتری‌های عراقی' },
    ],
    mobile: [
      { src: '/projects/fava/m-hero.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/fava/m-services.webp', cap: 'خدمات' },
      { src: '/projects/fava/m-gallery.webp', cap: 'پروژه‌ها و برندها' },
    ],
    facts: [
      { k: 'نوع', v: 'سایت معرفی شرکت' },
      { k: 'زبان‌ها', v: 'فارسی و عربی' },
      { k: 'بخش‌ها', v: 'خدمات، خانه‌ی هوشمند، پروژه‌ها، برندها، گالری، ویدیو، ارتباط' },
      { k: 'میزبانی', v: 'هاست معمولی، با انتشار خودکار' },
    ],
  },
};
