import { createClient } from '@sanity/client';

/**
 * Sanity read client.
 *
 * Blog pages are rendered on request in the Cloudflare Worker (not at build
 * time), so a post published in /studio/ is live on the site within seconds.
 * `useCdn: true` reads from Sanity's API CDN, which is fast and is purged by
 * Sanity automatically when content is published.
 *
 * The read token is only required when the dataset is private.
 */
const env = (key: string): string | undefined =>
  (import.meta.env as Record<string, string | undefined>)[key] ??
  (typeof process !== 'undefined' ? process.env?.[key] : undefined);

export const sanity = createClient({
  projectId: env('PUBLIC_SANITY_PROJECT_ID') || 'iqvmrid9',
  dataset: env('PUBLIC_SANITY_DATASET') || 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
  token: env('SANITY_READ_TOKEN') || undefined,
});

export interface BlogPostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  category?: string;
  categorySlug?: string;
  authorName?: string;
  authorRole?: string;
  authorImage?: string;
  imageUrl?: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Estimated minutes to read, from the body's word count (~200 wpm). */
  readingTime?: number;
}

export interface BlogPost extends BlogPostSummary {
  body?: unknown[];
}

const PUBLISHED = `_type == "post" && defined(slug.current) && draft != true && !(_id in path("drafts.**"))`;

const summaryFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  updatedAt,
  seoTitle,
  seoDescription,
  "category": category->name,
  "categorySlug": category->slug.current,
  "authorName": author->name,
  "authorRole": author->role,
  "authorImage": author->photo.asset->url,
  "imageUrl": mainImage.asset->url,
  "imageAlt": mainImage.alt,
  "readingTime": round(length(pt::text(body)) / 5 / 200)
`;

/** All published posts, newest first. Pass `limit` for the latest N. */
export async function getPosts(limit?: number): Promise<BlogPostSummary[]> {
  const range = limit ? `[0...${Math.max(1, Math.floor(limit))}]` : '';
  return sanity.fetch(`*[${PUBLISHED}] | order(publishedAt desc) ${range} { ${summaryFields} }`);
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  return sanity.fetch(
    `*[${PUBLISHED} && slug.current == $slug][0] {
      ${summaryFields},
      body[]{
        ...,
        _type == "image" => { "url": asset->url, alt, caption }
      }
    }`,
    { slug },
  );
}

/** Up to `limit` other posts, same category first, then the most recent. */
export async function getRelatedPosts(
  post: Pick<BlogPostSummary, '_id' | 'categorySlug'>,
  limit = 3,
): Promise<BlogPostSummary[]> {
  return sanity.fetch(
    `*[${PUBLISHED} && _id != $id]
      | order(select(category->slug.current == $cat => 1, 0) desc, publishedAt desc)
      [0...${limit}] { ${summaryFields} }`,
    { id: post._id, cat: post.categorySlug ?? '' },
  );
}

/** Sanity image URL with resizing/format params. */
export function sanityImage(url: string | undefined, width: number, height?: number): string {
  if (!url) return '';
  const params = new URLSearchParams({ w: String(width), auto: 'format', q: '80' });
  if (height) {
    params.set('h', String(height));
    params.set('fit', 'crop');
  }
  return `${url}?${params}`;
}

export const MIN_READ = (post: Pick<BlogPostSummary, 'readingTime'>) =>
  `${Math.max(1, post.readingTime ?? 1)} min read`;
