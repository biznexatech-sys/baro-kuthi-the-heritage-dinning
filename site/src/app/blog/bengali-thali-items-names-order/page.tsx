import Link from 'next/link';
import type { Metadata } from 'next';
import content from '@/content/bengali-thali.json';
import { menu, site } from '@/lib/content';
import { faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { blogPath, blogPosts, formatDate } from '@/lib/blog';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { PageSection } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

const post = blogPosts.find((p) => p.slug === 'bengali-thali-items-names-order')!;
const path = blogPath(post);

// Names and prices come from the printed menu and the thali page's own file, so the article can never disagree with the Bengali Thali page.
const category = menu.categories.find((c) => c.id === 'thali');
if (!category) throw new Error('No thali category in content/menu.json');
const mains = content.mains as Record<string, string>;
const items = category.sections.flatMap((s) => s.items);
if (!items.length || items.length !== Object.keys(mains).length || items.some((i) => !i.en || !i.price || !mains[i.en])) {
  throw new Error('content/bengali-thali.json no longer matches the thali category in content/menu.json');
}
const inr = (n: number) => `${menu.currency}${n.toLocaleString('en-IN')}`;
const thalis = items.map((i) => ({ name: i.en!, price: i.price!, main: mains[i.en!] }));
const prices = thalis.map((t) => t.price);
const minPrice = inr(Math.min(...prices));
const maxPrice = inr(Math.max(...prices));
const thaliCount = thalis.length;
const includes = content.includes;
if (!includes.length) throw new Error('content/bengali-thali.json lists nothing under includes');
const includesText = includes.map((x) => x.charAt(0).toLowerCase() + x.slice(1)).join(', ');

const base = pageMetadata({ description: post.description, path });
export const metadata: Metadata = {
  ...base,
  title: { absolute: post.title },
  openGraph: { ...base.openGraph, type: 'article', title: post.title, images: [{ url: post.image, alt: post.imageAlt }] },
};

const faqs = [
  {
    q: 'What is a Bengali thali?',
    a: 'A Bengali thali is a full Bengali meal served on one large plate, with rice at the centre and small bowls of dal, vegetables, fish or meat, chutney and something sweet around it. It is eaten one item at a time, from bitter to sweet.',
  },
  {
    q: 'What items are in a Bengali thali?',
    a: 'Usually rice, shukto, bhaja (fried vegetables), dal, a vegetable torkari or dalna, fish, sometimes meat, chutney, papad, and a sweet such as mishti doi, payesh or rosogolla.',
  },
  {
    q: 'In what order is a Bengali thali eaten?',
    a: 'From bitter to sweet: shukto or something bitter first, then bhaja with dal, then the vegetable dishes, then fish, then meat, then chutney and papad, and dessert at the end.',
  },
  {
    q: 'What is a Bengali thali called in Bengali?',
    a: 'The plate is a thala (থালা), and a vegetarian meal is niramish (নিরামিষ) while one with fish or meat is aamish (আমিষ). Most people simply say a Bengali meal, or bhat, which means rice and stands for the whole meal.',
  },
  {
    q: 'What is in a Bengali veg thali?',
    a: 'A Bengali veg thali usually has rice or luchi, shukto, bhaja, dal, one or two vegetable dishes such as aloo posto or dhokar dalna, chutney, papad and a sweet.',
  },
  {
    q: 'What is the difference between a Bengali fish thali and a non veg thali?',
    a: 'A fish thali adds a fish dish, such as katla kalia, shorshe ilish or a prawn curry, to the vegetarian spread. A non veg thali usually means chicken or mutton, most often kosha mangsho. In most homes fish comes before meat in the meal.',
  },
  {
    q: 'Is a Bengali thali served in kansa?',
    a: 'Often, on special days. Kansa (bell metal) and brass are the old metals of Bengali kitchens. Many families keep a kansa thala and bati for festive meals, and serving in them makes a meal feel like an occasion.',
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
  about: { '@type': 'Thing', name: 'Bengali thali', alternateName: ['Bengali meal', 'বাঙালি থালি'] },
};
const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: pages.blog.crumb, item: abs(pages.blog.href) },
    { '@type': 'ListItem', position: 3, name: 'Bengali Thali: Items and Order', item: abs(path) },
  ],
};

/** Journal article: what a Bengali thali is, its items and their Bengali names, the order they are eaten in, then the Rajbari's own thalis. */
export default function BengaliThaliItemsPage() {
  return (
    <div className="pg-page">
      <PageSection className="pg-article-head">
        <nav className="pg-article__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <Link href={pages.blog.href}>{pages.blog.crumb}</Link>
        </nav>
        <p className="pg-article__eyebrow">Bengali Food</p>
        <h1 className="pg-article__title">{post.title}</h1>
        <p className="pg-article__date">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>
      </PageSection>

      <PageSection flushTop>
        <article className="pg-article">
          <figure className="pg-article__figure">
            <img src={v(post.image)} alt={post.imageAlt} width={640} height={640} decoding="async" fetchPriority="high" />
          </figure>

          <p className="pg-article__lead">
            A Bengali thali is not a plate of things eaten together. It is a meal with an order: bitter first, sweet last, and everything else in
            between, one small bowl at a time. Once you know the order, the whole plate makes sense.
          </p>

          <h2>What is a Bengali thali?</h2>
          <p>
            A Bengali thali is a full Bengali meal on one large plate. Rice sits in the middle. Around it are small bowls (bati) of dal, vegetables,
            fish or meat, chutney and something sweet.
          </p>
          <p>
            The plate itself is a <em>thala</em> (<span lang="bn">থালা</span>). In Bengali homes people rarely say “thali” at all. They say <em>bhat</em>,
            which means rice but also stands for the whole meal.
          </p>
          <p>
            For festive meals, many families still bring out their kansa (bell metal) or brass thala and bati. The metal plate, the many bowls and
            the slow order of courses are what make a meal feel like an occasion.
          </p>

          <h2>Bengali thali items list, with their Bengali names</h2>
          <p>Every home makes its own version, but these are the items you will find on most Bengali thalis.</p>
          <ul>
            <li>
              <strong>Bhat (<span lang="bn">ভাত</span>).</strong> Steamed white rice, the centre of the plate. On festive days it may be joined by
              luchi (puffed fried bread) or a sweet pulao.
            </li>
            <li>
              <strong>Shukto (<span lang="bn">শুক্তো</span>).</strong> A mild, slightly bitter dish of mixed vegetables, often with bitter gourd and
              a little milk. It opens the meal.
            </li>
            <li>
              <strong>Bhaja (<span lang="bn">ভাজা</span>).</strong> Fried vegetables: begun bhaja (aubergine), aloo bhaja (potato), potol (pointed
              gourd) or uchhe (bitter gourd). Five together are called panch bhaja.
            </li>
            <li>
              <strong>Dal (<span lang="bn">ডাল</span>).</strong> Usually moong dal or masoor dal, eaten with rice and bhaja.
            </li>
            <li>
              <strong>Torkari and dalna (<span lang="bn">তরকারি, ডালনা</span>).</strong> Vegetable dishes. A dalna has a light gravy, like dhokar
              dalna (lentil cakes in gravy). Aloo posto (potato with poppy seed) is another favourite.
            </li>
            <li>
              <strong>Maach (<span lang="bn">মাছ</span>).</strong> Fish, the heart of a Bengali meal: katla or rohu kalia, shorshe ilish (hilsa in
              mustard), pabda, or chingri (prawn).
            </li>
            <li>
              <strong>Mangsho (<span lang="bn">মাংস</span>).</strong> Meat, most often kosha mangsho, mutton cooked slowly until the gravy is thick
              and dark.
            </li>
            <li>
              <strong>Chutney (<span lang="bn">চাটনি</span>).</strong> Sweet and sour, made with tomato, mango or dates. It clears the palate after
              the mains.
            </li>
            <li>
              <strong>Papad (<span lang="bn">পাঁপড়</span>).</strong> Thin and crisp, eaten with the chutney.
            </li>
            <li>
              <strong>Mishti doi and payesh (<span lang="bn">মিষ্টি দই, পায়েস</span>).</strong> Sweet set yoghurt, and rice cooked slowly in milk.
            </li>
            <li>
              <strong>Mishti (<span lang="bn">মিষ্টি</span>).</strong> Sweets such as rosogolla or sandesh to end the meal.
            </li>
          </ul>

          <h2>The order of a Bengali thali: from bitter to sweet</h2>
          <p>
            The order is the most Bengali thing about the thali. The idea is simple: start with bitter to wake up the appetite, move through the
            lighter dishes to the richer ones, and end on sweet. A traditional meal goes like this:
          </p>
          <ol>
            <li>
              <strong>Bitter.</strong> Shukto, or something bitter like uchhe bhaja, with the first mouthfuls of rice.
            </li>
            <li>
              <strong>Bhaja and dal.</strong> Fried vegetables, eaten with dal and rice.
            </li>
            <li>
              <strong>Vegetables.</strong> The torkari or dalna.
            </li>
            <li>
              <strong>Fish.</strong> The fish course, the one many people wait for.
            </li>
            <li>
              <strong>Meat.</strong> If there is meat, it comes after the fish.
            </li>
            <li>
              <strong>Chutney and papad.</strong> To clean the taste before dessert.
            </li>
            <li>
              <strong>Sweet.</strong> Mishti doi, payesh and sweets, last of all.
            </li>
          </ol>
          <p>
            Everything is eaten with rice, a little at a time. In many homes you finish one item before you move to the next, so each taste stays clear.
          </p>

          <h2>Bengali veg thali, fish thali and non veg thali</h2>
          <p>The base of the meal stays the same. What changes is the main dish.</p>
          <ul>
            <li>
              <strong>Veg thali (niramish, <span lang="bn">নিরামিষ</span>).</strong> Rice or luchi, shukto, bhaja, dal, one or two vegetable dishes,
              chutney, papad and a sweet. In many homes a niramish meal is also cooked without onion and garlic.
            </li>
            <li>
              <strong>Fish thali.</strong> The same spread with a fish dish added, such as katla kalia, shorshe ilish or chingri malai curry.
            </li>
            <li>
              <strong>Non veg thali (aamish, <span lang="bn">আমিষ</span>).</strong> Usually means chicken or mutton, most often kosha mangsho. On a
              big day a thali may have both fish and meat, with the fish usually first.
            </li>
          </ul>
          <p>
            On festive days the list grows. A wedding or a birthday thali can have more than ten items, with luchi, pulao, more than one fish and
            extra sweets.
          </p>

          <h2>The Rajbari Thalis at BARO KUTHI RAJ BARI</h2>
          <p>
            At {site.name} in Belgachia, North Kolkata, there are {thaliCount} Rajbari Thalis. Every one of them includes {includesText}.
          </p>
          <p>Each thali then adds its own main dish:</p>
          <ul>
            {thalis.map((t) => (
              <li key={t.name}>
                <strong>{t.name}:</strong> {t.main.charAt(0).toLowerCase() + t.main.slice(1)}, {inr(t.price)}.
              </li>
            ))}
          </ul>
          <p>
            Prices run from {minPrice} to {maxPrice}, plus GST. Fish is served subject to availability. The thalis are served at lunch and dinner,
            and no booking is needed. See the full <Link href={pages.thali.href}>{pages.thali.label}</Link> page, or the{' '}
            <Link href={pages.menu.href}>{pages.menu.label}</Link> for everything else on the table.
          </p>
          <div className="pg-article__actions">
            <Button variant="primary" href={pages.thali.href}>
              See the {pages.thali.label}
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
