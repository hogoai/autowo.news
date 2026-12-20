import { existsSync } from 'node:fs';
import path from 'node:path';

// Social networks and search engines do not show SVG previews. For an SVG cover
// (/images/news/x.svg) this returns the JPG of the same name if there is one,
// otherwise undefined, so the page uses the default share image.
export function shareImage(image: string | undefined): string | undefined {
  if (!image || !/\.svg$/i.test(image)) return image;
  const jpg = image.replace(/\.svg$/i, '.jpg');
  return existsSync(path.join(process.cwd(), 'public', jpg)) ? jpg : undefined;
}
