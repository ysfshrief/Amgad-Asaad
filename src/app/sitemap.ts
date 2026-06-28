import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { nav } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({
    url: `${site.url}${item.href === '/' ? '' : item.href}`,
    lastModified: new Date(),
    changeFrequency: item.href === '/' ? 'weekly' : 'monthly',
    priority: item.href === '/' ? 1 : 0.8,
  }));
}
