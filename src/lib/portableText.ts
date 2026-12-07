import { toHTML } from '@portabletext/to-html';

/**
 * Renders Sanity Portable Text to HTML and extracts a table of contents
 * from Heading 2/3 blocks. Heading ids are derived from their text, so the
 * TOC anchors always match the rendered markup.
 */

export interface TocEntry {
  id: string;
  text: string;
  depth: 2 | 3;
}

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Concatenate the plain text of a Portable Text block's spans. */
function blockText(block: any): string {
  return (block?.children ?? [])
    .map((child: any) => child?.text ?? '')
    .join('')
    .trim();
}

export function extractToc(body: unknown): TocEntry[] {
  if (!Array.isArray(body)) return [];
  const toc: TocEntry[] = [];
  for (const block of body as any[]) {
    if (block?._type !== 'block') continue;
    if (block.style === 'h2' || block.style === 'h3') {
      const text = blockText(block);
      if (!text) continue;
      toc.push({ id: headingId(text), text, depth: block.style === 'h2' ? 2 : 3 });
    }
  }
  return toc;
}

const escape = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function renderTable(value: any): string {
  const rows: { cells?: string[] }[] = value?.rows ?? [];
  if (!rows.length) return '';
  const caption = value?.caption ? `<caption>${escape(value.caption)}</caption>` : '';
  // Pad every row to the widest one so the grid never has holes.
  const cols = Math.max(...rows.map((r) => r.cells?.length ?? 0));
  const hasHeader = value?.hasHeader !== false;
  const [head, ...rest] = hasHeader ? rows : [undefined, ...rows];
  const toCells = (row: { cells?: string[] } | undefined, tag: string) =>
    Array.from({ length: cols }, (_, i) => `<${tag}>${escape(row?.cells?.[i] ?? '')}</${tag}>`).join('');
  const headHtml = hasHeader ? `<thead><tr>${toCells(head, 'th')}</tr></thead>` : '';
  const bodyHtml = `<tbody>${rest
    .map((row) => `<tr>${toCells(row, 'td')}</tr>`)
    .join('')}</tbody>`;
  const label = escape(value?.caption || 'Data table');
  // Wrapper scrolls horizontally on phones instead of breaking the layout.
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${label}"><table>${caption}${headHtml}${bodyHtml}</table></div>`;
}

/** Hostnames that count as this site: links to them are internal. */
const SITE_HOSTS = new Set(['ptcapakistan.pk', 'www.ptcapakistan.pk']);

/**
 * Editors often paste full URLs (https://ptcapakistan.pk/courses/...). Those
 * are internal links: render them as site-relative paths that open in the same
 * tab, so readers stay on the site and search engines see internal linking.
 */
export function resolveLink(raw: unknown): { href: string; internal: boolean } {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) return { href: '#', internal: true };
  if (/^(mailto:|tel:)/i.test(value)) return { href: value, internal: false };
  if (value.startsWith('#') || (value.startsWith('/') && !value.startsWith('//'))) {
    return { href: value, internal: true };
  }
  try {
    const url = new URL(value.startsWith('//') ? `https:${value}` : value);
    if (SITE_HOSTS.has(url.hostname.toLowerCase())) {
      return { href: `${url.pathname}${url.search}${url.hash}` || '/', internal: true };
    }
    return { href: url.toString(), internal: false };
  } catch {
    if (/^www\./i.test(value)) return resolveLink(`https://${value}`);
    // Bare paths such as "courses/abc" are site paths.
    return { href: `/${value.replace(/^\/+/, '')}`, internal: true };
  }
}

export function renderBody(body: unknown): string {
  if (!Array.isArray(body)) return '';
  return toHTML(body as any, {
    components: {
      block: {
        h2: ({ value, children }) => `<h2 id="${escape(headingId(blockText(value)))}">${children}</h2>`,
        h3: ({ value, children }) => `<h3 id="${escape(headingId(blockText(value)))}">${children}</h3>`,
        h4: ({ children }) => `<h4>${children}</h4>`,
        blockquote: ({ children }) => `<blockquote>${children}</blockquote>`,
        normal: ({ children }) => `<p>${children}</p>`,
      },
      marks: {
        link: ({ children, value }) => {
          const { href, internal } = resolveLink(value?.href);
          if (internal) {
            return `<a class="link-internal" href="${escape(href)}">${children}</a>`;
          }
          return `<a class="link-external" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${children}<span class="sr-only"> (opens in a new tab)</span></a>`;
        },
      },
      types: {
        image: ({ value }) => {
          const src = value?.url;
          if (!src) return '';
          const alt = value?.alt ?? '';
          const img = `<img src="${escape(src)}?w=1200&auto=format" alt="${escape(alt)}" loading="lazy" decoding="async" />`;
          return value?.caption
            ? `<figure>${img}<figcaption>${escape(value.caption)}</figcaption></figure>`
            : `<figure>${img}</figure>`;
        },
        tableBlock: ({ value }) => renderTable(value),
      },
    },
  });
}
