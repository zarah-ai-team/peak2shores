// Writes src/components/experiences/kit/ratios.ts: the width-over-height of every picture file the kit's
// frames, the journey add-on, the journeys' Signature Experiences and their overviews show (the ways'
// data, the homepage's `ways` cards, the journeys in the making (`horizon`), the journey cards, the
// add-on, Signature and overview photographs by media key), read with sharp, EXIF orientation applied as
// the browser and the image optimizer apply it.
//
// Run it whenever a photograph changes on an experience page, a homepage way card, a journey card, the
// add-on, a Signature Experience or a journey's overview (a missing photograph counts as 3:2, so its
// picture may be fetched too small or too large):
//   node scripts/image-ratios.mjs           rewrites the table
//   node scripts/image-ratios.mjs --check   says whether the table is up to date
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flag = process.argv[2];
const require = createRequire(path.join(repo, 'package.json'));
const sharp = require('sharp');
const read = (p) => fs.readFileSync(path.join(repo, p), 'utf8');
const block = (text, name) => {
  const a = text.indexOf(`export const ${name}`);
  if (a < 0) throw new Error('no export ' + name);
  const b = text.indexOf('\nexport ', a + 10);
  return text.slice(a, b < 0 ? undefined : b);
};
const srcs = new Set();
const grab = (text) => {
  // The site's photographs and the Journey Book's (/journey-book/img/, some journeys to come).
  for (const m of text.matchAll(
    /['"`](\/(?:images|journey-book)\/[^'"`\s]+?\.(?:jpe?g|png|webp))['"`]/gi,
  ))
    srcs.add(m[1]);
};
for (const f of fs.readdirSync(path.join(repo, 'src/lib/data/ways')))
  grab(read('src/lib/data/ways/' + f));
grab(block(read('src/lib/data/home.ts'), 'ways'));
grab(block(read('src/lib/data/copy.ts'), 'horizon'));
// The photograph of the last tile after them, "Have another destination in mind?".
grab(read('src/components/journeys/UpcomingJourneys.tsx'));
// The four pillars on /experiences: the large photograph of each (their experiences' are the journeys', below).
// (`experiences:` so as not to take `experiencesIntro`, which comes first.)
grab(block(read('src/lib/data/copy.ts'), 'experiences:'));
// The photographs of that page's own: beside its introduction and behind its last words.
grab(read('src/app/experiences/page.tsx'));
const media =
  read('src/lib/media.ts') +
  (fs.existsSync(path.join(repo, 'src/lib/media.generated.ts'))
    ? read('src/lib/media.generated.ts')
    : '');
const srcOfKey = (key) => {
  const re = new RegExp(
    `['"]?${key.replace(/[-]/g, '\\-')}['"]?\\s*:\\s*\\{[^}]*?src:\\s*'([^']+)'`,
    's',
  );
  const m = media.match(re);
  return m ? m[1] : null;
};
// The media keys in the list that opens at `marker`, the first after `from` (none when `from` is -1).
const keysAt = (t, from, marker) => {
  const a = from < 0 ? -1 : t.indexOf(marker, from);
  if (a < 0) return [];
  const start = t.indexOf('[', a);
  let i = start;
  for (let depth = 0; i < t.length; i++) {
    if (t[i] === '[') depth++;
    else if (t[i] === ']' && --depth === 0) break;
  }
  return [...t.slice(start, i).matchAll(/media:\s*'([^']+)'/g)].map((m) => m[1]);
};
/** The media keys of a plain list, `introPhotos: ['a', 'b']`; a constant in it is left out. */
const listAt = (t, marker) => {
  const a = t.indexOf(marker);
  if (a < 0) return [];
  return [...t.slice(a, t.indexOf(']', a)).matchAll(/'([^']+)'/g)].map((m) => m[1]);
};
const unresolved = [];
for (const j of fs.readdirSync(path.join(repo, 'src/lib/journeyData'))) {
  const card = path.join('src/lib/journeyData', j, 'card.ts');
  if (fs.existsSync(path.join(repo, card))) grab(read(card));
  const jp = path.join(repo, 'src/lib/journeyData', j, 'journey.ts');
  if (!fs.existsSync(jp)) continue;
  const t = fs.readFileSync(jp, 'utf8');
  // The add-on's photographs, the Signature Experiences' (journeys/JourneySignature.tsx) and the
  // overview's (journeys/JyIntro.tsx).
  for (const key of [
    ...keysAt(t, t.indexOf('addOn: {'), 'photos: ['),
    ...keysAt(t, t.indexOf('signature: {'), 'items: ['),
    ...listAt(t, 'introPhotos: ['),
  ]) {
    const s = srcOfKey(key);
    if (s) srcs.add(s);
    else unresolved.push(key);
  }
}
const rows = [];
const missing = [];
for (const s of [...srcs].sort()) {
  const file = path.join(repo, 'public', s);
  if (!fs.existsSync(file)) {
    missing.push(s);
    continue;
  }
  const m = await sharp(file).metadata();
  const turned = (m.orientation ?? 1) >= 5;
  const [w, h] = turned ? [m.height, m.width] : [m.width, m.height];
  rows.push([s, Math.round((w / h) * 1000) / 1000]);
}
const head = `/**
 * The shape of each photograph file that the kit's frames, the journey add-on, the journeys'
 * Signature Experiences and overviews, and the Experiences page show: its width over its height,
 * read from the file (turned as its camera tag says, as the browser and the
 * image optimizer turn it). \`sizes.ts\` reads it to ask for a file as wide as
 * the photograph is drawn.
 *
 * A photograph missing here counts as 3:2. When a way's page, a homepage way
 * card, a journey card, a journey to come, the add-on, a Signature Experience, a journey's overview
 * or the Experiences page takes a new photograph, run \`node scripts/image-ratios.mjs\` (it rewrites this file;
 * \`--check\` only compares), or add its line by hand: the file's width
 * divided by its height, to three decimals.
 */
export const FILE_RATIO: Readonly<Record<string, number>> = {
`;
const body = rows.map(([s, r]) => `  '${s}': ${r},`).join('\n');
const out = (head + body + '\n};\n').replace(/\n/g, '\r\n');
const target = path.join(repo, 'src/components/experiences/kit/ratios.ts');
if (flag === '--check') {
  const now = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
  console.log(now === out ? 'ratios.ts up to date' : 'ratios.ts DIFFERS');
} else {
  fs.writeFileSync(target, out);
  console.log('wrote', rows.length, 'rows');
}
console.log('missing', missing, 'unresolved', unresolved);
