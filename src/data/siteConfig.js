// Central, easily-editable site content. Swap these values for the real
// details whenever they're ready — nothing else in the codebase needs to change.
export const siteConfig = {
  name: 'Surya Prakash Musunuri',
  shortName: 'Surya Prakash',
  role: 'Designer & Developer',
  tagline: 'UX Engineer at DIC, IIT Hyderabad',
  // Shown as the two stat cards on either side of the hero portrait.
  experience: {
    design: {
      years: 2,
      // **double asterisks** mark the words that get emphasised in the hero.
      label: 'Professional experience in **design**',
      now: { role: 'UX Engineer', at: 'DIC, Department of Design, IIT Hyderabad' },
    },
    development: {
      years: 6,
      label: '**Computer science** study and **hands-on** work',
    },
  },

  email: 'hello@uxsurya.com',
  location: 'Hyderabad, India',

  social: {
    // Hidden for now. To show the link everywhere again, put the address back:
    // github: 'https://github.com/pixelprakash',
    github: '',
    linkedin: 'https://www.linkedin.com/in/suryaprakashmusunuri/',
    instagram: 'https://www.instagram.com/pixelprakash/',
    x: 'https://x.com/pixelprakash',
  },

  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    // { label: 'Testimonials', href: '/#testimonials' },
    { label: 'Contact', href: '/contact' },
  ],

  footerLinks: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    // { label: 'Testimonials', href: '/#testimonials' },
  ],
};
