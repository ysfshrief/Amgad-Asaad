import Reveal from './Reveal';

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-white/5 pt-40 pb-20">
      <div className="container-frame">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="font-display text-5xl font-light leading-tight text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-7 max-w-xl text-base leading-relaxed text-mist">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
      {/* subtle gold hairline accent */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden h-px w-40 bg-gradient-to-l from-gold/50 to-transparent lg:block" />
    </header>
  );
}
