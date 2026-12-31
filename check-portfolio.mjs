import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {load} from 'cheerio';

const root = 'build';
const base = '/MuraliKathirmani-Portfolio/';
const pages = readdirSync(root, {recursive: true}).filter(file => file.endsWith('.html'));
const issues = new Set();
const external = new Set();
const titles = new Map();

for (const page of pages) {
  const $ = load(readFileSync(join(root, page), 'utf8'));
  const pageUrl = new URL(page.replaceAll('\\', '/'), 'https://murali3007.github.io' + base);
  for (const element of $('a[href], img[src], script[src], link[href]').toArray()) {
    const path = element.attribs.href ?? element.attribs.src;
    if (/^(?:data:|mailto:|tel:|#)/.test(path)) continue;
    const url = new URL(path, pageUrl);
    if (url.origin !== pageUrl.origin) {
      external.add(url.origin);
      continue;
    }
    const target = decodeURIComponent(url.pathname).replace(/\/$/, '');
    const file = join(root, target.slice(base.length - 1));
    if (!url.pathname.startsWith(base) || ![file, file + '.html', join(file, 'index.html')].some(f => existsSync(f))) {
      issues.add(page + ': missing ' + target);
    }
  }
  if (page === '404.html') continue;
  const title = $('title').first().text().trim();
  if (!title || !$('link[rel="canonical"]').attr('href')) issues.add(page + ': missing title or canonical URL');
  if (titles.has(title)) console.warn('Shared title:', page, titles.get(title));
  titles.set(title, page);
  if ($('h1').length !== 1) issues.add(page + ': expected one H1');
  const ids = $('h2,h3,h4,h5,h6').filter('[id]').map((_, el) => el.attribs.id).get();
  if (new Set(ids).size !== ids.length) issues.add(page + ': duplicate heading ID');
}

console.log('Checked', pages.length, 'HTML files. External hosts referenced:', external.size);
for (const issue of issues) console.error(issue);
if (issues.size || !pages.length) process.exitCode = 1;
