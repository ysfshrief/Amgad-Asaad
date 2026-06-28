import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageTransition from '@/components/PageTransition';
import Reveal from '@/components/Reveal';
import ButtonLink from '@/components/ButtonLink';
import { services } from '@/data/content';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Photography packages by Amgad Assad — weddings, portraits, events, commercial, and product photography. Placeholder pricing.',
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="What I Offer"
        title="Services & Pricing"
        intro="Transparent packages built around real needs. All pricing below is placeholder and easily editable in the data file."
      />

      <section className="container-frame py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((pkg, i) => (
            <Reveal
              key={pkg.id}
              delay={i * 0.08}
              className={`relative flex flex-col border p-8 ${
                pkg.featured
                  ? 'border-gold/50 bg-ink-800'
                  : 'border-white/10 bg-ink-900'
              }`}
            >
              {pkg.featured && (
                <span className="absolute right-6 top-6 text-[10px] uppercase tracking-luxe text-gold">
                  Most Booked
                </span>
              )}
              <h2 className="font-display text-2xl font-light text-white">
                {pkg.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {pkg.summary}
              </p>

              <div className="mt-7 flex items-baseline gap-2">
                <span className="font-display text-4xl text-gold">
                  {pkg.price}
                </span>
                <span className="text-xs uppercase tracking-wide2 text-mist-dark">
                  {pkg.unit}
                </span>
              </div>

              <ul className="mt-7 flex-1 space-y-3 border-t border-white/10 pt-7">
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm text-mist-light"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="mt-0.5 shrink-0 text-gold"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ButtonLink
                  href="/contact"
                  variant={pkg.featured ? 'solid' : 'outline'}
                  className="w-full"
                >
                  Enquire
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-center text-xs uppercase tracking-wide2 text-mist-dark">
          Custom packages available · All prices are placeholder demo content
        </p>
      </section>
    </PageTransition>
  );
}
