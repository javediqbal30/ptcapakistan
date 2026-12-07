/**
 * QA audit for the location landing pages. Run after `npm run build:site`:
 *
 *   node scripts/audit-city-pages.mjs
 *
 * Checks every built /taxation-institute-in-* page and the directory against
 * the SEO rules, verifies the city registry covers the full national list,
 * and writes docs/seo/city-seo-inventory.{csv,json}. Exits 1 on any failure.
 */
import fs from 'node:fs';
import path from 'node:path';
import { CITIES, PROVINCES } from '../src/data/cities.ts';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://ptcapakistan.pk';
const TITLE_MAX = 55;
const DESC_MAX = 150;

/** The national list exactly as supplied in the brief. */
const MASTER = {
  punjab: 'Lahore, Faisalabad, Rawalpindi, Gujranwala, Multan, Sargodha, Sialkot, Bahawalpur, Jhang, Sheikhupura, Gujrat, Sahiwal, Okara, Rahim Yar Khan, Kasur, Dera Ghazi Khan, Wah, Burewala, Hafizabad, Chiniot, Jhelum, Kamoke, Khanewal, Sadiqabad, Muridke, Khanpur, Bahawalnagar, Muzaffargarh, Mandi Bahauddin, Daska, Pakpattan, Chakwal, Gojra, Vehari, Ahmadpur East, Chishtian, Samundri, Ferozewala, Attock, Jaranwala, Hasilpur, Kamalia, Kot Abdul Malik, Arifwala, Jampur, Jatoi, Wazirabad, Layyah, Shujabad, Haroonabad, Jalalpur Jattan, Lodhran, Kot Addu, Mian Channu, Khushab, Rajanpur, Taxila, Bhakkar, Narowal, Mianwali, Shakargarh, Mailsi, Alipur, Toba Tek Singh, Dipalpur, Haveli Lakha, Lala Musa, Sambrial, Bhalwal, Taunsa, Phool Nagar, Pattoki, Jauharabad, Chichawatni, Farooqabad, Sangla Hill, Gujar Khan, Kharian, Pasrur, Kot Radha Kishan, Renala Khurd, Gujranwala Cantonment, Ludhewala Waraich',
  sindh: 'Karachi, Hyderabad, Sukkur, Larkana, Nawabshah, Mirpur Khas, Jacobabad, Shikarpur, Khairpur, Dadu, Tando Adam, Tando Allahyar, Bolhari, Umerkot, Moro, Shahdadkot, Ghotki, Badin, Tando Muhammad Khan, Shahdadpur, Kambar, Kotri',
  kp: 'Peshawar, Mardan, Mingora, Kohat, Abbottabad, Dera Ismail Khan, Swabi, Mansehra, Kabal, Nowshera, Charsadda, Barikot, Shabqadar',
  balochistan: 'Quetta, Turbat, Khuzdar, Hub, Panjgur, Chaman, Pishin, Dera Murad Jamali, Gwadar, Sibi, Zhob, Loralai, Kalat, Mastung, Nushki, Dalbandin, Lasbela, Ziarat, Kharan, Awaran, Pasni, Ormara',
  islamabad: 'Islamabad',
  gb: 'Gilgit, Skardu, Hunza, Aliabad, Nagar, Chilas, Astore, Gahkuch, Khaplu, Shigar, Danyor, Karimabad',
  ajk: 'Muzaffarabad, Mirpur, Rawalakot, Kotli, Bagh, Bhimber, Palandri, Hattian Bala, Athmuqam, Dhirkot, Hajira, Forward Kahuta, Sehnsa, Dadyal, Chakswari',
};

const failures = [];
const warnings = [];
const fail = (m) => failures.push(m);
const warn = (m) => warnings.push(m);

// --- 1. Registry coverage ------------------------------------------------
const masterList = Object.entries(MASTER).flatMap(([province, list]) =>
  list.split(',').map((n) => ({ name: n.trim(), province })),
);
const registryByName = new Map(CITIES.map((c) => [`${c.province}:${c.name}`, c]));
for (const m of masterList) {
  if (!registryByName.has(`${m.province}:${m.name}`)) fail(`Registry missing ${m.name} (${m.province})`);
}
const masterKeys = new Set(masterList.map((m) => `${m.province}:${m.name}`));
for (const c of CITIES) if (!masterKeys.has(`${c.province}:${c.name}`)) warn(`Registry has extra city ${c.name}`);

// --- 2. Page checks ------------------------------------------------------
const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);
const attr = (html, re) => (html.match(re) || [])[1]?.replace(/&amp;/g, '&').replace(/&#39;/g, "'") ?? '';
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

const linkExists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return true;
  if (/^\/(api|blog|studio|_server-islands)\b/.test(clean) || /\.(xml|txt)$/.test(clean)) return true;
  const p = path.join(DIST, clean);
  return fs.existsSync(path.join(p, 'index.html')) || (fs.existsSync(p) && fs.statSync(p).isFile());
};

const mainText = (html) =>
  decode(
    (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0]
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const shingles = (text, cityNames) => {
  let t = text;
  for (const n of cityNames) t = t.split(n.toLowerCase()).join('§');
  const words = t.split(' ');
  const set = new Set();
  for (let i = 0; i + 5 <= words.length; i++) set.add(words.slice(i, i + 5).join(' '));
  return set;
};

const pageDirs = fs.existsSync(DIST)
  ? fs.readdirSync(DIST).filter((d) => d.startsWith('taxation-institute-in-'))
  : [];
if (!pageDirs.length) fail('No built city pages found - run `npm run build:site` first');

const rows = [];
const texts = [];
const published = new Set();

for (const dir of pageDirs.sort()) {
  const slug = dir.replace('taxation-institute-in-', '');
  const city = CITIES.find((c) => c.slug === slug);
  const url = `/${dir}/`;
  const html = read(path.join(DIST, dir, 'index.html'));
  if (!html) { fail(`${url}: missing index.html`); continue; }
  if (!city) { fail(`${url}: not in registry`); continue; }
  published.add(slug);

  const title = decode(attr(html, /<title>([^<]*)<\/title>/));
  const desc = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/);
  const ogTitle = attr(html, /<meta property="og:title" content="([^"]*)"/);
  const ogDesc = attr(html, /<meta property="og:description" content="([^"]*)"/);
  const h1s = html.match(/<h1[\s>]/g) || [];

  if (title.length > TITLE_MAX) fail(`${url}: title ${title.length} chars`);
  if (title.length < 30) warn(`${url}: short title (${title.length})`);
  if (desc.length > DESC_MAX) fail(`${url}: description ${desc.length} chars`);
  if (desc.length < 110) warn(`${url}: short description (${desc.length})`);
  if (h1s.length !== 1) fail(`${url}: ${h1s.length} H1 tags`);
  if (canonical !== `${SITE}${url}`) fail(`${url}: canonical ${canonical}`);
  if (!robots.startsWith('index')) fail(`${url}: not indexable (${robots})`);
  if (!ogTitle || !ogDesc) fail(`${url}: missing Open Graph tags`);
  if (!html.toLowerCase().includes(city.name.toLowerCase())) fail(`${url}: city name missing`);

  // Schema: parse JSON-LD, require expected types, forbid fake signals.
  let types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const nodes = data['@graph'] ?? [data];
      for (const n of nodes) types.push(...[].concat(n['@type']));
      if (/aggregateRating|"review"/i.test(m[1])) fail(`${url}: schema contains ratings/reviews`);
    } catch (e) {
      fail(`${url}: invalid JSON-LD (${e.message})`);
    }
  }
  for (const t of ['WebPage', 'BreadcrumbList', 'FAQPage', 'Course', 'EducationalOrganization']) {
    if (!types.includes(t)) fail(`${url}: schema missing ${t}`);
  }
  if (slug !== 'karachi' && new RegExp(`"addressLocality":"${city.name}"`).test(html))
    fail(`${url}: schema claims an address in ${city.name}`);

  // Internal links.
  let broken = 0;
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (!linkExists(decode(m[1]))) { broken++; fail(`${url}: broken link ${m[1]}`); }
  }
  // Anti-claims (no branch outside Karachi).
  const text = mainText(html);
  if (slug !== 'karachi' && /our (campus|branch|office) in /.test(text.replace('campus in karachi', '')))
    warn(`${url}: possible local campus wording`);

  texts.push({ url, set: shingles(text, CITIES.map((c) => c.name)) });
  rows.push({
    city: city.name,
    province: PROVINCES[city.province].name,
    url: `${SITE}${url}`,
    primaryKeyword: `taxation institute in ${city.name.toLowerCase()}`,
    seoTitle: title,
    titleLength: title.length,
    metaDescription: desc,
    descriptionLength: desc.length,
    status: 'Published',
    canonical,
    brokenLinks: broken,
  });
}

// --- 3. Duplicate-content check -----------------------------------------
let maxSim = { a: '', b: '', sim: 0 };
for (let i = 0; i < texts.length; i++) {
  for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i].set;
    const b = texts[j].set;
    let inter = 0;
    for (const s of a) if (b.has(s)) inter++;
    const sim = inter / (a.size + b.size - inter);
    if (sim > maxSim.sim) maxSim = { a: texts[i].url, b: texts[j].url, sim };
    if (sim > 0.8) fail(`Near-duplicate pages ${texts[i].url} ~ ${texts[j].url} (${(sim * 100).toFixed(0)}%)`);
  }
}

// --- 4. Directory, sitemap integration ----------------------------------
const directory = read(path.join(DIST, 'taxation-training-pakistan', 'index.html'));
if (!directory) fail('Directory page /taxation-training-pakistan/ missing');
else {
  for (const c of CITIES) if (!directory.includes(c.name.replace(/&/g, '&amp;'))) fail(`Directory missing ${c.name}`);
  const t = decode(attr(directory, /<title>([^<]*)<\/title>/));
  const d = attr(directory, /<meta name="description" content="([^"]*)"/);
  if (t.length > TITLE_MAX) fail(`Directory title ${t.length} chars`);
  if (d.length > DESC_MAX) fail(`Directory description ${d.length} chars`);
}

// Non-hub towns: consolidated into their hub page.
for (const c of CITIES) {
  if (published.has(c.slug)) continue;
  const isHub = c.hub === c.slug;
  rows.push({
    city: c.name,
    province: PROVINCES[c.province].name,
    url: published.has(c.hub) ? `${SITE}/taxation-institute-in-${c.hub}/` : '',
    primaryKeyword: `taxation institute in ${c.name.toLowerCase()}`,
    seoTitle: '',
    titleLength: '',
    metaDescription: '',
    descriptionLength: '',
    status: isHub
      ? 'Planned hub - content pending review'
      : published.has(c.hub)
        ? `Consolidated into ${c.hub} hub page`
        : `Consolidated into ${c.hub} hub (hub pending)`,
    canonical: '',
    brokenLinks: '',
  });
}

// --- 5. Write inventory --------------------------------------------------
const outDir = path.join(ROOT, 'docs', 'seo');
fs.mkdirSync(outDir, { recursive: true });
const cols = ['city', 'province', 'url', 'primaryKeyword', 'seoTitle', 'titleLength', 'metaDescription', 'descriptionLength', 'status', 'canonical'];
const csv = [
  cols.join(','),
  ...rows.map((r) => cols.map((k) => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(',')),
].join('\n');
fs.writeFileSync(path.join(outDir, 'city-seo-inventory.csv'), csv + '\n');

const report = {
  generatedAt: new Date().toISOString(),
  totalCitiesProvided: masterList.length,
  totalCitiesProcessed: CITIES.length,
  pagesPublished: published.size,
  citiesConsolidatedIntoHubs: rows.filter((r) => r.status.startsWith('Consolidated')).length,
  plannedHubsPendingReview: rows.filter((r) => r.status.startsWith('Planned')).map((r) => r.city),
  titlesOverLimit: rows.filter((r) => r.titleLength > TITLE_MAX).length,
  descriptionsOverLimit: rows.filter((r) => r.descriptionLength > DESC_MAX).length,
  maxPairSimilarity: { ...maxSim, sim: Number(maxSim.sim.toFixed(3)) },
  failures,
  warnings,
};
fs.writeFileSync(path.join(outDir, 'city-seo-report.json'), JSON.stringify(report, null, 2) + '\n');

console.log(JSON.stringify({ ...report, failures: failures.length, warnings: warnings.length }, null, 2));
if (warnings.length) console.log('\nWarnings:\n - ' + warnings.join('\n - '));
if (failures.length) {
  console.error('\nFailures:\n - ' + failures.join('\n - '));
  process.exit(1);
}
console.log('\nAll city page checks passed.');
