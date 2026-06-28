// =============================================================
// SITE CONFIG — DEMO / PLACEHOLDER CONTENT
// Replace the values below with the real photographer's details.
// =============================================================

export const site = {
  name: 'Amgad Assad',
  tagline: 'Photographer of Light, Stillness & Story',
  // [PLACEHOLDER] Replace with real contact details
  email: 'hello@amgadassad.com',
  phone: '+20 100 000 0000',
  location: 'Cairo, Egypt — Available Worldwide',
  whatsapp: '+201000000000', // digits only, country code first
  social: {
    instagram: 'https://instagram.com/amgadassad',
    facebook: 'https://facebook.com/amgadassad',
    whatsapp: 'https://wa.me/201000000000',
  },
  url: 'https://amgadassad.com',
} as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
] as const;
