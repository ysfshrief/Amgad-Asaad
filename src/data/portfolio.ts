// =============================================================
// PORTFOLIO DATA — DEMO / PLACEHOLDER CONTENT
// Images use royalty-free Unsplash sources. Swap `src` with your
// own optimized images (place them in /public and use "/your-image.jpg").
// =============================================================

export type Photo = {
  id: string;
  src: string;
  alt: string;
  category: CategoryId;
  // span hints for the masonry layout
  tall?: boolean;
  wide?: boolean;
};

export type CategoryId =
  | 'weddings'
  | 'portraits'
  | 'fashion'
  | 'events'
  | 'commercial'
  | 'travel';

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'weddings', label: 'Weddings', blurb: 'Quiet vows and unrepeatable moments.' },
  { id: 'portraits', label: 'Portraits', blurb: 'The person behind the expression.' },
  { id: 'fashion', label: 'Fashion', blurb: 'Editorial form, light, and movement.' },
  { id: 'events', label: 'Events', blurb: 'Energy captured as it happens.' },
  { id: 'commercial', label: 'Commercial', blurb: 'Brand stories that sell.' },
  { id: 'travel', label: 'Travel', blurb: 'Places, distilled to a single frame.' },
];

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos: Photo[] = [
  // Weddings
  { id: 'w1', src: u('1519741497674-611481863552'), alt: 'Bride and groom holding hands at golden hour', category: 'weddings', tall: true },
  { id: 'w2', src: u('1606216794074-735e91aa2c92'), alt: 'Wedding rings on textured fabric', category: 'weddings' },
  { id: 'w3', src: u('1465495976277-4387d4b0b4c6'), alt: 'Couple walking down the aisle', category: 'weddings', wide: true },
  { id: 'w4', src: u('1511285560929-80b456fea0bc'), alt: 'Bridal bouquet detail', category: 'weddings' },
  { id: 'w5', src: u('1583939003579-730e3918a45a'), alt: 'First dance in low light', category: 'weddings', tall: true },

  // Portraits
  { id: 'p1', src: u('1507003211169-0a1dd7228f2d'), alt: 'Studio portrait of a man in shadow', category: 'portraits', tall: true },
  { id: 'p2', src: u('1494790108377-be9c29b29330'), alt: 'Natural light portrait of a woman', category: 'portraits' },
  { id: 'p3', src: u('1500648767791-00dcc994a43e'), alt: 'Dramatic black and white portrait', category: 'portraits' },
  { id: 'p4', src: u('1506794778202-cad84cf45f1d'), alt: 'Profile portrait against dark backdrop', category: 'portraits', tall: true },
  { id: 'p5', src: u('1438761681033-6461ffad8d80'), alt: 'Candid smiling portrait', category: 'portraits' },

  // Fashion
  { id: 'f1', src: u('1469334031218-e382a71b716b'), alt: 'Editorial fashion pose in neutral tones', category: 'fashion', tall: true },
  { id: 'f2', src: u('1490481651871-ab68de25d43d'), alt: 'High fashion runway moment', category: 'fashion' },
  { id: 'f3', src: u('1483985988355-763728e1935b'), alt: 'Model in flowing garment', category: 'fashion', wide: true },
  { id: 'f4', src: u('1492707892479-7bc8d5a4ee93'), alt: 'Studio fashion lighting', category: 'fashion', tall: true },
  { id: 'f5', src: u('1496747611176-843222e1e57c'), alt: 'Street style fashion shot', category: 'fashion' },

  // Events
  { id: 'e1', src: u('1492684223066-81342ee5ff30'), alt: 'Crowd at a live event', category: 'events', wide: true },
  { id: 'e2', src: u('1511795409834-ef04bbd61622'), alt: 'Stage lights at a concert', category: 'events', tall: true },
  { id: 'e3', src: u('1429962714451-bb934ecdc4ec'), alt: 'Celebration with confetti', category: 'events' },
  { id: 'e4', src: u('1505236858219-8359eb29e329'), alt: 'Corporate gathering', category: 'events' },
  { id: 'e5', src: u('1531058020387-3be344556be6'), alt: 'Conference keynote moment', category: 'events', wide: true },

  // Commercial
  { id: 'c1', src: u('1542291026-7eec264c27ff'), alt: 'Product photography of red sneakers', category: 'commercial', tall: true },
  { id: 'c2', src: u('1523275335684-37898b6baf30'), alt: 'Watch product shot', category: 'commercial' },
  { id: 'c3', src: u('1560343090-f0409e92791a'), alt: 'Cosmetics on minimal backdrop', category: 'commercial' },
  { id: 'c4', src: u('1572635196237-14b3f281503f'), alt: 'Sunglasses commercial still', category: 'commercial', tall: true },
  { id: 'c5', src: u('1505740420928-5e560c06d30e'), alt: 'Headphones product display', category: 'commercial' },

  // Travel
  { id: 't1', src: u('1469474968028-56623f02e42e'), alt: 'Mountain landscape at sunrise', category: 'travel', wide: true },
  { id: 't2', src: u('1502602898657-3e91760cbb34'), alt: 'Paris street scene', category: 'travel', tall: true },
  { id: 't3', src: u('1506905925346-21bda4d32df4'), alt: 'Lakeside reflection of mountains', category: 'travel' },
  { id: 't4', src: u('1501785888041-af3ef285b470'), alt: 'Coastal village at dusk', category: 'travel', tall: true },
  { id: 't5', src: u('1454496522488-7a8e488e8606'), alt: 'Desert dunes under clear sky', category: 'travel', wide: true },
];

export const photosByCategory = (id: CategoryId) =>
  photos.filter((p) => p.category === id);
