import Link from 'next/link';
import type { Metadata } from 'next';
import content from '@/content/aiburobhat.json';
import { menu, menuItems, site } from '@/lib/content';
import { faqJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { blogPath, blogPosts, formatDate } from '@/lib/blog';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { PageSection } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

const post = blogPosts.find((p) => p.slug === 'what-is-aiburobhat')!;
const path = blogPath(post);

// Price and courses come from the menu files, so the article can never disagree with the Aiburobhat page.
const thali = menuItems.find((m) => m.item.bn === content.menuItemBn)?.item;
if (!thali?.price) throw new Error('content/menu.json no longer has the Aiburobhat thali this article describes');
const price = `${menu.currency}${thali.price.toLocaleString('en-IN')}`;
const courseCount = content.courses.length;
const courseList = content.courses.map((c) => c.charAt(0).toLowerCase() + c.slice(1)).join('; ');
const hours = site.hours.map((h) => `${h.label.toLowerCase()} ${h.value}`).join(', ');

const base = pageMetadata({ description: post.description, path });
export const metadata: Metadata = {
  ...base,
  title: { absolute: post.title },
  openGraph: { ...base.openGraph, type: 'article', title: post.title, images: [{ url: post.image, alt: post.imageAlt }] },
};

const faqs = [
  {
    q: 'What is Aiburobhat?',
    a: 'Aiburobhat is a traditional Bengali meal given to a bride or groom before the wedding. It is the last feast of unmarried life, served by family, usually on a bell-metal plate with many dishes.',
  },
  { q: 'What is the meaning of aiburo?', a: 'Aiburo means unmarried in Bengali. Aiburobhat means the meal of the unmarried.' },
  {
    q: 'Is Aiburobhat for the bride or the groom?',
    a: 'Both. Each has their own Aiburobhat with their own family, and relatives often host more than one.',
  },
  {
    q: 'How many days before marriage is Aiburobhat held?',
    a: 'There is no fixed rule. The main one is often a day or a few days before the wedding, and relatives may hold extra ones in the weeks before. The family elders usually choose the day.',
  },
  {
    q: 'Why is a fish head served at Aiburobhat?',
    a: 'Fish is a sign of good fortune in Bengali homes, and the head is the best part of the fish, so it is kept for the person being honoured.',
  },
  {
    q: 'What is on an Aiburobhat menu list?',
    a: 'Usually sherbet, luchi with cholar dal, rice and pulao, bhaja, shukto, dal, a vegetarian main, fish head, fish kalia, prawn, mutton, chutney, payesh, mishti doi and sweets.',
  },
  { q: 'Is aiburovat the same as Aiburobhat?', a: 'Yes. Aiburovat, aiburo bhat and আইবুড়ো ভাত are other spellings of the same meal.' },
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
  about: { '@type': 'Thing', name: 'Aiburobhat', alternateName: ['Aiburovat', 'Aiburo bhat', 'আইবুড়ো ভাত'] },
};
const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: pages.blog.crumb, item: abs(pages.blog.href) },
    { '@type': 'ListItem', position: 3, name: 'What Is Aiburobhat?', item: abs(path) },
  ],
};

/** Journal article: meaning, timing, rituals and menu of Aiburobhat, then the Rajbari's own thali and questions. */
export default function WhatIsAiburobhatPage() {
  return (
    <div className="pg-page">
      <PageSection className="pg-article-head">
        <nav className="pg-article__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <Link href={pages.blog.href}>{pages.blog.crumb}</Link>
        </nav>
        <p className="pg-article__eyebrow">Bengali Wedding Traditions</p>
        <h1 className="pg-article__title">{post.title}</h1>
        <p className="pg-article__date">
          <time dateTime={post.published}>{formatDate(post.published)}</time>
        </p>
      </PageSection>

      <PageSection flushTop>
        <article className="pg-article">
          <figure className="pg-article__figure">
            <img src={v(post.image)} alt={post.imageAlt} width={1200} height={800} decoding="async" fetchPriority="high" />
          </figure>

          <p className="pg-article__lead">
            A few days before a Bengali wedding, the bride or groom is seated, served a large meal on a bell-metal plate, and fed by the people who
            raised them. This is Aiburobhat. It is one of the warmest parts of a Bengali wedding, and one of the few that is all about food.
          </p>

          <h2>What does Aiburobhat mean?</h2>
          <p>
            Aiburobhat (<span lang="bn">আইবুড়ো ভাত</span>) joins two Bengali words. <em>Aiburo</em> means unmarried, and <em>bhat</em> means rice,
            which in Bengali also stands for a full meal. So Aiburobhat is “the meal of the unmarried”: the last feast a bride or groom eats before
            married life begins.
          </p>
          <p>You will see it written in many ways: aiburobhat, aiburovat, aiburo bhat, aiburo bhaat. They all mean the same thing.</p>
          <p>Both the bride and the groom have their own Aiburobhat, each at their own home, with their own family.</p>

          <h2>How many days before the wedding is Aiburobhat held?</h2>
          <p>
            There is no single fixed day. In many families the main Aiburobhat is held a day or a few days before the wedding. Some families keep it
            on the day before, close to the Gaye Holud.
          </p>
          <p>
            It is also common for more than one Aiburobhat to happen. After the family’s own meal, an aunt, a grandmother, a neighbour or a close
            friend may invite the bride or groom for an Aiburobhat of their own in the days or weeks before the wedding. The date is usually chosen
            by the family elders, sometimes after checking the panjika.
          </p>

          <h2>The rituals of Aiburobhat</h2>
          <p>Every family does it a little differently, but these are the parts most people will recognise.</p>
          <ul>
            <li>
              <strong>The seat.</strong> The bride or groom sits on a low wooden seat (piri) or an asan, often in new or traditional clothes.
            </li>
            <li>
              <strong>Bell metal.</strong> The meal is served in kansa (bell metal): one large thala with many small bati (bowls) around it.
            </li>
            <li>
              <strong>Blessing.</strong> Elders bless the bride or groom with dhaan (paddy) and durba (grass) on the head. Women of the family may
              blow the conch and give ulu.
            </li>
            <li>
              <strong>The first bite.</strong> The mother, grandmother or another elder often feeds the first few bites by hand.
            </li>
            <li>
              <strong>The fish head.</strong> A whole fish head, usually rohu, is placed on the plate. Fish is seen as a sign of good fortune in
              Bengali homes, and the head is the best part, kept for the person being honoured.
            </li>
            <li>
              <strong>Payesh.</strong> A sweet rice payesh is almost always there, because a sweet start is a good start.
            </li>
            <li>
              <strong>Gifts.</strong> Many families give clothes, jewellery or a small gift after the meal.
            </li>
          </ul>
          <p>More than the rituals, Aiburobhat is about being looked after. For one meal, the bride or groom does nothing but eat, while the family serves.</p>

          <h2>What is on a traditional Aiburobhat menu?</h2>
          <p>
            An Aiburobhat menu is long on purpose. It moves through a full Bengali meal, from bitter to sweet, in the order Bengalis eat at a festive
            meal. A typical menu list looks like this:
          </p>
          <ol>
            <li>
              <strong>Something to drink first.</strong> A sherbet, often with gondhoraj lime.
            </li>
            <li>
              <strong>Luchi.</strong> Puffed fried bread, served with cholar dal (Bengal gram with coconut).
            </li>
            <li>
              <strong>Rice.</strong> White rice with ghee, and often a sweet yellow basanti pulao.
            </li>
            <li>
              <strong>Bhaja.</strong> Fried vegetables: potato, aubergine, pumpkin, pointed gourd (potol) and bitter gourd. Five of them together make
              pancha bhaja.
            </li>
            <li>
              <strong>Shukto and dal.</strong> Shukto is a mild, slightly bitter mixed vegetable dish that comes early in the meal. Moong dal follows.
            </li>
            <li>
              <strong>A vegetarian main.</strong> Chhanar kalia or dhokar dalna are common choices.
            </li>
            <li>
              <strong>Fish.</strong> Rohu fish head, a katla or rohu kalia, and often prawn, as chingri malai curry.
            </li>
            <li>
              <strong>Meat.</strong> Kosha mangsho, slow-cooked mutton with potato.
            </li>
            <li>
              <strong>Chutney and papad.</strong> Usually tomato and dates, or mango, to clean the taste before dessert.
            </li>
            <li>
              <strong>Dessert.</strong> Payesh, mishti doi, and sweets like rosogolla and sandesh.
            </li>
          </ol>
          <p>
            Families change the list to suit the house. Some keep it vegetarian, some add ilish or crab, and some add more sweets. But fish head,
            payesh and the many small bowls are what make a meal feel like Aiburobhat.
          </p>
          <p>
            If you are planning your own, our guide to the <Link href={pages.thali.href}>traditional Bengali thali</Link> shows the thalis served at
            the house, course by course.
          </p>

          <h2>Aiburobhat at home or at a restaurant?</h2>
          <p>
            The old way is a meal cooked at home by the family. That still happens, and it is lovely. But a meal of a dozen courses for one person,
            with the cooking, the serving and the cleaning, is a lot of work in the week before a wedding, when the family is already busy.
          </p>
          <p>So many Kolkata families now hold the Aiburobhat, or one of the extra ones, at a restaurant that serves it the traditional way. If you do that, a few things are worth asking:</p>
          <ul>
            <li>Is it served in bell metal, with the full set of courses?</li>
            <li>Is the fish head included?</li>
            <li>Is each thali for one person, and how far in advance do you need to book?</li>
            <li>Can the rest of the family eat at the same table?</li>
          </ul>

          <h2>The Rajbari Aiburobhat thali at BARO KUTHI RAJ BARI</h2>
          <p>
            At {site.name} in Belgachia, North Kolkata, the Rajbari Aiburobhat thali has {courseCount} courses for one guest: {courseList}.
          </p>
          <p>It is served in bell-metal plates and bowls, with flowers on the table and a greeting card with the bride’s or groom’s name.</p>
          <ul>
            <li>
              <strong>Price:</strong> {price} per person, plus GST. Each thali is for one guest and cannot be shared.
            </li>
            <li>
              <strong>When:</strong> {hours}, every day.
            </li>
            <li>
              <strong>Booking:</strong> at least one day in advance, by phone or WhatsApp on {site.phone.display}.
            </li>
            <li>
              <strong>Family at the table:</strong> others can order from the full Bengali menu.
            </li>
          </ul>
          <div className="pg-article__actions">
            <Button variant="primary" href={pages.aiburobhat.href}>
              See the Aiburobhat Thali
            </Button>
            <TextLink href={pages.visit.href}>How to reach the house</TextLink>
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
