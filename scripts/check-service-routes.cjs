const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const base = process.env.CHECK_URL || 'http://localhost:3100';
const canonical = 'https://dragonmedia.co.in';
async function get(path) {
 const response = await fetch(base + path, { signal:AbortSignal.timeout(120000) });
 assert.equal(response.status,200,path);
 return response.text();
}
(async () => {
 const sitemap = await get('/sitemap.xml');
 const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
 assert.equal(paths.length,new Set(paths).size,'No duplicate sitemap URLs');
 const specialistPaths = paths.filter(path => path.startsWith('/services/'));
 assert(specialistPaths.length >= 40,'Every specialism has a route');
 const [overview,full] = await Promise.all([get('/llms.txt'),get('/llms-full.txt')]);
 const titles = new Set(), descriptions = new Set(), links = new Set();
 for (const path of specialistPaths) {
  const source = await get(path);
  const html = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title),`Unique title: ${path}`); titles.add(title);
  assert(description?.length > 90 && !descriptions.has(description),`Unique meaningful description: ${path}`); descriptions.add(description);
  assert(html.includes(`rel="canonical" href="${canonical}${path}"`),path);
  assert(html.includes('class="liquid-footer"'),`Shared footer: ${path}`);
  assert.equal((html.match(/class="service-region-card"/g)||[]).length,6,path);
  assert(html.indexOf('class="service-guide-section service-regions"') < html.indexOf('class="service-detail-section service-faq"'),`Regions before FAQ: ${path}`);
  assert(html.includes('Explore more services.'),`Related services: ${path}`);
  assert(overview.includes(canonical+path) && full.includes(canonical+path),`Both LLM files include ${path}`);
  const schemas = [...source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).flatMap(item => item['@graph'] || [item]);
  const service = schemas.find(item => item['@type']==='Service');
  assert.equal(service?.url,canonical+path,path);
  assert.equal(service.areaServed.length,6,path);
  for (const match of html.matchAll(/href="(\/services[^"?]*)"/g)) links.add(match[1]);
 }
 for (const link of links) assert(paths.includes(link.split('#')[0]),`Internal route exists: ${link}`);
 assert.equal((await fetch(base+'/services/unknown-specialist')).status,404);
 console.log('All route, metadata, schema, sitemap and LLM coverage checks passed:',specialistPaths.length);
 const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
 try {
  const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const errors = []; page.on('pageerror',error => errors.push(error.message));
  for (const slug of ['website-development','frontend-development','backend-development','woocommerce-development','google-ads']) {
   await page.goto(`${base}/services/${slug}`,{waitUntil:'networkidle'});
   for (const width of [1440,768,390,320]) {
    await page.setViewportSize({width,height:1000});
    await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false,`${slug} at ${width}`);
    assert.equal(await page.locator('.liquid-footer').count(),1);
    assert.equal(await page.locator('.service-region-card').count(),6);
    if (width===390 || width===1440) {
     await page.evaluate(() => scrollTo({top:0,behavior:'instant'}));
     await page.screenshot({path:`artifacts/service-${slug}-${width}.png`});
    }
   }
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(base+'/services/frontend-development',{waitUntil:'networkidle'});
  const related = page.locator('.service-related-rail');
  assert.equal(await related.locator('a').first().getAttribute('href'),'/services/backend-development');
  await page.getByRole('button',{name:'Next suggested services'}).click();
  assert(await related.evaluate(el => el.scrollLeft)>0,'Related rail moves');
  await page.locator('.service-faq-item button').nth(1).click();
  assert.equal(await page.locator('.service-faq-item button').nth(1).getAttribute('aria-expanded'),'true');
  await page.getByRole('button',{name:'Services',exact:true}).first().click();
  await page.locator('#dm-services-panel').waitFor({state:'visible'});
  const order = await page.locator('.dm-mega-column').first().locator('li a').evaluateAll(els => els.map(el => el.getAttribute('href')));
  assert.deepEqual(order.slice(0,6),['/services/website-development','/services/frontend-development','/services/backend-development','/services/api-development','/services/database-development','/services/authentication-development']);
  await page.locator('.dm-mega-column').first().getByRole('link',{name:'Backend development',exact:true}).click();
  await page.waitForURL('**/services/backend-development');
  assert.equal(new URL(page.url()).hash,'');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.evaluate(() => scrollTo({top:0,behavior:'instant'}));
  await page.waitForFunction(() => [...document.querySelectorAll('.service-scene')].find(el => el.checkVisibility())?.dataset.running==='true');
  await page.getByRole('button',{name:'Pause service illustration'}).click();
  assert.equal(await page.locator('.service-scene:visible').getAttribute('data-running'),'false');
  await page.getByRole('button',{name:'Resume service illustration'}).click();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(() => [...document.querySelectorAll('.service-scene')].find(el => el.checkVisibility())?.dataset.running==='false');
  await page.locator('.footer-main').scrollIntoViewIfNeeded();
  await page.getByRole('button',{name:'Discuss your requirements',exact:true}).click();
  await page.waitForURL('**/#project');
  await page.locator('dialog[open] #project-brief').waitFor();
  assert.deepEqual(errors,[]);
  console.log('Responsive pages, ordered direct navigation, related slider, FAQ, motion preferences and shared footer CTA passed.');
 } finally {await browser.close();}
})().catch(error => {console.error(error);process.exit(1);});

