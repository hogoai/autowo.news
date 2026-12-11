// Bing IndexNow key file (served as /<key>.txt). Only built when site.config has indexNowKey.
import type { APIRoute, GetStaticPaths } from 'astro';
import { CONFIG } from '../consts';

export const getStaticPaths: GetStaticPaths = () => (CONFIG.indexNowKey ? [{ params: { key: CONFIG.indexNowKey } }] : []);
export const GET: APIRoute = ({ params }) => new Response(String(params.key), { headers: { 'Content-Type': 'text/plain' } });
