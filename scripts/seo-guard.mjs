#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'out');
const EVIDENCE_FILE = path.join(ROOT_DIR, 'docs', 'evidence', 'seo-guard.txt');

if (!fs.existsSync(OUT_DIR)) {
  console.error('❌ out/ directory does not exist. Run "npm run build" first.');
  process.exit(1);
}

// --- Parse src/config/site.ts ---
const siteTs = fs.readFileSync(path.join(ROOT_DIR, 'src', 'config', 'site.ts'), 'utf8');
const extractConst = (name) => {
  const m = siteTs.match(new RegExp(`export const ${name}\\s*=\\s*['"]([^'"]+)['"]`));
  return m ? m[1] : null;
};
const SITE_NAME = extractConst('SITE_NAME') || 'KKC Tools';
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://www.kkctools.com'
).replace(/\/+$/, '');
const founderBlock = siteTs.match(/export const FOUNDER\s*=\s*\{([\s\S]*?)\}\s*as const/);
const founderNameMatch = founderBlock?.[1].match(/name:\s*['"]([^'"]+)['"]/);
const FOUNDER_NAME = founderNameMatch ? founderNameMatch[1] : 'Karan Kumar';

// --- Parse src/lib/routes.ts ---
const routesTs = fs.readFileSync(path.join(ROOT_DIR, 'src', 'lib', 'routes.ts'), 'utf8');
const routesByPath = new Map();
const routeBlocks = routesTs.matchAll(/(\w+):\s*\{([\s\S]*?)\n\s*\},/g);
for (const m of routeBlocks) {
  const block = m[2];
  const p = block.match(/path:\s*['"]([^'"]+)['"]/)?.[1];
  const updated = block.match(/updated:\s*['"]([^'"]+)['"]/)?.[1];
  const published = block.match(/published:\s*['"]([^'"]+)['"]/)?.[1];
  const updateNote = block.match(/updateNote:\s*['"]([^'"]*)['"]/)?.[1];
  const indexable = block.match(/indexable:\s*(true|false)/)?.[1] === 'true';
  if (p) {
    routesByPath.set(p, { path: p, updated, published, updateNote, indexable });
  }
}

// --- Helpers ---
function getHtmlFiles(dir, base = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = path.join(base, entry.name);
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getHtmlFiles(full, rel));
    } else if (entry.name.endsWith('.html')) {
      files.push({ rel: rel.replace(/\\/g, '/'), full });
    }
  }
  return files;
}

function relToRoutePath(rel) {
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

// Strip tags only from HTML strings (JSON-LD answers). Visible text from cheerio is already plain text,
// and running the tag regex on it deletes everything between a literal "<" and the next ">".
function normalizeText(str, { isHtml = false } = {}) {
  return String(str || '')
    // Real tags only (<p>, </strong>), so math like "a² + b² < c²" survives.
    .replace(isHtml ? /<\/?[a-zA-Z][^<>]*>/g : /$^/, ' ')
    .replace(/&rsquo;|&lsquo;|&#39;|&apos;/g, "'")
    .replace(/&rdquo;|&ldquo;|&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function collectJsonLdNodes(obj, out = []) {
  if (!obj || typeof obj !== 'object') return out;
  if (Array.isArray(obj)) {
    for (const item of obj) collectJsonLdNodes(item, out);
    return out;
  }
  if (obj['@type']) out.push(obj);
  if (Array.isArray(obj['@graph'])) collectJsonLdNodes(obj['@graph'], out);
  return out;
}

function hasType(node, typeName) {
  const t = node['@type'];
  if (Array.isArray(t)) return t.includes(typeName);
  return t === typeName;
}

// --- Scan HTML files ---
const htmlFiles = getHtmlFiles(OUT_DIR).sort((a, b) => a.rel.localeCompare(b.rel));
const errors = [];
const warnings = [];
const rows = [];

const BANNED_PHRASES = [
  '#1',
  'most accurate',
  '100% accurate',
  'trusted by',
  'guaranteed accurate',
  'expert-approved',
];

for (const file of htmlFiles) {
  const routePath = relToRoutePath(file.rel);
  const route = routesByPath.get(routePath);
  const is404 =
    file.rel === '404.html' ||
    file.rel === '404/index.html' ||
    file.rel === '_not-found/index.html';
  const html = fs.readFileSync(file.full, 'utf8');
  const sizeBytes = Buffer.byteLength(html, 'utf8');
  const sizeKb = (sizeBytes / 1024).toFixed(1);

  const $ = cheerio.load(html);

  // Extract JSON-LD
  const jsonLdNodes = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const parsed = JSON.parse($(el).text());
      collectJsonLdNodes(parsed, jsonLdNodes);
    } catch {
      errors.push(`[G9/JSON-LD] ${routePath}: Invalid JSON-LD`);
    }
  });

  // Visible text (clone body without script/style/noscript)
  const $body = $('body').clone();
  $body.find('script, style, noscript').remove();
  const visibleText = normalizeText($body.text());

  const pageWarnings = [];
  const pageErrors = [];

  // G1 & G2: FAQPage count <= 5 (warning for now) & every answer visible (error)
  let faqCount = 0;
  let invisibleFaqCount = 0;
  for (const node of jsonLdNodes) {
    if (hasType(node, 'FAQPage') && Array.isArray(node.mainEntity)) {
      faqCount += node.mainEntity.length;
      for (const q of node.mainEntity) {
        const ansText = normalizeText(q?.acceptedAnswer?.text || '', { isHtml: true });
        if (ansText && !visibleText.includes(ansText)) {
          invisibleFaqCount++;
        }
      }
    }
  }
  if (faqCount > 5) {
    const msg = `[G1] ${routePath}: FAQ count ${faqCount} > 5`;
    errors.push(msg);
    pageErrors.push(`G1(FAQ:${faqCount})`);
  }
  if (invisibleFaqCount > 0) {
    const msg = `[G2] ${routePath}: ${invisibleFaqCount} invisible FAQ answer(s) in schema`;
    errors.push(msg);
    pageErrors.push(`G2(invis:${invisibleFaqCount})`);
  }

  // G3: No AggregateRating or Review schema (error)
  for (const node of jsonLdNodes) {
    if (hasType(node, 'AggregateRating') || hasType(node, 'Review')) {
      const msg = `[G3] ${routePath}: Forbidden ${node['@type']} schema`;
      errors.push(msg);
      pageErrors.push('G3');
    }
  }

  // G6: Built HTML > 400 KB (warning)
  if (sizeBytes > 400 * 1024) {
    const msg = `[G6] ${routePath}: HTML size ${sizeKb} KB > 400 KB`;
    warnings.push(msg);
    pageWarnings.push(`G6(${sizeKb}KB)`);
  }

  // G7: Banned phrases (error)
  // '#1' and 'most accurate' only count as self-claims about the site or a tool. UI labels such as
  // "Area #1" / "Drop #1" and factual statements such as "the Rule of 72 is most accurate for…" are fine.
  const SELF_CLAIM = {
    '#1': /\b(?:ranked|rated|voted|the|our)\s+#1\b|#1\s+(?:calculator|tool|site|choice|rated|ranked|free)\b/,
    'most accurate': /\b(?:the|our)\s+most accurate\s+(?:calculator|tool|site|estimator|estimate|results?)\b|\bmost accurate\s+(?:calculator|tool|site|estimator)\b/,
  };
  for (const phrase of BANNED_PHRASES) {
    const matched = SELF_CLAIM[phrase] ? SELF_CLAIM[phrase].test(visibleText) : visibleText.includes(phrase);
    if (matched) {
      const msg = `[G7] ${routePath}: Banned phrase "${phrase}"`;
      errors.push(msg);
      pageErrors.push(`G7(${phrase})`);
    }
  }

  // G8: Numbers next to "typical", "average" or "most people" without a link in the same section (warning)
  let g8Hits = 0;
  $('section, article').each((_, sec) => {
    const $sec = $(sec);
    if ($sec.find('a[href]').length > 0) return;
    const secText = $sec.text();
    if (/\b(typical|typically|average|most people)\b/i.test(secText) && /\d/.test(secText)) {
      g8Hits++;
    }
  });
  if (g8Hits > 0) {
    const msg = `[G8] ${routePath}: ${g8Hits} section(s) with typical/average/most people + number and no link`;
    warnings.push(msg);
    pageWarnings.push(`G8(${g8Hits})`);
  }

  // G9: Exactly one H1, self-canonical, index, follow (for indexable routes)
  if (!is404) {
    const h1Count = $('h1').length;
    if (h1Count !== 1) {
      errors.push(`[G9] ${routePath}: Expected 1 H1, found ${h1Count}`);
      pageErrors.push(`G9(H1:${h1Count})`);
    }
    const canonical = $('link[rel="canonical"]').attr('href') || '';
    const expectedCanonical = `${SITE_URL}${routePath}`;
    if (canonical !== expectedCanonical) {
      errors.push(`[G9] ${routePath}: Canonical "${canonical}" !== "${expectedCanonical}"`);
      pageErrors.push('G9(canonical)');
    }
    if (route?.indexable) {
      const robots = ($('meta[name="robots"]').attr('content') || '').toLowerCase();
      if (robots && (robots.includes('noindex') || robots.includes('nofollow'))) {
        errors.push(`[G9] ${routePath}: Indexable route has robots="${robots}"`);
        pageErrors.push('G9(robots)');
      }
    }
  }

  // G10: Organization and founder schema match site.ts
  if (!is404) {
    const orgNode = jsonLdNodes.find((n) => hasType(n, 'Organization'));
    if (!orgNode || orgNode.name !== SITE_NAME) {
      errors.push(`[G10] ${routePath}: Organization schema missing or name !== "${SITE_NAME}"`);
      pageErrors.push('G10(org)');
    }
    const personNode = jsonLdNodes.find((n) => hasType(n, 'Person'));
    if (personNode && personNode.name !== FOUNDER_NAME) {
      errors.push(`[G10] ${routePath}: Person/founder name "${personNode.name}" !== "${FOUNDER_NAME}"`);
      pageErrors.push('G10(founder)');
    }
  }

  // G11: Visible "Last updated" date must match route.updated (error)
  if (!is404 && route?.updated) {
    const luMatches = [...visibleText.matchAll(/last updated:?\s*([a-z]+(?:\s+\d{1,2},)?\s+\d{4})/gi)];
    for (const m of luMatches) {
      const rawDate = m[1].trim();
      const parsed = Date.parse(rawDate + ' UTC');
      if (!/^[a-z]+\s+\d{1,2},\s+\d{4}$/i.test(rawDate) || Number.isNaN(parsed)) {
        errors.push(`[G11] ${routePath}: Visible "Last updated: ${rawDate}" is incomplete/unparseable (expected full date matching ${route.updated})`);
        pageErrors.push('G11');
      } else {
        const iso = new Date(parsed).toISOString().slice(0, 10);
        if (iso !== route.updated) {
          errors.push(`[G11] ${routePath}: Visible "Last updated: ${rawDate}" (${iso}) !== route.updated (${route.updated})`);
          pageErrors.push('G11');
        }
      }
    }
  }

  const notes = [...pageErrors, ...pageWarnings].join(', ') || 'OK';
  rows.push({ path: routePath, faqCount, invisibleFaqCount, sizeKb, notes });
}

// G4: Sitemap lastmod = route.updated; if updated != published, updateNote non-empty
const sitemapPath = path.join(OUT_DIR, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('[G4] out/sitemap.xml missing');
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const urlMatches = sitemapXml.matchAll(/<url>[\s\S]*?<loc>(.*?)<\/loc>[\s\S]*?<lastmod>(.*?)<\/lastmod>[\s\S]*?<\/url>/g);
  for (const m of urlMatches) {
    const loc = m[1];
    const lastmod = m[2].slice(0, 10);
    const urlPath = loc.replace(SITE_URL, '') || '/';
    const route = routesByPath.get(urlPath);
    if (!route) {
      errors.push(`[G4] Sitemap URL ${urlPath} not found in routes.ts`);
    } else if (lastmod !== route.updated) {
      errors.push(`[G4] ${urlPath}: sitemap lastmod ${lastmod} !== route.updated ${route.updated}`);
    }
  }
}
for (const route of routesByPath.values()) {
  if (route.published && route.updated !== route.published && !route.updateNote?.trim()) {
    errors.push(`[G4] ${route.path}: updated (${route.updated}) != published (${route.published}) but updateNote is empty`);
  }
  if (route.updateNote?.includes('pending owner review')) {
    warnings.push(`[G4] ${route.path}: updated ${route.updated} still waits for the owner's keep/revert decision`);
  }
}

// G5: at most 2 new indexable routes with a published date inside any 7-day window after 2026-12-03
const FREEZE_START = '2026-12-04';
const MAX_NEW_PER_WEEK = 2;
const dayNumber = (d) => Math.floor(Date.parse(`${d}T00:00:00Z`) / 86400000);
const newRoutes = [...routesByPath.values()]
  .filter((r) => r.indexable && r.published && r.published >= FREEZE_START)
  .sort((a, b) => a.published.localeCompare(b.published));
let g5Failed = false;
for (let i = 0; i < newRoutes.length; i++) {
  const windowRoutes = newRoutes.filter(
    (r) => dayNumber(r.published) >= dayNumber(newRoutes[i].published) && dayNumber(r.published) < dayNumber(newRoutes[i].published) + 7,
  );
  if (windowRoutes.length > MAX_NEW_PER_WEEK) {
    g5Failed = true;
    errors.push(`[G5] ${windowRoutes.length} new indexable routes published within 7 days from ${newRoutes[i].published} (max ${MAX_NEW_PER_WEEK}): ${windowRoutes.map((r) => r.path).join(', ')}`);
    break;
  }
}
const missingPublished = [...routesByPath.values()].filter((r) => r.indexable && !r.published).length;
if (missingPublished > 0) errors.push(`[G5] ${missingPublished} indexable route(s) have no published date`);
const g5Status = g5Failed ? 'FAILED' : `PASS (${newRoutes.length} new route(s) since ${FREEZE_START})`;

// --- Format report ---
const lines = [];
lines.push(`SEO Guard Report — ${new Date().toISOString()}`);
lines.push(`Pages scanned: ${htmlFiles.length}`);
lines.push(`Errors: ${errors.length} | Warnings: ${warnings.length} | G5: ${g5Status}`);
lines.push('');
lines.push('--- Errors ---');
if (errors.length === 0) lines.push('(none)');
else errors.forEach((e) => lines.push(`  ERROR: ${e}`));
lines.push('');
lines.push('--- Warnings ---');
if (warnings.length === 0) lines.push('(none)');
else warnings.forEach((w) => lines.push(`  WARN:  ${w}`));
lines.push('');
lines.push('--- Per-Page Table ---');
lines.push('Path | FAQ | InvisFAQ | HTML KB | Status');
lines.push('---|---|---|---|---');
for (const r of rows) {
  lines.push(`${r.path} | ${r.faqCount} | ${r.invisibleFaqCount} | ${r.sizeKb} | ${r.notes}`);
}

const reportText = lines.join('\n') + '\n';
fs.mkdirSync(path.dirname(EVIDENCE_FILE), { recursive: true });
fs.writeFileSync(EVIDENCE_FILE, reportText, 'utf8');

console.log(`SEO Guard: ${htmlFiles.length} pages | ${errors.length} error(s) | ${warnings.length} warning(s) | G5: ${g5Status}`);
if (errors.length > 0) {
  console.log('\nErrors:');
  errors.forEach((e) => console.log('  ❌', e));
}
if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length} total; see docs/evidence/seo-guard.txt for full list)`);
}
console.log(`\nFull report written to docs/evidence/seo-guard.txt`);

if (errors.length > 0) {
  process.exit(1);
}
