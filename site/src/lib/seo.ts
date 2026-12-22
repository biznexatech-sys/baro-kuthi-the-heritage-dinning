import type { Metadata } from 'next';
import { menu, site, type MenuCategory } from './content';

/** Per-page metadata: title, description, canonical URL and Open Graph. Paths end in '/' (trailingSlash export). */
export function pageMetadata({ title, description, path }: { title?: string; description?: string; path: string }): Metadata {
  const desc = description || site.description;
  return {
    title: title ?? { absolute: site.seoTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: title ? `${title} · ${site.name}` : site.seoTitle,
      description: desc,
      url: path,
      locale: 'en_IN',
    },
  };
}

function abs(path: string) {
  return new URL(path, site.url).toString();
}

/** Lowest and highest dish price on the menu, as schema.org `priceRange` text (e.g. "₹30–₹1490"). */
function menuPriceRange() {
  const prices = menu.categories
    .flatMap((c) => c.sections.flatMap((s) => s.items))
    .map((it) => Number(String(it.price ?? '').replace(/[^\d.]/g, '')))
    .filter((n) => n > 0);
  return prices.length ? `₹${Math.min(...prices)}–₹${Math.max(...prices)}` : undefined;
}

/** DESIGN.md §16 — `Restaurant` JSON-LD, built from content/site.json (price range from content/menu.json). */
export function restaurantJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    alternateName: site.alternateNames,
    description: site.description,
    url: site.url,
    image: abs('/images/slide1.webp'),
    logo: abs('/icons/apple-touch-icon.png'),
    telephone: site.phone.e164,
    servesCuisine: site.servesCuisine,
    priceRange: menuPriceRange(),
    acceptsReservations: true,
    hasMenu: [abs('/menu/'), abs('/winter-menu/')],
    hasMap: site.mapHref,
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude },
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        name: h.label,
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: h.opens,
        closes: h.closes,
      })),
    // The banquet venue is a separate business, so it is not listed here: sameAs means "the same entity".
    sameAs: [site.mapHref, ...(site.social ?? []).map((l) => l.href)],
  };
}

const priceOf = (p?: number | string) => (p == null ? undefined : String(p).replace(/[^\d.]/g, ''));

/** DESIGN.md §16 — `Menu` JSON-LD, built from content/menu.json (prices never live in code). */
export function menuJsonLd(categories: MenuCategory[] = menu.categories, name = 'The Menu', path = '/menu/', validFrom?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${site.shortName} — ${name}`,
    url: abs(path),
    inLanguage: ['en', 'bn'],
    hasMenuSection: categories.map((c) => ({
      '@type': 'MenuSection',
      name: c.en || c.label,
      alternateName: c.bn,
      hasMenuItem: c.sections.flatMap((s) => s.items).map((it) => ({
        '@type': 'MenuItem',
        name: it.en || it.bn,
        alternateName: it.aka?.length ? [it.bn, ...it.aka] : it.bn,
        ...(it.note || it.desc ? { description: it.note || it.desc } : {}),
        ...(it.price != null ? { offers: { '@type': 'Offer', price: priceOf(it.price), priceCurrency: 'INR', ...(validFrom ? { validFrom } : {}) } } : {}),
      })),
    })),
  };
}

/** `FAQPage` JSON-LD, built from content/faqs.json (the questions shown on the Visit page). */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** `BreadcrumbList` JSON-LD for an inner page: Home › the page. Lets Google show "Baro Kuthi › Bengali Thali" in results. */
export function breadcrumbJsonLd(page: { crumb: string; href: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: abs(page.href) },
    ],
  };
}

/** Serialises JSON-LD safely for an inline <script>. */
export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
