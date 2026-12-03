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
  sample?: boolean;                    // the data in the pictures is made up
  introNote?: string;                  // what the opening video shows, when it isn't an animation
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
    theme: { bg: '#0d0b1d', ink: '#f1ecfb', accent: '#b89cf0', soft: '#2a2150' },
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
    theme: { bg: '#f5f0ea', ink: '#1f1a2e', accent: '#6d28d9', soft: '#ece3f7' },
    art: 'clapper',
    cover: '/projects/aimprime/cover.webp',
  },
  {
    slug: 'kalano',
    name: 'کالانو',
    nameEn: 'Kalano',
    kind: 'نرم‌افزار انبارداری',
    summary: 'مدیریت انبار برای چند شرکت روی یک سامانه: موجودی، تاریخ انقضا، ورود و خروج کالا، هشدارها و دسترسی دقیق برای هر کارمند.',
    tags: ['چند شرکت', 'هشدار انقضا', 'گزارش حرکت کالا'],
    url: 'https://kandoo.brjp.onrender.com',
    theme: { bg: '#f5f7fb', ink: '#14213d', accent: '#2a6ae0', soft: '#dde6f8' },
    art: 'shelves',
    cover: '/projects/kalano/cover.webp',
  },
  {
    slug: 'viralizer',
    name: 'YouTube Viralizer',
    nameEn: 'YouTube Viralizer',
    kind: 'سیستم رشد کانال یوتیوب',
    summary: 'ویدیوهای موفق هر حوزه را بررسی می‌کند، عنوان و تامبنیل می‌سازد، ویدیو را منتشر می‌کند و بعد لحظه‌هایی را که بیننده می‌رود پیدا می‌کند.',
    tags: ['انتشار خودکار', 'تحلیل ویدیو', 'ساخت تامبنیل'],
    url: 'https://yv-tools.duckdns.org',
    theme: { bg: '#0f1115', ink: '#e7eaee', accent: '#7c8cff', soft: '#1c2029' },
    art: 'curve',
    cover: '/projects/viralizer/cover.webp',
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
  kalano: {
    intro: { video: '/projects/kalano/intro.mp4', poster: '/projects/kalano/poster.webp', skip: 'رد کردن' },
    introNote: 'ورودی همین صفحه، خود کالانوست: صفحه‌ی آغاز، ورود و رفتن به انبار.',
    headline: ['انبار شما،', 'همیشه زیر نظر'],
    label: 'CASE STUDY',
    highlights: [
      { t: 'چند شرکت روی یک سامانه', d: 'هر شرکت با کد خودش وارد می‌شود و اطلاعاتش کاملاً جدا از بقیه نگه داشته می‌شود؛ مناسب فروش به‌صورت اشتراک ماهانه.' },
      { t: 'هشدار انقضا و کمبود', d: 'کالایی که تاریخش نزدیک است یا موجودی‌اش کم شده خودکار علامت می‌خورد، و موقع مصرف اول کالای زودتر منقضی برداشته می‌شود.' },
      { t: 'ورود و خروج با مانده‌ی لحظه‌ای', d: 'هر حرکت کالا با تاریخ شمسی، مسئول، دلیل و مانده ثبت می‌شود و از گزارش‌ها خروجی اکسل گرفته می‌شود.' },
      { t: 'دسترسی دقیق برای هر کارمند', d: 'انباردار، مسئول خرید و حسابدار هر کدام فقط کار خودشان را می‌بینند؛ همه‌ی کارها در گزارش فعالیت ثبت می‌شود.' },
      { t: 'فارسی و انگلیسی، روشن و تیره', d: 'روی موبایل و کامپیوتر، به هر دو زبان و با تم روشن یا تیره.' },
    ],
    shots: [
      { src: '/projects/kalano/items.webp', cap: 'موجودی انبار با وضعیت هر کالا' },
      { src: '/projects/kalano/login0.webp', cap: 'صفحه‌ی اول بعد از ورود' },
      { src: '/projects/kalano/movements.webp', cap: 'آمار ورود و خروج با مانده‌ی هر ردیف' },
      { src: '/projects/kalano/alerts.webp', cap: 'هشدارهای انقضا و کمبود موجودی' },
      { src: '/projects/kalano/item.webp', cap: 'جزئیات یک کالا و بچ‌های آن' },
      { src: '/projects/kalano/users.webp', cap: 'کارمندان و نقش هر کدام' },
      { src: '/projects/kalano/storage.webp', cap: 'مکان‌های نگهداری' },
      { src: '/projects/kalano/dark-items.webp', cap: 'تم تیره' },
      { src: '/projects/kalano/dark-dash.webp', cap: 'صفحه‌ی اول در تم تیره' },
    ],
    mobile: [
      { src: '/projects/kalano/m-dash.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/kalano/m-items.webp', cap: 'موجودی' },
    ],
    facts: [
      { k: 'نوع', v: 'نرم‌افزار تحت وب انبارداری' },
      { k: 'کاربران', v: 'چند شرکت، هر کدام با کارمندان خودش' },
      { k: 'زبان‌ها', v: 'فارسی و انگلیسی' },
      { k: 'وضعیت', v: 'نسخه‌ی اول آماده؛ بخش مالی در حال ساخت' },
    ],
    sample: true,
  },
  aimprime: {
    intro: { video: '/projects/aimprime/intro.mp4', poster: '/projects/aimprime/poster.webp', skip: 'Skip' },
    headline: ['از سایت برند،', 'تا ویدیوی تبلیغاتی'],
    label: 'CASE STUDY',
    highlights: [
      { t: 'برند را خودش می‌شناسد', d: 'آدرس سایت را می‌دهید؛ لوگو، رنگ‌ها، محصولات و لحن برند بیرون کشیده می‌شود و پروفایل برند با امتیاز کامل‌بودنش ساخته می‌شود.' },
      { t: 'استودیوی قدم‌به‌قدم', d: 'محصول، هدف، سبک، مکان، مجری، قاب، شروع، سناریو، متن و پیش‌نمایش؛ هر وقت خواستید به قدم قبل برمی‌گردید.' },
      { t: 'قوانین تبلیغ، کنترل‌شده', d: 'سناریو پیش از ساخت بررسی می‌شود تا فقط همان محصول نشان داده شود و ادعای نادرستی در تبلیغ نباشد.' },
      { t: 'هزینه‌ی شفاف', d: 'پیش از ساخت ویدیو هزینه‌اش نمایش داده می‌شود و مصرف هر بخش برای مدیر ثبت می‌شود.' },
      { t: 'تیم و دسترسی', d: 'برای هر برند عضو دعوت می‌کنید و مشخص می‌کنید هر نفر چه کاری می‌تواند بکند.' },
    ],
    shots: [
      { src: '/projects/aimprime/studio2.webp', cap: 'استودیو: انتخاب محصول برای تبلیغ' },
      { src: '/projects/aimprime/home.webp', cap: 'صفحه‌ی اول: برندها و ویدیوهای ساخته‌شده' },
      { src: '/projects/aimprime/products.webp', cap: 'محصولات برند' },
      { src: '/projects/aimprime/identity.webp', cap: 'هویت برند و امتیاز کامل‌بودن آن' },
      { src: '/projects/aimprime/studio3.webp', cap: 'قدم دوم: بررسی محصول برای تعیین هدف ویدیو' },
      { src: '/projects/aimprime/hooks.webp', cap: 'الگوهای شروع تبلیغ، قابل مدیریت' },
      { src: '/projects/aimprime/team.webp', cap: 'تیم برند' },
    ],
    mobile: [
      { src: '/projects/aimprime/m-home.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/aimprime/m-studio.webp', cap: 'استودیو' },
      { src: '/projects/aimprime/m-identity.webp', cap: 'هویت برند' },
    ],
    facts: [
      { k: 'نوع', v: 'سامانه‌ی ساخت ویدیوی تبلیغاتی' },
      { k: 'خروجی', v: 'ویدیوی کوتاه ۱۵ ثانیه‌ای در قاب‌های مختلف' },
      { k: 'زبان', v: 'انگلیسی' },
      { k: 'کاربران', v: 'چند برند، هر کدام با تیم خودش' },
    ],
    sample: true,
  },
  mohsen: {
    intro: { video: '/projects/mohsen/intro.mp4', poster: '/projects/mohsen/poster.webp', skip: 'رد کردن' },
    headline: ['از پرده‌ی اول،', 'تا آخرین صندلی'],
    label: 'CASE STUDY',
    highlights: [
      { t: 'معرفی نمایش‌ها', d: 'پوستر، عوامل، زمان و مکان اجرا؛ نمایشی که در حال اجراست بالای صفحه‌ی اول قرار می‌گیرد.' },
      { t: 'رزرو با شماره‌ی موبایل', d: 'بدون رمز عبور: کد پیامکی، انتخاب سانس، تعداد آقایان و بانوان، و یک کد رزرو برای ورود.' },
      { t: 'پذیرش دم در', d: 'جست‌وجوی کد یا نام سرگروه و ثبت حضور با یک لمس روی گوشی؛ تعداد حاضران همان لحظه دیده می‌شود.' },
      { t: 'آمار هر سانس', d: 'ظرفیت، رزروشده، حاضران و درصد پرشدن هر سانس، با نمودار و خروجی اکسل از فهرست مهمان‌ها.' },
      { t: 'نظرسنجی و نظر تماشاگران', d: 'بعد از نمایش، نظرسنجی برای کسانی که آمده‌اند؛ نظرها پس از تأیید مدیر نمایش داده می‌شوند.' },
    ],
    shots: [
      { src: '/projects/mohsen/home.webp', cap: 'صفحه‌ی اول با نمایش در حال اجرا' },
      { src: '/projects/mohsen/home2.webp', cap: 'آرشیو نمایش‌ها و معرفی گروه' },
      { src: '/projects/mohsen/play.webp', cap: 'صفحه‌ی نمایش' },
      { src: '/projects/mohsen/play2.webp', cap: 'رزرو: انتخاب سانس و تعداد نفرات' },
      { src: '/projects/mohsen/play3.webp', cap: 'نظرسنجی و نظرات تماشاگران' },
      { src: '/projects/mohsen/a-dash.webp', cap: 'پنل مدیریت' },
      { src: '/projects/mohsen/a-plays.webp', cap: 'نمایش‌ها با درصد پرشدن و رزروها' },
      { src: '/projects/mohsen/a-sessions.webp', cap: 'آمار و نمودار پرشدن سانس‌ها' },
      { src: '/projects/mohsen/a-play-res.webp', cap: 'فهرست رزروها با جست‌وجو و فیلتر' },
      { src: '/projects/mohsen/a-reception.webp', cap: 'پذیرش و ثبت حضور در ورودی' },
    ],
    mobile: [
      { src: '/projects/mohsen/m-home.webp', cap: 'صفحه‌ی اول' },
      { src: '/projects/mohsen/m-play.webp', cap: 'صفحه‌ی نمایش' },
      { src: '/projects/mohsen/m-play2.webp', cap: 'رزرو' },
      { src: '/projects/mohsen/m-a-reception.webp', cap: 'پذیرش با گوشی' },
    ],
    facts: [
      { k: 'نوع', v: 'سایت معرفی و رزرو بلیت' },
      { k: 'کاربران', v: 'تماشاگران و مدیران گروه' },
      { k: 'ورود', v: 'با کد پیامکی، بدون رمز' },
      { k: 'وضعیت', v: 'به‌زودی آنلاین' },
    ],
    sample: true,
  },
  viralizer: {
    intro: { video: '/projects/viralizer/intro.mp4', poster: '/projects/viralizer/poster.webp', skip: 'Skip' },
    introNote: 'ورودی همین صفحه، خود پنل است: ورود، نمای کلی و گزارش یک ویدیو.',
    headline: ['ویدیو منتشر می‌شود،', 'سیستم حواسش هست'],
    label: 'CASE STUDY',
    highlights: [
      { t: 'از پوشه تا یوتیوب', d: 'ویدیو را در گوگل‌درایو می‌گذارید؛ عنوان، توضیحات، هشتگ و چند تامبنیل آماده می‌شود و بعد از تأیید شما در زمان مناسب منتشر می‌شود.' },
      { t: 'تامبنیل از فریم‌های واقعی', d: 'چند گزینه از بهترین فریم‌های خود ویدیو، با تیتر و فونت کانال؛ شما یکی را انتخاب می‌کنید.' },
      { t: 'گزارش روزهای ۲، ۷، ۱۴ و ۳۰', d: 'نرخ کلیک، ماندگاری بیننده و لحظه‌هایی که بیننده می‌رود پیدا می‌شود و با ویدیوهای موفق همان حوزه مقایسه می‌شود.' },
      { t: 'پیشنهاد عنوان و تامبنیل تازه', d: 'اگر بسته‌بندی ویدیو ضعیف باشد نسخه‌ی تازه پیشنهاد می‌شود؛ تا تأیید نکنید چیزی در یوتیوب عوض نمی‌شود.' },
      { t: 'قبل و بعد هر تغییر', d: 'اثر هر تغییر با بازدید روزانه نشان داده می‌شود تا معلوم باشد چه چیزی واقعاً جواب داده است.' },
    ],
    shots: [
      { src: '/projects/viralizer/retention.webp', cap: 'ماندگاری بیننده، لحظه‌ی ریزش و پیشنهادها' },
      { src: '/projects/viralizer/overview.webp', cap: 'نمای کلی کانال‌ها و کارها' },
      { src: '/projects/viralizer/video.webp', cap: 'یک ویدیو: عنوان فعلی و عنوان پیشنهادی' },
      { src: '/projects/viralizer/review.webp', cap: 'انتخاب تامبنیل پیش از انتشار' },
      { src: '/projects/viralizer/results.webp', cap: 'نتیجه‌ی همه‌ی ویدیوها' },
      { src: '/projects/viralizer/report.webp', cap: 'گزارش روز ۳۰' },
      { src: '/projects/viralizer/sheet.webp', cap: 'جدول انتشار' },
      { src: '/projects/viralizer/channels.webp', cap: 'کانال‌های متصل' },
      { src: '/projects/viralizer/tasks.webp', cap: 'برنامه‌ی کارهای خودکار' },
    ],
    mobile: [
      { src: '/projects/viralizer/m-home.webp', cap: 'ویدیوها' },
      { src: '/projects/viralizer/m-video.webp', cap: 'یک ویدیو' },
    ],
    facts: [
      { k: 'نوع', v: 'سیستم انتشار و تحلیل یوتیوب' },
      { k: 'اتصال‌ها', v: 'یوتیوب، گوگل‌درایو و گوگل‌شیت' },
      { k: 'زبان', v: 'انگلیسی' },
      { k: 'کار خودکار', v: 'انتشار، گزارش و پشتیبان‌گیری شبانه' },
    ],
    sample: true,
  },
};
