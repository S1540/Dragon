const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const base = process.env.CHECK_URL || 'http://localhost:3000';
(async () => {
 const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-unsafe-swiftshader'] });
 try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const width of [1440, 390]) {
   await page.setViewportSize({ width, height: 900 });
   const response = await page.goto(base, { waitUntil: 'networkidle', timeout: 120000 });
   assert.equal(response.status(), 200);
   for (const id of ['services', 'strengths', 'work']) await page.locator('#' + id).waitFor({ state: 'attached' });
   const nav = page.getByRole('navigation', { name: width === 390 ? 'Mobile navigation' : 'Main navigation', exact: true });
   if (width === 390) await page.getByRole('button', { name: 'Open navigation menu', exact: true }).click();
   for (const label of ['Home', 'About', 'Our work']) assert.equal(await nav.getByRole('link', { name: label, exact: true }).isVisible(), true);
   assert.equal(await nav.getByRole('button', { name: 'Services' }).isVisible(), true);
   await nav.getByRole('link', { name: 'About', exact: true }).click();
   await page.waitForTimeout(300);
   assert.equal(new URL(page.url()).hash, '#strengths');
   assert.equal(await page.locator('#strengths').isVisible(), true);
   assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
   console.log('Homepage sections and navigation OK:', width);
  }
  const routes = ['services', 'services/website-development', 'services/mobile-app-development', 'services/ecommerce-development', 'services/seo-geo-services', 'services/digital-marketing', 'services/creative-business-automation'];
  for (const route of routes) {
   const response = await page.goto(base + '/' + route, { waitUntil: 'domcontentloaded', timeout: 120000 });
   assert.equal(response.status(), 200, route);
   await page.locator('h1').waitFor();
   console.log('Route OK:', route);
  }
  await page.getByRole('button', { name: 'Open navigation menu', exact: true }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation', exact: true }).getByRole('link', { name: /Let’s talk/ }).click();
  await page.locator('dialog[open] #project-brief').waitFor({ timeout: 30000 });
  console.log('Service page project link OK');
  assert.deepEqual(errors, []);
  console.log('No browser runtime errors');
 } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
