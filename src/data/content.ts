// =============================================================
// CONTENT DATA — DEMO / PLACEHOLDER CONTENT
// All copy below is temporary and written for demonstration.
// Replace with the photographer's real biography, packages, and reviews.
// =============================================================

export const about = {
  // [PLACEHOLDER BIO]
  bio: [
    'Amgad Assad is a fine-art and editorial photographer working across weddings, portraiture, and fashion. Over the past twelve years he has built a practice around a single idea: that the most honest images are the ones taken in the half-second before a person remembers they are being photographed.',
    'His work moves between the quiet intimacy of a wedding morning and the controlled drama of a studio set. Whether the subject is a couple, a campaign, or a city at dawn, the approach stays the same — patient observation, deliberate light, and an editor\u2019s restraint.',
    'Based in Cairo and available worldwide, Amgad collaborates with couples, brands, and publications who want photographs that still feel alive a decade from now.',
  ],
  experienceYears: 12,
  style: 'Cinematic · Editorial · Natural light with deliberate shadow',
  skills: [
    'Wedding & Documentary',
    'Studio Portraiture',
    'Editorial Fashion',
    'Commercial & Product',
    'Color Grading',
    'Lighting Design',
    'Retouching',
    'Art Direction',
  ],
  // [PLACEHOLDER AWARDS]
  awards: [
    { year: '2024', title: 'International Wedding Photographer of the Year — Finalist' },
    { year: '2023', title: 'Editorial Portrait Award — Gold Distinction' },
    { year: '2022', title: 'Fashion Frame Festival — Jury Selection' },
    { year: '2021', title: 'Documentary Series Prize — Honorable Mention' },
  ],
  // [PLACEHOLDER CLIENTS]
  clients: [
    'Aurelia Atelier',
    'Nile & Co.',
    'Maison Verde',
    'Cairo Vogue',
    'Helios Hotels',
    'Studio Lumen',
    'Orbit Eyewear',
    'The Riverside Press',
  ],
  portraitImage:
    'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=900&q=80',
};

export type ServicePackage = {
  id: string;
  name: string;
  price: string;
  unit: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

// [PLACEHOLDER PRICING] — edit prices freely; values are illustrative.
export const services: ServicePackage[] = [
  {
    id: 'wedding',
    name: 'Wedding Photography',
    price: '$2,400',
    unit: 'from / full day',
    summary: 'Full-day documentary coverage of your celebration.',
    features: ['Up to 10 hours coverage', 'Two photographers', '600+ edited images', 'Online gallery', 'Print release'],
    featured: true,
  },
  {
    id: 'portrait',
    name: 'Portrait Sessions',
    price: '$450',
    unit: 'from / session',
    summary: 'Studio or location portraits for individuals and families.',
    features: ['90-minute session', 'Two looks / locations', '25 edited images', 'Wardrobe guidance'],
  },
  {
    id: 'events',
    name: 'Events',
    price: '$900',
    unit: 'from / event',
    summary: 'Corporate and private event coverage.',
    features: ['Up to 5 hours coverage', '300+ edited images', '48-hour preview', 'Commercial usage'],
  },
  {
    id: 'commercial',
    name: 'Commercial Photography',
    price: '$1,200',
    unit: 'from / day rate',
    summary: 'Campaign and brand imagery with art direction.',
    features: ['Concept & art direction', 'Studio or on-location', 'Licensed usage rights', 'Retouching included'],
  },
  {
    id: 'product',
    name: 'Product Photography',
    price: '$60',
    unit: 'from / image',
    summary: 'Clean, conversion-ready product images.',
    features: ['White or styled backdrops', 'Per-image pricing', 'Fast turnaround', 'E-commerce ready files'],
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

// [PLACEHOLDER TESTIMONIALS] — demo reviews for layout purposes only.
export const testimonials: Testimonial[] = [
  {
    id: 'ts1',
    quote:
      'Amgad has a rare gift for disappearing into a room. We barely noticed the camera, and yet every photograph feels like the truest version of that day.',
    name: 'Layla & Omar',
    role: 'Wedding clients',
  },
  {
    id: 'ts2',
    quote:
      'The campaign images outperformed everything we had shot before. Precise, patient, and genuinely collaborative from concept to final grade.',
    name: 'Nadia Hassan',
    role: 'Brand Director, Aurelia Atelier',
  },
  {
    id: 'ts3',
    quote:
      'I have been photographed many times for press. These are the first portraits that actually look like me.',
    name: 'Dr. Karim Saleh',
    role: 'Editorial portrait',
  },
  {
    id: 'ts4',
    quote:
      'Flawless coverage of a 600-person gala. We had a polished preview before we had even left the venue.',
    name: 'Sara Mansour',
    role: 'Events Lead, Helios Hotels',
  },
];
