// Usage: node build.mjs <out.pdf> [--public]   (--public leaves the phone number out)
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';

const [out, flag] = process.argv.slice(2);
let phone;

if (flag !== '--public') {
  const envFile = new URL('.env', import.meta.url);

  // Variables that are already set win over the file.
  if (existsSync(envFile)) process.loadEnvFile(envFile);
  phone = process.env.PHONE_NUMBER;
  if (!phone) throw new Error('Set PHONE_NUMBER in .env or in the command, or pass --public');
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });

await page.goto(new URL('cv.html', import.meta.url).href);
if (phone) await page.evaluate((phone) => {
  const separator = document.createElement('i');

  separator.textContent = '|';
  document.getElementById('phone').append(separator, phone);
}, phone);
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });

console.log('free space above the footer, in points:', await page.evaluate(() => [...document.querySelectorAll('.page')].map((p) => {
  const f = p.querySelector('footer');

  return Math.round((f.getBoundingClientRect().top - f.previousElementSibling.getBoundingClientRect().bottom) * 0.75);
})));

await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await browser.close();
