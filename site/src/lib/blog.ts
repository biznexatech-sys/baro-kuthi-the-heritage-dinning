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
    slug: 'bengali-birthday-thali-janmodin',
    title: 'Bengali Birthday Thali: What Goes on a Janmodin Plate',
    description:
      'What goes on a Bengali birthday thali: payesh, five bhaja, the fish head and the kansa plate, the customs around the meal, and a birthday thali menu.',
    excerpt: 'The Bengali birthday meal: payesh, the five bhaja, the fish head, the blessing, and what goes on a Janmodin plate.',
    published: '2026-12-30',
    modified: '2026-12-30',
    image: '/images/boroKuthi_bari.webp',
    imageAlt: 'The house dressed for a celebration: a flower-decked gate and a vintage car at the door',
  },
  {
    slug: 'bengali-thali-items-names-order',
    title: 'Bengali Thali: Items, Names and the Order They Are Eaten',
    description:
      'A Bengali thali moves from bitter to sweet. The items and their Bengali names, the order they are eaten in, and how a veg, fish and non veg thali differ.',
    excerpt: 'What is on a Bengali thali, the Bengali name of each item, and the order a Bengali meal is eaten in, from shukto to mishti doi.',
    published: '2026-12-30',
    modified: '2026-12-30',
    image: '/images/dishes/the-rajbari-thali-aamish.webp',
    imageAlt: 'A Rajbari thali with rice, dal, fish fry, bhetki paturi and Bengali sides on a brass plate',
  },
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
