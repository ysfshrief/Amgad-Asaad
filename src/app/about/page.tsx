import type { Metadata } from 'next';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import PageTransition from '@/components/PageTransition';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ButtonLink from '@/components/ButtonLink';
import { about } from '@/data/content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Amgad Assad — a fine-art and editorial photographer with twelve years of experience across weddings, portraits, and fashion.',
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="The Photographer"
        title="About Amgad"
        intro="Demo biography below — replace with the real story. Everything on this page is placeholder content."
      />

      {/* Bio + portrait */}
      <section className="container-frame py-24">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={about.portraitImage}
                alt="Portrait of Amgad Assad (placeholder)"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs uppercase tracking-wide2 text-mist-dark">
              Personal photo — placeholder
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="eyebrow mb-6">Biography · Demo</p>
            <div className="space-y-5 text-base leading-relaxed text-mist">
              {about.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <dt className="text-xs uppercase tracking-wide2 text-mist-dark">
                  Experience
                </dt>
                <dd className="mt-2 font-display text-3xl text-gold">
                  {about.experienceYears} Years
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide2 text-mist-dark">
                  Photography Style
                </dt>
                <dd className="mt-2 text-sm text-white">{about.style}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Skills */}
      <section className="border-y border-white/5 bg-ink-900 py-24">
        <div className="container-frame">
          <SectionHeading
            eyebrow="Capabilities"
            title="Skills & disciplines"
            align="left"
          />
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-4">
            {about.skills.map((skill) => (
              <div
                key={skill}
                className="bg-ink-900 px-6 py-8 text-center transition-colors hover:bg-ink-800"
              >
                <span className="text-sm text-mist-light">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="container-frame py-24">
        <SectionHeading
          eyebrow="Recognition · Placeholder"
          title="Awards & honors"
          align="left"
        />
        <ul className="mt-12 divide-y divide-white/10 border-t border-white/10">
          {about.awards.map((award) => (
            <Reveal as="li" key={award.title}>
              <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:gap-8">
                <span className="font-display text-2xl text-gold sm:w-24">
                  {award.year}
                </span>
                <span className="text-base text-mist-light">{award.title}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Clients */}
      <section className="border-t border-white/5 bg-ink-900 py-24">
        <div className="container-frame">
          <SectionHeading
            eyebrow="Trusted By · Placeholder"
            title="Selected clients"
          />
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {about.clients.map((client) => (
              <div
                key={client}
                className="text-center font-display text-xl text-mist transition-colors hover:text-white"
              >
                {client}
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <ButtonLink href="/contact" variant="outline">
              Work With Amgad
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
