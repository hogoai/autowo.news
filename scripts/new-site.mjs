// Start a new WO Industry Media site from a preset:
//   npm run new-site -- auto      (or: solar, ai)
// Copies src/presets/<preset>.ts into src/site.config.ts, so the new site's settings live in one
// file you can edit freely. Presets stay untouched as references.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const preset = process.argv[2];
const presets = readdirSync('src/presets').filter((f) => f.endsWith('.ts')).map((f) => f.replace(/\.ts$/, ''));
if (!preset || !presets.includes(preset)) {
  console.error(`Usage: npm run new-site -- <preset>\nPresets: ${presets.join(', ')}`);
  process.exit(1);
}
const src = readFileSync(`src/presets/${preset}.ts`, 'utf8').replace("from '../config/types'", "from './config/types'");
const target = 'src/site.config.ts';
if (existsSync(target) && !readFileSync(target, 'utf8').includes("export { default } from './presets/") && !process.argv.includes('--force')) {
  console.error(`${target} has already been edited. Add --force to overwrite it.`);
  process.exit(1);
}
writeFileSync(target, `// Active site configuration (created from src/presets/${preset}.ts). Edit freely.\n${src}`);
const domain = /domain: '([^']+)'/.exec(src)?.[1];
if (domain) writeFileSync('public/CNAME', `${domain}\n`);
console.log(`site.config.ts now uses the "${preset}" preset${domain ? ` (domain ${domain}, written to public/CNAME)` : ''}.
Next:
  1. Edit src/site.config.ts: name, domain, e-mail, github.repo, colours — search for TODO.
  2. npm run dev   → check the site at http://localhost:4321
  3. Add articles to src/content/news/ and directory entries to src/content/tools/ (see docs/).`);
