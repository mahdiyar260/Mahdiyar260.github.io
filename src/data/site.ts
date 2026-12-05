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

/**
 * A project's own page. Every page has the same parts, drawn in the project's own look:
 * logo and links, "at a glance", "technical", the gallery, and (for client work) a testimonial.
 */
export type ProjectPage = {
  intro?: 'fava' | 'mohsen' | 'aimprime' | 'kalano';   // the project's own opening, played on its page
  logo: string;                        // the project's logo (in /public)
  duration: string;                    // how long it took
  own?: boolean;                       // my own product (no client)
  milestone?: { v: string; t: string }; // one number worth showing, with what it is
  glance: string;                      // "at a glance": 4-5 lines for anyone
  facts: { k: string; v: string }[];   // short facts next to it
  stack: { k: string; v: string }[];   // technical: layer -> what was used
  challenges: { t: string; d: string }[]; // technical: problems solved and how
  shots: { src: string; cap: string }[];  // desktop screenshots; the first one is shown next to "at a glance"
  mobile: { src: string; cap: string }[];
  sample?: boolean;                    // the data in the pictures is made up
  /** The client's words. Leave it out and the section stays hidden (client projects only). */
  testimonial?: { quote: string; name: string; role: string };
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
    theme: { bg: '#0b0f1a', ink: '#eef2f8', accent: '#4f9cf6', soft: '#162033' },
    art: 'curtain',
    cover: '/projects/mohsen/cover.webp',
  },
  {
    slug: 'aimprime',
    name: 'aimprime',
    nameEn: 'aimprime',
    kind: 'استودیوی تبلیغات ویدیویی',
    summary: 'برند شما را از روی سایتش می‌شناسد، ایده‌ی تبلیغ پیشنهاد می‌دهد، سناریوی ۱۵ ثانیه‌ای می‌نویسد و ویدیوی تبلیغاتی آماده تحویل می‌دهد.',
    tags: ['هوش مصنوعی', 'ساخت ویدیو', 'چند برند'],
    url: 'https://aimprime-v077.onrender.com',
    theme: { bg: '#f6f1ea', ink: '#1f1a2e', accent: '#6d28d9', soft: '#ece3f7' },
    art: 'clapper',
    cover: '/projects/aimprime/cover.webp',
  },
  {
    slug: 'kalano',
    name: 'کندو',
    nameEn: 'Kandoo',
    kind: 'نرم‌افزار انبارداری',
    summary: 'مدیریت انبار برای چند شرکت روی یک سامانه: موجودی، تاریخ انقضا، ورود و خروج کالا، هشدارها و دسترسی دقیق برای هر کارمند.',
    tags: ['چند شرکت', 'هشدار انقضا', 'گزارش حرکت کالا'],
    url: 'https://kandoo-brjp.onrender.com',
    theme: { bg: '#f5f7fa', ink: '#11161f', accent: '#233c69', soft: '#dfe5ef' },
    art: 'shelves',
    cover: '/projects/kalano/cover.webp',
  },
  {
    slug: 'viralizer',
    name: 'yv-tools',
    nameEn: 'yv-tools',
    kind: 'سیستم رشد کانال یوتیوب',
    summary: 'ویدیوهای موفق هر حوزه را بررسی می‌کند، عنوان و تامبنیل می‌سازد، ویدیو را منتشر می‌کند و بعد لحظه‌هایی را که بیننده می‌رود پیدا می‌کند.',
    tags: ['انتشار خودکار', 'تحلیل ویدیو', 'ساخت تامبنیل'],
    url: 'https://yv-tools.duckdns.org',
    theme: { bg: '#f6f7f9', ink: '#1a1d23', accent: '#3b5bdb', soft: '#e7ebfb' },
    art: 'curve',
    cover: '/projects/viralizer/cover.webp',
  },
  {
    slug: 'rowzeh',
    name: 'روضه آنلاین',
    nameEn: 'Rowzeh Online',
    kind: 'سایت جلسات آنلاین',
    summary: 'سایت معرفی و هماهنگی جلسات آنلاین: تقویم زمان‌های آزاد، درخواست جلسه با گفت‌وگوی تیکتی، لینک Google Meet و ربات تلگرام مدیر.',
    tags: ['در حال ساخت', 'تقویم و رزرو', 'ربات تلگرام'],
    status: 'در حال ساخت',
    theme: { bg: '#faf6ec', ink: '#0d2a1f', accent: '#0f3d2e', soft: '#efe6cf' },
    art: 'dome',
    cover: '/projects/rowzeh/home.webp',
  },
];

export const EDUCATION = {
  degree: { title: 'کارشناسی مهندسی کامپیوتر', place: 'دانشگاه تهران', note: 'در حال تحصیل' },
  mentorship: { title: 'منتورینگ سه‌ماهه‌ی بک‌اند', place: 'باسلام', note: 'FastAPI · PostgreSQL · Redis' },
  courses: [
    { cat: 'prog', topic: 'پایتون', teachers: 'جادی، دکتر کاظم فولادی قلعه، مهندس راضیه قیاسی، دکتر فرشید شیرافکن، مهندس عرفان صابری' },
    { cat: 'prog', topic: 'C++', teachers: 'کوئرا کالج، دکتر فرشید شیرافکن، دکتر کاظم فولادی قلعه، مهندس راضیه قیاسی' },
    { cat: 'tools', topic: 'Git', teachers: 'جادی میرمیرانی' },
    { cat: 'web', topic: 'وب', sub: 'HTML, CSS, JavaScript', teachers: 'مهندس امیر عبداللهی' },
  ],
};

export const SKILLS = {
  core: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'SQLAlchemy', 'Alembic', 'Redis', 'Docker', 'Git', 'HTML', 'CSS', 'JavaScript', 'C++'],
  used: ['Django', 'Next.js', 'React', 'TypeScript', 'Tailwind', 'Astro', 'Celery', 'Gemini API', 'OpenAI API', 'Google APIs', 'Cloudflare'],
};

export const PAGES: Record<string, ProjectPage> = {
  fava: {
    intro: 'fava',
    logo: '/projects/logos/fava.svg',
    duration: '۲ هفته، از پایه تا دیپلوی',
    glance:
      'سایت معرفی فاوا نشر نوین، شرکتی که شبکه، دوربین مداربسته، اتاق سرور و هوشمندسازی ساختمان اجرا می‌کند. سایت تک‌صفحه‌ای و به دو زبان فارسی و عربی است و خدمات، پروژه‌های اجراشده، برندهای همکار و گالری عکس و ویدیوی شرکت را نشان می‌دهد. ورودی سایت از لنز یک دوربین شروع می‌شود که دور و برش را نگاه می‌کند و به لوگوی فاوا تبدیل می‌شود. همه‌ی محتوا از یک فایل و یک پوشه‌ی رسانه مدیریت می‌شود و انتشار با یک دستور انجام می‌شود.',
    facts: [
      { k: 'نوع', v: 'سایت شرکتی تک‌صفحه‌ای' },
      { k: 'زبان‌ها', v: 'فارسی و عربی' },
      { k: 'میزبانی', v: 'هاست cPanel؛ آماده برای Cloudflare' },
    ],
    stack: [
      { k: 'فریم‌ورک', v: 'Astro 7 با خروجی کاملاً ایستا و TypeScript؛ بدون فریم‌ورک سمت کاربر و با جاوااسکریپت حداقلی' },
      { k: 'ظاهر', v: 'CSS خالص، فونت‌های Vazirmatn و JetBrains Mono روی خود سایت (self-hosted)، انیمیشن با SVG و Web Animations API' },
      { k: 'رسانه', v: 'اسکریپت Node با sharp و ffmpeg: کاور ویدیو، ابعاد و مدت هر فایل و پیش‌نمایش محو چندبایتی (LQIP) برای هر عکس' },
      { k: 'سئو', v: 'sitemap و robots در زمان build، پیوند hreflang بین فارسی و عربی، داده‌ی ساختاریافته‌ی schema.org (JSON-LD)' },
      { k: 'انتشار', v: 'اسکریپت deploy که فقط فایل‌های تغییرکرده را با FTP یا API خود cPanel آپلود می‌کند؛ پیکربندی Cloudflare Workers برای میزبانی جایگزین' },
    ],
    challenges: [
      { t: 'ورودی سینمایی، بدون کند کردن صفحه', d: 'انیمیشن لنز با SVG و Web Animations API ساخته شده و در همان چند ثانیه همه‌ی تصاویر صفحه در پس‌زمینه دانلود می‌شوند. با هر لمس، کلید یا اسکرول رد می‌شود و اگر «کاهش حرکت» در سیستم‌عامل روشن باشد، کوتاه پخش می‌شود.' },
      { t: 'دو زبان راست‌به‌چپ از یک منبع', d: 'همه‌ی متن‌ها با هر دو زبان در یک فایل داده‌اند و صفحه‌ی عربی در /ar/ از همان کامپوننت‌ها ساخته می‌شود؛ hreflang و sitemap هم خودکار تولید می‌شوند.' },
      { t: 'رسانه‌ی سنگین روی هاست معمولی', d: 'هر عکس تا رسیدن تصویر اصلی یک پیش‌نمایش محو چندبایتی دارد. کلیپ‌های هوشمندسازی بی‌صدا و فقط وقتی روی صفحه‌اند پخش می‌شوند و با لمس، تمام‌صفحه و با صدا باز می‌شوند.' },
      { t: 'افزودن محتوا بدون برنامه‌نویس', d: 'کارفرما فقط عکس یا ویدیو را در پوشه می‌گذارد؛ کاور و ابعاد در build ساخته می‌شود و deploy فقط فایل‌های تغییرکرده را می‌فرستد.' },
    ],
    shots: [
      { src: '/projects/fava/hero.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/fava/services.webp', cap: 'خدمات شرکت' },
      { src: '/projects/fava/nexio.webp', cap: 'هوشمندسازی ساختمان با کلیپ‌های خودکار' },
      { src: '/projects/fava/projects.webp', cap: 'پروژه‌های اجراشده' },
      { src: '/projects/fava/brands.webp', cap: 'برندهای همکار' },
      { src: '/projects/fava/gallery.webp', cap: 'گالری عکس و ویدیو' },
      { src: '/projects/fava/contact.webp', cap: 'راه‌های ارتباط' },
      { src: '/projects/fava/ar-hero.webp', cap: 'نسخه‌ی عربی' },
    ],
    mobile: [
      { src: '/projects/fava/m-hero.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/fava/m-services.webp', cap: 'خدمات' },
      { src: '/projects/fava/m-gallery.webp', cap: 'گالری' },
    ],
  },
  mohsen: {
    intro: 'mohsen',
    logo: '/projects/logos/mohsen.png',
    duration: '۱ ماه',
    milestone: { v: 'بیش از ۱۰۰۰ رزرو در دو هفته', t: 'نسخه‌ی اول این سامانه، «همیشه امیر»' },
    glance:
      'سایت گروه فرهنگی هنری محسن برای معرفی نمایش‌ها و رزرو آنلاین بلیت. تماشاگر با شماره‌ی موبایل و کد پیامکی وارد می‌شود، سانس و تعداد آقایان و بانوان را انتخاب می‌کند و کد رزرو می‌گیرد. مدیران گروه نمایش‌ها، سانس‌ها، رزروها، پذیرش دم در، نظرسنجی و نظرات تماشاگران را از یک پنل کامل مدیریت می‌کنند. نسخه‌ی اول این سامانه با نام «همیشه امیر» بیش از ۱۰۰۰ رزرو را در دو هفته ثبت کرد؛ نسخه‌ی تازه فراتر از رزرو، کل کار گروه را پوشش می‌دهد.',
    facts: [
      { k: 'نوع', v: 'سایت معرفی و رزرو بلیت با پنل مدیریت' },
      { k: 'کاربران', v: 'تماشاگران و مدیران گروه' },
      { k: 'ورود', v: 'با کد پیامکی، بدون رمز' },
    ],
    stack: [
      { k: 'بک‌اند', v: 'FastAPI با SQLAlchemy 2 و PostgreSQL، مایگریشن با Alembic' },
      { k: 'فرانت‌اند', v: 'Next.js 16 و React 19، جدا از API؛ راست‌به‌چپ، تقویم شمسی با jalaali-js و انیمیشن با framer-motion' },
      { k: 'احراز هویت', v: 'دو نوع توکن JWT جدا: تماشاگر با کد یک‌بارمصرف پیامکی (اولین ورود همان ثبت‌نام است) و مدیر با نام کاربری و رمز' },
      { k: 'طراحی API', v: 'هر موجودیت چهار عمل یکسان دارد (ساخت، خواندن، ویرایش، غیرفعال‌سازی نرم)؛ رزرو، نظر و نظرسنجی زیرمجموعه‌ی هر نمایش‌اند' },
      { k: 'گزارش', v: 'آمار و نمودار پرشدن سانس‌ها و خروجی اکسل فهرست مهمان‌ها با openpyxl' },
    ],
    challenges: [
      { t: 'آخرین صندلی‌ها، بدون فروش اضافه', d: 'هنگام رزرو، ردیف سانس در دیتابیس قفل می‌شود (SELECT … FOR UPDATE) تا دو درخواست هم‌زمان نتوانند هر دو در آخرین صندلی‌ها جا شوند. قفل روی ردیف کاربر هم جلوی دو رزرو هم‌زمان از یک نفر را می‌گیرد.' },
      { t: 'قوانین واقعی سالن', d: 'بسته‌شدن رزرو چند ساعت پیش از اجرا، قفل تغییر رزرو، سقف تعداد آقایان و بانوان در هر رزرو و صندلی‌های کنارگذاشته برای مهمانان؛ همه از پنل قابل تنظیم‌اند.' },
      { t: 'پذیرش سریع دم در', d: 'جست‌وجوی کد یا نام سرگروه و ثبت حضور با یک لمس روی گوشی؛ آمار حاضران هر سانس همان لحظه به‌روز می‌شود.' },
      { t: 'نظرسنجی فقط برای حاضران', d: 'بعد از اجرا فقط کسانی که حضورشان ثبت شده نظرسنجی را می‌بینند؛ سؤال امتیازی، چندگزینه‌ای و متنی، با نتیجه‌ی تجمیعی در پنل. نظرها پس از تأیید مدیر منتشر می‌شوند.' },
      { t: 'صفحه‌ی اول همیشه زنده', d: 'در هر لحظه فقط یک نمایش «در حال اجرا» است و بالای صفحه‌ی اول می‌آید؛ اگر نمایشی فعال نباشد، محتوای جایگزین نشان داده می‌شود.' },
    ],
    shots: [
      { src: '/projects/mohsen/home.webp', cap: 'صفحه‌ی اول با نمایش در حال اجرا' },
      { src: '/projects/mohsen/play.webp', cap: 'صفحه‌ی نمایش' },
      { src: '/projects/mohsen/play2.webp', cap: 'رزرو: انتخاب سانس و تعداد نفرات' },
      { src: '/projects/mohsen/home2.webp', cap: 'آرشیو نمایش‌ها و معرفی گروه' },
      { src: '/projects/mohsen/a-dash.webp', cap: 'پنل مدیریت' },
      { src: '/projects/mohsen/a-plays.webp', cap: 'نمایش‌ها با درصد پرشدن و رزروها' },
      { src: '/projects/mohsen/a-sessions.webp', cap: 'آمار و نمودار پرشدن سانس‌ها' },
      { src: '/projects/mohsen/a-res.webp', cap: 'فهرست رزروها با جست‌وجو و فیلتر' },
      { src: '/projects/mohsen/a-reception.webp', cap: 'پذیرش و ثبت حضور در ورودی' },
      { src: '/projects/mohsen/a-survey.webp', cap: 'تنظیم نظرسنجی بعد از اجرا' },
      { src: '/projects/mohsen/a-comments.webp', cap: 'تأیید نظرات تماشاگران' },
      { src: '/projects/mohsen/a-play.webp', cap: 'تنظیمات یک نمایش' },
    ],
    mobile: [
      { src: '/projects/mohsen/m-home.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/mohsen/m-play.webp', cap: 'صفحه‌ی نمایش' },
      { src: '/projects/mohsen/m-play2.webp', cap: 'رزرو' },
      { src: '/projects/mohsen/m-reception.webp', cap: 'پذیرش با گوشی' },
    ],
    sample: true,
  },
  aimprime: {
    intro: 'aimprime',
    logo: '/projects/logos/aimprime.svg',
    duration: '۱ ماه تحقیق و ۱ ماه توسعه',
    glance:
      'استودیوی ساخت ویدیوی تبلیغاتی کوتاه برای کسب‌وکارها. آدرس سایت برند را می‌دهید؛ سامانه سایت را می‌خواند و لوگو، رنگ‌ها، محصولات و لحن برند را بیرون می‌کشد. بعد در یک استودیوی ۱۱ قدمی محصول، هدف، سبک، مکان، مجری و قاب را انتخاب می‌کنید، یکی از ایده‌های شروع را برمی‌دارید و سناریو و متن ۱۵ ثانیه‌ای آماده می‌شود. طرح نهایی به سرویس ساخت ویدیو فرستاده می‌شود و ویدیوی آماده تحویل می‌گیرید.',
    facts: [
      { k: 'خروجی', v: 'ویدیوی ۱۵ ثانیه‌ای در شش قاب' },
      { k: 'کاربران', v: 'چند برند، هر کدام با تیم خودش' },
      { k: 'زبان رابط', v: 'انگلیسی' },
    ],
    stack: [
      { k: 'بک‌اند', v: 'FastAPI، SQLAlchemy 2، PostgreSQL 16 و Alembic' },
      { k: 'فرانت‌اند', v: 'Next.js 16، React 19، Tailwind 4 و Radix UI با فونت Outfit؛ تم روشن کرم و تیره‌ی سرمه‌ای' },
      { k: 'هوش مصنوعی', v: 'لایه‌ی مستقل از سرویس‌دهنده برای هر API سازگار با OpenAI و Anthropic؛ برای هر کار مدل جدا با قیمت قابل ویرایش' },
      { k: 'کار پس‌زمینه', v: 'صف کار روی خود PostgreSQL با FOR UPDATE SKIP LOCKED و یک worker جدا' },
      { k: 'ساخت ویدیو', v: 'اتصال به Higgsfield با OAuth و اعتبارنامه‌ی رمزنگاری‌شده که خودکار تمدید می‌شود' },
      { k: 'ذخیره و استقرار', v: 'Cloudflare R2 (سازگار با S3) برای تصاویر و ویدیوها؛ یک ایمیج Docker برای API و وب' },
    ],
    challenges: [
      { t: 'خواندن امن سایت هر برندی', d: 'خزنده robots.txt و sitemap را رعایت می‌کند و در برابر SSRF ایمن است (آدرس‌های داخلی شبکه را باز نمی‌کند). کاتالوگ Shopify و WooCommerce و داده‌ی schema.org مستقیم خوانده می‌شوند و فقط متن بی‌ساختار به مدل زبانی می‌رود. نتیجه پیش‌نویس است و تا کاربر تأیید نکند ذخیره نمی‌شود.' },
      { t: 'خروجی ساختاریافته‌ی قابل اعتماد از مدل', d: 'هر پاسخ مدل با اسکیمای Pydantic اعتبارسنجی می‌شود و اگر نادرست باشد، خطاها به مدل برمی‌گردد تا خودش اصلاح کند. برای مدل‌هایی که JSON Schema را پشتیبانی نمی‌کنند، اسکیما در خود پرامپت قرار می‌گیرد.' },
      { t: 'قوانین تبلیغ با کد', d: 'زمان‌بندی بیت‌ها، تعداد مکان و آدم‌ها، طول جمله‌ها و نمایش فقط همان محصول با کد بررسی و در صورت ایراد خودکار اصلاح می‌شوند؛ مدیر قوانین را از پنل تغییر می‌دهد.' },
      { t: 'ساخت ویدیوی قابل ازسرگیری', d: 'ساخت ویدیو با کلید یکتا (idempotency)، شناسه‌ی کار ذخیره‌شده و دانلود جریانی به R2 انجام می‌شود؛ اگر سرور وسط کار ری‌استارت شود، از همان‌جا ادامه می‌دهد و هزینه دو بار حساب نمی‌شود.' },
      { t: 'هزینه‌ی شفاف', d: 'مصرف توکن و هزینه‌ی هر فراخوانی مدل به تفکیک مدل، کاربر و برند ثبت می‌شود و پیش از ساخت ویدیو هزینه‌ی تخمینی نشان داده می‌شود.' },
      { t: 'دسترسی بدون نقش ثابت', d: 'مجوزها مستقیم در سطح سایت و برند داده می‌شوند، با پیش‌فرض‌های آماده و قانونی که نمی‌گذارد کسی دسترسی بیشتر از خودش به دیگری بدهد.' },
    ],
    shots: [
      { src: '/projects/aimprime/s7-opening.webp', cap: 'استودیو: انتخاب شروع تبلیغ' },
      { src: '/projects/aimprime/w-products.webp', cap: 'محصولات برند، خوانده‌شده از سایت' },
      { src: '/projects/aimprime/s1-product.webp', cap: 'قدم اول: انتخاب محصول' },
      { src: '/projects/aimprime/s2-goal.webp', cap: 'قدم دوم: برداشت سامانه از محصول و هدف ویدیو' },
      { src: '/projects/aimprime/s6-shape.webp', cap: 'انتخاب قاب ویدیو' },
      { src: '/projects/aimprime/s8-scenario.webp', cap: 'سناریوی ۱۵ ثانیه‌ای، بیت به بیت' },
      { src: '/projects/aimprime/s9-script.webp', cap: 'متن گفتار و نوشته‌های روی تصویر، با کنترل طول' },
      { src: '/projects/aimprime/w-brand.webp', cap: 'هویت برند و امتیاز کامل‌بودن آن' },
      { src: '/projects/aimprime/w-projects.webp', cap: 'پروژه‌های ویدیویی برند' },
      { src: '/projects/aimprime/brand-new.webp', cap: 'ساخت برند از روی آدرس سایت' },
      { src: '/projects/aimprime/a-usage.webp', cap: 'مدیریت: مصرف و هزینه‌ی مدل‌ها' },
      { src: '/projects/aimprime/a-hooks.webp', cap: 'مدیریت: الگوهای شروع تبلیغ' },
      { src: '/projects/aimprime/a-rules.webp', cap: 'مدیریت: قوانین سناریو' },
      { src: '/projects/aimprime/a-settings.webp', cap: 'مدیریت: مدل‌های زبانی و قیمت‌ها' },
    ],
    mobile: [
      { src: '/projects/aimprime/m-brand.webp', cap: 'هویت برند' },
      { src: '/projects/aimprime/m-products.webp', cap: 'محصولات' },
    ],
    sample: true,
  },
  kalano: {
    intro: 'kalano',
    logo: '/projects/logos/kalano.svg',
    duration: '۲ ماه، و توسعه ادامه دارد',
    own: true,
    glance:
      'نرم‌افزار انبارداری و خرید برای کسب‌وکارهایی که موجودی نگه می‌دارند؛ اول برای کافه، رستوران و قنادی ساخته شد و برای هر فروشگاه و کارگاهی کار می‌کند. کالا، بچ و تاریخ انقضا، اسناد ورود و خروج، انبارگردانی، فاکتور خرید، حساب تأمین‌کننده‌ها و ارزش موجودی را مدیریت می‌کند و سند حسابداری تراز به نرم‌افزار حسابداری کسب‌وکار تحویل می‌دهد. چند کسب‌وکار روی یک سامانه با داده‌های کاملاً جدا کار می‌کنند. کندو محصول خودم است و توسعه‌اش ادامه دارد.',
    facts: [
      { k: 'کاربران', v: 'چند کسب‌وکار، هر کدام با کارمندان و نقش‌های خودش' },
      { k: 'زبان‌ها', v: 'فارسی و انگلیسی، تقویم شمسی' },
      { k: 'ظاهر', v: 'روشن و تیره، موبایل و دسکتاپ' },
    ],
    stack: [
      { k: 'بک‌اند', v: 'FastAPI، SQLAlchemy 2، PostgreSQL 16 با Row-Level Security، Alembic؛ APScheduler برای کارهای زمان‌بندی‌شده' },
      { k: 'فرانت‌اند', v: 'Next.js 16 و React 19، next-intl برای فارسی و انگلیسی، react-hook-form با zod، Radix UI و framer-motion' },
      { k: 'خروجی و چاپ', v: 'Excel و CSV با openpyxl، چاپ PDF فارسی با reportlab و arabic-reshaper' },
      { k: 'کیفیت', v: 'تست خودکار روی PostgreSQL واقعی، گزارش فعالیت برای همه‌ی کارها' },
      { k: 'استقرار', v: 'Docker Compose' },
    ],
    challenges: [
      { t: 'جداسازی داده‌ی کسب‌وکارها در دو لایه', d: 'هر کوئری با فیلتر ORM به کسب‌وکار جاری محدود می‌شود و خود PostgreSQL هم با Row-Level Security همین را تضمین می‌کند؛ حتی یک باگ در کد به داده‌ی کسب‌وکار دیگری نمی‌رسد.' },
      { t: 'موجودی فقط با سند تغییر می‌کند', d: 'رسید، حواله، انتقال، مرجوعی، ضایعات و تعدیل، با شماره‌گذاری بدون فاصله برای هر نوع سند و سال مالی؛ پیش‌نویس، ثبت و ابطال. ابطال دقیقاً معکوس سند را ثبت می‌کند و تاریخچه هیچ‌وقت بازنویسی نمی‌شود.' },
      { t: 'بهای تمام‌شده‌ی درست', d: 'میانگین موزون متحرک یا FIFO با لایه‌های هزینه، تسهیم هزینه‌ی حمل روی رسید، تخفیف و ارزش افزوده؛ کاردکس ریالی و ارزش موجودی در هر تاریخ از روی حرکت‌ها بازسازی می‌شود.' },
      { t: 'تحویل به حسابداری', d: 'نگاشت حساب‌ها و ساخت سند تراز برای هر رویداد یا هر روز و ماه، با خروجی در قالب ستون‌های خود نرم‌افزار حسابداری (تاریخ شمسی، ریال یا تومان)؛ هر رویداد یک بار صادر می‌شود و قابل برگشت است.' },
      { t: 'دسترسی دقیق و انبارگردانی روی موبایل', d: 'نقش‌های قابل ویرایش و مجوز جدا برای هر عضو، با قانون ضد ارتقای دسترسی. انبارگردانی کور روی گوشی با پرش بارکد و تأیید مغایرت به یک سند تعدیل.' },
    ],
    shots: [
      { src: '/projects/kalano/dash.webp', cap: 'داشبورد کسب‌وکار' },
      { src: '/projects/kalano/items.webp', cap: 'کالاها با موجودی و وضعیت هر کدام' },
      { src: '/projects/kalano/item.webp', cap: 'جزئیات یک کالا' },
      { src: '/projects/kalano/document.webp', cap: 'سند رسید با تسهیم هزینه' },
      { src: '/projects/kalano/count.webp', cap: 'انبارگردانی و مغایرت‌ها' },
      { src: '/projects/kalano/purchase.webp', cap: 'فاکتور خرید' },
      { src: '/projects/kalano/supplier-accounts.webp', cap: 'حساب تأمین‌کننده‌ها' },
      { src: '/projects/kalano/report-pl.webp', cap: 'گزارش سود و زیان' },
      { src: '/projects/kalano/report-value.webp', cap: 'ارزش موجودی' },
      { src: '/projects/kalano/reports.webp', cap: 'گزارش‌ها' },
      { src: '/projects/kalano/sales.webp', cap: 'فروش' },
      { src: '/projects/kalano/members.webp', cap: 'اعضا و نقش‌ها' },
      { src: '/projects/kalano/alerts.webp', cap: 'هشدار انقضا و کمبود موجودی' },
      { src: '/projects/kalano/dark-items.webp', cap: 'تم تیره' },
    ],
    mobile: [
      { src: '/projects/kalano/m-dash.webp', cap: 'داشبورد' },
      { src: '/projects/kalano/m-items.webp', cap: 'کالاها' },
      { src: '/projects/kalano/m-count.webp', cap: 'انبارگردانی' },
    ],
    sample: true,
  },
  viralizer: {
    logo: '/projects/logos/viralizer.svg',
    duration: '۲ ماه، با یک وقفه',
    glance:
      'سیستمی برای رشد کانال یوتیوب که هم پژوهش می‌کند و هم منتشر می‌کند. ویدیوهای موفق یک حوزه را پیدا و امتیازدهی می‌کند؛ ویدیوی تازه را از گوگل‌درایو برمی‌دارد، عنوان، توضیحات و تامبنیل می‌سازد و پس از تأیید، در یوتیوب منتشر می‌کند. بعد در روزهای ۲، ۷، ۱۴ و ۳۰ آمار یوتیوب را می‌خواند، لحظه‌هایی را که بیننده می‌رود پیدا می‌کند، با ویدیوهای برتر همان حوزه مقایسه می‌کند و اگر لازم باشد عنوان و تامبنیل تازه پیشنهاد می‌دهد.',
    facts: [
      { k: 'اتصال‌ها', v: 'یوتیوب، گوگل‌درایو، گوگل‌شیت و Gemini' },
      { k: 'زبان رابط', v: 'انگلیسی' },
      { k: 'کار خودکار', v: 'انتشار، تحلیل، گزارش و پشتیبان‌گیری' },
    ],
    stack: [
      { k: 'بک‌اند', v: 'Python، FastAPI، SQLAlchemy، PostgreSQL (Supabase) و Alembic' },
      { k: 'کار پس‌زمینه', v: 'Celery و Redis با سه صف (انتشار، پژوهش، نگهداری) و زمان‌بندی beat؛ مانیتورینگ با Flower' },
      { k: 'هوش مصنوعی و تصویر', v: 'Gemini پشت یک رابط مستقل از سرویس‌دهنده؛ تصویر با Gemini یا OpenAI؛ ffmpeg و Pillow برای فریم‌ها و تیتر تامبنیل' },
      { k: 'رابط‌ها', v: 'YouTube Data و Analytics، Drive و Sheets؛ پنل Next.js و TypeScript به‌صورت خروجی ایستا که خود API سرو می‌کند، و خط فرمان yv' },
      { k: 'استقرار', v: 'یک کانتینر Docker شامل API، worker و پنل؛ روی Render یا VPS' },
    ],
    challenges: [
      { t: 'سهمیه‌ی محدود API یوتیوب', d: 'کلاینت مصرف هر درخواست را می‌شمارد و برای آپلودها ذخیره نگه می‌دارد. کانال‌های معتبر به‌جای جست‌وجوی ۱۰۰ واحدی با فهرست آپلودها (۱ واحد) اسکن می‌شوند و جست‌وجوی یک بازه‌ی زمانی تکرار نمی‌شود.' },
      { t: 'امتیاز وایرال قابل توضیح', d: 'امتیاز مطلق از منحنی‌هایی که در JSON تعریف شده‌اند (۶۵٪ بازدید و ۳۵٪ رضایت)، با نرخ‌های محدودشده با بازه‌ی Wilson برای اعداد کوچک و نمای تفکیکی امتیاز برای هر ویدیو.' },
      { t: 'پیدا کردن لحظه‌ی ریزش', d: 'منحنی ماندگاری YouTube Analytics در هر بازبینی بررسی می‌شود؛ ریزش‌های بزرگ‌تر از آستانه پیدا می‌شوند و Gemini همان لحظه را در ویدیوی ما و ویدیوهای برتر حوزه مقایسه می‌کند و دلیل و راه‌حل می‌نویسد.' },
      { t: 'هیچ چیز بدون تأیید عوض نمی‌شود', d: 'عنوان، توضیحات و تامبنیل پیشنهادی هر کدام جدا تأیید یا رد می‌شوند. اثر هر تغییر با بازدید روزانه‌ی ۱۴ روز قبل و بعدش نشان داده می‌شود، با این تذکر که اعداد کوچک‌اند و تغییر، دلیل قطعی نیست.' },
      { t: 'امنیت و پایداری', d: 'توکن‌های OAuth هر کانال رمزنگاری‌شده ذخیره می‌شوند، آپلود قابل ازسرگیری است، فایل تکراری با هش شناسایی می‌شود و لاگ‌ها اطلاعات حساس را حذف می‌کنند.' },
    ],
    shots: [
      { src: '/projects/viralizer/video-charts.webp', cap: 'ماندگاری بیننده، لحظه‌های ریزش و یافته‌ها' },
      { src: '/projects/viralizer/overview.webp', cap: 'نمای کلی کانال و کارهای خودکار' },
      { src: '/projects/viralizer/videos.webp', cap: 'ویدیوها، از پوشه‌ی درایو تا یوتیوب' },
      { src: '/projects/viralizer/result3.webp', cap: 'بازدید قبل و بعد از تغییر عنوان و تامبنیل' },
      { src: '/projects/viralizer/report.webp', cap: 'گزارش روز ۳۰ با مقایسه و درس‌ها' },
      { src: '/projects/viralizer/ideas.webp', cap: 'پیشنهاد کتاب برای قسمت‌های بعدی، با وضعیت حق نشر' },
      { src: '/projects/viralizer/style.webp', cap: 'الگوی توضیحات کانال مرجع' },
      { src: '/projects/viralizer/video3.webp', cap: 'بسته‌بندی یک ویدیو' },
      { src: '/projects/viralizer/tasks.webp', cap: 'صف کارها و زمان‌بندی' },
      { src: '/projects/viralizer/channels.webp', cap: 'کانال متصل و پروژه' },
      { src: '/projects/viralizer/activity.webp', cap: 'گزارش فعالیت کاربران' },
    ],
    mobile: [
      { src: '/projects/viralizer/m-overview.webp', cap: 'نمای کلی' },
      { src: '/projects/viralizer/m-video.webp', cap: 'یک ویدیو' },
      { src: '/projects/viralizer/m-results.webp', cap: 'نتایج' },
    ],
    sample: true,
  },
  rowzeh: {
    logo: '/projects/logos/rowzeh.svg',
    duration: 'در حال توسعه؛ حدود یک ماه دیگر',
    glance:
      'سایت معرفی و هماهنگی جلسات آنلاین برای یک سخنران مذهبی. بازدیدکننده سخنرانی‌ها و گالری را می‌بیند، در تقویم یک زمان آزاد انتخاب می‌کند و درخواست جلسه می‌فرستد. گفت‌وگوی هر درخواست مثل یک تیکت ادامه پیدا می‌کند و پس از پذیرش، لینک Google Meet ساخته می‌شود. مدیر هم از پنل و هم از ربات تلگرام درخواست‌ها را می‌بیند و جواب می‌دهد. پروژه هنوز در حال ساخت است.',
    facts: [
      { k: 'مخاطب', v: 'داخل و خارج از ایران' },
      { k: 'زمان', v: 'ساعت محلی کاربر کنار وقت ایران' },
      { k: 'وضعیت', v: 'در حال ساخت' },
    ],
    stack: [
      { k: 'بک‌اند', v: 'FastAPI، SQLAlchemy 2، PostgreSQL 16 و Alembic؛ خط فرمان با typer' },
      { k: 'فرانت‌اند', v: 'Next.js 16 با next-intl و Tailwind 4؛ فونت‌های Vazirmatn، Noto Nastaliq و Amiri' },
      { k: 'اتصال‌ها', v: 'ربات تلگرام مدیر، Google Meet با OAuth، صف کار و worker برای یادآورها و خلاصه‌ی روزانه' },
      { k: 'تست و استقرار', v: 'pytest روی PostgreSQL واقعی، GitHub Actions و Docker' },
    ],
    challenges: [
      { t: 'رزرو بدون تداخل', d: 'هنگام درخواست، ردیف آن زمان در دیتابیس قفل می‌شود و هر زمان فقط یک درخواست فعال دارد؛ هر کاربر هم سقف درخواست باز دارد.' },
      { t: 'مخاطب در هر منطقه‌ی زمانی', d: 'همه‌ی زمان‌ها UTC ذخیره می‌شوند و به ساعت محلی کاربر و وقت ایران نمایش داده می‌شوند؛ برای خارج از ایران تقویم میلادی.' },
      { t: 'توسعه بدون سرویس خارجی', d: 'کلاینت‌های تلگرام و گوگل نسخه‌ی آزمایشی دارند تا همه‌چیز بدون VPN و کلید اجرا و تست شود.' },
      { t: 'هویت بصری', d: 'نقش هندسی، قاب محرابی و کتیبه‌ی زیر هدر، با خوشنویسی نستعلیق.' },
    ],
    shots: [
      { src: '/projects/rowzeh/home.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/rowzeh/booking.webp', cap: 'تقویم زمان‌های آزاد' },
      { src: '/projects/rowzeh/a-dash.webp', cap: 'پنل مدیریت' },
      { src: '/projects/rowzeh/a-calendar.webp', cap: 'تعریف زمان‌های آزاد' },
      { src: '/projects/rowzeh/a-request.webp', cap: 'یک درخواست و گفت‌وگوی آن' },
    ],
    mobile: [
      { src: '/projects/rowzeh/m-home.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/rowzeh/m-booking.webp', cap: 'رزرو' },
    ],
    sample: true,
  },
};
