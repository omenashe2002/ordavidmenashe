// Site-wide facts live here, in one place. Change them here and every page updates.

// The topic tags an article can have. To add a topic, add its name here (keep the capital letters you want to see).
export const TAGS = ['Crypto', 'AI', 'Law', 'Other'] as const;
export type Tag = (typeof TAGS)[number];

// If you edit the lines below, change only the words between the single quotation marks. Keep both
// quotation marks and the comma at the end of the line, or the site will not build. Do not type a straight
// apostrophe (') inside the words: use the curly one (’) or reword, or the site will not build.
export const SITE = {
  name: 'Or Menashe',
  tagline: 'Law, digital assets, and AI',
  description:
    'Long-form writing, a weekly newsletter, and occasional videos on digital assets, DeFi, AI, and law by Or Menashe, a law student at Fordham Law.',
  email: 'ordavidmenashe@gmail.com',
  // The name of the weekly newsletter. It is the title of the newsletter page and appears in the footer and above the
  // signup forms. Keep it between the quotation marks, and write it the same way in your newsletter service.
  newsletterName: 'If Only I Knew',
  // The signup forms (Writing page, end of every article, Contact page, footer) appear only when this holds the
  // form address from your newsletter service (it starts with https://). Leave the two quotation marks empty
  // to hide them. See HOW-TO-UPDATE.md.
  newsletter: 'https://buttondown.com/api/emails/embed-subscribe/ordavid',
  // How often the newsletter comes out. These two lines are used on every page that says so (the signup forms, the newsletter
  // page, link previews), so a change of schedule is made here once. Words in your own pages (About, Now, ...) are written there.
  cadence: 'weekly',
  cadenceLine: 'Weekly, on Mondays',
  linkedin: 'https://www.linkedin.com/in/ordavidmenashe',
  // More places to find you. Each is shown in the footer only when it holds a full address (starting with https://).
  // Up to three links shown as "Start here" at the top of the Writing page: { label: 'Title of the piece', href: '/writing/the-file-name/' }. Leave empty to hide the block.
  startHere: [] as { label: string; href: string }[],
  x: '',
  ssrn: '',
  disclaimer:
    'This site is personal commentary. It is not legal advice and does not reflect the views of any employer or institution.',
};

export const NAV = [
  { label: 'Writing', href: '/writing/' },
  { label: 'Newsletter', href: '/writing/newsletter/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
