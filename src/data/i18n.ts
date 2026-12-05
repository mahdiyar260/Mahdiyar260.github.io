// Two languages: Persian at /, English at /en/. Everything a page needs comes from content(lang).
import { SITE, CONTACTS, PROJECTS, EDUCATION, SKILLS, PAGES, type Project, type ProjectPage } from './site';
import { SITE_EN, CONTACTS_EN, PROJECTS_EN, EDUCATION_EN, PAGES_EN } from './site.en';

export type Lang = 'fa' | 'en';
export const LANGS: Lang[] = ['fa', 'en'];

/** Address of a page in a language: href('en', '/projects/fava/') -> '/en/projects/fava/'. */
export const href = (lang: Lang, path = '/') => (lang === 'fa' ? path : `/en${path}`);

const UI = {
  fa: {
    dir: 'rtl', locale: 'fa_IR', switchTo: 'en' as Lang, switchLabel: 'EN', switchAria: 'English version', switchTip: 'تغییر زبان به انگلیسی',
    skip: 'رفتن به محتوا', sections: 'بخش‌ها', work: 'نمونه‌کارها', about: 'دوره‌ها و مهارت‌ها', contact: 'ارتباط',
    studyLine: 'دانشجوی مهندسی کامپیوتر دانشگاه تهران', tag1: 'طراحی و اجرای انواع سایت', tag2: ['کارآمد', 'زیبا', 'ایمن'],
    contactTitle: 'راه‌های ارتباطی', mentor: 'منتورینگ باسلام', more: 'مشاهده‌ی بیشتر',
    blurb: { fava: 'معرفی شرکت فاوا نشر نوین در حوزه‌ی اجرای شبکه، دوربین مدار بسته و هوشمندسازی ساختمان', mohsen: 'سایت رزرو تئاتر گروه فرهنگی هنری محسن به همراه پنل مدیریت کامل', aimprime: 'ساخت ویدیو تبلیغاتی با هوش مصنوعی از صفر تا صد', kalano: 'پلتفرم مدیریت هوشمند انبار', viralizer: 'مدیریت خودکار و هوشمند چنل یوتیوب و تلاش مداوم برای وایرال کردن ویدیوها', rowzeh: 'سایتی برای معرفی و برگزاری مجالس آنلاین.' } as Record<string, string>,
    latest: 'آخرین کارها',
    stepText: ['نسخه‌ی اولیه و ابتدایی از سایت گروه فرهنگی هنری محسن.', 'مدیریت پروژه‌ها، وظایف و سطح دسترسی اعضای تیم.', 'بررسی هوشمند، و رد یا تایید یک ویدیو بر اساس قوانین مشخص.'],
    modTitle: 'Video Moderation', teamTitle: 'TeamWork Management', modAlt: 'اجرای برنامه‌ی بررسی ویدیو در ترمینال لینوکس',
    cats: { prog: 'برنامه‌نویسی', web: 'وب', tools: 'ابزار' } as Record<string, string>,
    theme: 'تغییر تم روشن و تیره', study: 'دانشجوی مهندسی کامپیوتر', uni: 'دانشگاه تهران',
    seeWork: 'دیدن نمونه‌کارها', talk: 'بیا صحبت کنیم', photo: (n: string) => `عکس ${n}`, available: 'آماده‌ی پروژه‌ی جدید',
    workLead: 'هر پروژه دنیای خودش را دارد. روی هر کدام بزنید تا خودش را معرفی کند.',
    cover: (n: string) => `نمایی از ${n}`, open: 'معرفی پروژه',
    first: 'اولین گام‌ها', firstLead: 'پروژه‌هایی که مسیر از آن‌ها شروع شد؛ هر کدام یک مسئله‌ی واقعی را حل کرد.',
    tarTitle: 'همیشه امیر',
    tarText: 'سامانه‌ی رزرو «همیشه امیر» برای گروه فرهنگی هنری محسن و نمایش «ترسایان»: کد تأیید پیامکی، ظرفیت هر روز و ثبت حضور مهمان‌ها در پنل مدیریت.',
    tarAlt: 'صفحه‌ی اول سامانه‌ی رزرو همیشه امیر، روی موبایل', teamAlt: 'مستندات زنده‌ی سرویس مدیریت پروژه و کار تیمی',
    tarStat: ['۲٬۰۰۰', 'رزرو در یک ماه'],
    teamText: 'سرویس مدیریت پروژه و کار تیمی: پروژه‌ها، وظایف، اعضا و سطح دسترسی هر نفر، برای یک اپلیکیشن که با یک برنامه‌نویس فرانت‌اند ساختیم.',
    termAria: 'نمونه‌ی اجرای برنامه‌ی بررسی ویدیو در ترمینال',
    modText: 'بررسی خودکار محتوای ویدیو از نظر تصویر و صدا، در دو نسخه: با مدل‌های محلی روی GPU، و با سرویس‌های ابری که یک ویدیوی یک‌دقیقه‌ای را زیر ۱۰ ثانیه بررسی می‌کند.',
    courses: 'دوره‌های گذرانده‌شده', core: 'مهارت‌های اصلی', used: 'در پروژه‌ها به کار برده‌ام',
    contactLead: 'برای مشاوره یا سفارش پروژه، از هر راهی که راحت‌ترید پیام بدهید.',
    foot: 'ساخته‌شده با دقت، برای کسب‌وکار شما',
    // project pages
    back: (n: string) => `نمونه‌کارهای ${n}`, live: 'مشاهده در وب', replay: 'پخش دوباره‌ی ورودی',
    glance: 'در یک نگاه', tech: 'توضیح فنی', gallery: 'گالری تصاویر', stack: 'استک', challenges: 'چالش‌ها و راه‌حل‌ها',
    role: 'نقش', roleV: 'توسعه‌دهنده‌ی فول‌استک', roleNote: 'به‌تنهایی، از صفر تا دیپلوی', duration: 'مدت', status: 'وضعیت',
    ownProduct: 'محصول شخصی، بدون کارفرما', liveNow: 'آنلاین', testimonial: 'نظر کارفرما', desktop: 'روی دسکتاپ',
    sample: 'تصاویر از اجرای واقعی نرم‌افزار گرفته شده‌اند، اما داده‌های داخل آن‌ها نمونه و ساختگی است تا اطلاعات کارفرما محفوظ بماند.',
    mobile: 'روی موبایل', onMobile: (c: string) => `${c} در موبایل`,
    soon: 'صفحه‌ی کامل این پروژه، با ورودی خودش و گالری تصاویر، به‌زودی اینجاست.',
    madeBy: ['این پروژه را ', ' طراحی و اجرا کرده است.'], order: 'سفارش پروژه‌ی مشابه', next: 'پروژه‌ی بعدی:',
    close: 'بستن', prev: 'قبلی', nextImg: 'بعدی', skipIntro: 'رد کردن',
  },
  en: {
    dir: 'ltr', locale: 'en_US', switchTo: 'fa' as Lang, switchLabel: 'فا', switchAria: 'نسخه‌ی فارسی', switchTip: 'Switch language to Persian',
    skip: 'Skip to content', sections: 'Sections', work: 'Work', about: 'Courses & skills', contact: 'Contact',
    studyLine: 'Computer Engineering student, University of Tehran', tag1: 'Website design & development', tag2: ['Functional', 'Beautiful', 'Secure'],
    contactTitle: 'Get in touch', mentor: 'Basalam mentoring', more: 'View more',
    blurb: { fava: 'Introducing FAVA Nashr Novin, a company in networking, CCTV and smart-building installation.', mohsen: 'The theatre booking website of the Mohsen Cultural & Artistic Group, with a full admin panel.', aimprime: 'Making video ads with AI, from start to finish.', kalano: 'A smart inventory management platform.', viralizer: 'Automatic, smart management of a YouTube channel, and a constant push to make videos go viral.', rowzeh: 'A website to introduce and organise online gatherings.' } as Record<string, string>,
    latest: 'Latest work',
    stepText: ['An early, first version of the Mohsen Cultural & Artistic Group’s website.', 'Projects, tasks and the access level of each team member.', 'Smart review, and approving or rejecting a video based on set rules.'],
    modTitle: 'Video Moderation', teamTitle: 'TeamWork Management', modAlt: 'The video moderation program running in a Linux terminal',
    cats: { prog: 'Programming', web: 'Web', tools: 'Tools' } as Record<string, string>,
    theme: 'Switch light and dark theme', study: 'Computer Engineering student', uni: 'University of Tehran',
    seeWork: 'See my work', talk: 'Let’s talk', photo: (n: string) => `Photo of ${n}`, available: 'Available for new projects',
    workLead: 'Every project has its own world. Open one and let it introduce itself.',
    cover: (n: string) => `A view of ${n}`, open: 'View project',
    first: 'First steps', firstLead: 'The projects where it all started. Each one solved a real problem.',
    tarTitle: 'Hamishe Amir',
    tarText: 'The “Hamishe Amir” booking site for the play “Tarsayan” by the Mohsen Cultural & Artistic Group: SMS confirmation codes, a capacity for each day and guest check-in in the admin panel.',
    tarAlt: 'The first screen of the Hamishe Amir booking site, on a phone', teamAlt: 'The live documentation of the project and teamwork service',
    tarStat: ['2,000', 'bookings in one month'],
    teamText: 'A project and teamwork service: projects, tasks, members and each person’s access level, built for an app together with a front-end developer.',
    termAria: 'Example run of the video moderation program in a terminal',
    modText: 'Automatic checking of a video’s picture and sound, in two versions: with local models on a GPU, and with cloud services that check a one-minute video in under 10 seconds.',
    courses: 'Courses completed', core: 'Core skills', used: 'Also used in projects',
    contactLead: 'For advice or a new project, message me wherever is easiest for you.',
    foot: 'Built with care, for your business',
    back: (n: string) => `Work by ${n}`, live: 'View on the web', replay: 'Replay the opening',
    glance: 'At a glance', tech: 'Technical details', gallery: 'Gallery', stack: 'Stack', challenges: 'Challenges and solutions',
    role: 'Role', roleV: 'Full-stack developer', roleNote: 'Solo, from scratch to deployment', duration: 'Time', status: 'Status',
    ownProduct: 'My own product, no client', liveNow: 'Live', testimonial: 'From the client', desktop: 'On desktop',
    sample: 'These pictures are taken from the real, running software, but the data in them is made up to keep the client’s information private.',
    mobile: 'On mobile', onMobile: (c: string) => `${c} on mobile`,
    soon: 'This project’s full page, with its own opening and gallery, is coming soon.',
    madeBy: ['Designed and built by ', '.'], order: 'Start a similar project', next: 'Next project:',
    close: 'Close', prev: 'Previous', nextImg: 'Next', skipIntro: 'Skip',
  },
};

export function content(lang: Lang) {
  const t = UI[lang];
  if (lang === 'fa') return { t, SITE, CONTACTS, PROJECTS, EDUCATION, SKILLS, PAGES };

  const projects: Project[] = PROJECTS.map((p) => ({ ...p, ...PROJECTS_EN[p.slug], status: p.status && PROJECTS_EN[p.slug]?.status }));
  const pages: Record<string, ProjectPage> = {};
  for (const [slug, pg] of Object.entries(PAGES)) {
    const en = PAGES_EN[slug];
    pages[slug] = {
      ...pg,
      duration: en.duration,
      milestone: en.milestone,
      glance: en.glance,
      facts: en.facts,
      stack: en.stack,
      challenges: en.challenges,
      shots: pg.shots.map((s, i) => ({ ...s, cap: en.caps[i] ?? s.cap })),
      mobile: pg.mobile.map((s, i) => ({ ...s, cap: en.mobileCaps[i] ?? s.cap })),
    };
  }
  const contacts = CONTACTS.map((c) => ({ ...c, ...CONTACTS_EN[c.key] }));
  return { t, SITE: { ...SITE, ...SITE_EN }, CONTACTS: contacts, PROJECTS: projects, EDUCATION: EDUCATION_EN, SKILLS, PAGES: pages };
}
