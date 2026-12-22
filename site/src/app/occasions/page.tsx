import { menu, menuItems, occasions, site } from '@/lib/content';
import { breadcrumbJsonLd, faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { cx, romanNumerals } from '@/lib/utils';
import { Hero } from '@/components/sections/Hero';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CentredNote, PageSection, Stack } from '@/components/page/PageSection';
import { SectionNav } from '@/components/page/SectionNav';
import { Reservation } from '@/components/page/Reservation';

// The birthday thali's price comes from the printed menu, so this page can never disagree with it.
const janmodin = menuItems.find((m) => m.item.bn === 'রাজবাড়ির জন্মদিনের ভোজ')?.item;
if (!janmodin?.price) throw new Error('No Janmodin thali with a price in content/menu.json');
const janmodinPrice = `${menu.currency}${janmodin.price.toLocaleString('en-IN')}`;
const details = occasions.details.map((o) => ({
  ...o,
  facts: o.facts?.map((f) => ({ ...f, value: f.value.replace('{price}', janmodinPrice) })),
}));
const faqs = occasions.faqs.map((f) => ({
  q: f.q,
  a: f.a.replace('{price}', janmodinPrice).replace('{phone}', site.phone.display).replace('{hours}', site.hoursLine),
}));

export const metadata = pageMetadata({
  title: 'Birthday, Anniversary and Private Dining in Kolkata',
  description: `Birthday and anniversary dinners, the Janmodin birthday thali (${janmodinPrice} per person plus GST), annaprashan, private dining and corporate lunches at BARO KUTHI RAJ BARI, a heritage Bengali restaurant in Belgachia, North Kolkata.`,
  path: '/occasions/',
});

/**
 * §10 Occasions — photo hero → sticky section bar → one split section per occasion (arch-framed photograph, figures,
 * enquire buttons; same layout as the Rooms page) → how an occasion is arranged (three steps on the terracotta band)
 * → questions (FAQPage schema) → reservation.
 */
export default function OccasionsPage() {
  const nav = [...details.map((o) => ({ id: o.slug, label: o.title })), { id: 'how-it-works', label: 'How It Works' }, { id: 'questions', label: 'Questions' }];
  return (
    <div className="pg-page">
      <Hero
        slides={[{ src: v('/images/courtyard.webp')!, alt: 'The courtyard laid for an evening, the white façade strung with lights' }]}
        alpona
        height="64svh"
        eyebrow="Occasions"
        title="Occasions of the House"
        lead="Birthdays, anniversaries, family dinners and midday tables at a heritage house in North Kolkata, all arranged by telephone."
        primaryAction={{ label: 'Telephone the Host', href: site.phone.href }}
        secondaryAction={{ label: 'Message on WhatsApp', href: site.whatsapp }}
      />

      <SectionNav items={nav} label="Occasions" />

      {details.map((o, i) => (
        <PageSection key={o.slug} id={o.slug} tone={i % 2 ? 'alt' : 'light'} className="pg-room-section">
          <article className={cx('pg-room', i % 2 === 1 && 'pg-room--reverse')}>
            <div className="pg-room__media">
              <div className="pg-room__arch">
                {o.image ? (
                  <img className="pg-room__img" src={o.image} alt={o.imageAlt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
                ) : (
                  <div className="pg-room__panel" role="img" aria-label={o.imageAlt}>
                    <img className="pg-room__lotus" src={v('/images/medallion.webp')} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                    <span className="pg-room__panel-num" aria-hidden="true">
                      {romanNumerals[i]}
                    </span>
                  </div>
                )}
              </div>
              {o.image && (
                <span className="pg-room__seal" aria-hidden="true">
                  {romanNumerals[i]}
                </span>
              )}
            </div>

            <div className="pg-room__body">
              <Eyebrow numeral={romanNumerals[i]}>{o.eyebrow}</Eyebrow>
              <h2 className="pg-room__name">{o.title}</h2>
              <p className="pg-room__text">{o.text}</p>
              {o.facts && (
                <dl className="pg-room__facts">
                  {o.facts.map((f) => (
                    <div key={f.label} className="pg-room__fact">
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="pg-room__actions">
                <Button variant="primary" href={site.phone.href}>
                  Enquire by Telephone
                </Button>
                <TextLink href={site.whatsapp} target="_blank" rel="noopener">
                  WhatsApp
                </TextLink>
                <TextLink href="/rooms/">See the rooms</TextLink>
                {o.links?.map((l) => (
                  <TextLink key={l.href} href={l.href}>
                    {l.label}
                  </TextLink>
                ))}
              </div>
            </div>
          </article>
        </PageSection>
      ))}

      <PageSection tone="alt" className="py-[clamp(56px,6vw,88px)]!">
        <CentredNote line="Planning an Aiburobhat before a wedding?">
          <Button variant="secondary" href="/aiburobhat/">
            See the Aiburobhat Thali
          </Button>
        </CentredNote>
      </PageSection>

      <PageSection tone="band" id="how-it-works" className="pg-room-section">
        <Stack>
          <SectionHeading tone="dark" numeral={romanNumerals[details.length]} eyebrow="How It Works" title="How an Occasion Is Arranged" lead="Everything is settled by telephone, with the host, in person." />
          <ol className="pg-steps">
            {occasions.steps.map((s) => (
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
            <Button variant="on-dark" href={site.phone.href}>
              Telephone the Host · {site.phone.display}
            </Button>
            <TextLink tone="dark" href="/visit/">
              Directions and parking
            </TextLink>
          </div>
        </Stack>
      </PageSection>

      <PageSection id="questions">
        <Stack>
          <SectionHeading align="center" numeral={romanNumerals[details.length + 1]} eyebrow="Occasions" title="Questions Guests Ask" />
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
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.occasions))} />
    </div>
  );
}
