import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { pages, missing, origin, metadata } from '../node_modules/.cache/nexus-render/prerender.js';

const read = name => readFileSync('dist/' + name, 'utf8');
const sitemap = read('sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(urls, pages.map(record => new URL(record.path, origin).href));
assert.equal(new Set(urls).size, urls.length);
assert.equal((sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length, pages.length, 'Every sitemap URL should include <lastmod>');

const robots = read('robots.txt');
assert.ok(robots.includes('User-agent: *'));
assert.ok(robots.includes('Allow: /'));
for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
  assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing ${bot}`);
}
assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));

for (const llmFile of ['llms.txt', 'llms-full.txt']) {
  const txt = read(llmFile);
  assert.ok(txt.includes(origin), `${llmFile} missing canonical origin`);
  assert.ok(txt.includes('NexWarranty') && txt.includes('NexLock') && txt.includes('Nexus IT Solutions'));
}

assert.ok(existsSync('dist/og-image.png'), 'dist/og-image.png missing');
assert.ok(existsSync('dist/manifest.webmanifest'), 'dist/manifest.webmanifest missing');

const titles = new Set();
const descriptions = new Set();
for (const record of [...pages, missing]) {
  const html = read(record.path === '/' ? 'index.html' : record.path.slice(1) + '.html');
  const head = html.split('</head>')[0];
  assert.equal((html.match(/<h1\b/g) || []).length, 1, record.path);
  assert.equal((html.match(/<main\b/g) || []).length, 1, record.path);
  assert.ok(!html.includes('id="boot-loader"'), `Prerendered ${record.path} should not include blocking boot-loader`);
  assert.ok(!html.includes('gradient-text__glow'), `Prerendered ${record.path} should not duplicate heading text in gradient-text__glow`);
  for (const match of html.matchAll(/<img\b[^>]*>/g)) assert.match(match[0], / alt="/, record.path);
  for (const [, asset] of html.matchAll(/\bsrc="(\/[^"]+)"/g)) assert.ok(existsSync('dist' + asset), asset);

  const title = head.match(/<title[^>]*>([^<]+)<\/title>/)[1];
  assert.ok(!titles.has(title), title);
  titles.add(title);
  const description = metadata(record).find(([, attrs]) => attrs.name === 'description')[1].content;
  assert.ok(!descriptions.has(description), description);
  descriptions.add(description);

  if (record === missing) {
    assert.match(head, /noindex, follow/);
    assert.doesNotMatch(head, /rel="canonical"/);
    continue;
  }

  const canonical = new URL(record.path, origin).href;
  assert.equal((head.match(/rel="canonical"/g) || []).length, 1);
  assert.ok(head.includes('rel="canonical" href="' + canonical + '"'));
  assert.match(head, /property="og:image"/);
  assert.match(head, /property="og:image:alt"/);
  assert.match(head, /name="twitter:card" content="summary_large_image"/);

  const graph = JSON.parse(head.match(/type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
  const types = graph.flatMap(node => Array.isArray(node['@type']) ? node['@type'] : [node['@type']]);
  assert.ok(types.includes(record.type || 'WebPage'));
  assert.ok(types.includes('Organization') && types.includes('WebSite'));
  if (record.person) assert.ok(types.includes('Person') && html.includes(record.person.role));
  if (record.pillar) assert.ok(types.includes(record.pillar.kind === 'product' ? 'Product' : 'Service'));
  if (record.path === '/nexlock') assert.ok(types.includes('SoftwareApplication') && types.includes('HowTo'));
  if (record.path === '/it-solutions') assert.ok(types.includes('HowTo'));
  if (record.path === '/careers') assert.ok(types.includes('JobPosting'));
  if (record.path === '/contact') assert.ok(types.includes('LocalBusiness'));
  if (['/', '/it-solutions', '/nexlock', '/nexwarranty'].includes(record.path)) {
    assert.ok(types.includes('FAQPage'), `Missing FAQPage JSON-LD on ${record.path}`);
  }

  for (const [, href] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)) {
    assert.ok(urls.includes(new URL(href, origin).href.split(/[?#]/)[0]), record.path + ' links to ' + href);
  }
}
console.log('SEO, AEO & GEO checks passed for ' + urls.length + ' public pages and the error page.');
