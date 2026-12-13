const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const base = process.env.CHECK_URL || 'http://localhost:3000';
(async () => {
 const browser = await chromium.launch({ executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true, args:['--enable-unsafe-swiftshader'] });
 try {
  const page = await browser.newPage({ reducedMotion:'reduce' });
  page.setDefaultNavigationTimeout(120000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base, { waitUntil:'domcontentloaded', timeout:120000 });
  for (const width of [1440, 1024, 768, 390, 320]) {
   await page.setViewportSize({ width, height:900 });
   await page.locator('.footer-service-index').scrollIntoViewIfNeeded();
   assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
   const columns = selector => page.locator(selector).first().evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
   if (width >= 1024) {
    assert.equal(await columns('.footer-columns'),4);
    assert.equal(await columns('.footer-service-index'),4);
   }
   if (width <= 600) {
    assert.equal(await columns('.footer-city ul'),2);
    assert.equal(await page.locator('.footer-keyword-short').evaluateAll(labels => labels.every(el => {
     const range = document.createRange(); range.selectNodeContents(el);
     return range.getClientRects().length === 1 && el.getBoundingClientRect().width <= el.closest('li').clientWidth;
    })),true,'Mobile keywords fit on one line in both columns');
   }
   for (const city of ['Delhi','Noida','Gurugram']) {
    const group = page.getByRole('navigation',{ name:`Services for businesses in ${city}` });
    assert.equal(await group.getByRole('link').count(),8);
    assert.equal(await group.getByRole('link',{ name:`Web development in ${city}`, exact:true }).getAttribute('href'),'/services/website-development');
   }
   assert.equal(await page.locator('.liquid-footer').evaluate(el => getComputedStyle(el).textAlign),'start');
   await page.screenshot({path:`artifacts/footer-regional-${width}.png`});
   console.log('Footer layout, regional links and overflow OK:',width);
  }
  await page.getByRole('button',{name:'Discuss your requirements',exact:true}).click();
  await page.locator('.enquiry-dialog[open] [name=name]').waitFor();
  await page.getByRole('button',{name:'Close enquiry form',exact:true}).click();
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await page.locator('.footer-columns').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('.footer-columns').getAnimations({subtree:true}).length > 0);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForTimeout(100);
  assert.equal(await page.locator('.footer-columns').evaluate(el => el.getAnimations({subtree:true}).length),0);
  await page.goto(`${base}/services/digital-marketing`,{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('#google-ads').count(),1);
  assert.equal(await page.locator('#meta-ads').count(),1);
  assert.equal(await page.locator('#marketplace-ads').count(),1);
  assert.equal(await page.locator('#chatgpt-ads').count(),1);
  // Content inserted after navigation participates in the shared motion system.
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.evaluate(() => {
   const item = document.createElement('div');
   item.dataset.reveal = 'up'; item.id = 'motion-check'; item.textContent = 'Motion check';
   item.style.cssText = 'position:fixed;top:100px;left:20px;padding:20px';
   document.body.append(item);
  });
  await page.waitForFunction(() => document.querySelector('#motion-check').getAnimations().length > 0);
  await page.locator('#motion-check').evaluate(el => el.remove());
  assert.deepEqual(errors,[]);
  console.log('Project dialog, ad links, reveal motion, reduced motion and dynamic content OK');
 } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
