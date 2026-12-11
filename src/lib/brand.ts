// Brand images generated from site.config at build time: favicon, square logo, default share image.
// No image files to swap per site — change the colours or names in site.config and rebuild.
import site from '../site.config';

const T = site.theme;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
export const mark = site.logo.mark ?? site.logo.text.slice(0, 2);

export const faviconSvg = (size = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${T.brand}"/><text x="32" y="42" font-family="${FONT}" font-size="${mark.length > 2 ? 22 : 28}" font-weight="700" text-anchor="middle" fill="${T.accent}">${esc(mark)}</text></svg>`;

export const ogSvg = () => {
  const regions = site.regions.filter((r) => !r.global);
  const dots = regions
    .map((r, i) => `<circle cx="${96 + i * 34}" cy="520" r="11" fill="${r.coverColor ?? r.color}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T.heroFrom}"/><stop offset="1" stop-color="${T.heroTo}"/></linearGradient>
<radialGradient id="glow" cx="960" cy="120" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${T.accent}" stop-opacity=".32"/><stop offset="1" stop-color="${T.accent}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/><rect width="1200" height="630" fill="url(#glow)"/>
<circle cx="102" cy="128" r="14" fill="${T.accent}"/>
<text x="132" y="141" font-family="${FONT}" font-size="40" font-weight="800" fill="#fff">${esc(site.logo.text)}<tspan fill="${T.accent}">${esc(site.logo.suffix)}</tspan></text>
<text x="88" y="330" font-family="${FONT}" font-size="76" font-weight="800" fill="#fff">${esc(site.home.title)}</text>
<text x="88" y="420" font-family="${FONT}" font-size="76" font-weight="800" fill="${T.accent}">${esc(site.home.titleEm)}</text>
${dots}<text x="${96 + regions.length * 34 + 8}" y="530" font-family="${FONT}" font-size="28" font-weight="600" fill="#fff" fill-opacity=".8">${esc(regions.map((r) => r.name).join(' · '))}</text>
</svg>`;
};
