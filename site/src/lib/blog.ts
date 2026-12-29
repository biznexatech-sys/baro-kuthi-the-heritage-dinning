/**
 * The Journal: articles about Bengali food and customs. One entry per article, newest first.
 * An article never targets a buying keyword of an existing page (e.g. "aiburobhat thali price"): it explains, then links to that page.
 */
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** Short line for the Journal list. */
  excerpt: string;
  published: string;
  modified: string;
  image: string;
  imageAlt: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-is-aiburobhat',
    title: 'What Is Aiburobhat? Meaning, Rituals and Menu List',
    description:
      'Aiburobhat is the Bengali meal given to a bride or groom before the wedding. Its meaning, when it is held, the rituals, and the dishes on a traditional menu.',
    excerpt: 'The meaning of Aiburobhat, when it is held, the rituals families follow, and the dishes on a traditional menu.',
    published: '2026-12-29',
    modified: '2026-12-29',
    image: '/images/aiburobhat-thali.webp',
    imageAlt: 'Aiburobhat thali with luchi, white rice, basanti pulao, fish, prawn, mutton, sweets and flowers, served in brass',
  },
];

export const blogPath = (p: BlogPost) => `/blog/${p.slug}/`;

export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}
