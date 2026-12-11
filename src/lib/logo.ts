import { existsSync } from 'node:fs';
import path from 'node:path';

// Resolves a company logo at build time. Press-kit files in public/logos/ win over
// logos downloaded automatically by scripts/fetch-logos.mjs into public/logos/auto/.

export const domainOf = (url: string | undefined) => {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return undefined;
  }
};

export function logoFor(domain: string | undefined, explicit?: string): string | undefined {
  if (explicit) return explicit;
  if (!domain) return undefined;
  const pub = path.join(process.cwd(), 'public');
  for (const rel of [`logos/${domain}.svg`, `logos/${domain}.png`, `logos/auto/${domain}.png`]) {
    if (existsSync(path.join(pub, rel))) return `/${rel}`;
  }
  return undefined;
}
