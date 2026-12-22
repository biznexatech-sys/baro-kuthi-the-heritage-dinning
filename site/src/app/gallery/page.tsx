import type { Metadata } from 'next';
import content from '@/content/gallery.json';
import { site } from '@/lib/content';
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { Hero } from '@/components/sections/Hero';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { CentredNote, PageSection, Stack } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

const groups = content.groups.map((g) => ({ ...g, photos: g.photos.map((p) => ({ ...p, url: v(p.src)! })) }));
const cover = groups[0].photos[0];

const base = pageMetadata({
  description:
    'Photos of the Baro Kuthi Rajbari restaurant in Belgachia, Kolkata: the 1823 rajbari and courtyard, the four dining rooms, and the Bengali dishes and thalis.',
  path: '/gallery/',
});
const title = 'Baro Kuthi Rajbari Photos: The Rajbari, Dining Rooms & Food';
export const metadata: Metadata = { ...base, title: { absolute: title }, openGraph: { ...base.openGraph, title, images: [{ url: cover.url, alt: cover.alt }] } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: `Photos of ${site.name}`,
  url: new URL('/gallery/', site.url).toString(),
  about: { '@type': 'Restaurant', name: site.name, url: site.url },
  image: groups.flatMap((g) =>
    g.photos.map((p) => ({
      '@type': 'ImageObject',
      contentUrl: new URL(p.src, site.url).toString(),
      name: p.caption,
      description: p.alt,
      width: p.w,
      height: p.h,
    })),
  ),
};

/** Photos — hero → the house → the dining rooms → the food → links on → reservation. Photos and captions live in content/gallery.json. */
export default function GalleryPage() {
  return (
    <div className="pg-page">
      <Hero
        slides={[{ src: cover.url, alt: cover.alt }]}
        alpona
        height="64svh"
        eyebrow="Photographs"
        title="The Rajbari in Pictures"
        lead="The house, the rooms and the table at BARO KUTHI RAJ BARI, Belgachia."
        primaryAction={{ label: 'Call the House', href: site.phone.href }}
        secondaryAction={{ label: 'See the Menu', href: '/menu/' }}
      />

      {groups.map((g, gi) => (
        <PageSection key={g.id} id={g.id} tone={gi % 2 === 1 ? 'alt' : undefined}>
          <Stack>
            <SectionHeading align="center" numeral={g.numeral} eyebrow={g.eyebrow} title={g.title} />
            <ul className="pg-gallery">
              {g.photos.map((p) => (
                <li key={p.src} className={p.h > p.w ? 'pg-gallery__item pg-gallery__item--tall' : 'pg-gallery__item'}>
                  <figure>
                    <a href={p.url} className="pg-gallery__link" aria-label={`Open the full photo: ${p.caption}`}>
                      <img src={p.url} alt={p.alt} width={p.w} height={p.h} loading={gi === 0 ? 'eager' : 'lazy'} decoding="async" />
                    </a>
                    <figcaption>{p.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            {g.id === 'rooms' && (
              <div className="pg-steps__cta">
                <div className="pg-inline-links">
                  <TextLink href="/rooms/">The rajbari’s four dining rooms</TextLink>
                  <TextLink href="/occasions/">Private dining and birthdays</TextLink>
                </div>
              </div>
            )}
            {g.id === 'food' && (
              <div className="pg-steps__cta">
                <div className="pg-inline-links">
                  <TextLink href="/menu/">See the menu with prices</TextLink>
                  <TextLink href="/bengali-thali/">The Bengali thalis</TextLink>
                  <TextLink href="/aiburobhat/">The Aiburobhat thali</TextLink>
                </div>
              </div>
            )}
          </Stack>
        </PageSection>
      ))}

      <PageSection tone="band" className="py-[clamp(64px,7vw,104px)]!">
        <CentredNote line={<span className="pg-rooms-note">The house has stood in Belgachia since 1823.</span>}>
          <Button variant="on-dark" href="/story/">
            Read the Story of the House
          </Button>
          <TextLink tone="dark" href="/visit/">
            How to find the rajbari
          </TextLink>
        </CentredNote>
      </PageSection>

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.gallery))} />
    </div>
  );
}
