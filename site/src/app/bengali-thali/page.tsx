import type { Metadata } from 'next';
import content from '@/content/bengali-thali.json';
import { menu, site } from '@/lib/content';
import { faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { v } from '@/lib/asset';
import { Hero } from '@/components/sections/Hero';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { CentredNote, PageSection, Stack } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

// Names, prices and Bengali lines come from the printed menu, so this page can never disagree with it.
const found = menu.categories.find((c) => c.id === 'thali');
if (!found) throw new Error('No thali category in content/menu.json');
const category = found;
const mains = content.mains as Record<string, string>;
const items = category.sections.flatMap((s) => s.items) ?? [];
if (items.length !== Object.keys(mains).length || items.some((i) => !i.en || !i.price || !mains[i.en])) {
  throw new Error('content/bengali-thali.json no longer matches the thali category in content/menu.json');
}
const inr = (n: number) => `${menu.currency}${n.toLocaleString('en-IN')}`;
const thalis = items.map((i) => ({ name: i.en!, bn: i.bn, price: i.price!, main: mains[i.en!] }));
const prices = thalis.map((t) => t.price);
const veg = thalis.find((t) => t.name === 'Vegetarian Thali')!;
// The printed menu's own English line: "Each thali includes 2 luchis, … and 1 sweet."
const includesText = (category.intro?.en ?? '').replace(/^Each thali includes /, '').replace(/\.$/, '');
if (!includesText) throw new Error('The thali category in content/menu.json has no English intro');
const faqs = content.faqs.map((f) => ({
  q: f.q,
  a: f.a
    .replace('{includes}', includesText)
    .replace('{min}', inr(Math.min(...prices)))
    .replace('{max}', inr(Math.max(...prices)))
    .replace('{veg}', inr(veg.price))
    .replace('{phone}', site.phone.display)
    .replace('{address}', site.address.lines.join(', '))
    .replace('{hours}', site.hoursLine),
}));
const photos = content.photos.map((p) => ({ ...p, url: v(p.src)! }));
const hero = v('/images/slide1.webp')!;

const base = pageMetadata({
  title: 'Bengali Thali Restaurant in North Kolkata: Veg, Fish, Chicken, Mutton',
  description: `Bengali thalis at BARO KUTHI RAJ BARI, a heritage Bengali restaurant in Belgachia, North Kolkata, a short drive from Shyambazar and Hatibagan: vegetarian, katla, pabda, chicken, mutton, ilish and prawn, from ${inr(Math.min(...prices))} to ${inr(Math.max(...prices))} plus GST.`,
  path: '/bengali-thali/',
});
export const metadata: Metadata = { ...base, openGraph: { ...base.openGraph, images: [{ url: photos[0].url, alt: photos[0].alt }] } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MenuSection',
  name: 'Rajbari Thali',
  alternateName: category.bn,
  description: `Bengali thalis. Each includes ${includesText}.`,
  image: new URL(photos[0].src, site.url).toString(),
  hasMenuItem: thalis.map((t) => ({
    '@type': 'MenuItem',
    name: t.name,
    alternateName: t.bn,
    description: t.main,
    offers: { '@type': 'Offer', price: String(t.price), priceCurrency: 'INR' },
  })),
};

/** Bengali Thali — hero → what every thali holds → the seven thalis and prices → questions → reservation. Thali names and prices come from content/menu.json. */
export default function BengaliThaliPage() {
  return (
    <div className="pg-page">
      <Hero
        slides={[{ src: hero, alt: 'The dining hall under its chandeliers, tables laid for the evening' }]}
        alpona
        height="64svh"
        eyebrow="রাজবাড়ির থালি"
        title="The Bengali Thali"
        lead={`Seven Rajbari thalis at a heritage Bengali restaurant in Belgachia, North Kolkata, from ${inr(Math.min(...prices))} to ${inr(Math.max(...prices))}, plus GST.`}
        primaryAction={{ label: 'Call the House', href: site.phone.href }}
        secondaryAction={{ label: 'See the Full Menu', href: '/menu/' }}
      />

      <PageSection>
        <Stack>
          <SectionHeading align="center" numeral="I" eyebrow="On Every Plate" title="What Each Thali Holds" lead="Every Rajbari Thali carries the same Bengali spread. The fish and meat thalis add one main dish to it." />
          <div className="pg-thali__photos">
            {photos.map((p) => (
              <img key={p.src} src={p.url} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
            ))}
          </div>
          <ul className="pg-aib__courses">
            {content.includes.map((d) => (
              <li key={d}>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <p className="pg-thali__bn" lang="bn">
            {category.intro?.bn}
          </p>
        </Stack>
      </PageSection>

      <PageSection tone="alt" id="thalis">
        <Stack>
          <SectionHeading align="center" numeral="II" eyebrow="Choose Your Thali" title="The Seven Rajbari Thalis" lead="Prices are for one thali. GST is charged extra." />
          <ul className="pg-thali__list">
            {thalis.map((t) => (
              <li key={t.name}>
                <div>
                  <h3>{t.name}</h3>
                  <p lang="bn">{t.bn}</p>
                  <p>{t.main}</p>
                </div>
                <span className="pg-thali__price">{inr(t.price)}</span>
              </li>
            ))}
          </ul>
          <p className="pg-thali__note">Fish is served subject to availability.</p>
          <div className="pg-steps__cta">
            <div className="pg-inline-links">
              <TextLink href="/menu/">See the full menu with prices</TextLink>
              <TextLink href="/gallery/">See photos of the food</TextLink>
              <TextLink href="/visit/">Getting here, near Belgachia Metro</TextLink>
            </div>
          </div>
        </Stack>
      </PageSection>

      <PageSection>
        <Stack>
          <SectionHeading align="center" numeral="III" eyebrow="The Thali in North Kolkata" title="Questions Guests Ask" />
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
        <CentredNote line={<span className="pg-rooms-note">Planning an Aiburobhat before a wedding?</span>}>
          <Button variant="on-dark" href="/aiburobhat/">
            See the Aiburobhat Thali
          </Button>
        </CentredNote>
      </PageSection>

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))} />
    </div>
  );
}
