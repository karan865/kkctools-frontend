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

function normalizeText(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, ' ')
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
  const is404 = file.rel === '404.html';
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
        const ansText = normalizeText(q?.acceptedAnswer?.text || '');
        if (ansText && !visibleText.includes(ansText)) {
          invisibleFaqCount++;
        }
      }
    }
  }
  if (faqCount > 5) {
    const msg = `[G1] ${routePath}: FAQ count ${faqCount} > 5`;
    warnings.push(msg);
    pageWarnings.push(`G1(FAQ:${faqCount})`);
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
  for (const phrase of BANNED_PHRASES) {
    if (visibleText.includes(phrase)) {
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
}

// G5: Skipped until published exists (Phase B)
const g5Status = 'SKIPPED (published field not yet added — Phase B)';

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
