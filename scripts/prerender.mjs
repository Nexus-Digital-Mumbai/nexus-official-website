import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import {
  pages,
  missing,
  origin,
  metadata,
  render,
  buildLlmsFiles,
} from '../node_modules/.cache/nexus-render/prerender.js';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rawTemplate = await readFile('dist/index.html', 'utf8');
const template = rawTemplate.replace(/<!--boot-loader-start-->[\s\S]*?<!--boot-loader-end-->\s*/, '');

const paths = new Set();
for (const record of [...pages, missing]) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(record.path) || paths.has(record.path)) {
    throw new Error('Invalid or duplicate public path: ' + record.path);
  }
  paths.add(record.path);
  const head = metadata(record).map(([tag, attrs, content]) => {
    const attributes = Object.entries(attrs).map(([key, value]) => ` ${key}="${escape(value)}"`).join('');
    const start = `<${tag} data-page-head${attributes}>`;
    if (tag === 'script') return start + content + '</script>';
    if (tag === 'title') return start + escape(content) + '</title>';
    return start;
  }).join('\n');
  const body = render(record.path);
  if (!body.includes('<h1') || !template.includes('<!--page-head-->') || !template.includes('<!--page-body-->')) {
    throw new Error('Incomplete prerender for ' + record.path);
  }
  const file = join('dist', record.path === '/' ? 'index.html' : record.path.slice(1) + '.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, template.replace('<!--page-head-->', () => head).replace('<!--page-body-->', () => body));
}

const urls = pages.map(({ path, updatedAt }) => {
  let lastmod = '';
  if (updatedAt) {
    const date = new Date(updatedAt);
    if (Number.isNaN(date.valueOf())) throw new Error('Invalid modification timestamp for ' + path);
    lastmod = '<lastmod>' + date.toISOString().slice(0, 10) + '</lastmod>';
  }
  return '  <url><loc>' + escape(new URL(path, origin).href) + '</loc>' + lastmod + '</url>';
});

await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n'
);

const robots = [
  'User-agent: Googlebot',
  'User-agent: Bingbot',
  'User-agent: DuckDuckBot',
  'User-agent: Applebot',
  'User-agent: Applebot-Extended',
  'User-agent: OAI-SearchBot',
  'User-agent: GPTBot',
  'User-agent: ChatGPT-User',
  'User-agent: PerplexityBot',
  'User-agent: ClaudeBot',
  'User-agent: Claude-SearchBot',
  'User-agent: Google-Extended',
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${origin}/sitemap.xml`,
  `# LLMs context: ${origin}/llms.txt`,
  '',
].join('\n');
await writeFile('dist/robots.txt', robots);

const { llmsTxt, llmsFullTxt } = buildLlmsFiles();
await writeFile('dist/llms.txt', llmsTxt);
await writeFile('dist/llms-full.txt', llmsFullTxt);

console.log('Prerendered ' + pages.length + ' public pages, 404, robots.txt, sitemap.xml, llms.txt and llms-full.txt.');
