import { stories } from './home';


// Pages the homepage buttons lead to. Each is a short holding page for now.
export const pages = {
  'our-story': { title: 'Our Story', intro: 'India is a land of diverse flavours, ancient traditions and extraordinary natural ingredients. Jungle Hut is beginning a new journey to bring that heritage to the global table. The full story is on its way.' },
  stories: { title: 'Stories from India', intro: 'Every region has a story. These are the first five we are working on.', items: stories.map((s) => ({ name: s.title, text: s.excerpt, href: `/stories/${s.slug}` })) },
  contact: { title: 'Contact Us', intro: 'Send us a message and we will reply by email.', form: 'contact' },
  privacy: { title: 'Privacy Policy', intro: 'The privacy policy is being prepared and must be in place before this site starts collecting registrations.', plain: true },
  terms: { title: 'Terms', intro: 'The terms of use are being prepared.', plain: true },
  ...Object.fromEntries(stories.map((s) => [`stories/${s.slug}`, { title: s.title, intro: s.excerpt, facts: [s.where, s.when], src: s.src, alt: s.alt, story: true }])),
};
