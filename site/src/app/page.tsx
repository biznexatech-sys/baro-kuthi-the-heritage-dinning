import Link from 'next/link';
import { courses, menu, menuBookPage, menuItems, occasions, reviews, rooms, signatureDishes, site, story, winterMenu } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { v } from '@/lib/asset';
import { aiburobhatTeaser, winterTeaser } from '@/lib/video';
import aiburobhat from '@/content/aiburobhat.json';
import { Hero } from '@/components/sections/Hero';
import { InfoStrip } from '@/components/sections/InfoStrip';
import { StoryBlock } from '@/components/sections/StoryBlock';
import { MenuBook } from '@/components/sections/MenuBook';
import { SignatureDishes } from '@/components/sections/SignatureDishes';
import { OccasionBand } from '@/components/sections/OccasionBand';
import { GuestBook } from '@/components/sections/GuestBook';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { PageSection, Stack } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

export const metadata = pageMetadata({
  description: 'The Bengali restaurant at Baro Kuthi Rajbari, Belgachia, North Kolkata: thalis, fish and mutton in a zamindar’s house of 1823. Open daily, lunch and dinner.',
  path: '/',
});

// The winter banner's start date comes from the printed winter menu.
const winterStart = new Date(`${winterMenu.startsOn}T00:00:00+05:30`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });

// The Aiburobhat banner's price comes from the printed menu, like the Aiburobhat page itself.
const aibThali = menuItems.find((m) => m.item.bn === aiburobhat.menuItemBn)?.item;
if (!aibThali?.price) throw new Error('No Aiburobhat thali with a price in content/menu.json');
const aibPrice = `${menu.currency}${aibThali.price.toLocaleString('en-IN')}`;

/** §10 Home — Gate → Courtyard (I) → Winter menu film banner → Two Tables (II) → Aiburobhat film banner → Signature Dishes (III) → Occasions (IV) → Guest Book (V) → Reserve (VI). */
export default function HomePage() {
  return (
    <>
      <div className="pg-page">
        <Hero
          slides={[
            { src: v('/images/slide1.webp')!, alt: 'The dining hall under its chandeliers, tables laid for the evening' },
            { src: v('/images/slide2.webp')!, alt: 'The Baro Kuthi façade at dusk, lit for the evening' },
            { src: v('/images/slide3.webp')!, alt: 'The rooftop terrace and courtyard from above at night' },
          ]}
          alpona
          eyebrow="The Rajbari Table · Belgachia, North Kolkata"
          title="Baro Kuthi Rajbari"
          lead="A Bengali restaurant in a zamindar’s house of 1823. Lunch from 12 noon, dinner from 7 pm."
          primaryAction={{ label: 'Call the House', href: site.phone.href }}
          secondaryAction={{ label: 'View the Menu', href: '/menu/' }}
        />
        <InfoStrip hours={site.hoursLine} address={site.address.short} mapHref={site.mapHref} phone={site.phone} whatsappHref={site.whatsapp} />

        <PageSection className="overflow-x-clip">
          <StoryBlock
            numeral="I"
            eyebrow="বড়কুঠি রাজবাড়ি · The Courtyard"
            title="A Bengali Restaurant in a Rajbari of 1823"
            image={v('/images/courtyard.webp')}
            imageShape="landscape"
            imageAlt="The Baro Kuthi courtyard at night: the white façade strung with lights, lantern-lit tables under umbrellas"
            featured
            seal={['Since', '1823']}
            facts={[
              { value: String(rooms.length), label: 'Dining rooms' },
              { value: String(menuItems.length), label: 'Dishes' },
              { value: String(courses.length), label: 'Courses' },
            ]}
            watermark={v('/images/jhar-bati-watermark.webp')}
            action={{ label: 'Read the full story', href: '/story/' }}
          >
            <p>{story.homeExcerpt}</p>
            <p>
              The kitchen cooks traditional Bengali food: ilish, pabda and prawn, <Link href="/menu/#signature">mutton kosha</Link>, and <Link href="/bengali-thali/">seven Bengali thalis</Link>. The house is
              in Belgachia, North Kolkata, near Belgachia Metro and{' '}
              <Link href="/visit/#getting-here">a short drive from Shyambazar and Hatibagan</Link>.
            </p>
            <p>
              Dine in one of the <Link href="/rooms/">four rajbari dining rooms</Link>, named for the history of the house, or book the{' '}
              <Link href="/aiburobhat/">Aiburobhat thali</Link> before a wedding. See <Link href="/gallery/">photos of the rajbari</Link> before you come.
            </p>
          </StoryBlock>
        </PageSection>

        <Hero
          className="pg-home-aib pg-home-winter"
          video={{ ...winterTeaser(), lazy: true }}
          alpona
          height="78svh"
          headingLevel="h2"
          eyebrow="রাজবাড়ির শীতকালীন ভোজ · Winter Special"
          title="The Rajbari Winter Feast"
          lead={`Bharta, flower fritters, winter fish and nalen gur sweets, from ${winterStart} through the winter.`}
          primaryAction={{ label: 'See the Winter Menu', href: '/winter-menu/' }}
          secondaryAction={{ label: 'Watch the Film', href: '/winter-menu/#film' }}
        />
        <PageSection tone="band">
          <Stack>
            <SectionHeading tone="dark" numeral="II" eyebrow="The Rajbari Table" title="The Zamindari Signature and the Thali" lead="The house’s own dishes, and the Bengali thali served the old way: vegetarian, fish, chicken, mutton, ilish and prawn." />
            <MenuBook pages={[menuBookPage('zamindari', 'Signature'), menuBookPage('thali', 'Thali')]} currency="₹" limit={4} footer={<div className="pg-inline-links"><TextLink href="/menu/">View the full menu</TextLink><TextLink href="/bengali-thali/">All seven thalis</TextLink></div>} />
          </Stack>
        </PageSection>

        <Hero
          className="pg-home-aib"
          video={{ ...aiburobhatTeaser(), lazy: true }}
          alpona
          height="78svh"
          headingLevel="h2"
          eyebrow="আইবুড়ো ভাত · Before the Wedding"
          title="The Royal Aiburobhat Thali"
          lead={`A Bengali feast for the bride or groom, served in bell metal with flowers. ${aibPrice} per person, plus GST. Book a day ahead.`}
          primaryAction={{ label: 'Aiburobhat Menu and Price', href: '/aiburobhat/' }}
          secondaryAction={{ label: 'Watch the Film', href: '/aiburobhat/#film' }}
        />

        <PageSection
          decor={
            <div className="pg-lantern" aria-hidden="true">
              <img className="pg-lantern__bracket" src={v('/images/lantern-bracket.webp')} alt="" width={565} height={900} loading="lazy" decoding="async" />
              <div className="pg-lantern__swing">
                <span className="pg-lantern__glow" />
                <img className="pg-lantern__lamp" src={v('/images/lantern-lamp.webp')} alt="" width={565} height={900} loading="lazy" decoding="async" />
              </div>
            </div>
          }
        >
          <Stack>
            <SectionHeading align="center" numeral="III" eyebrow="From the Kitchens" title="Our Signature Dishes" lead="The dishes the house is known for." />
            <SignatureDishes dishes={signatureDishes} currency="₹" />
          </Stack>
        </PageSection>

        <OccasionBand
          heading={{ numeral: 'IV', eyebrow: 'Occasions of the House', title: 'Celebrations, Arranged by the House', lead: 'Private dinners, family gatherings and midday tables for colleagues.' }}
          items={occasions.band}
          action={{ label: 'Arrange an Occasion', href: '/occasions/' }}
          itemAction={{ label: 'Arrange this', href: '/occasions/' }}
        />

        <PageSection
          tone="alt"
          className="py-[clamp(64px,6.5vw,96px)]!"
          decor={<img className="pg-medallion pg-medallion--right" src={v('/images/medallion.webp')} alt="" aria-hidden="true" width={720} height={720} loading="lazy" decoding="async" />}
        >
          <Stack className="gap-[clamp(28px,3vw,40px)]!">
            <SectionHeading align="center" ornament={false} className="pg-guest-heading" numeral="V" eyebrow="The Guest Book" title="From the Guest Book" lead="Words left by guests of the house, quoted as written." />
            <GuestBook reviews={reviews} />
          </Stack>
        </PageSection>

        <Reservation home />
      </div>
    </>
  );
}
