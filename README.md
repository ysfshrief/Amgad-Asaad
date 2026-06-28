# Amgad Assad — Photography Portfolio

A premium, production-ready photography portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Dark luxury theme, cinematic animations, fully responsive, SEO-optimized, and ready to deploy to Vercel.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Deploy to Vercel

Push to a Git repo and import it at [vercel.com/new](https://vercel.com/new). No extra configuration is needed — it builds and deploys as-is.

## Pages

- `/` — Home (cinematic hero slideshow, intro, category preview, CTA)
- `/portfolio` — Filterable masonry gallery with full-screen lightbox
- `/about` — Biography, skills, awards, clients
- `/services` — Packages with editable pricing
- `/testimonials` — Client reviews
- `/contact` — Contact form, details, socials, map placeholder

## Replacing the placeholder content

All demo content lives in `src/data/` so you can edit it without touching components:

| File | What to change |
|------|----------------|
| `src/data/site.ts` | Name, tagline, email, phone, location, social links, site URL |
| `src/data/portfolio.ts` | Gallery images (swap Unsplash URLs for your own `/public` images) |
| `src/data/content.ts` | Biography, skills, awards, clients, service pricing, testimonials |

### Using your own images
Drop optimized images into `public/` and reference them as `/your-image.jpg` in `src/data/portfolio.ts`. The `next/image` component handles responsive sizing, lazy loading, and AVIF/WebP conversion automatically.

### Connecting the contact form
`src/components/ContactForm.tsx` is a working UI with a demo submit handler. Wire it to a Next.js route handler, Formspree, Resend, or any email service to receive real enquiries.

### Branding assets
Replace `public/favicon.svg` and `public/og-image.svg` with your own.

## Tech & features

- Next.js App Router · TypeScript · Tailwind CSS · Framer Motion
- Cormorant Garamond (display) + Inter (body) via `next/font`
- Masonry gallery, lazy loading, image optimization, lightbox with keyboard nav
- Page transitions, fade-in on scroll, hover zoom, loading animation, sticky transparent navbar, scroll-to-top
- SEO + Open Graph metadata, dynamic `sitemap.xml`, `robots.txt`, web manifest
- Accessible: skip link, keyboard focus styles, reduced-motion support, ARIA labels

> All text, pricing, awards, testimonials, and imagery are **placeholder demo content** intended to be replaced.
