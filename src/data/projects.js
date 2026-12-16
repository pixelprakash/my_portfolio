// Work shown in the home-page showcase. Each project is a visual card:
//   type     — drives the filter chips and the cover treatment
//              (website = browser frame, video = play button,
//              photography = full-bleed photo).
//   cover    — image in /public/work (a 16:10 crop works best).
//   href     — external link for websites; video projects use `videoId`
//              (YouTube) and presentations use `embed` (Figma embed URL);
//              both open in a lightbox instead. A lightbox project may
//              also set `href` + `hrefLabel` — shown as a link in the
//              lightbox header (e.g. "Open in Figma ↗").
//   cta      — overrides the type's default card call-to-action text.
//   gallery  — list of { name, alt } for image sets (files in
//              /public/work/visual: `name.jpg` full size, `name-sm.jpg`
//              640px). The card cover becomes a mosaic of the first six
//              and the card opens a gallery lightbox.
//   embedAspect — CSS aspect-ratio for the lightbox player (default 16 / 9);
//              e.g. '4 / 3' for taller Behance embeds.
//   coverTitle — text for the placeholder cover when `cover` is omitted.
//   coverSet — a cover's own srcset, for covers that don't follow the
//              `name.jpg` + `name-600.webp` file naming.
//   theme    — v2 only: { light, accent }, the project's colours for the glow
//              round its card.
//   coverPosition — CSS object-position for the cover crop (default is
//              the top of the image, which suits full-page screenshots).
//   stage    — v2 only: { image, light, accent }. A transparent device mock-up
//              (about 4:3, device centred) shown on a stage lit in those two
//              colours, in place of `cover`. v1 keeps using `cover`.
//   inProgress — shows the IN PROGRESS badge.
//   lockId   — puts the project under an NDA lock. Leave out href, cover and any
//              real description: they live encrypted in public/work/locked/<id>.enc
//              (make it with `npm run lock -- <id>`, see scripts/lock-project.mjs).
//   lockKind — 'private' words the lock as "Private" instead of "Under NDA".
//   caseStudy — slug of a case study in caseStudies.js: the card then opens that
//              page on this site instead of an external link or a lightbox.
//   caseStudyButton — v2 only: a second button for a card that still opens
//              something else (a live site). 'soon' shows it as not written
//              yet, leading nowhere; change it to the slug of an entry in
//              caseStudies.js to turn it into a link.
//   role     — what you did on it ("Solo Designer & Developer"), shown on
//              every card so work from different sources reads the same.
//   year     — optional; shown after the role.
//   summary  — one factual line about the project.
//   tools    — optional list; the card shows the first three.
// A project's colour and group come from its type: each type belongs to a
// discipline (see `disciplines`), and the discipline sets the accent.
// Add new types to projectTypes below and give
// their projects a `type` — the filter chips only show types that have work.
// The work is grouped by the two sides of the practice (the same blue /
// red split as the hero), plus the craft that sits between them.
export const disciplines = {
  design: {
    label: 'Design',
    accent: 'blue',
    blurb: 'Brand identities, app design and visual design. The thinking, and the look.',
  },
  development: {
    label: 'Development',
    accent: 'red',
    blurb: 'Websites I designed and built, from the first sketch to launch.',
  },
  craft: {
    label: 'Craft',
    accent: 'mix',
    blurb: 'A documentary I edited, and photographs I took.',
  },
};

// The order here is the order cards appear within a group: App & UX first,
// then branding, then visual design.
export const projectTypes = {
  website: { label: 'Websites', cta: 'Visit site ↗', frame: 'browser', discipline: 'development' },
  ux: { label: 'App & UX', cta: 'Read case study →', discipline: 'design' },
  branding: { label: 'Branding', cta: 'See the brand →', discipline: 'design' },
  visual: { label: 'Visual design', cta: 'Browse designs ▶', discipline: 'design' },
  video: { label: 'Video editing', cta: 'Watch video ▶', discipline: 'craft' },
  photography: { label: 'Photography', cta: 'View gallery ↗', discipline: 'craft' },
};

export const projects = [
  {
    id: '6th-mobile-studies-congress',
    type: 'website',
    title: '6th Mobile Studies Congress',
    href: 'https://www.6thmobilestudiescongress.org/',
    cover: '/work/congress.jpg',
    coverHd: true,
    stage: { image: '/work/congress-cutout.webp', light: '#0a5bff', accent: '#14ff5a' },
    caseStudyButton: '6th-mobile-studies-congress',
    role: 'Solo Designer & Developer',
    year: '2026',
    summary: 'The website for an international conference on mobile studies, held at IIT Hyderabad in August 2026: registration, schedule and speakers.',
    tools: ['React', 'Vite', 'Spline'],
  },
  {
    id: 'deepak-john-mathew',
    type: 'website',
    title: 'Prof. Deepak John Mathew’s website',
    href: 'https://djn.vercel.app/',
    cover: '/work/djn.jpg',
    coverHd: true,
    stage: { image: '/work/djn-cutout.webp', light: '#9d92ff', accent: '#ff9f80' },
    caseStudyButton: 'soon', // later: 'deepak-john-mathew-website'
    role: 'Solo Designer & Developer',
    year: '2026',
    summary: 'A personal site for a Professor of Design at IIT Hyderabad. News and blog posts are published from a CMS, with no developer needed.',
    tools: ['React', 'GSAP', 'Sanity'],
  },
  {
    id: 'ganesh-kumar-malthurkar',
    type: 'website',
    title: 'Ganesh Kumar Malthurkar’s portfolio',
    href: 'https://ganeshmalthurkar.com/',
    cover: '/work/ganesh.jpg',
    coverSet: '/work/ganesh.jpg 1800w',
    stage: { image: '/work/ganesh-cutout.webp', light: '#1f9a82', accent: '#f4795b' },
    inProgress: true,
    role: 'Designer & Developer',
    summary: 'A personal portfolio website, still being built.',
  },
  {
    id: 'dic-iith',
    type: 'website',
    title: 'Design Innovation Centre, IIT Hyderabad',
    href: 'https://dic-site.vercel.app/',
    cover: '/work/dic.jpg',
    coverSet: '/work/dic.jpg 1800w',
    stage: { image: '/work/dic-cutout.webp', light: '#ff1f1f', accent: '#4a55ff' },
    caseStudyButton: 'soon',
    role: 'Designer & Developer',
    summary: 'The website of the Design Innovation Centre at IIT Hyderabad.',
  },
  {
    id: 'tsaa',
    type: 'website',
    title: 'Telangana Sculptors and Artists Association',
    href: 'https://www.tsaa.org.in/',
    cover: '/work/tsaa.jpg',
    coverSet: '/work/tsaa.jpg 1800w',
    stage: { image: '/work/tsaa-cutout.webp', light: '#0f7a55', accent: '#ffc21a' },
    role: 'Designer & Developer',
    summary: 'The website of an association of sculptors and artists in Telangana, in English, Telugu and Hindi, with a read-aloud option.',
  },
  {
    id: 'innomission',
    type: 'website',
    title: 'InnoMission',
    href: 'https://www.innomission.in/',
    cover: '/work/innomission.jpg',
    coverSet: '/work/innomission.jpg 1800w',
    stage: { image: '/work/innomission-cutout.webp', light: '#ff4a30', accent: '#8a3f8f' },
    role: 'Designer & Developer',
    summary: 'A platform connecting academia, industry and government for open innovation.',
  },
  // Hidden for now (NDA project). To bring it back, uncomment this entry and
  // the 'pedagogy-playcards' line in featuredIds below.
  // {
  //   id: 'pedagogy-playcards',
  //   type: 'website',
  //   title: 'Pedagogy Playcards',
  //   // Under NDA: the real link, screenshot and description are NOT here. They are
  //   // in public/work/locked/pedagogy-playcards.enc, encrypted, and the card shows
  //   // them only after the password is entered (see src/lib/lock.js).
  //   lockId: 'pedagogy-playcards',
  //   inProgress: true,
  //   role: 'Designer & Developer',
  //   summary: 'Covered by a non-disclosure agreement. Unlock it with the password to see the work.',
  // },
  {
    id: 'sricharan-reddy',
    type: 'website',
    title: 'Sricharan Reddy’s portfolio',
    href: 'https://sricharan-port.vercel.app/',
    cover: '/work/sricharan.jpg',
    coverSet: '/work/sricharan.jpg 1800w',
    stage: { image: '/work/sricharan-cutout.webp', light: '#0a54ff', accent: '#6fb8ff' },
    inProgress: true,
    role: 'Designer & Developer',
    summary: 'A personal portfolio website, still being built.',
  },
  {
    id: 'golden-age-industrial-design',
    type: 'video',
    title: 'Golden Age of Industrial Design with Kirti Trivedi: documentary, part 1',
    videoId: 'mQL6lPXuuZs',
    cover: '/work/video-golden-age.jpg',
    role: 'Video editor',
    summary: 'Part 1 of a documentary conversation with Kirti Trivedi on the golden age of industrial design.',
  },
  // Each has its own page (data/brands.js); the Figma deck is linked from there.
  {
    id: 'granitian-branding',
    type: 'branding',
    title: 'Granitian: five brand directions',
    caseStudy: 'granitian-branding',
    cover: '/work/brand/granitian/cover.jpg',
    coverSet: '/work/brand/granitian/cover.jpg 680w',
    coverPosition: 'center',
    theme: { light: '#c4102f', accent: '#ffea00' },
    cta: 'See the brand →',
    role: 'Brand designer',
    summary: 'Five identities for a granite sourcing brand, and the one the client chose.',
    tools: ['Figma'],
  },
  {
    id: 'akshara-sanjeevani-branding',
    type: 'branding',
    title: 'Akshara Sanjeevani',
    caseStudy: 'akshara-sanjeevani-branding',
    cover: '/work/brand/akshara/cover.jpg',
    coverSet: '/work/brand/akshara/cover.jpg 1543w',
    coverPosition: 'center',
    theme: { light: '#f15a28', accent: '#ee3c6c' },
    cta: 'See the brand →',
    role: 'Brand designer',
    summary: 'Three identities for the Telugu club at IIT Hyderabad, each starting from the letter అ.',
    tools: ['Figma'],
  },
  {
    id: 'praklens-photography',
    type: 'photography',
    title: 'My photography, @praklens',
    cta: 'Follow on Instagram ↗',
    // logo for now — swap `cover` for a photo when you have one
    cover: '/work/praklens-logo.jpg',
    coverPosition: 'center',
    href: 'https://www.instagram.com/praklens/',
    role: 'Photographer',
    summary: 'Photography shared on Instagram as @praklens.',
  },
  {
    id: 'thumbnail-designs',
    type: 'visual',
    title: 'YouTube Thumbnail Designs',
    gallery: [
      { name: 'jaswanth-budda', alt: 'Thumbnail: How he got into IISc Bangalore for M.Des in Product Design & Manufacturing' },
      { name: 'bhaskar-komara', alt: 'Thumbnail: Architect to UX Designer, 4X hike' },
      { name: 'tina', alt: 'Thumbnail: Gujarati medium to a UX job in the USA' },
      { name: 'ai-final', alt: 'Thumbnail: AI for India, a designer and a data scientist' },
      { name: '6', alt: 'Thumbnail: Roadmap to be a successful designer' },
      { name: 'kirti-trivedi', alt: 'Thumbnail: The Journey, Kirti Trivedi' },
      { name: 'sai-anjan', alt: 'Thumbnail: Sai Anjan on designing SaaS products' },
      { name: 'live-thumbnail-2', alt: 'Thumbnail: New Age AI Tools, live with Tezan Sahu' },
      { name: 'live-thumbnail', alt: 'Thumbnail: AI tools for productivity and efficiency, live demos' },
      { name: 'shamit-shrivastav', alt: 'Thumbnail: How to get into a PhD in Design, Shamit Shrivastav' },
      { name: 'susruta', alt: 'Thumbnail: Lessons from 12 years of designing products, Susruta Chakraborty' },
      { name: 'natalie', alt: 'Thumbnail: M.Sc UX Design, the journey to Germany, Natalie Valsangkar' },
    ],
    role: 'Visual designer',
    summary: 'Twelve YouTube thumbnails for design-career interviews and live sessions.',
  },
  {
    id: 'progressflow',
    type: 'ux',
    title: 'ProgressFlow: formative assessment for Indian art classrooms',
    // Private: the cover, summary, role, tools and the whole case study are NOT here.
    // They are in public/work/locked/progressflow.enc, encrypted, and appear only after
    // the password is entered (see src/lib/lock.js).
    lockId: 'progressflow',
    lockKind: 'private',
    inProgress: true,
    role: 'Designer & Developer',
    summary: 'A private project. Unlock it with the password to see the work.',
  },
  {
    // The same private project as above, listed again under Development: the
    // design side sits in App & UX, the build (the whole web app, end to end)
    // here. Same lockId, so one password opens both.
    id: 'progressflow-web',
    type: 'website',
    title: 'ProgressFlow: the web app, built end to end',
    lockId: 'progressflow',
    lockKind: 'private',
    inProgress: true,
    role: 'Designer & Developer',
    summary: 'A private web app, built end to end. Unlock it with the password to see the work.',
  },
  {
    id: 'penny-wise-expense-tracker',
    type: 'ux',
    title: 'Penny Wise: an expense tracking app',
    caseStudy: 'penny-wise',
    cover: '/work/pennywise/cover.webp',
    coverSet: '/work/pennywise/cover.webp 1400w, /work/pennywise/cover@2x.webp 2800w',
    coverPosition: 'center',
    theme: { light: '#7c62ee', accent: '#ccff80' },
    cta: 'Read case study →',
    role: 'UX designer · team of 7',
    year: '2023',
    summary: 'An expense tracker for students and working professionals, researched and designed in a two-day designathon.',
    tools: ['Figma'],
  },
  {
    id: 'sahaaya-salesforce-design-challenge',
    type: 'ux',
    title: 'Sahaaya: a Salesforce design challenge',
    caseStudy: 'sahaaya',
    cover: '/work/sahaaya/cover.jpg',
    coverSet: '/work/sahaaya/cover.jpg 1200w, /work/sahaaya/cover@2x.jpg 2400w',
    coverPosition: 'center',
    theme: { light: '#4a6ffc', accent: '#f9d66b' },
    cta: 'Read case study →',
    role: 'UX designer · team of 2',
    summary: 'A concept app connecting people with reproductive health experts, for Salesforce Design Days ’24.',
    tools: ['Figma'],
  },
  {
    id: 'village-stories-sangameswaram',
    type: 'photography',
    title: 'Village Stories: Sangameswaram',
    coverTitle: 'Village Stories',
    cta: 'View project ▶',
    embed: 'https://www.behance.net/embed/project/246038191?ilo0=1',
    embedAspect: '4 / 3',
    href: 'https://www.instagram.com/praklens/',
    hrefLabel: 'See all work @praklens ↗',
    role: 'Photographer',
    summary: 'A photo story from the village of Sangameswaram.',
  },
];

// The home page shows only these, in this order (the full list lives on the
// all-projects page). Use ids from `projects` above. The first one is shown as
// a wide lead card across the full width, the rest two across.
export const featuredIds = [
  '6th-mobile-studies-congress',
  'deepak-john-mathew',
  // 'pedagogy-playcards',
  'dic-iith',
  // private, so it comes last: nobody's first look should be a locked door
  'progressflow',
];
export const featuredProjects = featuredIds.map((id) => projects.find((p) => p.id === id));

// Resolve gallery file names to URLs once, so components just use src/thumb.
for (const project of projects) {
  if (project.gallery) {
    project.gallery = project.gallery.map((item) => ({
      ...item,
      src: `/work/visual/${item.name}.jpg`,
      thumb: `/work/visual/${item.name}-sm.webp`,
    }));
  }
}
