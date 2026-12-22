// Prints index.html to resume.pdf with headless Chromium, using the page's print CSS.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href, { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({
    path: path.join(root, 'resume.pdf'),
    preferCSSPageSize: true,
    printBackground: true,
  });
  console.log('Wrote resume.pdf');
} finally {
  await browser.close();
}
