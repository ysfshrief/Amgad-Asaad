import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/Hero';
import Loader from '@/components/Loader';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ButtonLink from '@/components/ButtonLink';
import { categories, photosByCategory } from '@/data/portfolio';
import { about, testimonials } from '@/data/content';

export default function HomePage() {
  return (
    <>
      <Loader />
      <Hero />

      {/* Intro / statement */}
      <section className="container-frame py-28 lg:py-36">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-6">The Approach</p>
            <h2 className="font-display text-4xl font-light leading-tight text-white sm:text-5xl">
              The most honest images are taken in the half-second before a person
              remembers the camera.
            </h2>
            <p className="mt-7 text-base leading-relaxed text-mist">
              {about.bio[1]}
            </p>
            <div className="mt-9">
              <ButtonLink href="/about" variant="ghost">
                Read the full story →
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1000&q=80"
                alt="Editorial portrait demonstrating the photographer's style"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* stat card */}
            <div className="absolute -bottom-6 -left-6 hidden border border-white/10 bg-ink-800 px-8 py-6 sm:block">
              <p className="font-display text-5xl text-gold">{about.experienceYears}+</p>
              <p className="mt-1 text-xs uppercase tracking-wide2 text-mist">
                Years behind the lens
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Category preview */}
      <section className="border-y border-white/5 bg-ink-900 py-28">
        <div className="container-frame">
          <SectionHeading
            eyebrow="Selected Work"
            title="Six worlds, one eye"
            subtitle="From quiet vows to editorial campaigns — explore the work by category."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => {
              const cover = photosByCategory(cat.id)[0];
              return (
                <Reveal key={cat.id} delay={i * 0.06}>
                  <Link
                    href="/portfolio"
                    className="group relative block aspect-[4/5] overflow-hidden bg-ink-800"
                  >
                    {cover && (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[1100ms] ease-cinematic group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <p className="font-display text-3xl text-white transition-colors duration-500 group-hover:text-gold">
                        {cat.label}
                      </p>
                      <p className="mt-1 text-sm text-mist">{cat.blurb}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <ButtonLink href="/portfolio" variant="outline">
              View Full Portfolio
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Testimonial highlight */}
      <section className="container-frame py-28 lg:py-36">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-8">Kind Words</p>
          <blockquote className="font-display text-3xl font-light italic leading-snug text-white sm:text-4xl">
            &ldquo;{testimonials[0].quote}&rdquo;
          </blockquote>
          <p className="mt-8 text-sm uppercase tracking-wide2 text-gold">
            {testimonials[0].name}
          </p>
          <p className="mt-1 text-xs uppercase tracking-wide2 text-mist-dark">
            {testimonials[0].role} · demo testimonial
          </p>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/85" />
        </div>
        <div className="container-frame relative py-32 text-center">
          <Reveal>
            <p className="eyebrow mb-6">Let&rsquo;s Create</p>
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-light leading-tight text-white sm:text-5xl">
              Have a story worth keeping? Let&rsquo;s make photographs that
              outlive the moment.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact" variant="solid">
                Start a Conversation
              </ButtonLink>
              <ButtonLink href="/services" variant="outline">
                View Services
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
