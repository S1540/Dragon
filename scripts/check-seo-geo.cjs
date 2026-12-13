const assert = require('node:assert/strict');

const origin = process.argv[2] || 'http://localhost:3000';
const canonical = 'https://dragonmedia.co.in';
const pages = [
  ['website-development', '15,000'], ['ecommerce-development', '18,000'],
  ['mobile-app-development', '30,000'], ['digital-marketing', '20,000'],
  ['seo-geo-services', '25,000'], ['creative-business-automation', '30,000'],
];

async function get(path) {
  const response = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(120000) });
  assert.equal(response.status, 200, path);
  return { response, text: await response.text() };
}

(async () => {
  const titles = new Set();
  for (const path of ['/', '/services', ...pages.map(([slug]) => `/services/${slug}`)]) {
    const { text } = await get(path);
    const html = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: single H1`);
    const canonicalHref = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonicalHref?.replace(/\/$/, ''), `${canonical}${path}`.replace(/\/$/, ''), `${path}: self canonical`);
    assert(html.includes('name="description"'), `${path}: description`);
    assert(html.includes('name="robots" content="index, follow"'), `${path}: indexing allowed`);
    assert(html.includes('property="og:url"'), `${path}: social metadata`);
    assert(html.includes('Final pricing may increase or decrease'), `${path}: visible pricing condition`);
    assert(html.includes('Pricing is negotiable'), `${path}: negotiability`);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert(title && !titles.has(title), `${path}: unique title`); titles.add(title);
    const graphs = [...text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    assert(graphs.length, `${path}: JSON-LD present`);
    const nodes = graphs.flatMap(graph => graph['@graph'] || [graph]);
    assert(nodes.some(node => node['@type'] === 'Organization'), `${path}: organization`);
    const expected = pages.find(([slug]) => path === `/services/${slug}`);
    if (expected) {
      assert(html.includes(`₹${expected[1]}`), `${path}: current price`);
      const service = nodes.find(node => node['@type'] === 'Service');
      assert(service?.description.includes(`₹${expected[1]}`), `${path}: schema price matches`);
      assert(service.offers.description.includes('not fixed quotes'), `${path}: schema estimate caveat`);
      assert(!Object.hasOwn(service.offers, 'price'), `${path}: no misleading fixed offer price`);
      assert(nodes.some(node => node['@type'] === 'BreadcrumbList'), `${path}: breadcrumbs`);
    }
  }
  const { text: sitemap } = await get('/sitemap.xml');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(new Set(urls).size, urls.length, 'canonical sitemap URLs are unique');
  assert(urls.length >= 48, 'overview and specialist pages are in the sitemap');
  for (const [slug] of pages) assert(urls.includes(`${canonical}/services/${slug}`));
  assert(urls.every(url => url.startsWith(`${canonical}/`)));
  const { text: robots } = await get('/robots.txt');
  for (const agent of ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot']) assert(robots.includes(`User-Agent: ${agent}`), agent);
  assert(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
  for (const path of ['/llms.txt', '/llms-full.txt']) {
    const { text, response } = await get(path);
    assert(response.headers.get('content-type').includes('text/plain'));
    assert(text.includes('Pricing is negotiable'));
    for (const [slug, price] of pages) { assert(text.includes(`${canonical}/services/${slug}`)); assert(text.includes(`₹${price}`)); }
    assert(!/₹40,000|₹45,000|₹70,000/.test(text), `${path}: no old prices`);
    for (const url of urls.filter(url => url.includes('/services/'))) assert(text.includes(url), `${path}: complete service route coverage`);
  }
  const image = await fetch(`${origin}/opengraph-image`);
  assert.equal(image.status, 200); assert(image.headers.get('content-type').includes('image/png'));
  const missing = await fetch(`${origin}/services/not-a-real-service`);
  assert.equal(missing.status, 404, 'unknown services return 404');
  console.log('PASS: overview metadata, current prices, JSON-LD, complete sitemap and AI text coverage, crawler rules, social image and 404.');
})().catch(error => { console.error(error); process.exitCode = 1; });
