/**
 * Runs axe-core against every built page in dist/ and fails on any
 * serious or critical issue. Usage: npm run build && npm run a11y
 *
 * Locally you need a Chromium that playwright-core can launch. Either run
 * `npx playwright install chromium` once, or set CHROMIUM_PATH.
 */
import { chromium } from 'playwright-core';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const dist = new URL('../dist/', import.meta.url).pathname;

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

function listHtml(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) listHtml(p, out);
    else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.endsWith('/')) path += 'index.html';
  let file = join(dist, path);
  try {
    if (!extname(file)) file += '.html';
    const body = readFileSync(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

let failures = 0;
const pages = listHtml(dist).map((p) => p.slice(dist.length - 1));
for (const path of pages) {
  const url = `http://localhost:${port}${path}`;
  await page.goto(url, { waitUntil: 'load' });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }));
  const serious = result.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
  const minor = result.violations.filter((v) => !['serious', 'critical'].includes(v.impact));
  console.log(`${serious.length ? '✗' : '✓'} ${path}  (${serious.length} serious/critical, ${minor.length} minor/moderate)`);
  for (const v of result.violations) {
    console.log(`    [${v.impact}] ${v.id}: ${v.help}`);
    for (const n of v.nodes.slice(0, 3)) console.log(`        ${n.target.join(' ')}`);
  }
  failures += serious.length;
}

await browser.close();
server.close();
if (failures) {
  console.error(`\n${failures} serious or critical accessibility issue(s).`);
  process.exit(1);
}
console.log('\nNo serious or critical accessibility issues.');
