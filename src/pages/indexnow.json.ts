// Read by the IndexNow step in .github/workflows/deploy.yml after each deploy
import type { APIRoute } from 'astro';
import { CONFIG, SITE } from '../consts';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      CONFIG.indexNowKey ? { host: CONFIG.domain, key: CONFIG.indexNowKey, keyLocation: `${SITE.url}/${CONFIG.indexNowKey}.txt` } : {},
    ),
    { headers: { 'Content-Type': 'application/json' } },
  );
