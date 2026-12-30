import Link from 'next/link';
import type { Metadata } from 'next';
import { menu, menuItems, occasions, site } from '@/lib/content';
import { faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { blogPath, blogPosts, formatDate } from '@/lib/blog';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { PageSection } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

const post = blogPosts.find((p) => p.slug === 'bengali-birthday-thali-janmodin')!;
const path = blogPath(post);

// Price and courses come from the printed menu, and the details from the Occasions page's own file,
// so the article can never disagree with the Occasions page.
const janmodin = menuItems.find((m) => m.item.bn === 'রাজবাড়ির জন্মদিনের ভোজ')?.item;
if (!janmodin?.price || !janmodin.courses?.length) throw new Error('No Janmodin thali with a price and courses in content/menu.json');
const price = `${menu.currency}${janmodin.price.toLocaleString('en-IN')}`;
const courses = janmodin.courses;
const feast = occasions.details.find((o) => o.slug === 'birthday-feast');
if (!feast) throw new Error('content/occasions.json no longer has the birthday-feast entry this article describes');
// "… with flowers and a birthday card bearing the guest’s name: gondhoraj sherbet, … payesh of gobindobhog rice."
const feastDishes = feast.text.split(': ')[1]?.replace(/\.$/, '');
if (!feastDishes) throw new Error('The birthday-feast text in content/occasions.json no longer lists its dishes after a colon');
const family = occasions.details.find((o) => o.slug === 'family-celebrations');
const guests = family?.facts?.find((f) => f.label === 'Guests')?.value;
const rooms = family?.facts?.find((f) => f.label === 'Rooms')?.value;
if (!guests || !rooms) throw new Error('content/occasions.json no longer gives the guests and rooms for family celebrations');
const roomsText = rooms.split(' · ').map((r) => r.replace(/^The /, 'the ')).join(' or ');
const guestsText = guests.replace(/^Up to/, 'up to');

const base = pageMetadata({ description: post.description, path });
export const metadata: Metadata = {
  ...base,
  title: { absolute: post.title },
  openGraph: { ...base.openGraph, type: 'article', title: post.title, images: [{ url: post.image, alt: post.imageAlt }] },
};

const faqs = [
  {
    q: 'What is a Bengali birthday thali?',
    a: 'It is a festive Bengali meal cooked for the person whose birthday it is, served on one large plate with many small bowls. In many families it includes payesh, five fried items, a fish head and sweets, often served in kansa.',
  },
  {
    q: 'Why is payesh made on a Bengali birthday?',
    a: 'Payesh, rice slowly cooked in milk, is the sweet of good beginnings in Bengali homes. In many families the birthday person is given a spoon of payesh first, as a blessing for the year ahead.',
  },
  {
    q: 'What are the five bhaja on a birthday plate?',
    a: 'Pancha bhaja means five fried items. The mix changes from home to home, but potato, aubergine, pumpkin, pointed gourd (potol) and bitter gourd are common.',
  },
  {
    q: 'What is on a Bengali birthday thali menu?',
    a: 'Usually luchi or rice, pancha bhaja, shukto, dal, a vegetable dish, a fish head and a fish curry, sometimes mutton, chutney, payesh and sweets. Families change the list to suit the birthday person.',
  },
  {
    q: 'What does Janmodin mean?',
    a: 'Janmodin (জন্মদিন) is the Bengali word for birthday. Janmo means birth and din means day.',
  },
  {
    q: 'What is the Janmodin thali at BARO KUTHI RAJ BARI?',
    a: `A Bengali birthday feast for one, served in bell-metal plates and bowls with flowers and a birthday card bearing the guest’s name. It costs ${price} per person plus GST, cannot be shared, and must be booked at least one day in advance by phone or WhatsApp on ${site.phone.display}.`,
  },
];

const abs = (p: string) => new URL(p, site.url).toString();
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.description,
  image: abs(post.image),
  datePublished: post.published,
  dateModified: post.modified,
  inLanguage: 'en-IN',
  mainEntityOfPage: abs(path),
  author: { '@type': 'Organization', name: site.name, url: site.url },
  publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: abs('/icons/apple-touch-icon.png') } },
  about: { '@type': 'Thing', name: 'Bengali birthday thali', alternateName: ['Janmodin thali', 'জন্মদিনের ভোজ'] },
};
const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: pages.blog.crumb, item: abs(pages.blog.href) },
    { '@type': 'ListItem', position: 3, name: 'Bengali Birthday Thali', item: abs(path) },
  ],
};

/** Journal article: the Bengali birthday meal, its customs and menu, then the Rajbari's Janmodin thali and questions. */
export default function BengaliBirthdayThaliPage() {
  return (
    <div className="pg-page">
      <PageSection className="pg-article-head">
        <nav className="pg-article__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <Link href={pages.blog.href}>{pages.blog.crumb}</Link>
        </nav>
        <p className="pg-article__eyebrow">Bengali Traditions</p>
        <h1 className="pg-article__title">{post.title}</h1>
        <p className="pg-article__date">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>
      </PageSection>

      <PageSection flushTop>
        <article className="pg-article">
          <figure className="pg-article__figure">
            <img src={v(post.image)} alt={post.imageAlt} width={1280} height={720} decoding="async" fetchPriority="high" />
          </figure>

          <p className="pg-article__lead">
            In many Bengali homes, a birthday is not about a cake. It is about a plate. The birthday person sits down, a meal is set in front of them
            in small bowls, and the first thing they taste is a spoon of payesh.
          </p>

          <h2>What is a Janmodin meal?</h2>
          <p>
            Janmodin (<span lang="bn">জন্মদিন</span>) is the Bengali word for birthday. <em>Janmo</em> means birth and <em>din</em> means day. In
            many families the day is marked with a special meal, cooked for the person whose birthday it is, often by their mother or grandmother.
          </p>
          <p>
            Often it is lunch, served the old way: a large plate with rice at the centre and many small bowls around it. Customs change from
            family to family, so think of what follows as what you will see in many homes, not a fixed rule.
          </p>

          <h2>The customs around a Bengali birthday</h2>
          <ul>
            <li>
              <strong>New clothes.</strong> The birthday person often wears something new, and children in particular are dressed up for the day.
            </li>
            <li>
              <strong>The seat.</strong> They are seated on an asan or a low wooden piri, with the plate set in front of them.
            </li>
            <li>
              <strong>Bell metal.</strong> The meal is served in kansa (bell metal): a large thala with small bati (bowls) around it.
            </li>
            <li>
              <strong>Blessing.</strong> Elders bless the birthday person with dhaan (paddy) and durba (grass) on the head.
            </li>
            <li>
              <strong>Payesh first.</strong> The meal often begins with a spoon of payesh, fed by the mother or an elder, for a sweet year ahead.
            </li>
          </ul>

          <h2>What goes on a Bengali birthday thali?</h2>
          <p>The plate is bigger than an everyday meal, but it follows the same order, from bitter to sweet. A typical birthday thali menu has:</p>
          <ol>
            <li>
              <strong>Rice or luchi.</strong> White rice with a little ghee, and on many plates luchi or a sweet pulao.
            </li>
            <li>
              <strong>Pancha bhaja.</strong> Five fried items, such as potato, aubergine, pumpkin, pointed gourd (potol) and bitter gourd.
            </li>
            <li>
              <strong>Shukto and dal.</strong> A mild, slightly bitter shukto, then moong dal.
            </li>
            <li>
              <strong>A vegetable dish.</strong> Something like chhanar dalna or dhokar dalna.
            </li>
            <li>
              <strong>The fish head.</strong> A rohu fish head, the most prized part of the fish, kept for the birthday person. A fish curry often comes
              with it.
            </li>
            <li>
              <strong>Meat.</strong> In some homes, kosha mangsho too.
            </li>
            <li>
              <strong>Chutney and papad.</strong> Tomato or mango chutney with a crisp papad.
            </li>
            <li>
              <strong>Payesh and sweets.</strong> The birthday payesh, mishti doi, and a sandesh or rosogolla.
            </li>
          </ol>
          <p>
            Some families keep the meal vegetarian, some add prawn, and most cook the birthday person’s favourite dish. Payesh is the one thing
            almost every Bengali birthday has. For the everyday thalis served at the house, see the{' '}
            <Link href={pages.thali.href}>{pages.thali.label}</Link> page.
          </p>

          <h2>The Janmodin thali at BARO KUTHI RAJ BARI</h2>
          <p>
            At {site.name} in Belgachia, North Kolkata, the Janmodin thali is a Bengali birthday feast for one. It is served in bell-metal plates and
            bowls, with flowers and a birthday card bearing the guest’s name. On the plate: {feastDishes}.
          </p>
          <p>The full list of courses, as printed on the menu:</p>
          <ol lang="bn">
            {courses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
          <ul>
            <li>
              <strong>Price:</strong> {price} per person, plus GST. Each thali is for one guest and cannot be shared.
            </li>
            <li>
              <strong>Booking:</strong> at least one day in advance, by phone or WhatsApp on {site.phone.display}.
            </li>
            <li>
              <strong>A bigger celebration:</strong> birthdays for {guestsText} guests are hosted in {roomsText}.
            </li>
          </ul>
          <p>
            See all the ways to celebrate at the house on the <Link href={pages.occasions.href}>{pages.occasions.label}</Link> page.
          </p>
          <div className="pg-article__actions">
            <Button variant="primary" href={pages.occasions.href}>
              See {pages.occasions.label}
            </Button>
            <TextLink href={pages.visit.href}>{pages.visit.label}</TextLink>
          </div>
        </article>
      </PageSection>

      <PageSection tone="alt">
        <div className="pg-article pg-article--faq">
          <h2>Frequently asked questions</h2>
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
          <p className="pg-article__more">
            <TextLink href={pages.blog.href}>More from the Journal</TextLink>
          </p>
        </div>
      </PageSection>

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumb)} />
    </div>
  );
}
