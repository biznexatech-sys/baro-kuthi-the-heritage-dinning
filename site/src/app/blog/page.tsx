import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/content';
import { breadcrumbJsonLd, jsonLdScript, pageMetadata } from '@/lib/seo';
import { pages } from '@/lib/links';
import { v } from '@/lib/asset';
import { blogPath, blogPosts, formatDate } from '@/lib/blog';
import { PageSection } from '@/components/page/PageSection';
import { Reservation } from '@/components/page/Reservation';

const title = 'Journal: Bengali Food and Traditions | Baro Kuthi';
const base = pageMetadata({
  description: 'Notes from the Rajbari kitchen in Belgachia, North Kolkata: Bengali food, festive meals and the customs that go with them.',
  path: pages.blog.href,
});
export const metadata: Metadata = { ...base, title: { absolute: title }, openGraph: { ...base.openGraph, title } };

const listJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `${site.shortName} Journal`,
  url: new URL(pages.blog.href, site.url).toString(),
  blogPost: blogPosts.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: new URL(blogPath(p), site.url).toString(),
    datePublished: p.published,
  })),
};

/** The Journal: a list of articles, newest first. */
export default function BlogPage() {
  return (
    <div className="pg-page">
      <PageSection className="pg-article-head">
        <p className="pg-article__eyebrow">The Journal</p>
        <h1 className="pg-article__title">Bengali Food and Traditions</h1>
        <p className="pg-article__lead pg-article__lead--centre">Notes from the Rajbari kitchen in Belgachia, North Kolkata: Bengali meals and the customs that go with them.</p>
      </PageSection>

      <PageSection flushTop>
        <ul className="pg-blog-list">
          {blogPosts.map((p) => (
            <li key={p.slug} className="pg-blog-card">
              <Link href={blogPath(p)} className="pg-blog-card__link">
                <img src={v(p.image)} alt={p.imageAlt} width={1200} height={800} loading="lazy" decoding="async" />
                <span className="pg-blog-card__body">
                  <time className="pg-article__date" dateTime={p.published}>
                    {formatDate(p.published)}
                  </time>
                  <span className="pg-blog-card__title">{p.title}</span>
                  <span className="pg-blog-card__excerpt">{p.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </PageSection>

      <Reservation />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(listJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(pages.blog))} />
    </div>
  );
}
