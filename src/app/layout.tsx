import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { site } from '@/data/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Photographer`,
    template: `%s — ${site.name}`,
  },
  description:
    'Amgad Assad is a fine-art and editorial photographer specialising in weddings, portraits, fashion, and commercial work. Cinematic imagery, worldwide.',
  keywords: [
    'photographer',
    'wedding photography',
    'portrait photographer',
    'fashion photography',
    'commercial photography',
    'Amgad Assad',
    'Cairo photographer',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    title: `${site.name} — Photographer`,
    description:
      'Cinematic wedding, portrait, fashion, and commercial photography by Amgad Assad.',
    siteName: site.name,
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: `${site.name} — Photographer`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — Photographer`,
    description:
      'Cinematic wedding, portrait, fashion, and commercial photography.',
    images: ['/og-image.svg'],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-body bg-ink text-mist-light antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
