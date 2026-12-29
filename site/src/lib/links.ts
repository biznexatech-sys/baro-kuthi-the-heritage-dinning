/**
 * Every page of the site, with the words used to link to it.
 * One topic per page (see the internal linking plan): an anchor that names one page's keyword
 * is never used to link to another page, so our own pages do not compete in search.
 */
export type SitePage = { href: string; label: string; crumb: string };

export const pages = {
  home: { href: '/', label: 'Bengali Restaurant in North Kolkata', crumb: 'Home' },
  menu: { href: '/menu/', label: 'Menu with Prices', crumb: 'Menu' },
  thali: { href: '/bengali-thali/', label: 'Bengali Thali', crumb: 'Bengali Thali' },
  aiburobhat: { href: '/aiburobhat/', label: 'Aiburobhat Thali', crumb: 'Aiburobhat Thali' },
  winter: { href: '/winter-menu/', label: 'Winter Menu', crumb: 'Winter Menu' },
  rooms: { href: '/rooms/', label: 'Rajbari Dining Rooms', crumb: 'Dining Rooms' },
  story: { href: '/story/', label: 'Story of the Rajbari', crumb: 'Our Story' },
  gallery: { href: '/gallery/', label: 'Baro Kuthi Rajbari Photos', crumb: 'Photos' },
  occasions: { href: '/occasions/', label: 'Birthdays and Private Dining', crumb: 'Occasions' },
  visit: { href: '/visit/', label: 'Location, Hours and Parking', crumb: 'Visit' },
  blog: { href: '/blog/', label: 'Journal: Bengali Food and Traditions', crumb: 'Journal' },
} satisfies Record<string, SitePage>;

/** Footer "Explore the house" list, in reading order. */
export const exploreLinks: SitePage[] = [
  pages.home,
  pages.menu,
  pages.thali,
  pages.aiburobhat,
  pages.winter,
  pages.rooms,
  pages.story,
  pages.gallery,
  pages.occasions,
  pages.visit,
  pages.blog,
];
