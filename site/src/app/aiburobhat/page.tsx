import type { Metadata } from 'next';
import content from '@/content/aiburobhat.json';
import { menu, menuItems, site } from '@/lib/content';
import { breadcrumbJsonLd, faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { aiburobhatTeaser, videoSources } from '@/lib/video';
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
const vegThali = menuItems.find((m) => m.item.en === 'Vegetarian Thali')?.item;
if (!vegThali?.price) throw new Error('content/menu.json no longer has the Vegetarian Thali the Aiburobhat questions mention');
const vegPrice = `${menu.currency}${vegThali.price.toLocaleString('en-IN')}`;
const courseList = content.courses.map((c) => c.charAt(0).toLowerCase() + c.slice(1)).join('; ');
const bengali = thali.courses;
const faqs = content.faqs.map((f) => ({
  q: f.q,
  lang: 'lang' in f ? f.lang : undefined,
  a: f.a
    .replace('{price}', price)
    .replace('{vegPrice}', vegPrice)
    .replace('{count}', String(content.courses.length))
    .replace('{courses}', courseList)
    .replace('{phone}', site.phone.display)
    .replace('{address}', site.address.lines.join(', '))
    .replace('{hours}', site.hoursLine),
}));
const whatsapp = `${site.whatsapp.split('?')[0]}?text=${encodeURIComponent('I would like to book the Aiburobhat thali')}`;
const image = v(content.image)!;
const video = { sources: videoSources('aiburobhat-film'), poster: v('/images/aiburobhat-video-poster.webp')! };
const teaser = aiburobhatTeaser();

const base = pageMetadata({
  title: 'Aiburobhat Thali Restaurant in Kolkata: Menu & Price',
  description: `Aiburobhat (aiburovat) thali at Baro Kuthi Rajbari, Belgachia, North Kolkata: ${content.courses.length} courses, ${price} per person plus GST, at lunch or dinner. Book a day ahead.`,
  path: '/aiburobhat/',
});
export const metadata: Metadata = { ...base, title: { absolute: 'Aiburobhat Thali Restaurant in Kolkata: Menu & Price | Baro Kuthi' }, openGraph: { ...base.openGraph, images: [{ url: image, alt: content.imageAlt }] } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MenuItem',
  name: 'Aiburobhat Thali',
  alternateName: [content.menuItemBn, 'Aiburovat Thali', 'Aiburo Bhat Thali', 'আইবুড়ো ভাত'],
  description: content.courses.join('; '),
  image: new URL(content.image, site.url).toString(),
  offers: { '@type': 'Offer', price: String(thali.price), priceCurrency: 'INR' },
};

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'A Royal Aiburobhat at BARO KUTHI RAJ BARI — The Heritage Dining',
  description: `A family celebrates a bride’s Aiburobhat (aiburovat) at the Rajbari in Belgachia, North Kolkata: the Aiburobhat thali served in bell metal with flowers. ${price} per person plus GST.`,
  thumbnailUrl: new URL('/images/aiburobhat-video-poster.webp', site.url).toString(),
  contentUrl: new URL('/videos/aiburobhat-film-h264.mp4', site.url).toString(),
  uploadDate: '2026-12-09',
  duration: 'PT2M33S',
  inLanguage: 'bn',
};

/** Aiburobhat — film hero → the thali (photograph, price, every course in English and Bengali) → how to book → the occasion → film → questions → reservation. */
export default function AiburobhatPage() {
  return (
    <div className="pg-page">
      <Hero
        video={teaser}
        alpona
        height="64svh"
        eyebrow="আইবুড়ো ভাত"
        title="Aiburobhat Thali at the Rajbari"
        lead={`A Bengali feast before the wedding, at a heritage house in Belgachia, North Kolkata. ${price} per person, plus GST.`}
        primaryAction={{ label: 'Book by Telephone', href: site.phone.href }}
        secondaryAction={{ label: 'Menu and Price', href: '#menu' }}
      />

      <PageSection id="menu">
        <Stack>
          <SectionHeading align="center" numeral="I" eyebrow="আইবুড়ো ভাতের মেনু" title="Aiburobhat Thali Menu and Price" lead={`${content.courses.length} courses for one guest, ${price} plus GST, at lunch or dinner.`} />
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
              <dt>Served</dt>
              <dd>Lunch and dinner</dd>
            </div>
            <div className="pg-room__fact">
              <dt>Booking</dt>
              <dd>At least one day in advance</dd>
            </div>
          </dl>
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
              <TextLink href="/gallery/">Photos of the rajbari</TextLink>
              <TextLink href="/story/">The history of the house</TextLink>
              <TextLink href="/visit/">Getting here, near Belgachia Metro</TextLink>
              <TextLink href="/occasions/">Family celebrations</TextLink>
            </div>
          </div>
        </Stack>
      </PageSection>

      <PageSection tone="band" id="how-to-book" className="pg-room-section">
        <Stack>
          <SectionHeading tone="dark" align="center" numeral="II" eyebrow="How to Book" title="How to Book an Aiburobhat at the Rajbari" lead="Booked by telephone or WhatsApp, at least one day in advance." />
          <ol className="pg-steps">
            {content.steps.map((s) => (
              <li key={s.numeral} className="pg-steps__item">
                <span className="pg-steps__seal" aria-hidden="true">
                  {s.numeral}
                </span>
                <h3 className="pg-steps__title">{s.title}</h3>
                <p className="pg-steps__text">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="pg-steps__cta">
            <Button variant="on-dark" href={whatsapp}>
              Book the Aiburobhat on WhatsApp
            </Button>
          </div>
        </Stack>
      </PageSection>

      <PageSection tone="alt">
        <Stack>
          <SectionHeading align="center" numeral="III" eyebrow="Before the Wedding" title="The Royal Aiburobhat Experience" />
          <div className="pg-aib__intro">
            {content.intro.bn.map((p) => (
              <p key={p} lang="bn">
                {p}
              </p>
            ))}
            <p className="pg-aib__intro-en">{content.intro.en}</p>
            <h3 className="pg-aib__why-title">Why Families Choose the Rajbari for an Aiburobhat</h3>
            {content.intro.why.map((p) => (
              <p key={p} className="pg-aib__why">
                {p}
              </p>
            ))}
          </div>
        </Stack>
      </PageSection>

      <PageSection tone="band" id="film" className="pg-film-section">
        <Stack>
          <SectionHeading tone="dark" align="center" numeral="IV" eyebrow="The Film" title="A Royal Aiburobhat" lead="A family celebrates a bride’s Aiburobhat at the Rajbari: the thali, the flowers and the blessings." />
          <FilmPlayer sources={video.sources} poster={video.poster} title="A Royal Aiburobhat at BARO KUTHI RAJ BARI" />
        </Stack>
      </PageSection>

      <PageSection tone="alt">
        <Stack>
          <SectionHeading align="center" numeral="V" eyebrow="Aiburobhat" title="Questions Guests Ask" />
          <div className="pg-faq-list">
            {faqs.map((f, i) => (
              <details key={f.q} className="pg-faq-item" open={i === 0} lang={f.lang}>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.aiburobhat))} />
    </div>
  );
}
