import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageTransition from '@/components/PageTransition';
import Reveal from '@/components/Reveal';
import { testimonials } from '@/data/content';

export const metadata: Metadata = {
  title: 'Testimonials',
  description:
    'What clients say about working with Amgad Assad. Placeholder demo reviews.',
};

export default function TestimonialsPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Client Words"
        title="Testimonials"
        intro="A few words from couples, brands, and editors. These are placeholder demo reviews for layout purposes."
      />

      <section className="container-frame py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.id}
              delay={i * 0.08}
              className="flex flex-col border border-white/10 bg-ink-900 p-9"
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-gold/40"
                aria-hidden="true"
              >
                <path d="M9.5 4C6.5 5.5 5 8 5 11h3v9H2v-9c0-4 2-6.5 5.5-8L9.5 4zm10 0C16.5 5.5 15 8 15 11h3v9h-6v-9c0-4 2-6.5 5.5-8L19.5 4z" />
              </svg>
              <blockquote className="mt-5 flex-1 font-display text-xl font-light italic leading-relaxed text-mist-light">
                {t.quote}
              </blockquote>
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-sm uppercase tracking-wide2 text-gold">
                  {t.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide2 text-mist-dark">
                  {t.role} · demo
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
