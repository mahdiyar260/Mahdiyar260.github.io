// English text for the site. Pictures, colours and links come from site.ts; only the words live here.

export const SITE_EN = {
  name: 'Mahdiyar Afsari',
  title: 'Full-stack developer',
  lead: 'Custom websites and software for your business: functional, beautiful and secure.',
  description:
    'Mahdiyar Afsari, full-stack developer and Computer Engineering student at the University of Tehran. Custom websites and software for businesses.',
};

export const CONTACTS_EN: Record<string, { label: string; value?: string }> = {
  phone: { label: 'Call', value: '+98 901 615 0102' },
  whatsapp: { label: 'WhatsApp', value: '+98 901 615 0102' },
  telegram: { label: 'Telegram' },
  eitaa: { label: 'Eitaa' },
  bale: { label: 'Bale' },
  email: { label: 'Email' },
  linkedin: { label: 'LinkedIn' },
  github: { label: 'GitHub' },
};

export const PROJECTS_EN: Record<string, { name: string; kind: string; summary: string; tags: string[]; status?: string }> = {
  fava: {
    name: 'FAVA Nashr Novin',
    kind: 'Company website',
    summary: 'The website of a company that installs networks, CCTV and smart-building systems. In Persian and Arabic, with an opening that starts from a camera lens.',
    tags: ['Bilingual', 'Full SEO', 'Gallery & video'],
  },
  mohsen: {
    name: 'Mohsen Cultural & Artistic Group',
    kind: 'Ticket booking system',
    summary: 'Shows and online ticket booking with SMS sign-in, showtime selection, audience surveys and a full admin panel for the group.',
    tags: ['Online booking', 'Admin panel', 'Reports & surveys'],
    status: 'Coming soon',
  },
  aimprime: {
    name: 'aimprime',
    kind: 'Video ad studio',
    summary: 'Learns your brand from its website, suggests ad ideas, writes a 15-second script and delivers a finished video ad.',
    tags: ['AI', 'Video production', 'Many brands'],
  },
  kalano: {
    name: 'Kandoo',
    kind: 'Inventory software',
    summary: 'Inventory for many companies on one system: stock, expiry dates, goods in and out, alerts, and the right access for every employee.',
    tags: ['Many companies', 'Expiry alerts', 'Stock movement reports'],
  },
  viralizer: {
    name: 'yv-tools',
    kind: 'YouTube channel growth system',
    summary: 'Studies the best videos in a niche, writes titles and makes thumbnails, publishes the video, then finds the moments where viewers leave.',
    tags: ['Auto publishing', 'Video analytics', 'Thumbnails'],
  },
  rowzeh: {
    name: 'Rowzeh Online',
    kind: 'Online gatherings website',
    summary: 'A website to introduce and organise online gatherings for a religious community.',
    tags: ['In progress'],
    status: 'In progress',
  },
};

export const EDUCATION_EN = {
  degree: { title: 'B.Sc. in Computer Engineering', place: 'University of Tehran', note: 'In progress' },
  mentorship: { title: 'Three-month backend mentorship', place: 'Basalam', note: 'FastAPI · PostgreSQL · Redis' },
  courses: [
    { cat: 'prog', topic: 'Python', teachers: 'Jadi, Dr. Kazem Fouladi Ghaleh, Eng. Razieh Ghiasi, Dr. Farshid Shirafkan, Eng. Erfan Saberi' },
    { cat: 'prog', topic: 'C++', teachers: 'Quera College, Dr. Farshid Shirafkan, Dr. Kazem Fouladi Ghaleh, Eng. Razieh Ghiasi' },
    { cat: 'tools', topic: 'Git', teachers: 'Jadi Mirmirani' },
    { cat: 'web', topic: 'Web', sub: 'HTML, CSS, JavaScript', teachers: 'Eng. Amir Abdollahi' },
  ],
};

/** Project pages in English: captions follow the order of the pictures in site.ts. */
export type PageEn = {
  duration: string;
  milestone?: { v: string; t: string };
  glance: string;
  facts: { k: string; v: string }[];
  stack: { k: string; v: string }[];
  challenges: { t: string; d: string }[];
  caps: string[];
  mobileCaps: string[];
};

export const PAGES_EN: Record<string, PageEn> = {
  fava: {
    duration: '2 weeks, from scratch to deployment',
    glance:
      'The website of FAVA Nashr Novin, a company that installs networks, CCTV, server rooms and smart-building systems. It is a single-page site in Persian and Arabic that shows the company’s services, completed projects, partner brands and a gallery of photos and videos. It opens with a camera lens that looks around and turns into the FAVA logo. All content is managed from one data file and one media folder, and publishing takes a single command.',
    facts: [
      { k: 'Type', v: 'Single-page company website' },
      { k: 'Languages', v: 'Persian and Arabic' },
      { k: 'Hosting', v: 'cPanel host; ready for Cloudflare' },
    ],
    stack: [
      { k: 'Framework', v: 'Astro 7 with a fully static build and TypeScript; no client framework, minimal JavaScript' },
      { k: 'Look', v: 'Plain CSS, self-hosted Vazirmatn and JetBrains Mono, animation with SVG and the Web Animations API' },
      { k: 'Media', v: 'A Node script with sharp and ffmpeg: video covers, size and duration of every file, and a tiny blurred placeholder (LQIP) for every image' },
      { k: 'SEO', v: 'Sitemap and robots built at build time, hreflang between Persian and Arabic, schema.org structured data (JSON-LD)' },
      { k: 'Publishing', v: 'A deploy script that uploads only changed files over FTP or cPanel’s own API; a Cloudflare Workers config as an alternative host' },
    ],
    challenges: [
      { t: 'A cinematic opening that doesn’t slow the page', d: 'The lens animation is built with SVG and the Web Animations API, and while it plays every image on the page downloads in the background. Any tap, key or scroll skips it, and with “reduce motion” turned on it plays a short version.' },
      { t: 'Two right-to-left languages from one source', d: 'Every text lives in one data file in both languages; the Arabic page at /ar/ is built from the same components, and hreflang and the sitemap are generated automatically.' },
      { t: 'Heavy media on an ordinary host', d: 'Each image shows a few-byte blurred preview until the real one arrives. The smart-home clips play muted and only while on screen, and open full screen with sound on a tap.' },
      { t: 'Adding content without a developer', d: 'The client just drops a photo or video into a folder; covers and sizes are made at build time and deploy sends only the files that changed.' },
    ],
    caps: ['Home page', 'Services', 'Smart home with self-playing clips', 'Completed projects', 'Partner brands', 'Photo and video gallery', 'Contact', 'The Arabic version'],
    mobileCaps: ['Home', 'Services', 'Gallery'],
  },
  mohsen: {
    duration: '1 month',
    milestone: { v: 'More than 1,000 bookings in two weeks', t: 'The first version of this system, “Hamishe Amir”' },
    glance:
      'The website of the Mohsen Cultural & Artistic Group, for presenting its plays and booking tickets online. Theatre-goers sign in with their mobile number and an SMS code, choose a showtime and the number of men and women, and get a booking code. The group’s managers run plays, showtimes, bookings, door check-in, surveys and audience comments from one complete admin panel. The first version of this system, “Hamishe Amir”, took more than 1,000 bookings in two weeks; the new one goes well beyond booking and covers the group’s whole workflow.',
    facts: [
      { k: 'Type', v: 'Showcase and ticket booking with an admin panel' },
      { k: 'Users', v: 'Audience and the group’s managers' },
      { k: 'Sign-in', v: 'SMS code, no password' },
    ],
    stack: [
      { k: 'Backend', v: 'FastAPI with SQLAlchemy 2 and PostgreSQL, migrations with Alembic' },
      { k: 'Frontend', v: 'Next.js 16 and React 19, separate from the API; right-to-left, Jalali calendar with jalaali-js, animation with framer-motion' },
      { k: 'Auth', v: 'Two separate JWT token types: the audience with a one-time SMS code (the first sign-in is the sign-up), admins with username and password' },
      { k: 'API design', v: 'Every entity has the same four operations (create, read, update, soft-deactivate); bookings, comments and surveys are nested under each play' },
      { k: 'Reports', v: 'Showtime fill statistics and charts, and an Excel export of the guest list with openpyxl' },
    ],
    challenges: [
      { t: 'The last seats, never oversold', d: 'When booking, the showtime row is locked in the database (SELECT … FOR UPDATE) so two simultaneous requests can’t both take the last seats. A lock on the user’s row also stops one person from booking twice at the same moment.' },
      { t: 'The theatre’s real rules', d: 'Booking closes a few hours before the show, changes lock after a set time, each booking has a cap on men and women, and seats can be held for guests; all configurable from the panel.' },
      { t: 'Fast check-in at the door', d: 'Search a booking code or the group leader’s name and check them in with one tap on a phone; each showtime’s attendance updates instantly.' },
      { t: 'Surveys only for those who came', d: 'After the show only checked-in guests see the survey: rating, multiple-choice and text questions, with aggregated results in the panel. Comments appear after an admin approves them.' },
      { t: 'A home page that is always alive', d: 'Only one play is “now showing” at a time and leads the home page; if none is active, fallback content is shown.' },
    ],
    caps: ['Home page with the current play', 'A play’s page', 'Booking: showtime and number of guests', 'Past plays and the group', 'Admin panel', 'Plays with fill rate and bookings', 'Showtime statistics and chart', 'Bookings with search and filters', 'Door check-in', 'Setting up the after-show survey', 'Approving audience comments', 'A play’s settings'],
    mobileCaps: ['Home', 'A play', 'Booking', 'Check-in on a phone'],
  },
  aimprime: {
    duration: '1 month of research and 1 month of development',
    glance:
      'A studio that makes short video ads for businesses. You give it a brand’s website; it reads the site and pulls out the logo, colours, products and tone of voice. Then, in an 11-step studio, you choose the product, goal, style, place, presenter and frame, pick one of the suggested openings, and get a 15-second scenario and script. The final plan is sent to a video generation service and you receive the finished video.',
    facts: [
      { k: 'Output', v: '15-second video in six aspect ratios' },
      { k: 'Users', v: 'Many brands, each with its own team' },
      { k: 'Interface', v: 'English' },
    ],
    stack: [
      { k: 'Backend', v: 'FastAPI, SQLAlchemy 2, PostgreSQL 16 and Alembic' },
      { k: 'Frontend', v: 'Next.js 16, React 19, Tailwind 4 and Radix UI with the Outfit font; warm cream light theme and navy dark theme' },
      { k: 'AI', v: 'A provider-agnostic layer for any OpenAI-compatible API and Anthropic; a separate model per task, with editable prices' },
      { k: 'Background jobs', v: 'A job queue on PostgreSQL itself with FOR UPDATE SKIP LOCKED and a separate worker' },
      { k: 'Video', v: 'Higgsfield connected over OAuth, with encrypted credentials refreshed automatically' },
      { k: 'Storage & deploy', v: 'Cloudflare R2 (S3-compatible) for images and videos; one Docker image for API and web' },
    ],
    challenges: [
      { t: 'Safely reading any brand’s website', d: 'The crawler respects robots.txt and sitemaps and is SSRF-safe (it never opens internal network addresses). Shopify and WooCommerce catalogues and schema.org data are read directly; only unstructured text goes to the language model. The result is a draft that is saved only after the user confirms it.' },
      { t: 'Reliable structured output from models', d: 'Every model answer is validated against a Pydantic schema; if it is wrong, the errors go back to the model to fix. For models without JSON Schema support, the schema is placed in the prompt itself.' },
      { t: 'Ad rules enforced in code', d: 'Beat timing, the number of places and people, line length and showing only the chosen product are checked in code and fixed automatically; admins edit the rules from the panel.' },
      { t: 'Resumable video generation', d: 'Generation uses an idempotency key, a stored job id and streaming download to R2; if the server restarts mid-way it carries on from there and nothing is charged twice.' },
      { t: 'Transparent cost', d: 'Token use and the cost of every model call are recorded per model, user and brand, and an estimated cost is shown before a video is made.' },
      { t: 'Access without fixed roles', d: 'Permissions are granted directly at site and brand level, with ready presets and a rule that no one can give others more access than they have.' },
    ],
    caps: ['Studio: choosing the ad’s opening', 'The brand’s products, read from its website', 'Step one: the product', 'Step two: how the system reads the product, and the video’s goal', 'Choosing the frame', 'The 15-second scenario, beat by beat', 'Voice-over and on-screen text, with length checks', 'Brand identity and its completeness score', 'The brand’s video projects', 'Creating a brand from its website address', 'Admin: model usage and cost', 'Admin: ad opening templates', 'Admin: scenario rules', 'Admin: language models and prices'],
    mobileCaps: ['Brand identity', 'Products'],
  },
  kalano: {
    duration: '2 months, and still in development',
    glance:
      'Inventory and purchasing software for businesses that keep stock; built first for cafés, restaurants and bakeries, and general enough for any shop or workshop. It handles items, batches and expiry dates, stock documents, stock counts, purchase invoices, supplier accounts and stock value, and hands balanced accounting vouchers to the business’s accounting software. Many businesses work on one platform with fully separate data. Kandoo is my own product, and its development continues.',
    facts: [
      { k: 'Users', v: 'Many businesses, each with its own staff and roles' },
      { k: 'Languages', v: 'Persian and English, Jalali calendar' },
      { k: 'Look', v: 'Light and dark, mobile and desktop' },
    ],
    stack: [
      { k: 'Backend', v: 'FastAPI, SQLAlchemy 2, PostgreSQL 16 with Row-Level Security, Alembic; APScheduler for scheduled work' },
      { k: 'Frontend', v: 'Next.js 16 and React 19, next-intl for Persian and English, react-hook-form with zod, Radix UI and framer-motion' },
      { k: 'Export & print', v: 'Excel and CSV with openpyxl, Persian PDF printing with reportlab and arabic-reshaper' },
      { k: 'Quality', v: 'Automated tests on a real PostgreSQL, an activity log for everything' },
      { k: 'Deploy', v: 'Docker Compose' },
    ],
    challenges: [
      { t: 'Tenant isolation in two layers', d: 'Every query is limited to the current business by an ORM filter, and PostgreSQL enforces the same with Row-Level Security; even a bug in the code can’t reach another business’s data.' },
      { t: 'Stock changes only through documents', d: 'Receipts, issues, transfers, returns, waste and adjustments, with gap-free numbering per document type and fiscal year; draft, posted and voided. Voiding records the exact reverse, so history is never rewritten.' },
      { t: 'Correct cost of goods', d: 'Moving average or FIFO with cost layers, landed-cost allocation on receipts, discounts and VAT; the rial kardex and stock value at any date are rebuilt from movements.' },
      { t: 'Handing over to accounting', d: 'Account mapping and balanced vouchers per event or per day or month, exported in the accounting software’s own column layout (Jalali dates, rial or toman); each event is exported once and can be undone.' },
      { t: 'Fine-grained access and counting on a phone', d: 'Editable roles and per-member permissions with anti-escalation rules. Blind stock counts on a phone with barcode jump, and variance approval into an adjustment document.' },
    ],
    caps: ['Business dashboard', 'Items with stock and status', 'One item in detail', 'A receipt with landed-cost allocation', 'Stock count and variances', 'Purchase invoice', 'Supplier accounts', 'Profit and loss report', 'Stock value', 'Reports', 'Sales', 'Members and roles', 'Expiry and low-stock alerts', 'Dark theme'],
    mobileCaps: ['Dashboard', 'Items', 'Stock count'],
  },
  viralizer: {
    duration: '2 months, with a pause',
    glance:
      'A system for growing a YouTube channel that both researches and publishes. It finds and scores the successful videos of a niche; it picks up a new video from Google Drive, writes the title and description, makes thumbnails and, once approved, publishes it on YouTube. Then on days 2, 7, 14 and 30 it reads YouTube’s analytics, finds the moments viewers leave, compares them with the niche’s top videos, and suggests a new title and thumbnail when needed.',
    facts: [
      { k: 'Connections', v: 'YouTube, Google Drive, Google Sheets and Gemini' },
      { k: 'Interface', v: 'English' },
      { k: 'Automatic work', v: 'Publishing, analysis, reports and backups' },
    ],
    stack: [
      { k: 'Backend', v: 'Python, FastAPI, SQLAlchemy, PostgreSQL (Supabase) and Alembic' },
      { k: 'Background jobs', v: 'Celery and Redis with three queues (publish, research, maintenance) and a beat timetable; Flower for monitoring' },
      { k: 'AI & images', v: 'Gemini behind a provider-agnostic interface; images with Gemini or OpenAI; ffmpeg and Pillow for frames and thumbnail headlines' },
      { k: 'Interfaces', v: 'YouTube Data and Analytics, Drive and Sheets; a Next.js and TypeScript panel as a static export served by the API, and the yv command line' },
      { k: 'Deploy', v: 'One Docker container with API, worker and panel; on Render or a VPS' },
    ],
    challenges: [
      { t: 'YouTube’s limited API quota', d: 'The client counts the cost of every request and keeps a reserve for uploads. Trusted channels are scanned through their uploads list (1 unit) instead of a 100-unit search, and a time window is never searched twice.' },
      { t: 'A viral score you can explain', d: 'An absolute score from score curves defined in JSON (65% views, 35% satisfaction), with Wilson-bounded rates for small numbers and a per-video breakdown.' },
      { t: 'Finding the moment viewers leave', d: 'The YouTube Analytics retention curve is checked at every checkpoint; drops above a threshold are found, and Gemini compares that moment in our video with the niche’s top videos and writes the likely reason and a fix.' },
      { t: 'Nothing changes without approval', d: 'Suggested titles, descriptions and thumbnails are approved or rejected one by one. The effect of each change is shown with daily views 14 days before and after, with a note that small numbers don’t prove a cause.' },
      { t: 'Security and resilience', d: 'Each channel’s OAuth tokens are stored encrypted, uploads resume after a crash, duplicate files are detected by hash, and logs redact sensitive data.' },
    ],
    caps: ['Audience retention, drop-offs and findings', 'Channel overview and automatic work', 'Videos, from the Drive folder to YouTube', 'Views before and after a new title and thumbnail', 'Day-30 report with comparison and lessons', 'Book suggestions for the next episodes, with copyright status', 'The reference channel’s description pattern', 'A video’s packaging', 'Task queue and timetable', 'Connected channel and project', 'User activity log'],
    mobileCaps: ['Overview', 'A video', 'Results'],
  },
  rowzeh: {
    duration: 'In development; about a month to go',
    glance:
      'A website for presenting and arranging online sessions with a religious speaker. Visitors browse talks and the gallery, choose a free time in the calendar and send a session request. Each request continues as a ticket-style conversation, and once accepted a Google Meet link is created. The admin sees and answers requests from both the panel and a Telegram bot. The project is still being built.',
    facts: [
      { k: 'Audience', v: 'Inside and outside Iran' },
      { k: 'Time', v: 'The user’s local time next to Iran time' },
      { k: 'Status', v: 'In development' },
    ],
    stack: [
      { k: 'Backend', v: 'FastAPI, SQLAlchemy 2, PostgreSQL 16 and Alembic; a typer command line' },
      { k: 'Frontend', v: 'Next.js 16 with next-intl and Tailwind 4; Vazirmatn, Noto Nastaliq and Amiri fonts' },
      { k: 'Integrations', v: 'An admin Telegram bot, Google Meet over OAuth, a job queue and worker for reminders and a daily digest' },
      { k: 'Tests & deploy', v: 'pytest on a real PostgreSQL, GitHub Actions and Docker' },
    ],
    challenges: [
      { t: 'Booking without clashes', d: 'When a request is made, that time’s row is locked in the database and each time has at most one active request; each user also has a cap on open requests.' },
      { t: 'An audience in every time zone', d: 'All times are stored in UTC and shown in the user’s local time and Iran time; the Gregorian calendar is used outside Iran.' },
      { t: 'Developing without outside services', d: 'The Telegram and Google clients have test versions, so everything runs and is tested without a VPN or keys.' },
      { t: 'Visual identity', d: 'A geometric pattern, a mihrab-shaped frame and an inscription under the header, with Nastaliq calligraphy.' },
    ],
    caps: ['Home page', 'Calendar of free times', 'Admin panel', 'Setting free times', 'A request and its conversation'],
    mobileCaps: ['Home', 'Booking'],
  },
};
