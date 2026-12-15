import { mobileStudiesCongress } from './congressCaseStudy';
import { pennyWise, sahaaya } from './uxCaseStudies';

// The two UX studies (Penny Wise, Sahaaya) live in uxCaseStudies.js and the 6th
// Mobile Studies Congress one in congressCaseStudy.js. The Deepak John Mathew one
// is compiled from that project's git history — edit freely, it is a first draft.
// Only real projects belong here: every entry is reachable by its URL, linked
// or not. The shape (slug, sections with id/label) is what the app relies on.
export const caseStudies = [
  pennyWise,
  sahaaya,
  mobileStudiesCongress,
  // Compiled from the project's git history (31 commits, Feb – Oct 2026) at
  // ~/djn2/djn and the live site at djn.vercel.app. Written in the first person
  // from those facts only: check it, and edit freely.
  {
    slug: 'deepak-john-mathew-website',
    tag: 'Design + Dev',
    title: 'Prof. Deepak John Mathew’s website',
    summary:
      'I designed and built a personal website for Deepak John Mathew, Professor of Design at IIT Hyderabad. News and blog posts are published from a CMS, with no developer needed.',
    role: 'Solo Designer & Developer',
    timeline: '8 months (Feb – Oct 2026)',
    timelineShort: '8 months',
    tools: ['React', 'Vite', 'React Router', 'GSAP', 'Framer Motion', 'Sanity', 'Vercel'],
    coverAlt:
      'Homepage of the Deepak John Mathew website with a large title, portrait, and a stacked-scrolling works section',
    accent: 'red',
    sections: [
      {
        id: 'context',
        label: 'Context',
        heading: 'Why this project',
        body: [
          {
            type: 'paragraph',
            text: 'Deepak John Mathew is a Professor of Design at IIT Hyderabad. His work covers research, publications, exhibitions and a design lab, the DIC Lab. All of it lived in scattered places: department pages, PDFs and social posts.',
          },
          {
            type: 'paragraph',
            text: 'He wanted **one site** that shows it clearly to students, collaborators and colleagues, and that he could **keep current himself.**',
          },
        ],
      },
      {
        id: 'problem-space',
        label: 'Problem space',
        heading: 'A lot to show, and it keeps changing',
        body: [
          {
            type: 'paragraph',
            text: 'There is an About page, selected works, a résumé, lab projects with video, blog posts and news. New publications and updates keep arriving.',
          },
          {
            type: 'paragraph',
            text: 'A site edited by hand would have gone stale. So it needed a **strong look**, and a way to **publish without a developer.**',
          },
        ],
      },
      {
        id: 'design-build',
        label: 'Design & Build',
        heading: 'What I built',
        body: [
          {
            type: 'paragraph',
            text: 'I designed and built the whole site on my own, with React 19 and Vite. There are seven pages: Home, About, Work, Résumé, Lab, Blog and Contact. A written design system, with shared tokens for type, colour and spacing, keeps them looking like one site instead of seven.',
          },
          {
            type: 'list',
            items: [
              'One typeface and one page-title style, so every page belongs to the same site',
              'An opening animation, animated page titles and a custom cursor, built with GSAP and Framer Motion',
              'Stacked sections that scroll into place on the home page, and a timeline of works',
              'A Lab page with an image slider and project videos for the DIC Lab',
              'Illustrated stickers on the page headers, and a floating menu',
            ],
          },
        ],
      },
      {
        id: 'content-management',
        label: 'Content management',
        heading: 'Publishing without code',
        body: [
          {
            type: 'paragraph',
            text: 'Near the end I connected the blog and news sections to Sanity, a headless CMS, and rendered the articles with Portable Text. Now a post or a news item is written in the CMS and appears on the site with its own page. Nothing is hard-coded into the repo.',
          },
        ],
      },
      {
        id: 'performance',
        label: 'Performance & mobile',
        heading: 'Fast, and usable on a phone',
        body: [
          {
            type: 'paragraph',
            text: 'Much of the audience opens the site on a phone. So after the first build I did a dedicated mobile pass and fixed the mobile navigation. Then I worked on load speed. The site runs on Vercel, with a region chosen for faster loads in India.',
          },
          {
            type: 'list',
            items: [
              'Code splitting and lazy loading for each route',
              'Compressed images',
              'Routes preloaded, for smoother page changes',
              'An accessibility stylesheet and a design-system document, so fixes stay consistent',
            ],
          },
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'Where it stands',
        body: [
          {
            type: 'paragraph',
            text: 'It is live at djn.vercel.app. I built it over 31 commits, from February to October 2026. Publications, news and blog posts can now be added through the CMS, and the design holds together across every page.',
          },
        ],
      },
      {
        id: 'retrospective',
        label: 'Retrospective',
        heading: 'What I’d do differently',
        body: [
          {
            type: 'paragraph',
            text: 'I wrote the design-system document after most pages were already built. So I spent a round of commits aligning title sizes and spacing that shared tokens would have handled from the start.',
          },
          {
            type: 'paragraph',
            text: 'Next time, I’ll define the **tokens** and the **CMS content model** before the first page.',
          },
        ],
      },
    ],
  },
  // ProgressFlow is private. Only its title is here: the case study itself and its
  // images are encrypted in public/work/locked/progressflow.enc and appear only after
  // the password is entered (see src/lib/lock.js). The source lives in
  // private/progressflow/ (git-ignored); change it, then run `npm run lock -- progressflow`.
  {
    slug: 'progressflow',
    lockId: 'progressflow',
    lockKind: 'private',
    title: 'ProgressFlow: formative assessment for Indian art classrooms',
  },
];

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((study) => study.slug === slug);
}
