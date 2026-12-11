// Downloads company logos at build time and stores them in public/logos/auto/,
// so the site serves them itself (no visitor data goes to third-party logo services).
//
// Order of sources for each domain:
//   1. Manual file from the company's press kit: public/logos/<domain>.svg|.png  (always wins, never overwritten)
//   2. The company's own app icon: https://<domain>/apple-touch-icon.png
//   3. Google's favicon services for the domain (up to 256 px)
// Only PNGs at least 48 px wide are accepted; otherwise the site shows a monogram tile.
// Network errors never fail the build.

import { readdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'public', 'logos', 'auto');
const MANUAL = path.join(ROOT, 'public', 'logos');

const domainOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

async function collectDomains() {
  const domains = new Set();
  for (const dir of ['tools', 'news']) {
    const folder = path.join(ROOT, 'src', 'content', dir);
    for (const file of await readdir(folder)) {
      if (!file.endsWith('.md')) continue;
      const fm = (await readFile(path.join(folder, file), 'utf8')).split('---')[1] ?? '';
      const explicit = fm.match(/^logoDomain:\s*["']?([^"'\s]+)/m)?.[1];
      const website = fm.match(/^website:\s*["']?([^"'\s]+)/m)?.[1];
      const d = explicit ?? (website ? domainOf(website) : null);
      if (d) domains.add(d);
    }
  }
  return [...domains];
}

const exists = (p) => access(p).then(() => true, () => false);

function pngWidth(buf) {
  const sig = [0x89, 0x50, 0x4e, 0x47];
  if (buf.length < 24 || !sig.every((b, i) => buf[i] === b)) return 0;
  return buf.readUInt32BE(16);
}

async function tryFetch(url) {
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'WO Industry Media logo fetcher' } });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return pngWidth(buf) >= 48 ? buf : null;
  } catch {
    return null;
  }
}

const domains = await collectDomains();
let ok = 0;
for (const d of domains) {
  if ((await exists(path.join(MANUAL, `${d}.svg`))) || (await exists(path.join(MANUAL, `${d}.png`)))) { ok++; continue; }
  const target = path.join(OUT, `${d}.png`);
  const site = encodeURIComponent(`https://${d}`);
  const buf =
    (await tryFetch(`https://${d}/apple-touch-icon.png`)) ??
    (d.split('.').length === 2 ? await tryFetch(`https://www.${d}/apple-touch-icon.png`) : null) ??
    (await tryFetch(`https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${site}&size=256`)) ??
    (await tryFetch(`https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=256`));
  if (buf) {
    await writeFile(target, buf);
    ok++;
    console.log(`logo ✓ ${d}`);
  } else {
    console.log(`logo – ${d} (monogram fallback)`);
  }
}
console.log(`Logos: ${ok}/${domains.length} available`);
