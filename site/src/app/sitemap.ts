import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';

export const dynamic = 'force-static';

/**
 * Each page with the date its content last changed. Update a page's date when its text, prices or links change,
 * and only then: Google ignores lastmod on a site where the dates are not true.
 */
const ROUTES: Record<string, string> = {
  '/': '2026-12-25',
  '/story/': '2026-12-22',
  '/menu/': '2026-12-22',
  '/rooms/': '2026-12-22',
  '/occasions/': '2026-12-22',
  '/bengali-thali/': '2026-12-22',
  '/aiburobhat/': '2026-12-22',
  '/winter-menu/': '2026-12-22',
  '/gallery/': '2026-12-22',
  '/visit/': '2026-12-25',
  '/blog/': '2026-12-30',
  '/blog/what-is-aiburobhat/': '2026-12-29',
  '/blog/bengali-thali-items-names-order/': '2026-12-30',
  '/blog/bengali-birthday-thali-janmodin/': '2026-12-30',
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(ROUTES).map(([path, lastModified]) => ({
    url: new URL(path, site.url).toString(),
    lastModified,
    changeFrequency: path === '/menu/' || path === '/winter-menu/' ? 'monthly' : 'yearly',
    priority: path === '/' ? 1 : 0.8,
  }));
}
