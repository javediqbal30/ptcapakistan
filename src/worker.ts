import type { SSRManifest } from 'astro';
import { App } from 'astro/app';
import { handle } from '@astrojs/cloudflare/handler';

/**
 * Custom Cloudflare Worker entry (see `workerEntryPoint` in astro.config.mjs).
 *
 * Sanity Studio is built into dist/studio/ as a single-page app. Its real
 * files (/studio/, /studio/static/*.js ...) are served straight from the asset
 * layer and never reach this Worker. Deep links such as
 * /studio/structure/post;abc123 have no matching file, so they land here and
 * we answer with the Studio's index.html, letting its client router take over.
 *
 * This must happen before Astro: Astro's trailingSlash "always" rule would
 * otherwise redirect or 404 those Studio URLs. (A `_redirects` rewrite can't be
 * used — Cloudflare rejects `/studio/* /studio/index.html 200` as a loop.)
 */
export function createExports(manifest: SSRManifest) {
  const app = new App(manifest);

  const fetch = async (request: Request, env: any, context: any) => {
    const url = new URL(request.url);
    if (
      (request.method === 'GET' || request.method === 'HEAD') &&
      (url.pathname === '/studio' || url.pathname.startsWith('/studio/')) &&
      env?.ASSETS
    ) {
      const res = await env.ASSETS.fetch(new Request(new URL('/studio/', url), request));
      // Return the Studio shell with a 200 even for client-side routes.
      return new Response(res.body, { status: 200, headers: res.headers });
    }
    return handle(manifest, app, request as any, env, context);
  };

  return { default: { fetch } };
}
