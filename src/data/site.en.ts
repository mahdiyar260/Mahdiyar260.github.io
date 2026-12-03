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
    name: 'Kalano',
    kind: 'Inventory software',
    summary: 'Inventory for many companies on one system: stock, expiry dates, goods in and out, alerts, and the right access for every employee.',
    tags: ['Many companies', 'Expiry alerts', 'Stock movement reports'],
  },
  viralizer: {
    name: 'YouTube Viralizer',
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
    { topic: 'Python', teachers: 'Jadi, Kazem Fouladi Ghaleh, Razieh Ghiasi, Farshid Shirafkan, Erfan Saberi' },
    { topic: 'HTML, CSS & JavaScript', teachers: 'Amir Abdollahi' },
    { topic: 'C++', teachers: 'Quera College, Farshid Shirafkan, Kazem Fouladi Ghaleh, Razieh Ghiasi' },
    { topic: 'Git', teachers: 'Jadi Mirmirani' },
  ],
};

/** Project pages: captions are in the same order as the pictures in site.ts. */
export const PAGES_EN: Record<string, {
  headline: [string, string];
  introNote?: string;
  highlights: { t: string; d: string }[];
  caps: string[];
  mobileCaps: string[];
  facts: { k: string; v: string }[];
}> = {
  fava: {
    headline: ['A website that sees', 'like a camera'],
    highlights: [
      { t: 'An opening in the business’s own language', d: 'The site opens with a camera lens that looks around, blinks and turns into the FAVA logo. In the first few seconds visitors understand this company is about security and images.' },
      { t: 'Persian and Arabic, automatically', d: 'The language is picked from the visitor’s device: a customer in Iraq sees the site in Arabic right away, and can switch with one button whenever they like.' },
      { t: 'Real work, without the wait', d: 'There are dozens of project photos and videos, but nothing downloads until the visitor taps a video, so the site opens fast even on mobile data.' },
      { t: 'Found on Google', d: 'Separate addresses for Persian and Arabic, a sitemap that includes the photos and videos, and structured local-business details for Google.' },
      { t: 'Easy to update', d: 'To add a photo or video, just drop the file in its folder. Video covers, image sizes and publishing to the host happen automatically.' },
    ],
    caps: [
      'Home page, after the lens opening',
      'Specialist services',
      'Smart home',
      'Smart-home videos and an invitation to the showroom',
      'Completed projects, by category',
      'Brands the company works with',
      'Project photo gallery',
      'Project videos',
      'The Arabic version, for customers in Iraq',
    ],
    mobileCaps: ['Home', 'Services', 'Projects and brands'],
    facts: [
      { k: 'Type', v: 'Company website' },
      { k: 'Languages', v: 'Persian and Arabic' },
      { k: 'Sections', v: 'Services, smart home, projects, brands, gallery, video, contact' },
      { k: 'Hosting', v: 'Regular hosting, with automatic publishing' },
    ],
  },
  kalano: {
    headline: ['Your warehouse,', 'always in view'],
    introNote: 'The opening on this page is Kalano itself: its start screen, signing in and going to the warehouse.',
    highlights: [
      { t: 'Many companies, one system', d: 'Each company signs in with its own code and its data is kept completely apart from the others, ready to sell as a monthly subscription.' },
      { t: 'Expiry and low-stock alerts', d: 'Items close to their expiry date or running low are flagged automatically, and the batch that expires first is used first.' },
      { t: 'Goods in and out, live balance', d: 'Every movement is recorded with its date, the person responsible, the reason and the balance after it, and reports export to Excel.' },
      { t: 'The right access for each employee', d: 'Storekeepers, buyers and accountants each see only their own work, and every action is kept in the activity log.' },
      { t: 'Persian and English, light and dark', d: 'On phone and computer, in both languages, with a light or dark theme.' },
    ],
    caps: [
      'Stock, with the status of each item',
      'Home page after signing in',
      'Goods in and out, with the balance on each row',
      'Expiry and low-stock alerts',
      'One item and its batches',
      'Employees and their roles',
      'Storage locations',
      'Dark theme',
      'Home page in the dark theme',
    ],
    mobileCaps: ['Home', 'Stock'],
    facts: [
      { k: 'Type', v: 'Web-based inventory software' },
      { k: 'Users', v: 'Many companies, each with its own staff' },
      { k: 'Languages', v: 'Persian and English' },
      { k: 'Status', v: 'First version ready; accounting in progress' },
    ],
  },
  aimprime: {
    headline: ['From a brand’s website', 'to a video ad'],
    highlights: [
      { t: 'It learns the brand by itself', d: 'Give it the website address: the logo, colours, products and tone of voice are pulled out, and a brand profile is built with a completeness score.' },
      { t: 'A step-by-step studio', d: 'Product, goal, style, place, presenter, framing, opening, scenario, script and preview. You can go back a step at any time.' },
      { t: 'Advertising rules, checked', d: 'The scenario is checked before the video is made, so it shows only that product and makes no false claims.' },
      { t: 'Clear costs', d: 'The cost of a video is shown before it is made, and the usage of every part is recorded for the admin.' },
      { t: 'Team and access', d: 'Invite members to each brand and decide what each person is allowed to do.' },
    ],
    caps: [
      'Studio: choosing the product to advertise',
      'Home: brands and the videos made for them',
      'The brand’s products',
      'Brand identity and its completeness score',
      'Step two: reviewing the product to set the video’s goal',
      'Ad opening patterns, editable',
      'The brand team',
    ],
    mobileCaps: ['Home', 'Studio', 'Brand identity'],
    facts: [
      { k: 'Type', v: 'Video ad production system' },
      { k: 'Output', v: 'Short 15-second videos in different frame sizes' },
      { k: 'Language', v: 'English' },
      { k: 'Users', v: 'Many brands, each with its own team' },
    ],
  },
  mohsen: {
    headline: ['From the first curtain', 'to the last seat'],
    highlights: [
      { t: 'Showcasing the shows', d: 'Poster, cast and crew, time and place. The show currently running sits at the top of the home page.' },
      { t: 'Booking with a phone number', d: 'No passwords: an SMS code, a choice of showtime, the number of men and women, and one booking code to get in.' },
      { t: 'Check-in at the door', d: 'Search a booking code or the group leader’s name and check guests in with one tap on a phone. The headcount updates right away.' },
      { t: 'Numbers for every showtime', d: 'Capacity, bookings, attendance and how full each showtime is, with charts and an Excel export of the guest list.' },
      { t: 'Audience surveys and comments', d: 'After the show, a survey for the people who came. Comments appear once an admin approves them.' },
    ],
    caps: [
      'Home page with the show now running',
      'Past shows and about the group',
      'A show’s page',
      'Booking: choosing a showtime and the number of guests',
      'Survey and audience comments',
      'Admin panel',
      'Shows, with how full they are and their bookings',
      'Showtime numbers and charts',
      'Bookings, with search and filters',
      'Check-in at the door',
    ],
    mobileCaps: ['Home', 'A show', 'Booking', 'Check-in on a phone'],
    facts: [
      { k: 'Type', v: 'Show website and ticket booking' },
      { k: 'Users', v: 'Audience and the group’s managers' },
      { k: 'Sign-in', v: 'SMS code, no password' },
      { k: 'Status', v: 'Coming soon' },
    ],
  },
  viralizer: {
    headline: ['The video goes live,', 'the system keeps watch'],
    introNote: 'The opening on this page is the panel itself: signing in, the overview and one video’s report.',
    highlights: [
      { t: 'From a folder to YouTube', d: 'Put the video in Google Drive: the title, description, hashtags and several thumbnails are prepared, and once you approve it is published at the right time.' },
      { t: 'Thumbnails from real frames', d: 'Several options from the video’s best frames, with a headline in the channel’s font. You pick one.' },
      { t: 'Reports on days 2, 7, 14 and 30', d: 'Click-through rate, viewer retention and the moments where viewers leave, compared with the best videos in the same niche.' },
      { t: 'New title and thumbnail ideas', d: 'If a video’s packaging is weak, a new version is suggested. Nothing changes on YouTube until you approve it.' },
      { t: 'Before and after every change', d: 'The effect of each change is shown with daily views, so it’s clear what actually worked.' },
    ],
    caps: [
      'Viewer retention, the drop-off moment and suggestions',
      'Overview of channels and jobs',
      'One video: current title and suggested title',
      'Choosing a thumbnail before publishing',
      'Results for every video',
      'Day-30 report',
      'Publishing sheet',
      'Connected channels',
      'Schedule of automatic jobs',
    ],
    mobileCaps: ['Videos', 'One video'],
    facts: [
      { k: 'Type', v: 'YouTube publishing and analytics system' },
      { k: 'Connects to', v: 'YouTube, Google Drive and Google Sheets' },
      { k: 'Language', v: 'English' },
      { k: 'Automatic jobs', v: 'Publishing, reports and nightly backups' },
    ],
  },
};
