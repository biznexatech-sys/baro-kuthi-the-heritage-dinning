import type { Metadata } from 'next';
import Link from 'next/link';
import { menu, signatureDishes, site } from '@/lib/content';
import { breadcrumbJsonLd, jsonLdScript, menuJsonLd, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { Hero } from '@/components/sections/Hero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MenuPages } from '@/components/sections/MenuPages';
import { SignatureDishes } from '@/components/sections/SignatureDishes';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { CentredNote, PageSection, Stack } from '@/components/page/PageSection';
import { SectionNav } from '@/components/page/SectionNav';
import { Reservation } from '@/components/page/Reservation';

const title = 'Baro Kuthi Rajbari Restaurant Menu with Prices | Kolkata';
const base = pageMetadata({
  description: 'The full Baro Kuthi Rajbari restaurant menu with prices: Bengali thalis, starters, fish, ilish, prawn, chicken, mutton, Zamindari signature dishes and desserts.',
  path: '/menu/',
});
export const metadata: Metadata = { ...base, title: { absolute: title }, openGraph: { ...base.openGraph, title } };

const SECTIONS = [
  { id: 'the-menu', label: 'The Menu' },
  { id: 'signature', label: 'Signature Dishes' },
];

/**
 * §10 The Menu — photo hero → sticky section bar → the printed menu, page for page (parchment stamps on the terracotta
 * band, text exactly as printed) → signature dishes → PDF download → reservation.
 */
export default function MenuPage() {
  return (
    <div className="pg-page">
      <Hero
        slides={[{ src: v('/images/slide1.webp')!, alt: 'The dining hall under its chandeliers, tables laid for the evening' }]}
        alpona
        height="64svh"
        eyebrow="The Menu"
        title="From the Kitchens of the House"
        lead="The full Bengali menu with prices — from the fish fry to the Zamindari thali."
        primaryAction={{ label: 'Call the House', href: site.phone.href }}
      />

      <SectionNav items={SECTIONS} label="Menu sections" />

      <PageSection tone="band" id="the-menu">
        <Stack>
          <SectionHeading tone="dark" align="center" numeral="I" eyebrow="The Menu" title="The Rajbari Table" lead="Every page of the house menu, as it is printed — turn the pages or pick a section." />
          <MenuPages
            categories={menu.categories}
            currency={menu.currency}
            gstNote={menu.gstNote}
            illustrationSrc={(n) => v(`/images/menu/${n}.webp`)}
          />
        </Stack>
      </PageSection>

      <PageSection id="signature">
        <Stack>
          <SectionHeading align="center" numeral="II" eyebrow="From the Kitchens" title="Signature Dishes" lead="The dishes the house is known for." />
          <SignatureDishes dishes={signatureDishes} currency="₹" />
          <p className="pg-link-line">
            Every dish is cooked in the house kitchen at Baro Kuthi, a <Link href="/">Bengali restaurant in North Kolkata</Link>. See{' '}
            <Link href="/gallery/">photos of the dishes</Link> and the rooms they are served in.
          </p>
        </Stack>
      </PageSection>

      <PageSection tone="alt" className="py-[clamp(56px,6vw,88px)]!">
        <CentredNote line="From 15 December, the winter special menu is served alongside: bhartas, flower fritters, winter fish and nalen gur sweets.">
          <Button variant="secondary" href="/winter-menu/">
            See the Winter Menu
          </Button>
        </CentredNote>
      </PageSection>

      <PageSection tone="alt" className="py-[clamp(56px,6vw,88px)]!">
        <CentredNote line="Planning an Aiburobhat before a wedding?">
          <Button variant="secondary" href="/aiburobhat/">
            Aiburobhat Thali Menu and Price
          </Button>
          <div className="pg-inline-links">
            <TextLink href="/bengali-thali/">The seven Bengali thalis</TextLink>
            <TextLink href="/occasions/#birthday-feast">The Janmodin birthday thali</TextLink>
            <TextLink href="/rooms/">The rajbari’s dining rooms</TextLink>
            <TextLink href="/visit/">Hours and directions</TextLink>
          </div>
        </CentredNote>
      </PageSection>

      {site.menuPdf && (
        <PageSection tone="alt" className="py-[clamp(56px,6vw,88px)]!">
          <CentredNote line="Prices in rupees; GST will be charged extra. Fish is served subject to the day’s market.">
            <Button variant="secondary" href={site.menuPdf} target="_blank" rel="noopener">
              Download the Menu · PDF
            </Button>
          </CentredNote>
        </PageSection>
      )}
      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(menuJsonLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.menu))} />
    </div>
  );
}
