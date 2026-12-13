// The branding pages (pages/BrandPage.jsx). The story is told in the words of
// the two Figma slide decks, lightly tidied, and the pictures are cut from
// their slides (public/work/brand).
//
// Each direction: { id, name, picked?, paper, ink, accent, idea, mark, lockup?,
//   markPaper?, colours, build?, uses, blocks }
//   paper = the colour the artwork already sits on, so it meets the panel
//   picked: true = the direction the client chose
// blocks, shown in order:
//   { type: 'clues', title, items: [{ image, text }], result: { image, text } }
//   { type: 'story', title, text?, points?, quote?, swatches?, images?, wide? }
//   { type: 'stage', title?, text? } | { type: 'build' } | { type: 'swatches' } | { type: 'uses' }
// Text markup: ==marked like on the slides== and **bold**.

const shot = (folder, file, width, height, alt, extra) => ({
  src: `/work/brand/${folder}/${file}`,
  width,
  height,
  alt,
  ...extra,
});
const g = (...args) => shot('granitian', ...args);
const a = (...args) => shot('akshara', ...args);

const granitian = {
  slug: 'granitian-branding',
  name: 'Granitian',
  title: 'Five directions for a granite brand',
  summary:
    'Granitian is a granite sourcing app that connects dealers and markers. I explored five identities for it: a Telugu letter, a double tick, a diamond of Gs, a peak and an elephant. The client chose the first.',
  facts: [
    { label: 'Role', value: 'Brand designer' },
    { label: 'Directions', value: 'Five' },
    { label: 'Chosen', value: 'The Telugu letter', href: '#telugu' },
    { label: 'Tool', value: 'Figma' },
  ],
  deck: 'https://www.figma.com/deck/UJKFqmkVlLAi3mb6jeqUkl',
  next: { slug: 'akshara-sanjeevani-branding', name: 'Akshara Sanjeevani' },
  accent: '#ffea00',
  hero: {
    paper: '#9b0c23',
    ...g('telugu-wordmark.png', 680, 180, 'The Granitian wordmark in yellow on deep red, its g drawn from a Telugu letter'),
  },
  icons: ['telugu', 'tick', 'diamond', 'peak', 'elephant'],
  directions: [
    {
      id: 'telugu',
      name: 'The Telugu letter',
      picked: true,
      paper: '#9b0c23',
      ink: '#ffea00',
      accent: '#ffea00',
      idea: 'Telugu nativeness, Indian culture, royalty and warmness. That is what this one stands for.',
      mark: g('telugu-icon.png', 333, 353, 'The Granitian g mark in yellow on red'),
      lockup: g('telugu-wordmark.png', 680, 180, 'The refined Granitian wordmark'),
      colours: ['#9b0c23', '#ffea00', '#ffffff', '#422208'],
      build: {
        caption: 'How the g is made',
        frames: [
          { ...g('telugu-letter.png', 160, 160, 'The Telugu letter గ్రా'), label: 'The letter గ్రా', turn: 0 },
          { ...g('telugu-letter.png', 160, 160, 'The same letter turned a quarter turn clockwise'), label: 'Turned 90°', turn: 90 },
          { ...g('telugu-icon.png', 333, 353, 'The finished g mark'), label: 'Drawn as a g', turn: 0 },
        ],
      },
      blocks: [
        {
          type: 'story',
          title: 'One letter, two languages',
          text: [
            'Take the Telugu గ్రా and turn it 90°. It reads as a **g**.',
            'So గ్రానేటియన్ and granitian share one first letter. ==Telugu and English, in a single mark.==',
          ],
          images: [
            g('telugu-bilingual.png', 945, 667, 'The Telugu name reading across and the English name reading upward, sharing one first letter'),
          ],
        },
        { type: 'build' },
        {
          type: 'story',
          title: 'Why I chose these colours',
          text: [
            '==The client specifically wanted this red.== It was his personal choice, so I built the colours around it: yellow to complement it, with white and brown in support.',
            'And it carries meaning. Red represents **power, love, energy**. Yellow adds **joy, hope, enlightenment**.',
          ],
          points: [
            'In Hinduism, red and yellow adorn altars for spiritual richness and auspiciousness.',
            'Chinese culture links red to luck, and yellow to royalty and earth.',
            'Western views see it as adventurous warmth.',
          ],
          swatches: true,
          images: [
            g('clue-cultures.jpg', 489, 491, 'Temple sculptures, a lion dance, a red lantern and a person on a cliff at sunset'),
          ],
        },
        {
          type: 'story',
          title: 'On every brand colour',
          images: [g('telugu-colours.jpg', 1056, 532, 'The wordmark on maroon, yellow, white and brown')],
          wide: true,
        },
        {
          type: 'story',
          title: 'Where the granite goes',
          text: [
            'Granite leaves the yard, a house comes up, the floor is laid, and then comes **Griha Pravesh**.',
            '==80% of Indians== inquire about Vastu before viewing. It suggests urban Hindus keep their rituals close, as Griha Pravesh goes with Vastu.',
          ],
          images: [
            g('clue-slabs.jpg', 307, 229, 'Polished granite slabs standing in a yard'),
            g('clue-house.jpg', 229, 229, 'A house under construction'),
            g('clue-floor.jpg', 304, 229, 'Two workers laying a granite floor tile'),
            g('clue-griha-pravesh.jpg', 360, 236, 'A family gathered for a Griha Pravesh ceremony'),
          ],
        },
        {
          type: 'story',
          title: 'A wish for every home',
          text: [
            'Kumkum, turmeric, marigolds on the doorway. Red and yellow are already how we welcome good things.',
            'Granitian wishes every dealer, and every household with its product, ==happiness, joy and auspiciousness.==',
          ],
          images: [
            g('clue-kumkum.jpg', 387, 255, 'Bowls of kumkum and turmeric with yellow flowers'),
            g('clue-garlands.jpg', 447, 364, 'Marigold garlands hung for a festival'),
          ],
        },
        {
          type: 'story',
          title: 'Is there any logo like this?',
          text: [
            'I searched the WIPO database. ==There is no exact logo like this.==',
            'Two look a little alike, a transport company in Belgium and a Kannada sticker, but they are different enough.',
          ],
        },
        {
          type: 'story',
          title: 'One last improvement',
          text: ['I brought the letters closer, **−5 letter spacing**. The old one is on top, the new one below.'],
          images: [g('clue-spacing.jpg', 960, 433, 'The wordmark before and after the letter spacing was tightened')],
        },
        { type: 'uses' },
      ],
      uses: [
        [
          g('telugu-billboard.jpg', 560, 420, 'The logo on a lit billboard in an underground walkway', { caption: 'Billboard' }),
          g('telugu-letterhead.jpg', 353, 493, 'A letterhead with the wordmark and the g mark', { caption: 'Letterhead', paper: '#ffffff' }),
        ],
        [
          g('telugu-card.jpg', 297, 187, 'A red visiting card with the wordmark', { caption: 'Visiting card', paper: '#ffffff' }),
          g('telugu-cap.jpg', 250, 240, 'A red cap with the g mark', { caption: 'Cap', paper: '#ffffff' }),
          g('telugu-shirt.jpg', 243, 223, 'A white T-shirt with the g mark', { caption: 'T-shirt', paper: '#ffffff' }),
        ],
      ],
    },
    {
      id: 'tick',
      name: 'The double tick',
      paper: '#0e2e0e',
      ink: '#ffffff',
      accent: '#03d100',
      idea: 'A dealer on one side, a marker on the other, and the Granitian app in between.',
      mark: g('tick-mark.png', 347, 293, 'A white G holding a green double tick'),
      lockup: g('tick-wordmark.png', 1067, 227, 'The Granitian wordmark with the double tick in its G'),
      colours: ['#0e2e0e', '#03d100', '#ffffff'],
      blocks: [
        {
          type: 'clues',
          title: 'The concept',
          items: [
            { image: g('clue-dealer.jpg', 177, 133, 'A dealer at a desk in a granite showroom'), cover: true, text: 'The dealer gets a tick.' },
            { image: g('clue-marker.jpg', 209, 317, 'A granite slab marked in yellow'), cover: true, text: 'The marker gets a tick.' },
          ],
          result: { image: g('tick-mark.png', 347, 293, 'A white G holding a green double tick'), paper: '#0e2e0e', text: 'Two ticks, inside a G.' },
        },
        {
          type: 'story',
          title: 'Everyone is familiar with this double tick',
          text: ['You have seen it on WhatsApp.'],
          points: [
            'Double ticks universally symbolise **confirmation, completion, approval and success**.',
            'Checkmarks denote **tasks done, agreements sealed, or authenticity**.',
            'Dual ticks imply ==double assurance, reliability, and no hidden issues==.',
          ],
          swatches: true,
        },
        { type: 'stage' },
        { type: 'uses' },
      ],
      uses: [
        [
          g('tick-billboard.jpg', 1276, 608, 'A dark green billboard reading Granitian, market leader', { caption: 'Billboard' }),
        ],
        [
          g('tick-apparel.jpg', 1276, 627, 'A cap, a hoodie and a tote bag carrying the mark', { caption: 'Apparel' }),
        ],
        [
          g('tick-stationery.jpg', 1276, 673, 'Letterhead, visiting card and ID card', { caption: 'Stationery' }),
          g('tick-dock.jpg', 1245, 628, 'The app icon in a laptop dock', { caption: 'App icon' }),
        ],
      ],
    },
    {
      id: 'diamond',
      name: 'Four Gs in a diamond',
      paper: '#f0ede8',
      ink: '#000000',
      accent: '#f12e00',
      idea: 'This one starts with the granite itself.',
      mark: g('diamond-4.png', 403, 403, 'Four orange Gs arranged in a diamond'),
      lockup: g('diamond-lockup.png', 1167, 333, 'The diamond mark beside the Granitian wordmark'),
      colours: ['#f12e00', '#000000', '#f0ede8'],
      build: {
        caption: 'Shape plus alphabet',
        paper: '#ffffff',
        frames: ['A square at 45°', 'One G', 'Two', 'Three', 'Four'].map((label, i) => ({
          ...g(`diamond-${i}.png`, 403, 403, `Diamond with ${i === 0 ? 'no' : i} letter G`),
          label,
        })),
      },
      blocks: [
        {
          type: 'clues',
          title: 'The concept',
          items: [
            { image: g('clue-tiles.jpg', 263, 212, 'A stack of square granite tiles'), text: 'Granite comes in squares.' },
            { image: g('clue-diamond-floors.jpg', 467, 716, 'Granite floors laid in diamond patterns'), cover: true, text: 'Turn a square 45° and you have the diamond on the floor.' },
          ],
          result: { image: g('diamond-0.png', 403, 403, 'An empty square turned into a diamond'), text: 'So the shape is a diamond.' },
        },
        { type: 'build' },
        { type: 'stage' },
        {
          type: 'story',
          title: 'Is it relevant today?',
          text: ['Major AI tool logos are this diamond shaped sparkle right now. ==This logo feels relevant to that trend.=='],
          swatches: true,
        },
        { type: 'uses' },
      ],
      uses: [
        [
          g('diamond-dock.jpg', 1251, 625, 'The diamond mark as a laptop app icon, on light and on orange', { caption: 'Laptop app icon' }),
          g('diamond-phone.jpg', 1251, 625, 'The diamond mark as a phone app icon, on light and on orange', { caption: 'Phone app icon' }),
        ],
      ],
    },
    {
      id: 'peak',
      name: 'The peak',
      paper: '#000000',
      ink: '#ffffff',
      accent: '#f12e00',
      idea: 'A simple font logo, crowned with one red triangle.',
      mark: g('peak-wordmark.png', 933, 267, 'The Granitian wordmark with a red triangle over the G'),
      colours: ['#000000', '#ffffff', '#f12e00'],
      blocks: [
        {
          type: 'stage',
          title: 'Just the name, and a peak',
          text: ['For this one I looked at names set in plain type, like The Museum of Modern Art and the Guggenheim. Then I put one red triangle on the G.'],
        },
        {
          type: 'story',
          title: 'What is the meaning behind this?',
          points: [
            '**Strength and stability.** Triangles are unshakeable foundations, like granite slabs resisting pressure. The upward point evokes the mountains granite is quarried from.',
            '**Balance and harmony.** Three points signify equilibrium in business: ==quality, trust, delivery==.',
            '**Progress and elevation.** It points skyward for rising markets, innovation and international expansion.',
            '**Focus and direction.** The sharp apex takes your eye to the name: clear paths to premium sourcing.',
          ],
          quote:
            'This red triangle crowns Granitian as the pinnacle of granite excellence: a solid base from Indian quarries, peaking in worldwide trust, guiding dealers upward to unmatched quality and transparency.',
          swatches: true,
        },
        { type: 'uses' },
      ],
      uses: [
        [
          g('peak-poster.jpg', 1276, 388, 'A banner reading Reach the Peak of Granite Sourcing', { caption: 'Banner' }),
        ],
        [
          g('peak-phone.jpg', 1276, 625, 'The peaked G as a phone app icon, dark and light', { caption: 'Phone app icon' }),
        ],
      ],
    },
    {
      id: 'elephant',
      name: 'The elephant',
      paper: '#f9ff2d',
      ink: '#0e2e0e',
      accent: '#f9ff2d',
      idea: 'We build strong connections.',
      mark: g('elephant-mark.png', 640, 467, 'A dark green G that turns into an elephant, on yellow'),
      lockup: g('elephant-wordmark.png', 1147, 260, 'The Granitian wordmark beginning with the elephant G'),
      colours: ['#f9ff2d', '#0e2e0e'],
      blocks: [
        {
          type: 'story',
          title: 'What strong looks like',
          text: ['A handshake, a knot, a seal, a chain that says trust, and two elephants walking together.'],
          images: [g('clue-connections.jpg', 1276, 716, 'We build strong connections: a handshake, a knotted rope, a wax seal, a chain marked trust and two elephants')],
          wide: true,
        },
        {
          type: 'clues',
          title: 'The concept',
          items: [
            { image: g('clue-g.png', 137, 184, 'The letter G'), text: 'The G of Granitian.' },
            { image: g('clue-elephant.jpg', 387, 453, 'An elephant seen from the front'), text: 'An elephant. Plenty of brands already carry one, Gemini tea, Fevicol and Evernote among them.' },
          ],
          result: { image: g('elephant-mark.png', 640, 467, 'A G that turns into an elephant'), paper: '#f9ff2d', text: 'One G, with a trunk.' },
        },
        { type: 'stage' },
        { type: 'swatches' },
        { type: 'uses' },
      ],
      uses: [
        [
          g('elephant-icon.jpg', 1251, 625, 'The elephant mark as a phone app icon and a browser favicon', { caption: 'App icon and favicon' }),
        ],
      ],
    },
  ],
  after: [
    {
      type: 'story',
      title: 'The exercise',
      text: [
        'On paper: a list of five ideas, and the sketches beside it.',
        '==The elephant one is tough to draw.==',
      ],
      images: [g('clue-sketches.jpg', 725, 425, 'Two notebook pages of logo sketches and a numbered list of five ideas')],
    },
    {
      type: 'story',
      title: 'Resources used in this journey',
      points: ['Behance', 'Figma', 'Identity: Chermayeff & Geismar & Haviv (the book)'],
    },
  ],
};

const letterClue = a('clue-letter.png', 254, 170, 'The Telugu letter అ');

const akshara = {
  slug: 'akshara-sanjeevani-branding',
  name: 'Akshara Sanjeevani',
  title: 'Three ways to write a first letter',
  summary:
    'Akshara Sanjeevani is a Telugu club, from and for IIT Hyderabad. I made three logos for it. Each one goes back to the language itself, and to how we first learnt it.',
  facts: [
    { label: 'Role', value: 'Brand designer' },
    { label: 'For', value: 'Telugu club, IIT Hyderabad' },
    { label: 'Directions', value: 'Three' },
    { label: 'Tool', value: 'Figma' },
  ],
  deck: 'https://www.figma.com/deck/29x48D4vNTvdqSDQTXRQNZ',
  next: { slug: 'granitian-branding', name: 'Granitian' },
  accent: '#ffc857',
  hero: {
    paper: '#ffffff',
    ...a('all-marks.png', 1543, 541, 'The three Akshara Sanjeevani marks side by side: a pink triangle, an orange flower and a black slate'),
  },
  directions: [
    {
      id: 'hill',
      name: 'The hill and the pencil',
      paper: '#ffffff',
      ink: '#266514',
      accent: '#ee3c6c',
      idea: 'Minimalistic, easy to remember, clean.',
      mark: a('hill-mark.png', 656, 603, 'A pink triangle mark formed from the letter అ'),
      lockup: a('hill-telugu.png', 1206, 488, 'The triangle mark with the name in Telugu, in green'),
      stage: [
        a('hill-telugu.png', 1206, 488, 'The triangle mark with the name in Telugu, in green'),
        a('hill-english.png', 1277, 426, 'The triangle mark with the name in English'),
      ],
      colours: ['#ee3c6c', '#266514'],
      blocks: [
        {
          type: 'clues',
          title: 'The concept',
          items: [
            { image: letterClue, text: 'అ from Akshara. It is the first Telugu alphabet as well.' },
            { image: a('clue-hill.jpg', 333, 188, 'A green hill with a temple at its peak'), cover: true, text: 'The triangle represents the Sanjeevani parvat.' },
            { image: a('clue-pencil.jpg', 154, 170, 'The sharpened tip of a pencil'), text: 'Literature is the club’s core, so I made it a pencil tip.' },
          ],
          result: { image: a('hill-mark.png', 656, 603, 'The pink triangle mark'), text: 'One clean mark.' },
        },
        { type: 'stage' },
        {
          type: 'story',
          title: 'Why pink and green',
          text: [
            'I took the colours from a Telugu novel’s cover.',
            'In Telugu branding, everyone overuses red, orange and yellow. ==That feels common and not memorable.== This gives it a fresh perspective.',
            'Pink and green look clean, minimal and elegant, with a **unique, memorable feel**. Green is the Sanjeevani herb, and life.',
          ],
          swatches: true,
          images: [a('clue-novel.jpg', 495, 690, 'The cover of a Telugu novel, painted in pink and green')],
        },
      ],
      uses: [],
    },
    {
      id: 'flower',
      name: 'Marigold, heart and yagna',
      paper: '#ffffff',
      ink: '#2c3691',
      accent: '#f15a28',
      idea: 'Telugu auspicious warmness, in a flower.',
      mark: a('flower-mark.png', 612, 603, 'An orange flower made of four letters around a blue heart'),
      lockup: a('flower-lockup.png', 1206, 461, 'The flower mark with the name in Telugu and English'),
      colours: ['#f15a28', '#2c3691'],
      blocks: [
        {
          type: 'clues',
          title: 'The concept',
          items: [
            { image: letterClue, text: 'అ from Akshara, the first Telugu alphabet.' },
            { image: a('clue-marigold.jpg', 232, 255, 'An orange banthi flower'), cover: true, text: 'The banthi flower, for Telugu auspicious warmness.' },
            { image: a('clue-heart.png', 172, 147, 'A blue heart'), text: 'The heart is life. The club revives the Telugu tatva, just as Sanjeevani revives.' },
            { image: a('clue-yagna.jpg', 372, 282, 'A yagna fire in a brick altar'), cover: true, text: 'The club’s initiatives are a continuous, rigorous process, like a yagna. That is how the logo was shaped.' },
          ],
          result: { image: a('flower-mark.png', 612, 603, 'The orange flower mark'), text: 'Four అ around a heart.' },
        },
        { type: 'stage' },
        {
          type: 'story',
          title: 'Colours from IITH',
          text: [
            'I picked the colours directly from the IITH logo, as this club is from and for IITH. They represent the banthi flower and the yagna.',
            '==Instead of reinventing the wheel==, I used the existing colours that seemed the best fit.',
          ],
          swatches: true,
          images: [a('clue-iith.jpg', 509, 483, 'The IIT Hyderabad logo, an open book in orange')],
        },
      ],
      uses: [],
    },
    {
      id: 'slate',
      name: 'The slate',
      paper: '#ffffff',
      ink: '#1f3a6e',
      accent: '#e06a2b',
      idea: 'Back to the roots.',
      mark: a('slate-mark.png', 709, 603, 'A framed black slate with the first four Telugu letters'),
      lockup: a('slate-lockup.png', 1454, 496, 'The slate mark with the name in Telugu and English'),
      colours: ['#000000', '#e06a2b', '#1f3a6e'],
      blocks: [
        {
          type: 'clues',
          title: 'The concept',
          items: [
            { image: a('clue-slate.jpg', 280, 234, 'A wooden framed slate and a slate pencil'), text: 'As children we learnt the alphabet of any language on our slate, the palaka.' },
            { image: a('clue-slate-letters.jpg', 305, 172, 'A slate with the letters అ and ఆ written on it'), cover: true, text: 'One of the club’s initiatives is to teach Telugu to non-Telugu students who want to learn it.' },
            { image: a('clue-alphabet.jpg', 287, 184, 'A colourful chart of the Telugu alphabet'), text: 'So a slate with the first Telugu letters represents the club better, as it teaches the language.' },
          ],
          result: { image: a('slate-mark.png', 709, 603, 'The slate mark'), text: 'The palaka, as a logo.' },
        },
        { type: 'stage' },
        { type: 'swatches' },
      ],
      uses: [],
    },
  ],
  after: [
    {
      type: 'story',
      title: 'All versions',
      text: ['All three, side by side. ==Choose the one.=='],
      images: [a('all-versions.png', 1454, 612, 'The three finished lockups together')],
      wide: true,
    },
    {
      type: 'story',
      title: 'Other ideas, iterations and drafts',
      text: ['Not everything made the cut. These stayed in the archive.'],
      images: [a('other-ideas.jpg', 1516, 660, 'Six earlier drafts of the Akshara Sanjeevani logo')],
      wide: true,
    },
  ],
};

export const brands = {
  [granitian.slug]: granitian,
  [akshara.slug]: akshara,
};
