// Default social share image (1200×630) for pages without their own picture
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { ogSvg } from '../lib/brand';

export const GET: APIRoute = async () => {
  const jpg = await sharp(Buffer.from(ogSvg())).jpeg({ quality: 88 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
