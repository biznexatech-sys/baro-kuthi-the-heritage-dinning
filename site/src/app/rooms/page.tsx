import Link from 'next/link';
import type { Metadata } from 'next';
import { housePages, rooms, site } from '@/lib/content';
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { cx, romanNumerals } from '@/lib/utils';
import { Hero } from '@/components/sections/Hero';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { CentredNote, PageSection } from '@/components/page/PageSection';
import { SectionNav } from '@/components/page/SectionNav';
import { Reservation } from '@/components/page/Reservation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { HousePages } from '@/components/sections/HousePages';
import { Stack } from '@/components/page/PageSection';

const title = 'Rajbari Restaurant in Kolkata: Dining Rooms & Photos | Baro Kuthi';
const base = pageMetadata({
  description: 'Four dining rooms in a rajbari restaurant at Belgachia, North Kolkata: Ratnavali, Sharmistha, Auckland and Babumoshai. See photos and the story behind each name.',
  path: '/rooms/',
});
export const metadata: Metadata = { ...base, title: { absolute: title }, openGraph: { ...base.openGraph, title } };

/**
 * §10 The Rooms — photo hero → sticky room bar → one split section per room (arch-framed photograph or lotus panel,
 * alternating sides; name, description, three figures, reserve button) → private occasions note → reservation.
 */
export default function RoomsPage() {
  return (
    <div className="pg-page">
      <Hero
        slides={[{ src: v('/images/boroKuthi_bari.webp')!, alt: 'The house dressed for an evening: a flower-decked gate and the lit façade' }]}
        alpona
        height="64svh"
        eyebrow="The Rooms"
        title="The Rajbari Dining Rooms"
        lead="Four rooms in a heritage restaurant in North Kolkata, each named for a chapter in the history of the Belgachia Villa."
        primaryAction={{ label: 'Call the House', href: site.phone.href }}
      />

      <SectionNav items={[{ id: 'the-house', label: 'Our Story' }, ...rooms.map((r) => ({ id: r.slug, label: r.name }))]} label="The rooms" />

      <PageSection tone="band" id="the-house">
        <Stack>
          <SectionHeading tone="dark" align="center" eyebrow="Baro Kuthi Rajbari" title="Our Story" lead="The house, its history, and the Bengali table it keeps." />
          <HousePages pages={housePages} />
          <p className="pg-link-line pg-link-line--dark">
            <Link href="/">Baro Kuthi Rajbari</Link> is in Belgachia, North Kolkata, <Link href="/visit/">near Belgachia Metro</Link>. At the table, order a{' '}
            <Link href="/bengali-thali/">Bengali thali</Link>, or the <Link href="/aiburobhat/">Aiburobhat thali</Link> booked a day ahead.
          </p>
          <div className="pg-steps__cta">
            <div className="pg-inline-links">
              <TextLink tone="dark" href="/story/">Read the full story of the house</TextLink>
              <TextLink tone="dark" href="/gallery/">Baro Kuthi Rajbari photos</TextLink>
            </div>
          </div>
        </Stack>
      </PageSection>

      {rooms.map((r, i) => (
        <PageSection key={r.slug} id={r.slug} tone={i % 2 ? 'alt' : 'light'} className="pg-room-section">
          <article className={cx('pg-room', i % 2 === 1 && 'pg-room--reverse')}>
            <div className="pg-room__media">
              <div className="pg-room__arch">
                {r.image ? (
                  <img className="pg-room__img" src={r.image} alt={r.imageAlt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                ) : (
                  <div className="pg-room__panel" role="img" aria-label={r.imageAlt}>
                    <img className="pg-room__lotus" src={v('/images/medallion.webp')} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                    <span className="pg-room__panel-num" aria-hidden="true">
                      {romanNumerals[i]}
                    </span>
                  </div>
                )}
              </div>
              {r.image && (
                <span className="pg-room__seal" aria-hidden="true">
                  {romanNumerals[i]}
                </span>
              )}
            </div>

            <div className="pg-room__body">
              <Eyebrow numeral={romanNumerals[i]}>{r.eyebrow}</Eyebrow>
              <h2 className="pg-room__name">
                {r.bn ? (
                  <>
                    <span className="pg-room__name-bn" lang="bn">
                      {r.bn}
                    </span>
                    <span className="pg-room__name-en">{r.name}</span>
                  </>
                ) : (
                  r.name
                )}
              </h2>
              {r.paragraphs && <p className="pg-room__text">{r.description}</p>}
              {(r.paragraphs ?? (r.text ? [r.text] : [])).map((t) => (
                <p key={t} className="pg-room__text" lang={r.paragraphs ? 'bn' : undefined}>
                  {t}
                </p>
              ))}
              {r.capacity && (
                <dl className="pg-room__facts">
                  <div className="pg-room__fact">
                    <dt>Seats</dt>
                    <dd>{r.capacity}</dd>
                  </div>
                  <div className="pg-room__fact">
                    <dt>Best</dt>
                    <dd>{r.best}</dd>
                  </div>
                  <div className="pg-room__fact">
                    <dt>Suits</dt>
                    <dd>{r.occasions}</dd>
                  </div>
                </dl>
              )}
              <div className="pg-room__actions">
                <Button variant="primary" href={site.phone.href}>
                  Reserve this room
                </Button>
                <TextLink href="/menu/">See the menu</TextLink>
              </div>
            </div>
          </article>
        </PageSection>
      ))}

      <PageSection tone="band" className="py-[clamp(64px,7vw,104px)]!">
        <CentredNote line={<span className="pg-rooms-note">The whole house, or any one room, may be arranged for a private evening.</span>}>
          <Button variant="on-dark" href="/occasions/">
            Arrange an Occasion
          </Button>
        </CentredNote>
      </PageSection>

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.rooms))} />
    </div>
  );
}
