// Site-wide settings. Anything marked TODO is waiting on the client.
export const site = {
  name: 'Jungle Hut',
  tagline: "India's Heritage. The World's Table.",
  description:
    "Jungle Hut is bringing Indian teas, coffees, makhana and spices, and the stories behind them, to tables around the world. Coming soon.",

  // While true: search engines are asked not to index the site, and empty
  // media slots show a label saying which photo or clip belongs there.
  draft: true,

  // TODO: add real details. Empty values show a plain "to be confirmed" line.
  contact: { email: '', phone: '', address: '' },
  social: [
    { name: 'Instagram', url: '' },
    { name: 'Facebook', url: '' },
    { name: 'LinkedIn', url: '' },
  ],
};

export const nav = [
  { label: 'Our Story', href: '/#story' },
  { label: 'Our Products', href: '/products' },
  { label: 'Discover India', href: '/#stories' },
  { label: 'Gifting', href: '/gifting' },
  { label: 'Business Enquiries', href: '/business' },
];

export const interests = [
  { id: 'tea', label: 'Tea and Chai' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'makhana', label: 'Fox Nuts' },
  { id: 'spices', label: 'Spices' },
  { id: 'gifts', label: 'Gift Boxes' },
];
