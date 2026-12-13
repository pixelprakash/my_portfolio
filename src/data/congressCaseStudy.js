// The 6th Mobile Studies Congress case study, taken from the finished slides in
// the Figma file "iith" (page 6thMSC 2.0 → "finalised slides", Dec 2026). The
// wording is from the slides; the pictures are exported from them
// (public/work/msc). Still in progress: add sections as more slides are made.
// Photo sizes are measured from the files: the 5.7 MB camera original, the 1.5 MB
// WebP converted from it, and the two files the site itself serves. The photo-*
// pictures are lighter copies of the first two, and the final file itself.
// Block types are listed at the top of pages/CaseStudyPage.jsx.

// Opens at full size in a new tab, so small text can be read on a phone.
const picture = (name, width, height, alt, caption, extra) => ({
  type: 'figure',
  src: `/work/msc/${name}.jpg`,
  full: `/work/msc/${name}.jpg`,
  width,
  height,
  alt,
  caption,
  ...extra,
});

export const mobileStudiesCongress = {
  slug: '6th-mobile-studies-congress',
  tag: 'Design + Dev',
  accent: 'blue',
  layout: 'story',
  highlights: [
    { value: '<2 Mbps', label: 'Guest Wi-Fi speed limit at the venue' },
    { value: '5.7\u00a0MB → 46\u00a0KB', label: 'One photo, as a phone now receives it' },
    { value: '36', label: 'Image assets served in two sizes' },
    { value: '1–2 s', label: 'Load time on phones, on that Wi-Fi', win: true },
  ],
  closing: {
    text: 'The site is live. Open it on your phone.',
    next: { label: 'Next: Penny Wise', href: '/work/penny-wise' },
  },
  theme: { light: '#0a5bff', accent: '#14ff5a' },
  title: '6th Mobile Studies Congress',
  summary:
    'I designed and built the website for an international conference at IIT Hyderabad. Then came the hard part: making it open quickly on a guest Wi-Fi that stayed under 2 Mbps.',
  role: 'Solo Designer & Developer',
  timeline: 'Dec 2025 – Aug 2026',
  tools: ['Figma', 'React 19', 'Vite', 'React Router', 'Vercel'],
  coverAlt: 'The 6th Mobile Studies Congress website on a laptop',
  links: [{ label: 'Visit the website', href: 'https://www.6thmobilestudiescongress.org/' }],
  hero: {
    src: '/work/congress-cutout.webp',
    alt: 'The home page of the 6th Mobile Studies Congress website on a laptop, with the dates, the venue and a film playing',
    width: 2000,
    height: 1485,
    cutout: true,
  },
  sections: [
    {
      id: 'start',
      label: 'The start',
      heading: 'It started with a document',
      body: [
        {
          type: 'paragraph',
          text: 'The 6th Mobile Studies Congress is a hybrid international conference on **mobile studies and mobile creative practice**, held 21–23 August 2026 at IIT Hyderabad. What I had to begin with was a conference information document.',
        },
        {
          type: 'paragraph',
          text: 'My job was to turn it into a website: design it, then build it.',
        },
      ],
    },
    {
      id: 'direction',
      label: 'The look',
      heading: 'Three directions, ==one yes==',
      body: [
        {
          type: 'paragraph',
          text: 'I started with a moodboard. Then, instead of betting on one idea, I hand-crafted **three versions of the site** in Figma and put the prototype in front of the committee.',
        },
        {
          type: 'gallery',
          columns: 3,
          items: [
            picture(
              'design-v3',
              855,
              1974,
              'Site variation on a cream page, with orange and violet italic headings above a photo carousel',
              'Orange and violet'
            ),
            picture(
              'design-v2',
              953,
              2155,
              'Site variation with a solid blue opening, green dates, a photo carousel and a black section below',
              '✓ Chosen: blue and green',
              { picked: true }
            ),
            picture(
              'design-v1',
              957,
              1974,
              'Site variation on a cream page, with a white card holding the theme, dates, venue and a building photo',
              'Quiet cream'
            ),
          ],
        },
        {
          type: 'paragraph',
          text: 'They chose the **blue-and-green** Neumorphic direction. From there, it had a voice.',
        },
      ],
    },
    {
      id: 'system',
      label: 'The system',
      heading: 'Blue speaks, ==green acts==',
      body: [
        {
          type: 'paragraph',
          text: 'The whole site runs on a small set of rules. **Blue is the voice. Green marks what’s active.** Three typefaces with a job each, body text never below 18px, and buttons with a hard green shadow that press toward it when you hover.',
        },
        picture(
          'style-guide',
          1600,
          1537,
          'Style guide. Colours: blue #0057FF, green #00FF33, ink #23262E, night #001C34 and cream #FAF4EC; blue is the voice and green marks what is active. Type: Cabinet Grotesk for display, Bebas Neue for section titles and Avenir for body text, with body text at least 18px. Buttons have a hard green shadow and press toward it on hover. Side margins are 60px on laptops and 120px on large monitors.',
          'The rules every page follows'
        ),
        {
          type: 'paragraph',
          text: 'Then I built it, page by page, **fully responsive on every screen**.',
        },
      ],
    },
    {
      id: 'challenge',
      label: 'The catch',
      heading: 'Then there was the Wi-Fi',
      body: [
        {
          type: 'paragraph',
          text: 'A website can look right on my desk and still fail where it matters. This one had to work at the venue, on the IITH guest network.',
        },
        {
          type: 'statement',
          tone: 'orange',
          text: 'For conference attendees, the guest Wi-Fi speed limit is under **2 Mbps**. That was the **major challenge.**',
          figure: picture(
            'speed-test',
            1070,
            1100,
            'A phone running a speed test on the guest Wi-Fi, showing a download speed of 1.91 Mbps',
            'The speed test: 1.91 Mbps'
          ),
        },
      ],
    },
    {
      id: 'optimisation',
      label: 'First fix',
      heading: 'WebP wasn’t enough',
      body: [
        {
          type: 'paragraph',
          text: 'My first move was the usual one: convert the images to WebP. One photo went from a 5.7 MB original to a 1.5 MB WebP, which sounds like a win. On this Wi-Fi it wasn’t. The site still !!loaded slowly.!!',
        },
        {
          type: 'paragraph',
          text: 'That WebP was still **5088 pixels wide**, far more than any screen here needs. So I resized it to 1920 × 1080 and re-encoded **every image** as lossy WebP with Python’s Pillow library. The same photo landed at ==123 KB.==',
        },
        {
          type: 'versions',
          caption:
            'The same photo at each stage, with each real file’s size. The first two are shown as lighter copies, so this page stays quick. Open one to look closer.',
          items: [
            {
              label: 'The original',
              display: '5.7 MB',
              detail: '5088 × 3392',
              amount: 5700,
              src: '/work/msc/photo-original-1000.jpg',
              full: '/work/msc/photo-original-2000.jpg',
              zoomLabel: 'Enlarge',
              width: 1000,
              height: 667,
              alt: 'The original photo: delegates of the 5th Mobile Studies Congress in front of the projection screen',
            },
            {
              label: 'Converted to WebP',
              display: '1.5 MB',
              detail: '5088 × 3392',
              amount: 1500,
              src: '/work/msc/photo-webp-1000.jpg',
              full: '/work/msc/photo-webp-2000.jpg',
              zoomLabel: 'Enlarge',
              width: 1000,
              height: 667,
              alt: 'The same group photo as a 1.5 MB WebP, looking the same',
            },
            {
              label: 'Resized and re-encoded',
              display: '123 KB',
              detail: '1920 × 1080, cut to 16:9 for the site',
              amount: 123,
              tone: 'win',
              src: '/work/msc/photo-final.webp',
              full: '/work/msc/photo-final.webp',
              width: 1920,
              height: 1080,
              alt: 'The same group photo as the final 123 KB file, still sharp and clear',
            },
          ],
        },
      ],
    },
    {
      id: 'delight',
      label: 'The robot',
      heading: 'The robot everyone loved',
      body: [
        {
          type: 'paragraph',
          text: 'There’s a little robot in the footer. **The team loved it.** The page didn’t: its size and rendering were slowing everything down.',
        },
        {
          type: 'paragraph',
          text: 'I didn’t have to choose between delight and speed. I **lazy-loaded** the robot, so it only arrives when a visitor scrolls close to the footer. On phones it never loads at all, which keeps the page ==fast where it counts.==',
        },
        picture(
          'footer-robot',
          1600,
          923,
          'The website’s footer on a large screen: a 3D robot beside the invitation to join the conversation and the organisers’ logos',
          'The robot, at home on desktop'
        ),
      ],
    },
    {
      id: 'testing',
      label: 'Real phones',
      heading: 'Ten phones, one guest network',
      body: [
        {
          type: 'split',
          body: [
            {
              type: 'paragraph',
              text: 'Numbers on my own machine weren’t proof. I tested the optimised site on **10 smartphones** over the guest Wi-Fi. It loaded in ==3–4 seconds.==',
            },
            {
              type: 'paragraph',
              text: 'Better, but I could still feel a **slight delay** on **Home, DIC and Venue**. Those are the pages with image carousels, so I knew where to look next.',
            },
          ],
          figure: picture(
            'phone-testing',
            960,
            1363,
            'Ten people’s phones, each showing the conference website',
            'Ten phones on the guest Wi-Fi'
          ),
        },
      ],
    },
    {
      id: 'adaptive',
      label: 'Second pass',
      heading: 'Stop sending phones the big picture',
      body: [
        {
          type: 'paragraph',
          text: 'A phone doesn’t need a desktop-sized photo. So I made the images adaptive, each one in **two sizes**: a smaller file that loads faster on smartphones, and the higher-resolution one for desktop. I did this for **36 image assets**, which made the mobile site even lighter.',
        },
        {
          type: 'bars',
          caption: 'One photo, two sizes',
          items: [
            { label: 'Desktop · 1920 × 1080', display: '123 KB', amount: 123 },
            { label: 'Smartphone · 900 × 506', display: '46 KB', amount: 46, tone: 'win' },
          ],
        },
        {
          type: 'stats',
          items: [
            { value: '3–4 s', label: 'Load time before, on guest Wi-Fi' },
            { value: '1–2 s', label: 'Load time after, even on 2 Mbps', highlight: true },
          ],
        },
      ],
    },
    {
      id: 'outcome',
      label: 'The event',
      heading: 'Ready when people needed it',
      body: [
        {
          type: 'paragraph',
          text: 'Then the conference arrived. **Nearly half of the clicks from Google Search** came from smartphones, so the faster site made it easier to check the schedule and content at the venue.',
        },
        {
          type: 'bars',
          caption: 'Clicks from Google Search, by device (Search Console)',
          items: [
            { label: 'Desktop · 1,469 impressions', display: '651', amount: 651 },
            { label: 'Mobile · 1,037 impressions', display: '550', amount: 550, tone: 'win' },
            { label: 'Tablet · 14 impressions', display: '5', amount: 5 },
          ],
        },
      ],
    },
    {
      id: 'build',
      label: 'Under the hood',
      heading: 'What it’s built with, and who it’s for',
      body: [
        {
          type: 'statement',
          tone: 'blue',
          groups: [
            {
              title: 'Tech stack',
              text: 'React 19, Vite, React Router and hand-written CSS with design tokens, hosted on Vercel.',
            },
            {
              title: 'Accessibility',
              text: 'The site meets WCAG 2 AA guidelines.',
              items: [
                'Alt text on images',
                'Labelled form fields',
                'ARIA labels on icon buttons',
                'Tap-to-reveal on touch devices, where hover does not exist',
              ],
            },
          ],
        },
      ],
    },
  ],
};
