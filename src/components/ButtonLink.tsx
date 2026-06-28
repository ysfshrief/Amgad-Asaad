import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'solid' | 'outline' | 'ghost';

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

const styles: Record<Variant, string> = {
  solid:
    'bg-gold text-ink hover:bg-gold-light',
  outline:
    'border border-white/25 text-white hover:border-gold hover:text-gold',
  ghost: 'text-white hover:text-gold',
};

export default function ButtonLink({
  href,
  children,
  variant = 'solid',
  external,
  className = '',
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 px-8 py-3.5 text-[12px] font-medium uppercase tracking-wide2 transition-all duration-400 ease-cinematic';

  const cls = `${base} ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
