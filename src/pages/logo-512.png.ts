// Square logo for schema.org (publisher logo) and app icons
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { faviconSvg } from '../lib/brand';

export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(faviconSvg(512))).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
