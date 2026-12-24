import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';
import sanitizeHtml from 'sanitize-html';

const googleTools = ['/google-review-comparison', '/google-review-link-generator', '/google-business-profile-audit'];
const source = ts.transpileModule(readFileSync('src/lib/wordpress-content.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText;
const context = {
  exports: {}, URL, console,
  require: (name) => {
    if (name === 'server-only') return {};
    if (name === 'sanitize-html') return sanitizeHtml;
    if (name === './article-headings.json') {
      return JSON.parse(readFileSync('src/lib/article-headings.json', 'utf8'));
    }
    throw new Error(`Unexpected module: ${name}`);
  },
};
vm.runInNewContext(source, context);
const { articleInvitation, sanitizeWordPressHtml } = context.exports;

test('the Business Hub guide edit is limited to the reviewed WordPress revision', () => {
  const { outputText } = ts.transpileModule(readFileSync('src/lib/business-hub-guide.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const scope = { exports: {} };
  vm.runInNewContext(outputText, scope);
  const { reviseBusinessHubGuide } = scope.exports;
  const post = {
    slug: 'businesses-in-chatgpt-for-service-businesses',
    modified: '2026-12-05T19:44:05.000Z',
    title: 'Existing article',
    content: '<p>Other editorial content</p><ul><li><a href="https://help.openai.com/">OpenAI’s setup guide covers all three situations.</a></li></ul>',
  };
  const edited = reviseBusinessHubGuide(post);
  const listRow = reviseBusinessHubGuide({ ...post, content: undefined });
  assert.equal(listRow.title, edited.title);
  assert.equal(listRow.modified, edited.modified);
  assert.match(edited.searchTitle, /Business Hub/);
  const body = sanitizeWordPressHtml(edited.content, post.slug);
  assert.match(body, /Other editorial content/);
  assert.match(body, /<\/ul>\s*<p>[^<]*<a href="\/services\/chatgpt-business-profile"/);
  for (const untouched of [
    { ...post, modified: '2026-12-13T12:00:00.000Z' },
    { ...post, slug: 'a-different-guide' },
    edited,
  ]) assert.equal(reviseBusinessHubGuide(untouched), untouched);
});

test('uses the article and exact section text to match edits, preserving anchors and newer copy', () => {
  const slug = 'why-digital-marketing-fails-early';
  const original = '<h3 id="offer"><strong>The Bottom Line</strong></h3>';
  const updated = '<h3 id="offer"><strong>When it pays to revisit the offer</strong></h3>';
  const other = '<h2>The Bottom Line for plumbers</h2><h2><a href="/work">The Bottom Line</a></h2>';
  const empty = '<h2 class="wp-block-heading"></h2><h2 id="keep-anchor"></h2>';
  const links = '<p><a href="/insights/service-business-website">landing page</a> and <a href="/insights/local-service-business-google-visibility">city pages</a></p>';
  assert.equal(sanitizeWordPressHtml(original + other + empty + links, slug), updated + other + '<h2 id="keep-anchor"></h2>' + links);
  assert.equal(sanitizeWordPressHtml(original, 'a-new-article'), original);
  assert.match(articleInvitation(slug), /landing page/);
  assert.ok(articleInvitation('a-new-article'));
});

test('preserves editorial internal links while normalizing old public URLs', () => {
  const html = sanitizeWordPressHtml(
    '<p><a href="https://www.truepath406.com/blog/ai-search-visibility-why-local-businesses-are-disappearing/">Related article</a> <a href="/#contact">Ask a question</a></p>',
  );
  assert.ok(html.includes('href="/insights/ai-search-visibility-why-local-businesses-are-disappearing"'));
  assert.ok(html.includes('href="/#contact">Ask a question</a>'));
});

test('booking guide preserves the author’s link and adds only the missing follow-up guide', () => {
  const html = sanitizeWordPressHtml(
    '<p>A missed caller needs attention. Check the follow-up timing.</p><p><a href="https://www.truepath406.com/blog/the-leak-every-home-service-business-should-measure/">Read the call guide</a></p>',
    'home-service-booking',
  );
  assert.equal(html.match(/the-leak-every-home-service-business-should-measure/g)?.length, 1);
  assert.ok(html.includes('>Read the call guide</a>'));
  assert.ok(html.includes('href="/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold"'));
});

test('normalizes legacy services, relative blog links, query strings and fragments', () => {
  assert.ok(sanitizeWordPressHtml('<a href="/solutions/">Services</a>').includes('href="/services"'));
  const html = sanitizeWordPressHtml('<p><a href="http://truepathdigital.com/solutions/lead-velocity/?utm_source=article#process">Response</a><a href="/blog/example/">Article</a><a href="/solutions/demand-audit/">Audit</a><a href="/tools/marketing-checkup/">Worksheet</a></p>');
  assert.ok(html.includes('href="/services/lead-response?utm_source=article#process"'));
  assert.ok(html.includes('href="/insights/example"'));
  assert.ok(html.includes('href="/marketing-audit"'));
  assert.ok(html.includes('href="/checkup"'));
});

test('keeps public downloads on the current site without creating network-path references', () => {
  const html = sanitizeWordPressHtml('<a href="https://truepath406.com/downloads/map.png">Map</a><a href="https://truepath406.com//example.org/">Bad path</a>');
  assert.ok(html.includes('href="/downloads/map.png"'));
  assert.ok(!html.includes('href="//example.org/'));
});

test('repairs only the outdated citations and mislabeled destinations', () => {
  const report = '<p>conversion problem, Google Business Profile, call answer rate</p><a href="https://support.google.com/localservices/answer/7527305?hl=en">Old label</a>';
  assert.ok(sanitizeWordPressHtml(report, 'diagnose-a-slow-month').includes('href="https://support.google.com/business/answer/9918094">Google Business Profile performance metrics</a>'));
  assert.ok(sanitizeWordPressHtml(report).includes('localservices/answer/7527305'));
  const page = sanitizeWordPressHtml('<p>routing problem, service pages, click-to-call taps</p><a href="/services/google-profile">Local Services Ads</a><a href="/services/google-profile">Profile</a><a href="https://support.google.com/adsense/answer/6199883?hl=en">Speed</a>', 'service-business-website');
  assert.ok(page.includes('href="https://business.google.com/us/ad-solutions/local-service-ads/"'));
  assert.ok(page.includes('href="/services/google-profile">Profile</a>'));
  assert.ok(page.includes('href="https://admanager.google.com/home/resources/whats-next-mobile-web/"'));
  const article = sanitizeWordPressHtml('<p>profitable on paper, same-day response, judgment, trust, speed</p><a href="/services/lead-response">Estimate close rate</a>', 'technician-utilization-profit-leak');
  assert.ok(article.includes('href="/insights/how-to-follow-up-on-an-estimate-before-it-goes-cold">Estimate close rate</a>'));
  assert.ok(article.includes('href="/services/lead-response"'));
});

test('leaves external, API and media URLs intact and still sanitizes unsafe HTML', () => {
  const html = sanitizeWordPressHtml('<p>https://truepathdigital.com/blog/quoted/ <a href="//example.com/a/" target="_blank">Source</a><a href="https://admin.truepath406.com/wp-json/">API</a><a href="javascript:alert(1)">Unsafe</a></p><img src="https://admin.truepath406.com/wp-content/uploads/photo.jpg" alt="Work"><script>alert(1)</script>');
  assert.ok(html.includes('https://truepathdigital.com/blog/quoted/'));
  assert.ok(html.includes('href="//example.com/a/"'));
  assert.ok(html.includes('href="https://admin.truepath406.com/wp-json/"'));
  assert.ok(html.includes('src="https://admin.truepath406.com/wp-content/uploads/photo.jpg"'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.ok(!html.includes('javascript:'));
  assert.ok(!html.includes('<script'));
});

test('drops the duplicate empty editor paragraph without losing the article anchor', () => {
  const paragraph = '<p id="ember79">Keep this paragraph</p>';
  assert.equal(sanitizeWordPressHtml('<p id="ember79"></p>' + paragraph), paragraph);
});

test('omits an empty editor image slot and keeps the surrounding article and real images', () => {
  const html = sanitizeWordPressHtml('<figure><img decoding="async" src="https://html.onlineviewer.net/INSERT_URL" alt="Draft description" /></figure><h2>The Missoula Fog Effect</h2><figure><img src="/downloads/map.webp" alt="Map" /></figure>');
  assert.doesNotMatch(html, /INSERT_URL|Draft description/);
  assert.match(html, /The Missoula Fog Effect/);
  assert.ok(html.includes('src="/downloads/map.webp"'));
});

test('supplementary links never nest inside existing editorial anchors', () => {
  const html = sanitizeWordPressHtml('<p><a href="/checkup">response time</a>. Your reviews help. Track your estimate-to-close rate, response time and estimate process.</p>', 'how-to-follow-up-on-an-estimate-before-it-goes-cold');
  assert.ok(html.includes('<a href="/checkup">response time</a>'));
  assert.ok(html.includes('href="/insights/the-leak-every-home-service-business-should-measure"'));
  assert.doesNotMatch(html, /<a\b[^>]*>[^<]*<a\b/);
  assert.ok(html.includes('href="/services/lead-response"'));
});

function validatePageGraph(html, url) {
  const { origin, pathname } = new URL(url);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1, 'One linked schema graph on ' + url);
  const document = JSON.parse(blocks[0][1]);
  assert.equal(document['@context'], 'https://schema.org');
  const graph = document['@graph'];
  const nodes = new Map(graph.map(item => [item['@id'], item]));
  assert.equal(nodes.size, graph.length, 'Duplicate schema ID on ' + url);
  const business = nodes.get(origin + '/#business');
  const author = nodes.get(origin + '/#trevor-riggs');
  const site = nodes.get(origin + '/#website');
  assert.equal(business['@type'], 'Organization');
  assert.equal(business.name, 'True Path Digital');
  assert.equal(site.name, business.name);
  assert.equal(site.url, origin);
  assert.ok(business.sameAs.includes('https://www.linkedin.com/company/true-path-digital/'));
  assert.ok(business.sameAs.includes('https://nextdoor.com/pages/true-path-digital-lolo-mt/'));
  assert.equal(business.email, 'trevor@truepath406.com');
  assert.equal(business.address.addressLocality, 'Lolo');
  assert.ok(!business.address.streetAddress);
  assert.equal(nodes.get(business.founder['@id']), author);
  assert.equal(nodes.get(author.worksFor['@id']), business);
  assert.equal(nodes.get(site.publisher['@id']), business);
  const page = nodes.get(new URL('#webpage', url).href);
  assert.ok(['CollectionPage', 'WebPage'].includes(page['@type']), url);
  assert.equal(page.url, url);
  assert.ok(page.name && page.description);
  assert.equal(nodes.get(page.isPartOf['@id']), site);
  if (pathname !== '/' && pathname !== '/last-ten') {
    const list = nodes.get(page.breadcrumb['@id']);
    assert.equal(list['@type'], 'BreadcrumbList');
    const parent = pathname.startsWith('/services/') ? '/services' : (pathname.startsWith('/insights/') || googleTools.includes(pathname)) ? '/insights' : '';
    const urls = parent ? [origin, origin + parent, url] : [origin, url];
    assert.deepEqual(list.itemListElement.map(step => step.item), urls, url);
    list.itemListElement.forEach((step, index) => {
      assert.equal(step.position, index + 1);
      assert.ok(step.name);
    });
  }
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const plain = value => sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim();
  const visible = plain(main);
  for (const question of page.hasPart ?? []) {
    assert.ok(visible.includes(plain(question.name)), 'Missing question on ' + url);
    assert.ok(visible.includes(plain(question.acceptedAnswer.text)), 'Missing answer on ' + url);
  }
  const entity = nodes.get(page.mainEntity?.['@id']);
  if (['/', '/missoula', '/services/google-profile'].includes(pathname)) {
    assert.match(html, /property="og:site_name" content="True Path Digital"/);
    assert.match(visible, /Trevor Riggs/);
    assert.match(visible, /True Path Digital/);
  }
  if (pathname === '/services/google-profile') {
    assert.equal(entity.serviceType, 'Google Business Profile optimization');
    assert.match(visible, /Google Business Profile help in Missoula/);
    assert.match(main, /href="\/missoula#missoula-searches"/);
    assert.ok(main.includes('href="/missoula#inquiries"'));
    assert.equal((main.match(/action="https:\/\/www\.google\.com\/search"/g) || []).length, 2);
    for (const id of ['4566671', '7107242', '4569145']) {
      assert.ok(main.includes('https://support.google.com/business/answer/' + id));
    }
  }
  if (pathname === '/' || pathname === '/marketing-audit' || pathname === '/last-ten') {
    const audit = nodes.get(origin + '/#under-the-hood-audit');
    assert.equal(audit.offers.url, origin + '/marketing-audit');
    assert.equal(audit.offers.priceCurrency, 'USD');
    assert.equal(String(audit.offers.price), '795');
    assert.ok(visible.includes('$' + audit.offers.price));
  }
  if (pathname === '/missoula') {
    assert.match(main, /href="\/services\/google-profile"/);
    assert.equal(entity.areaServed['@type'], 'City');
    assert.equal(entity.areaServed.name, 'Missoula');
    assert.match(visible, /Missoula/);
    assert.match(visible, /Benchmark Automotive Service/);
    assert.match(visible, /Elite Heating and Air/);
    assert.ok(main.includes('id="inquiries"'));
    assert.match(visible, /Booking rate calculator/);
    assert.match(visible, /Try an example/);
    assert.equal((main.match(/inputMode="numeric"/gi) || []).length, 5);
    assert.match(visible, /\$795/);
  }
  if (pathname.startsWith('/services/') || pathname === '/marketing-audit' || pathname === '/missoula') {
    assert.equal(entity['@type'], 'Service');
    assert.equal(entity.url, url);
    assert.equal(nodes.get(entity.provider['@id']), business);
  }
  if (googleTools.includes(pathname)) {
    assert.equal(page.isAccessibleForFree, true);
    assert.equal(entity['@type'], 'WebApplication');
    assert.equal(entity.url, url);
    assert.equal(String(entity.offers.price), '0');
    assert.equal(nodes.get(entity.publisher['@id']), business);
    assert.doesNotMatch(html, /googletagmanager\.com\/gtm\.js/);
    if (pathname === '/google-review-comparison') assert.match(visible, /No email, phone number or sign-up required/);
  }
  if (pathname === '/checkup') assert.equal(page.isAccessibleForFree, true);
  if (pathname.startsWith('/insights/')) {
    assert.equal(entity['@type'], 'BlogPosting');
    assert.equal(entity.url, url);
    assert.equal(entity['@id'], url + '#article');
    assert.equal(entity.mainEntityOfPage['@id'], page['@id']);
    assert.equal(nodes.get(entity.author['@id']), author);
    assert.equal(nodes.get(entity.publisher['@id']), business);
    assert.equal(plain(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]), plain(entity.headline));
    for (const date of [entity.datePublished, entity.dateModified]) {
      assert.match(date, /Z$/);
      assert.ok(Number.isFinite(Date.parse(date)));
    }
    assert.ok(Date.parse(entity.dateModified) >= Date.parse(entity.datePublished));
    assert.equal(new URL(entity.image[0]).origin, origin, 'Use public images on ' + url);
    assert.equal(entity.image[0], page.primaryImageOfPage.url);
    assert.equal(entity.image[0], html.match(/property="og:image" content="(.*?)"/)[1].replaceAll('&amp;', '&'));
    for (const selector of entity.speakable?.cssSelector ?? []) {
      const target = selector.match(/^\[data-ai-speakable='(.*?)'\]$/);
      assert.ok(target && main.includes('data-ai-speakable="' + target[1] + '"'), url);
    }
    const nextAction = main.match(/<a\b[^>]*action-outline[^>]*href="([^"]+)"/)?.[1];
    assert.match(nextAction, /^\/(?:services\/[^"]+|checkup|marketing-audit)$/, 'Related action on ' + url);
  }
  return entity;
}

// Run against a built Next.js server: SEO_BASE_URL=http://localhost:3001 node --test scripts/test-seo.mjs
test('production sitemap, pages, metadata, internal links and redirects', { skip: !process.env.SEO_BASE_URL }, async () => {
  const base = process.env.SEO_BASE_URL;
  const canonicalOrigin = 'https://truepath406.com';
  const get = (path, options) => fetch(new URL(path, base), options);
  const sitemap = await get('/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  // Only page loc elements, excluding image:loc.
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  assert.ok(urls.includes(`${canonicalOrigin}/checkup`));
  for (const path of googleTools) assert.ok(urls.includes(canonicalOrigin + path));
  assert.ok(urls.includes(`${canonicalOrigin}/services`));
  assert.ok(urls.includes(`${canonicalOrigin}/marketing-audit`));
  assert.ok(urls.includes(`${canonicalOrigin}/missoula`));
  const missoulaCard = await get('/missoula/share');
  assert.equal(missoulaCard.status, 200);
  assert.match(missoulaCard.headers.get('content-type'), /^image\/png/);
  const cardBytes = new DataView(await missoulaCard.arrayBuffer());
  assert.deepEqual([cardBytes.getUint32(16), cardBytes.getUint32(20)], [1200, 630]);
  assert.ok(!urls.includes(`${canonicalOrigin}/last-ten`), 'Keep the campaign out of search results');
  const campaign = await get('/last-ten?utm_source=preview', { redirect: 'manual' });
  assert.equal(campaign.status, 200);
  const campaignHtml = await campaign.text();
  validatePageGraph(campaignHtml, canonicalOrigin + '/last-ten');
  assert.doesNotMatch(campaignHtml, /<nav aria-label="Main"/);
  assert.match(campaignHtml, /name="robots" content="noindex/);
  assert.match(campaignHtml, /property="og:image" content="https:\/\/truepath406\.com\/last-ten\/share"/);
  assert.match(campaignHtml, /href="#request"/);
  assert.match(campaignHtml, /id="request"/);
  assert.match(campaignHtml, /name="challenge"/);
  assert.match(campaignHtml, /href="\/privacy-policy"/);
  assert.match(campaignHtml, /\$795/);
  assert.equal((campaignHtml.match(/<h1(?:\s|>)/g) || []).length, 1);
  const preview = await get('/last-ten/share');
  assert.equal(preview.status, 200);
  assert.match(preview.headers.get('content-type'), /^image\/png/);
  const png = new DataView(await preview.arrayBuffer());
  assert.deepEqual([png.getUint32(16), png.getUint32(20)], [1200, 630], 'Campaign share image size');
  assert.ok(urls.includes(`${canonicalOrigin}/privacy-policy`));
  assert.ok(urls.some((url) => url.includes('/insights/')));
  assert.equal(new Set(urls).size, urls.length);
  const pages = new Map();
  const entities = new Map();
  const titles = new Set();
  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, canonicalOrigin);
    assert.ok(!/^\/(blog|tools|api)(\/|$)/.test(parsed.pathname));
    const response = await get(parsed.pathname, { redirect: 'manual' });
    assert.equal(response.status, 200, url);
    assert.ok(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), url);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="${url}"`), `Self-canonical: ${url}`);
    assert.ok(!/<meta[^>]+(?:name="(?:robots|googlebot)"[^>]+content="[^"]*noindex|content="[^"]*noindex[^"]*"[^>]+name="(?:robots|googlebot)")/i.test(html), url);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /name="description" content="[^"]+"/);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, url);
    assert.ok(html.includes('href="mailto:trevor@truepath406.com"'), `Contact email link: ${url}`);
    assert.match(html, /"email"\s*:\s*"trevor@truepath406\.com"/, `Contact schema: ${url}`);
    assert.doesNotMatch(html, /trevor@truepath(?:digital|consultants)\.com/i, `Obsolete contact email: ${url}`);
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    assert.ok(!titles.has(title), 'Duplicate page title on ' + url);
    titles.add(title);
    entities.set(parsed.pathname, validatePageGraph(html, url));
    pages.set(parsed.pathname, html);
  }
  // Check server-rendered body links separately from repeated site navigation.
  const outgoing = new Map();
  const incoming = new Map([...pages.keys()].map(path => [path, new Set()]));
  for (const [path, html] of pages) {
    const targets = new Set();
    outgoing.set(path, targets);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    for (const [, href] of main.matchAll(/<a\b[^>]*\shref="(\/[^"?#]*)/g)) {
      if (href !== path && pages.has(href)) {
        targets.add(href);
        incoming.get(href).add(path);
      }
    }
  }
  const depth = new Map([['/', 0]]);
  for (const [source, distance] of depth) {
    for (const target of outgoing.get(source)) {
      if (!depth.has(target)) depth.set(target, distance + 1);
    }
  }
  for (const [path, sources] of incoming) {
    assert.ok(depth.has(path), 'No content path from homepage to ' + path);
    assert.ok(sources.size, 'No contextual link to ' + path);
    if (googleTools.includes(path)) {
      assert.ok(depth.get(path) <= 2, 'Tool buried more than two clicks deep: ' + path);
      for (const source of ['/insights', '/services/google-profile', ...googleTools]) {
        if (source !== path) assert.ok(sources.has(source), source + ' should link to ' + path);
      }
      assert.ok([...sources].some(source => source.startsWith('/insights/')), 'Missing article link to ' + path);
    }
  }
  const nav = new Map([
    ['My Work', '/work'],
    ['Services', '/services'],
    ['Marketing Audit', '/marketing-audit'],
    ['Articles &amp; Tools', '/insights'],
  ]);
  const services = [...pages.keys()].filter(path => path.startsWith('/services/'));
  const catalog = entities.get('/services');
  assert.equal(catalog['@type'], 'OfferCatalog');
  assert.deepEqual(new Set(catalog.itemListElement.map(item => new URL(item.itemOffered.url).pathname)),
    new Set([...services, '/marketing-audit']));
  for (const [path, html] of pages) {
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
    assert.ok(header && footer, `Missing site navigation on ${path}`);
    for (const [label, href] of nav) {
      assert.match(header, new RegExp(`<a\\b[^>]*\\bhref="${href}"[^>]*>${label}</a>`), `${path} → ${label}`);
    }
    for (const target of [...services, '/checkup', ...googleTools]) {
      assert.ok(header.includes('href="' + target + '"'), path + ' missing header link to ' + target);
      assert.ok(footer.includes('href="' + target + '"'), path + ' missing footer link to ' + target);
    }
    assert.match(footer, /href="\/#credibility"/);
    assert.match(footer, /href="\/missoula"/);
    assert.doesNotMatch(header + footer, /href="\/last-ten/);
    assert.match(footer, /href="\/marketing-audit"[^>]*>Marketing Audit<\/a>/, path);
  }
  for (const id of ['services', 'audit', 'contact']) {
    assert.ok(pages.get('/').includes(`id="${id}"`), `Missing homepage section #${id}`);
  }
  const serviceMenu = pages.get('/services').match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(serviceMenu, 'Missing Services overview');
  for (const path of pages.keys()) {
    if (path.startsWith('/services/')) assert.ok(serviceMenu.includes(`href="${path}"`), path);
  }
  const projects = [...pages.get('/work').matchAll(/<article\b[^>]+id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(projects.length, entities.get('/work').numberOfItems);
  for (const [, slug, project] of projects) {
    assert.match(project, /href="\/services\//, 'Service link missing from ' + slug);
  }
  assert.match(serviceMenu, /href="\/checkup"/);
  const article = pages.get('/insights/thin-service-pages-look-generic');
  assert.ok(article?.includes('href="/insights/ai-search-visibility-why-local-businesses-are-disappearing"'));
  assert.ok(article.includes('Thin service pages'));
  assert.ok(!/href="https?:\/\/(?:www\.)?truepathdigital\.com/.test(article));
  const checkup = pages.get('/checkup');
  assert.ok(checkup?.includes('property="og:url" content="https://truepath406.com/checkup"'));
  assert.ok(checkup.includes('name="twitter:title" content="Service Business Marketing Checkup | True Path Digital"'));
  const contactResource = await get('/llms.txt');
  assert.equal(contactResource.status, 200);
  const contactText = await contactResource.text();
  assert.ok(contactText.includes('trevor@truepath406.com'));
  assert.doesNotMatch(contactText, /trevor@truepath(?:digital|consultants)\.com/i);
  const robots = await (await get('/robots.txt')).text();
  assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
  assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots));
  for (const bot of ['Googlebot', 'bingbot', 'OAI-SearchBot']) {
    const group = robots.split(/\n\s*\n/).find(block => block.includes('User-Agent: ' + bot));
    assert.ok(group?.includes('Allow: /') && group.includes('Disallow: /api/'), bot);
  }
  const redirects = new Map([
    ['/blog', '/insights'],
    ['/blog/thin-service-pages-look-generic', '/insights/thin-service-pages-look-generic'],
    ['/solutions/review-system', '/services/google-profile'],
    ['/solutions/website-conversion', '/services/website-builds'],
    ['/solutions/lead-velocity', '/services/lead-response'],
    ['/solutions', '/services'],
    ['/solutions/demand-audit', '/marketing-audit'],
    ['/trust-calculator', '/marketing-audit'],
    ['/tools/marketing-checkup', '/checkup'],
    ['/tools/hvac-marketing-checkup', '/checkup'],
  ]);
  for (const [from, to] of redirects) {
    const response = await get(from, { redirect: 'manual' });
    assert.equal(response.status, 308, from);
    assert.equal(new URL(response.headers.get('location'), base).pathname + new URL(response.headers.get('location'), base).hash, to, from);
  }
  for (const path of ['/hello-world', '/insights/does-not-exist-seo-audit']) {
    assert.equal((await get(path)).status, 404, path);
  }
  for (const path of ['/tools/marketing-checkup/email-preview', '/tools/hvac-marketing-checkup/email-preview']) {
    assert.equal((await get(path)).status, 404, path);
  }
  const internalPaths = new Set();
  const sections = new Set();
  const destinations = new Map([...pages, ['/last-ten', campaignHtml]]);
  const recommended = new Set();
  const articles = [...pages.keys()].filter(path => path.startsWith('/insights/'));
  for (const [sourcePath, html] of destinations) {
    sanitizeHtml(html, { transformTags: { a: (tagName, attribs) => {
      if (attribs.href) {
        const url = new URL(attribs.href, new URL(sourcePath, canonicalOrigin));
        assert.ok(!['truepathdigital.com', 'www.truepathdigital.com', 'www.truepath406.com'].includes(url.hostname), attribs.href);
        if (url.origin === canonicalOrigin) {
          assert.match(attribs.href, /^(?:\/(?!\/)|#)/, sourcePath + ' → ' + attribs.href);
          if (url.pathname.startsWith('/insights/')) {
            assert.ok(pages.has(url.pathname), 'Article missing from sitemap: ' + url.pathname);
            if (articles.includes(sourcePath) && !url.hash) {
              assert.notEqual(sourcePath, url.pathname, 'Article links to itself: ' + sourcePath);
              recommended.add(url.pathname);
            }
          }
          internalPaths.add(url.pathname);
          if (url.hash && destinations.has(url.pathname)) {
            const id = decodeURIComponent(url.hash.slice(1));
            assert.ok(destinations.get(url.pathname).includes(`id="${id}"`),
              `Missing section from ${sourcePath} to ${url.pathname}${url.hash}`);
            sections.add(url.pathname + url.hash);
          }
        }
      }
      return { tagName, attribs };
    } } });
  }
  const blogPosts = entities.get('/insights').blogPost;
  assert.deepEqual(new Set(blogPosts.map(item => item['@id'])),
    new Set(articles.map(path => entities.get(path)['@id'])));
  for (const path of articles) {
    const image = entities.get(path).image[0].replaceAll('&', '&amp;');
    assert.ok(xml.includes('<image:loc>' + image + '</image:loc>'), 'Sitemap image mismatch on ' + path);
    assert.ok(recommended.has(path), 'No incoming link from another article: ' + path);
    assert.ok(pages.get('/insights').includes('href="' + path + '"'), 'Missing from article index: ' + path);
  }
  for (const path of internalPaths) {
    assert.equal((await get(path, { redirect: 'manual' })).status, 200, `Internal link: ${path}`);
  }
  console.log(`Verified ${urls.length} sitemap pages, ${internalPaths.size} internal paths, ${sections.size} section links, metadata, contact email, CMS article HTML, robots, redirects and 404s.`);
});
