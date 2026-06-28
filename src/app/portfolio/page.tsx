import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageTransition from '@/components/PageTransition';
import MasonryGallery from '@/components/MasonryGallery';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'A curated selection of wedding, portrait, fashion, event, commercial, and travel photography by Amgad Assad.',
};

export default function PortfolioPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="The Work"
        title="Portfolio"
        intro="A curated selection across six disciplines. Filter by category, and tap any frame to open it full-screen. All imagery shown is royalty-free placeholder content."
      />
      <section className="container-frame py-20">
        <MasonryGallery />
      </section>
    </PageTransition>
  );
}
