import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageTransition from '@/components/PageTransition';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Amgad Assad to discuss your wedding, portrait, or commercial photography project.',
};

const details = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
  { label: 'Location', value: site.location },
];

const socials = [
  { label: 'Instagram', href: site.social.instagram },
  { label: 'Facebook', href: site.social.facebook },
  { label: 'WhatsApp', href: site.social.whatsapp },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's talk"
        intro="Tell me about your story. All contact details below are placeholder demo content — swap in the real ones in the data file."
      />

      <section className="container-frame py-20">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          {/* Details */}
          <Reveal>
            <p className="eyebrow mb-7">Details</p>
            <ul className="space-y-7">
              {details.map((d) => (
                <li key={d.label}>
                  <p className="text-xs uppercase tracking-wide2 text-mist-dark">
                    {d.label}
                  </p>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="mt-1 block font-display text-2xl text-white transition-colors hover:text-gold"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-2xl text-white">
                      {d.value}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="text-xs uppercase tracking-wide2 text-mist-dark">
                Follow
              </p>
              <div className="mt-4 flex flex-wrap gap-5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm uppercase tracking-wide2 text-mist link-underline transition-colors hover:text-gold"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-10 flex aspect-[16/10] w-full items-center justify-center border border-white/10 bg-ink-800 text-center">
              <div>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="mx-auto text-gold/60"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="mt-3 text-xs uppercase tracking-wide2 text-mist-dark">
                  Google Maps placeholder
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.12}>
            <p className="eyebrow mb-7">Send a message</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
