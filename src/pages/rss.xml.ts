import type { APIRoute } from 'astro';
import { SITE } from '@data/site';
import { getPublishedPosts, postPath } from '@lib/content';
import { getPosts } from '@lib/sanity';
import { absoluteUrl } from '@lib/seo';

/**
 * /rss.xml - RSS 2.0 feed of blog posts (Sanity) and resource guides.
 * Generated on request so new posts reach feed readers and search engines
 * as soon as they are published.
 */
export const prerender = false;

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

interface FeedItem {
  title: string;
  url: string;
  description: string;
  category?: string;
  date: Date;
}

export const GET: APIRoute = async () => {
  const items: FeedItem[] = [];

  try {
    for (const post of await getPosts()) {
      items.push({
        title: post.title,
        url: absoluteUrl(`/blog/${post.slug}/`),
        description: post.seoDescription || post.excerpt || '',
        category: post.category,
        date: new Date(post.publishedAt),
      });
    }
  } catch (err) {
    console.error('[rss] Sanity fetch failed', err);
  }

  for (const post of await getPublishedPosts()) {
    items.push({
      title: post.data.title,
      url: absoluteUrl(postPath(post)),
      description: post.data.description,
      category: post.data.category,
      date: post.data.publishedAt,
    });
  }

  items.sort((a, b) => b.date.getTime() - a.date.getTime());

  const xmlItems = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <description>${escapeXml(item.description)}</description>${
        item.category ? `\n      <category>${escapeXml(item.category)}</category>` : ''
      }
      <pubDate>${item.date.toUTCString()}</pubDate>
    </item>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.legalName)} - Blog &amp; Guides</title>
    <link>${SITE.url}/blog/</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>en-pk</language>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${xmlItems}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
    },
  });
};
