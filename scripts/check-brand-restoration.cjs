const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const base = process.env.CHECK_URL || 'http://localhost:3000';
(async () => {
 const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--disable-gpu'] });
 try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const route of ['/', '/services', '/services/website-development']) {
   await page.goto(base + route, { waitUntil: 'load', timeout: 120000 });
   await page.waitForTimeout(1200);
   assert.match(await page.locator('header img').first().getAttribute('src'), /dm-brand-logo/);
   const particles = await page.evaluate(() => {
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1, clientX: 10, clientY: 300 }));
    return document.querySelectorAll('.click-particles i').length;
   });
   assert.equal(particles, 8);
   await page.waitForTimeout(800);
   assert.equal(await page.locator('.click-particles').count(), 0);
   assert.ok(await page.locator('link[rel="icon"][href*="icon.png"]').count());
   assert.ok(await page.locator('link[rel="apple-touch-icon"]').count());
   console.log('Logo, icons, click effect and cleanup OK:', route);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.mouse.click(10, 300);
  assert.equal(await page.locator('.click-particles').count(), 0);
  for (const asset of ['/favicon.ico', '/icon.png', '/apple-icon.png', '/opengraph-image']) {
   const response = await page.request.get(base + asset);
   assert.equal(response.status(), 200, asset);
   assert.ok((await response.body()).length > 100);
   console.log('Asset OK:', asset);
  }
  assert.deepEqual(errors, []);
  console.log('No runtime errors; reduced motion respected');
 } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });


