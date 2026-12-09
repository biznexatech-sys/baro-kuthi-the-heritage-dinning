import type { Metadata } from 'next';
import content from '@/content/aiburobhat.json';
import { menu, menuItems, site } from '@/lib/content';
import { faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { v } from '@/lib/asset';
import { Hero } from '@/components/sections/Hero';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { PageSection, Stack } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';
import { FilmPlayer } from '@/components/page/FilmPlayer';

// Price and the Bengali dish lines come from the printed menu, so this page can never disagree with it.
const thali = menuItems.find((m) => m.item.bn === content.menuItemBn)?.item;
if (!thali?.price || thali.courses?.length !== content.courses.length) {
  throw new Error('content/aiburobhat.json no longer matches the Aiburobhat thali in content/menu.json');
}
const price = `${menu.currency}${thali.price.toLocaleString('en-IN')}`;
const bengali = thali.courses;
const faqs = content.faqs.map((f) => ({
  q: f.q,
  a: f.a
    .replace('{price}', price)
    .replace('{phone}', site.phone.display)
    .replace('{address}', site.address.lines.join(', '))
    .replace('{hours}', site.hoursLine),
}));
const whatsapp = `${site.whatsapp.split('?')[0]}?text=${encodeURIComponent('I would like to book the Aiburobhat thali')}`;
const image = v(content.image)!;
// Each video in three encodings, best first: AV1 (Chrome, Edge, Firefox, newer iPhones), HEVC (Safari), H.264 (anything else).
const sources = (name: string) => [
  { src: v(`/videos/${name}-av1.mp4`)!, type: 'video/mp4; codecs="av01.0.08M.10"' },
  { src: v(`/videos/${name}-hevc.mp4`)!, type: 'video/mp4; codecs="hvc1.1.6.L120.90"' },
  { src: v(`/videos/${name}-h264.mp4`)!, type: 'video/mp4; codecs="avc1.64002A"' },
];
const video = { sources: sources('aiburobhat-film'), poster: v('/images/aiburobhat-video-poster.webp')! };
const teaser = { sources: sources('aiburobhat-teaser'), poster: v('/images/aiburobhat-hero-poster.webp')! };

const base = pageMetadata({
  title: 'Aiburobhat Thali Restaurant in Kolkata',
  description: `Aiburobhat thali at BARO KUTHI RAJ BARI, a heritage Bengali restaurant in Belgachia, North Kolkata, near Belgachia Metro. ${price} per person plus GST, served in bell metal with flowers. Book at least one day ahead.`,
  path: '/aiburobhat/',
});
export const metadata: Metadata = { ...base, openGraph: { ...base.openGraph, images: [{ url: image, alt: content.imageAlt }] } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MenuItem',
  name: 'Aiburobhat Thali',
  alternateName: content.menuItemBn,
  description: content.courses.join('; '),
  image: new URL(content.image, site.url).toString(),
  offers: { '@type': 'Offer', price: String(thali.price), priceCurrency: 'INR' },
};

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'A Royal Aiburobhat at BARO KUTHI RAJ BARI — The Heritage Dining',
  description: `A family celebrates a bride’s Aiburobhat at the Rajbari in Belgachia, North Kolkata: the Aiburobhat thali served in bell metal with flowers. ${price} per person plus GST.`,
  thumbnailUrl: new URL('/images/aiburobhat-video-poster.webp', site.url).toString(),
  contentUrl: new URL('/videos/aiburobhat-film-h264.mp4', site.url).toString(),
  uploadDate: '2026-12-09',
  duration: 'PT2M33S',
  inLanguage: 'bn',
};

/** Aiburobhat — photo hero → the thali (photograph, what it costs) → every course in English and Bengali → questions → reservation. */
export default function AiburobhatPage() {
  return (
    <div className="pg-page">
      <Hero
        video={teaser}
        alpona
        height="64svh"
        eyebrow="আইবুড়ো ভাত"
        title="Aiburobhat at the Rajbari"
        lead={`A Bengali feast before the wedding, at a heritage house in Belgachia, North Kolkata. ${price} per person, plus GST.`}
        primaryAction={{ label: 'Book by Telephone', href: site.phone.href }}
        secondaryAction={{ label: 'Watch the Film', href: '#film' }}
      />

      <PageSection>
        <Stack>
          <SectionHeading align="center" numeral="I" eyebrow="Before the Wedding" title="The Royal Aiburobhat Experience" />
          <div className="pg-aib__intro">
            {content.intro.bn.map((p) => (
              <p key={p} lang="bn">
                {p}
              </p>
            ))}
            <p className="pg-aib__intro-en">{content.intro.en}</p>
          </div>
          <img className="pg-aib__photo" src={image} alt={content.imageAlt} width={1536} height={1024} loading="lazy" decoding="async" />
          <dl className="pg-room__facts pg-aib__facts">
            <div className="pg-room__fact">
              <dt>Price</dt>
              <dd>{price} per person + GST</dd>
            </div>
            <div className="pg-room__fact">
              <dt>Serves</dt>
              <dd>One person, not shareable</dd>
            </div>
            <div className="pg-room__fact">
              <dt>Booking</dt>
              <dd>At least one day in advance</dd>
            </div>
          </dl>
        </Stack>
      </PageSection>

      <PageSection tone="band" id="film" className="pg-film-section">
        <Stack>
          <SectionHeading tone="dark" align="center" numeral="II" eyebrow="The Film" title="A Royal Aiburobhat" lead="A family celebrates a bride’s Aiburobhat at the Rajbari: the thali, the flowers and the blessings." />
          <FilmPlayer sources={video.sources} poster={video.poster} title="A Royal Aiburobhat at BARO KUTHI RAJ BARI" />
        </Stack>
      </PageSection>

      <PageSection id="courses">
        <Stack>
          <SectionHeading align="center" numeral="III" eyebrow="Aiburobhat Special Thali" title="The Royal Menu" />
          <ul className="pg-aib__courses">
            {content.courses.map((en, i) => (
              <li key={en}>
                <span>{en}</span>
                <span lang="bn">{bengali[i]}</span>
              </li>
            ))}
          </ul>
          <div className="pg-steps__cta">
            <div className="pg-inline-links">
              <TextLink href="/menu/">See the full menu</TextLink>
              <TextLink href="/bengali-thali/">The everyday Bengali thalis</TextLink>
              <TextLink href="/rooms/">See the dining rooms</TextLink>
              <TextLink href="/visit/">Getting here, near Belgachia Metro</TextLink>
              <TextLink href="/occasions/">Family celebrations</TextLink>
            </div>
          </div>
        </Stack>
      </PageSection>

      <PageSection tone="alt">
        <Stack>
          <SectionHeading align="center" numeral="IV" eyebrow="Aiburobhat" title="Questions Guests Ask" />
          <div className="pg-faq-list">
            {faqs.map((f, i) => (
              <details key={f.q} className="pg-faq-item" open={i === 0}>
                <summary className="pg-faq-item__q">
                  <span>{f.q}</span>
                  <span className="pg-faq-item__mark" aria-hidden="true" />
                </summary>
                <p className="pg-faq-item__a">{f.a}</p>
              </details>
            ))}
          </div>
        </Stack>
      </PageSection>

      <PageSection tone="band" className="py-[clamp(64px,7vw,104px)]!">
        <div className="pg-aib__booking">
          <p className="pg-aib__closing" lang="bn">{content.closing.bn}</p>
          <p className="pg-aib__cta" lang="bn">{content.closing.cta}</p>
          <p className="pg-aib__booking-label">For Advance Booking</p>
          <div className="pg-aib__booking-actions">
            <Button variant="primary" href={site.phone.href}>
              Call {site.phone.display}
            </Button>
            <Button variant="on-dark" href={whatsapp}>
              Message on WhatsApp
            </Button>
          </div>
          <p className="pg-aib__address">{site.address.lines.join(', ')}</p>
        </div>
      </PageSection>

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(videoJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))} />
    </div>
  );
}
