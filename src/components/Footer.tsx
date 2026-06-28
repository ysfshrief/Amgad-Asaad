import Link from 'next/link';
import { nav, site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-900">
      <div className="container-frame py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="font-display text-3xl font-medium text-white"
            >
              Amgad<span className="text-gold">.</span>Assad
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
              {site.tagline}. Cinematic photography for couples, brands, and
              publications worldwide.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="eyebrow mb-5">Explore</h3>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-mist transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow mb-5">Connect</h3>
            <ul className="space-y-3 text-sm text-mist">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-4">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mist transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mist transition-colors hover:text-gold"
                aria-label="Facebook"
              >
                Facebook
              </a>
              <a
                href={site.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mist transition-colors hover:text-gold"
                aria-label="WhatsApp"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-8 text-xs text-mist-dark sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-gold/70">Demo site — placeholder content throughout.</p>
        </div>
      </div>
    </footer>
  );
}
