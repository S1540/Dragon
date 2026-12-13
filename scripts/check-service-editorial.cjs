const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
const base=process.env.CHECK_URL || 'http://localhost:3000';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/services/frontend-development',{waitUntil:'networkidle',timeout:120000});
  assert.equal(await page.locator('.service-stack-layer').count(),0);
  await page.screenshot({path:'artifacts/service-open-hero-1440.png'});
  await page.locator('.service-journey-step').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(100);
  const before=await page.locator('.service-journey').evaluate(el=>Number(el.style.getPropertyValue('--journey-progress')));
  await page.screenshot({path:'artifacts/service-open-journey-1440.png'});
  await page.locator('.service-journey-step').last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(100);
  const after=await page.locator('.service-journey').evaluate(el=>Number(el.style.getPropertyValue('--journey-progress')));
  assert(after>before,'Scroll changes actual scope progress');
  assert.equal(await page.locator('.service-journey-count>span').innerText(),'04');
  await page.locator('.service-regions').scrollIntoViewIfNeeded();
  await page.screenshot({path:'artifacts/service-open-regions-1440.png'});
  await page.locator('.service-recommendations').scrollIntoViewIfNeeded();
  await page.screenshot({path:'artifacts/service-open-related-1440.png'});
  for(const selector of ['.service-region-card','.service-related-card','.service-faq-item']){
   assert.equal(await page.locator(selector).first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');
   assert(await page.locator(selector).first().evaluate(el=>parseFloat(getComputedStyle(el).borderRadius))<=4);
  }
  for(const width of [390,320]){
   await page.setViewportSize({width,height:900});
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
   await page.screenshot({path:`artifacts/service-open-hero-${width}.png`});
   await page.locator('.service-journey-step').first().scrollIntoViewIfNeeded();
   await page.screenshot({path:`artifacts/service-open-journey-${width}.png`});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  }
  await page.getByRole('button',{name:'Open navigation menu',exact:true}).click();
  await page.getByRole('navigation',{name:'Mobile navigation',exact:true}).getByRole('button',{name:'Services',exact:true}).click();
  await page.locator('.dm-mega').getByRole('link',{name:'WooCommerce development',exact:true}).click();
  await page.waitForURL('**/services/woocommerce-development');
  assert.equal(new URL(page.url()).hash,'');
  assert.deepEqual(errors,[]);
  console.log('Open sections, live progress, low-radius styling, mobile layout and direct mobile navigation passed.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
