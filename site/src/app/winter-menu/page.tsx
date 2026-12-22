import type { Metadata } from 'next';
import { winterMenu, site } from '@/lib/content';
import { breadcrumbJsonLd, faqJsonLd, jsonLdScript, menuJsonLd, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { videoSources, winterTeaser } from '@/lib/video';
import { Hero } from '@/components/sections/Hero';
import { MenuPages } from '@/components/sections/MenuPages';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { PageSection, Stack } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';
import { FilmPlayer } from '@/components/page/FilmPlayer';

const start = new Date(`${winterMenu.startsOn}T00:00:00+05:30`);
const startLabel = start.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });
const startLabelYear = start.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

const prices = winterMenu.categories.flatMap((c) => c.sections.flatMap((s) => s.items)).map((it) => it.price ?? 0).filter((n) => n > 0);
const faqs = winterMenu.faqs.map((f) => ({
  q: f.q,
  a: f.a
    .replace('{min}', `₹${Math.min(...prices)}`)
    .replace('{max}', `₹${Math.max(...prices)}`)
    .replace('{start}', startLabelYear)
    .replace('{hours}', site.hoursLine.replaceAll(' · ', '; '))
    .replace('{phone}', site.phone.display),
}));

const teaser = winterTeaser();
const film = { sources: videoSources('winter-film'), poster: v('/images/winter-video-poster.webp')! };

const base = pageMetadata({
  title: 'Winter Special Menu in Kolkata: Nolen Gur, Bharta & Fish',
  description: `Winter menu from ${startLabel} at Baro Kuthi Rajbari, Belgachia, North Kolkata: nolen gur payesh, patishapta, kumro phool bora, shol, parshe and crab kosha.`,
  path: '/winter-menu/',
});
export const metadata: Metadata = {
  ...base,
  // Kept short on purpose: the layout's full name suffix would push the title past what Google shows.
  title: { absolute: 'Winter Special Menu in Kolkata: Nolen Gur, Bharta & Fish | Baro Kuthi' },
  openGraph: { ...base.openGraph, images: [{ url: '/images/winter-video-poster.webp', alt: 'Pumpkin flower fritters on a banana leaf, from the Rajbari winter menu' }] },
};

const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Rajbarir Sheetkalin Bhoj: the winter menu at BARO KUTHI RAJ BARI',
  description: `From the market to the Rajbari kitchen in Belgachia, North Kolkata: pumpkin flower fritters, bharta and the winter special menu, served from ${startLabel}.`,
  thumbnailUrl: new URL('/images/winter-video-poster.webp', site.url).toString(),
  contentUrl: new URL('/videos/winter-film-h264.mp4', site.url).toString(),
  uploadDate: '2026-12-13',
  duration: 'PT2M15S',
  inLanguage: 'bn',
};

/** Winter special menu — video hero → what it is and when → the printed winter menu (two pages) → the film → the verse
 *  from the menu's back page → questions (FAQPage schema) → reservation. Items and prices are exactly as printed (content/winter-menu.json). */
export default function WinterMenuPage() {
  return (
    <div className="pg-page">
      <Hero
        video={teaser}
        alpona
        height="64svh"
        eyebrow="রাজবাড়ির শীতকালীন ভোজ"
        title="The Rajbari Winter Special Menu"
        lead={`A winter menu of bharta, flower fritters, winter fish and nalen gur sweets, served from ${startLabel} through the winter.`}
        primaryAction={{ label: 'See the Winter Menu', href: '#winter-menu' }}
        secondaryAction={{ label: 'Watch the Film', href: '#film' }}
      />

      <PageSection>
        <Stack>
          <SectionHeading
            align="center"
            numeral="I"
            eyebrow={`From ${startLabel}`}
            title="Winter at the Rajbari"
            lead="For the cold months the kitchen adds a winter menu to the house menu: duck egg and dal bhartas, fritters of pumpkin flower and agati flower, shol, tangra, parshe and amudi, crab kosha, patishapta and malpoa, and payes and sondesh made with nalen gur."
          />
          <img className="pg-winter__fish" src={v('/images/menu/winter-fish.webp')} alt="" aria-hidden="true" width={700} height={475} loading="lazy" decoding="async" />
          <dl className="pg-room__facts pg-aib__facts pg-winter__facts">
            <div className="pg-room__fact">
              <dt>Served</dt>
              <dd>From {startLabelYear}, all winter</dd>
            </div>
            <div className="pg-room__fact">
              <dt>When</dt>
              <dd>Lunch and dinner</dd>
            </div>
            <div className="pg-room__fact">
              <dt>Booking</dt>
              <dd>Not needed: first come, first served</dd>
            </div>
          </dl>
        </Stack>
      </PageSection>

      <PageSection tone="band" id="winter-menu">
        <Stack>
          <SectionHeading tone="dark" align="center" numeral="II" eyebrow="Winter Special Menu" title="রাজবাড়ির শীতকালীন ভোজ" lead="The winter menu as it is printed: the winter dishes and the winter mocktails. The full house menu is served alongside." />
          <MenuPages
            categories={winterMenu.categories}
            currency={winterMenu.currency}
            gstNote={winterMenu.gstNote}
            illustrationSrc={(n) => v(`/images/menu/${n}.webp`)}
            label="The winter menu"
          />
        </Stack>
      </PageSection>

      <PageSection tone="alt" id="film">
        <Stack>
          <SectionHeading align="center" numeral="III" eyebrow="The Film" title="From the Market to the Rajbari" lead="Winter vegetables and fish from the market, pumpkin flowers in the kitchen, and the first of the winter dishes at the table." />
          <FilmPlayer sources={film.sources} poster={film.poster} title="Rajbarir Sheetkalin Bhoj at BARO KUTHI RAJ BARI" width={1920} height={1080} />
        </Stack>
      </PageSection>

      <PageSection>
        <Stack>
          <figure className="pg-winter__verse">
            <blockquote lang="bn">
              {winterMenu.verse.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </blockquote>
            <figcaption lang="bn">— {winterMenu.verse.by}</figcaption>
          </figure>
          <div className="pg-steps__cta">
            <div className="pg-inline-links">
              <TextLink href="/menu/">The full menu</TextLink>
              <TextLink href="/bengali-thali/">The Bengali thalis</TextLink>
              <TextLink href="/rooms/">The dining rooms</TextLink>
              <TextLink href="/visit/">Getting here, near Belgachia Metro</TextLink>
              <TextLink href="/">Baro Kuthi Rajbari, Belgachia</TextLink>
            </div>
          </div>
        </Stack>
      </PageSection>

      <PageSection id="questions">
        <Stack>
          <SectionHeading align="center" numeral="IV" eyebrow="The Winter Menu" title="Questions Guests Ask" />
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

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(menuJsonLd(winterMenu.categories, 'Winter Special Menu', '/winter-menu/', winterMenu.startsOn))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(videoJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.winter))} />
    </div>
  );
}
