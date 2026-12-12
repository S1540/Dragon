const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('fs');
const base = process.env.CHECK_URL || 'http://localhost:3000';
(async () => {
 const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--disable-gpu'] });
 try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base, { waitUntil: 'load', timeout: 120000 });
  await page.waitForTimeout(1500);
  assert.equal(await page.locator('.site-header').count(), 1);
  assert.equal(await page.locator('.brand').innerText(), '');
  assert.equal(await page.locator('.hero-copy > h1').evaluate(el => el.getAnimations().length), 0);
  fs.mkdirSync('artifacts', { recursive: true });
  await page.screenshot({ path: 'artifacts/services-restored-hero.png' });
  const serviceButton = page.getByRole('navigation', { name: 'Main navigation', exact: true }).getByRole('button', { name: 'Services' });
  await serviceButton.hover();
  await page.locator('#dm-services-panel').waitFor({ state: 'visible' });
  assert.equal(await page.locator('.dm-mega-column').count(), 7);
  assert.equal(await page.locator('.dm-mega-column:visible').count(), 7);
  const links = await page.locator('#dm-services-panel a').evaluateAll(els => els.map(el => el.getAttribute('href')));
  await page.screenshot({ path: 'artifacts/services-mega-desktop.png' });
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#dm-services-panel').isVisible(), false);
  const html = new Map();
  for (const href of [...new Set(links)]) {
   const [path, hash] = href.split('#');
   if (!html.has(path)) {
    const response = await page.request.get(base + path, { timeout: 120000 });
    assert.equal(response.status(), 200, path);
    html.set(path, await response.text());
   }
   if (hash) assert.ok(html.get(path).includes('id="' + hash + '"'), href);
  }
  console.log('All mega-menu routes and section anchors exist:', new Set(links).size);
  for (const route of [...html.keys()].filter(path => path !== '/services')) {
   await page.goto(base + route, { waitUntil: 'load' });
   await page.locator('#specialisms').waitFor();
   assert.ok(await page.locator('.service-breakdown-card').count() >= 3);
   const ids = await page.locator('.service-breakdown-card').evaluateAll(cards => cards.map(card => card.id));
   assert.equal(new Set(ids).size, ids.length, 'Service section IDs must be unique');
   assert.equal(await page.locator('#delivery').count(), 1);
   const question = page.getByRole('button', { name: 'What happens if I need changes?', exact: true });
   await question.click();
   assert.equal(await question.getAttribute('aria-expanded'), 'true');
   assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
   console.log('Content, FAQ, layout OK:', route);
  }
  await page.goto(base + '/services/website-development', { waitUntil: 'load' });
  await page.screenshot({ path: 'artifacts/services-page-desktop.png', fullPage: true });
  for (const width of [390, 768, 320]) {
   await page.setViewportSize({ width, height: 844 });
   await page.goto(base, { waitUntil: 'load' });
   await page.waitForTimeout(800);
   await page.getByRole('button', { name: 'Open navigation menu', exact: true }).click();
   await page.getByRole('navigation', { name: 'Mobile navigation', exact: true }).getByRole('button', { name: 'Services' }).click();
   await page.locator('#dm-services-panel').waitFor({ state: 'visible' });
   assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
   if (width === 390) await page.screenshot({ path: 'artifacts/services-mega-mobile.png' });
   await page.locator('.dm-mega-column').first().getByRole('link', { name: 'Frontend development', exact: true }).click();
   await page.waitForURL('**/services/website-development#frontend');
   await page.waitForTimeout(800);
   const bounds = await page.locator('#frontend').boundingBox();
   assert.ok(bounds.y >= 0 && bounds.y < 844, JSON.stringify(bounds));
   assert.equal(await page.locator('#dm-services-panel').isVisible(), false);
   assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
   console.log('Mobile menu and route selection OK:', width);
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(base + '/services/digital-marketing', { waitUntil: 'load' });
  await page.locator('#delivery').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  assert.equal(await page.locator('#delivery').isVisible(), true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  assert.deepEqual(errors, []);
  console.log('Motion preference and runtime checks passed');
 } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });

