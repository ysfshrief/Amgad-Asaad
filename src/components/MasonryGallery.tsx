'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  categories,
  photos as allPhotos,
  type CategoryId,
  type Photo,
} from '@/data/portfolio';
import Lightbox from './Lightbox';

type Filter = 'all' | CategoryId;

export default function MasonryGallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible: Photo[] = useMemo(
    () => (filter === 'all' ? allPhotos : allPhotos.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
        <FilterButton active={filter === 'all'} onClick={() => setFilter('all')}>
          All Work
        </FilterButton>
        {categories.map((c) => (
          <FilterButton
            key={c.id}
            active={filter === c.id}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </FilterButton>
        ))}
      </div>

      {/* Masonry */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {visible.map((photo, i) => (
          <motion.button
            key={photo.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.4), ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setLightboxIndex(i)}
            aria-label={`View ${photo.alt}`}
            className="group relative block w-full overflow-hidden bg-ink-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <div className={`relative w-full ${photo.tall ? 'aspect-[3/4]' : photo.wide ? 'aspect-[4/3]' : 'aspect-square'}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1100ms] ease-cinematic group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[10px] uppercase tracking-luxe text-gold">
                  {categories.find((c) => c.id === photo.category)?.label}
                </span>
                <p className="mt-1 font-display text-lg text-white">View</p>
              </div>
              {/* Corner frame accent */}
              <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-gold/0 transition-colors duration-500 group-hover:border-gold/70" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-gold/0 transition-colors duration-500 group-hover:border-gold/70" />
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        photos={visible}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative text-[12px] uppercase tracking-wide2 transition-colors duration-300 ${
        active ? 'text-gold' : 'text-mist hover:text-white'
      }`}
    >
      {children}
      {active && (
        <motion.span
          layoutId="filter-underline"
          className="absolute -bottom-1.5 left-0 h-px w-full bg-gold"
        />
      )}
    </button>
  );
}
