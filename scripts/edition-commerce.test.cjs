/* eslint-disable @typescript-eslint/no-require-imports -- Node CJS harness compiles the actual TypeScript route modules. */
// Run: node --test scripts/edition-commerce.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) {
  return resolve.call(this, name.startsWith('@/') ? path.join(root, 'src', name.slice(2)) : name, ...args);
};
Module._extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX },
}).outputText, file);
Module._extensions['.tsx'] = Module._extensions['.ts'];
const commerce = require('../src/lib/edition-commerce.ts');
const { GET: download } = require('../src/app/api/editions/old-seoul-on-screen/download/route.ts');
const { NextRequest } = require('next/server');
const { notifyOperator } = require('../src/lib/notify.ts');
const { recordEditionPurchase } = require('../src/lib/edition-purchase-analytics.ts');
const { ANALYTICS_EVENT } = require('../src/lib/analytics-events.ts');
const originalEnv = { ...process.env };
const originalFetch = global.fetch;
const originalCwd = process.cwd();
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'kspot-commerce-test-'));
let checkout, transaction, calls, product;
const goodCheckout = () => ({ id: 'ch_test', mode: 'test', status: 'completed', product: 'prod_test', order: {
  id: 'ord_test', status: 'paid', amount_paid: 490, tax_amount: 45, currency: 'USD', transaction: 'tran_test',
} });
test.beforeEach(() => {
  Object.assign(process.env, { NODE_ENV: 'production', CREEM_TEST_MODE: '1', CREEM_API_KEY: 'test-fixture-key', CREEM_EDITION_PRODUCT_ID: 'prod_test', EDITION_ACCESS_SECRET: 'test-only-fixture-secret' });
  delete process.env.DISCORD_WEBHOOK_URL; delete process.env.RESEND_API_KEY; delete process.env.CONTACT_FORWARD_EMAIL;
  checkout = goodCheckout(); transaction = { id: 'tran_test', order: 'ord_test', status: 'paid', refunded_amount: null };
  product = { price: 490, currency: 'USD', billing_type: 'onetime', status: 'active' }; calls = [];
  global.fetch = async (input, options = {}) => {
    const url = new URL(input); calls.push({url, options});
    return Response.json(url.pathname === '/v1/products' ? product : url.pathname === '/v1/transactions' ? transaction :
      options.method === 'POST' ? {checkout_url: 'https://www.creem.io/test/payment/test-fixture'} : checkout);
  };
});
test.afterEach(() => { process.chdir(originalCwd); global.fetch = originalFetch; delete global.window;
  for (const key of Object.keys(process.env)) if (!(key in originalEnv)) delete process.env[key];
  Object.assign(process.env, originalEnv);
});
test.after(() => fs.rmSync(scratch, {recursive:true,force:true}));
const confirm = () => commerce.confirmEditionCheckout('ch_test');
test('confirmed purchase uses paid amount excluding tax and the provider order ID', async () => {
  assert.deepEqual(await confirm(), {ok:true,checkoutId:'ch_test',orderId:'ord_test',mode:'creem',testMode:true,value:4.45,tax:0.45,currency:'USD'});
});
test('discounted purchases use the actual discounted amount, not the catalog price', async () => {
  checkout.order.amount_paid = 300; checkout.order.tax_amount = 0; assert.equal((await confirm()).value,3);
});
test('completed checkout with pending, refunded, or missing order never grants access', async () => {
  for (const status of ['pending','refunded','unpaid']) {checkout.order.status=status;assert.equal((await confirm()).ok,false);}
  checkout.order = 'ord_test'; assert.equal((await confirm()).ok,false);
});
test('paid order with incomplete checkout never grants access', async () => {checkout.status='pending';assert.equal((await confirm()).ok,false);});
test('wrong product and mismatched checkout ID are rejected', async () => {
  checkout.product='prod_other';assert.equal((await confirm()).reason,'wrong-product');
  checkout=goodCheckout();checkout.id='ch_other';assert.equal((await confirm()).ok,false);
});
test('test and live provider modes cannot cross', async () => {checkout.mode='prod';assert.equal((await confirm()).ok,false);});
test('missing amount, bad currency and impossible tax cannot emit made-up revenue', async () => {
  delete checkout.order.amount_paid;assert.equal((await confirm()).ok,false);
  checkout=goodCheckout();checkout.order.currency='JPY';assert.equal((await confirm()).ok,false);
  checkout=goodCheckout();checkout.order.tax_amount=500;assert.equal((await confirm()).ok,false);
});
test('full refund, disputed payment and wrong transaction invalidate access', async () => {
  transaction.refunded_amount=490;assert.equal((await confirm()).ok,false);
  transaction.refunded_amount=null;transaction.status='disputed';assert.equal((await confirm()).ok,false);
  transaction.status='paid';transaction.order='ord_other';assert.equal((await confirm()).ok,false);
});
test('provider errors fail closed', async () => {
  global.fetch=async()=>new Response('',{status:503});assert.equal((await confirm()).reason,'provider-error');
  global.fetch=async()=>{throw new Error('offline')};assert.equal((await confirm()).ok,false);
});
test('production cannot authorize local-demo orders', async () => {assert.equal((await commerce.confirmEditionCheckout('local_demo','local')).ok,false);});
test('no download secret means no checkout session is created', async () => {
  delete process.env.EDITION_ACCESS_SECRET;
  await assert.rejects(commerce.createEditionCheckout('https://preview.example','ko'));assert.equal(calls.length,0);
});
test('store price mismatch stops checkout before charging is possible', async () => {
  product.price=590;await assert.rejects(commerce.createEditionCheckout('https://preview.example','ko'));assert.equal(calls.length,1);
});
test('missing deliverable stops checkout before creating a session', async () => {
  process.chdir(scratch);await assert.rejects(commerce.createEditionCheckout('https://preview.example','ko'));assert.equal(calls.length,0);
});
test('checkout retains locale, preview origin and debug flag', async () => {
  const result=await commerce.createEditionCheckout('https://preview.example','ko',true);
  assert.equal(result.testMode,true);
  const payload=JSON.parse(calls[1].options.body);
  assert.equal(payload.success_url,'https://preview.example/ko/editions/old-seoul-on-screen/success?ga_debug=1');
  assert.equal(payload.product_id,'prod_test');
});
test('access token rejects modification, wrong signatures and expiry', () => {
  const token=commerce.issueEditionAccessToken('ch_test');assert.equal(commerce.verifyEditionAccessToken(token),true);
  assert.equal(commerce.verifyEditionAccessToken(token+'bad'),false);assert.equal(commerce.verifyEditionAccessToken('bad'),false);
  const now=Date.now;Date.now=()=>now()+401*24*60*60*1000;
  try {assert.equal(commerce.verifyEditionAccessToken(token),false);} finally {Date.now=now;}
});
test('download delivers the exact PDF only after checking payment again', async () => {
  const token=commerce.issueEditionAccessToken('ch_test');
  const response=await download(new NextRequest('https://example.test/api/download?token='+token));
  assert.equal(response.status,200);assert.match(response.headers.get('content-disposition'),/v1\.3-en\.pdf/);
  assert.equal(response.headers.get('cache-control'),'private, no-store');
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), fs.readFileSync(path.join(root,'output/pdf',commerce.OLD_SEOUL_PDF_FILENAME)));
  transaction.refunded_amount=490;
  assert.equal((await download(new NextRequest('https://example.test/api/download?token='+token))).status,403);
});
test('download rejects unsigned URLs and temporary provider failures', async () => {
  assert.equal((await download(new NextRequest('https://example.test/api/download'))).status,403);
  const token=commerce.issueEditionAccessToken('ch_test');global.fetch=async()=>new Response('',{status:503});
  assert.equal((await download(new NextRequest('https://example.test/api/download?token='+token))).status,503);
});
function browser() {
  const w=new EventTarget(); const data=new Map();
  w.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
  global.window=w;return w;
}
const purchase=(orderId,extra={})=>({editionSlug:'old-seoul-on-screen',orderId,value:4.45,tax:0.45,currency:'USD',mode:'creem',testMode:false,...extra});
test('purchase is not marked until a listener accepts it, then deduplicates', () => {
  const w=browser();const p=purchase('ord_ack');recordEditionPurchase(p);const events=[];
  w.addEventListener(ANALYTICS_EVENT,e=>{events.push(e.detail);e.preventDefault();});
  recordEditionPurchase(p);recordEditionPurchase(p);assert.equal(events.length,1);assert.equal(events[0].value,4.45);
});
test('persisted order IDs prevent events on a new page and blocked storage stays usable', () => {
  const w=browser();let count=0;w.addEventListener(ANALYTICS_EVENT,e=>{count++;e.preventDefault()});
  w.localStorage.setItem('ks2-purchase:v2:live:ord_old','1');recordEditionPurchase(purchase('ord_old'));assert.equal(count,0);
  w.localStorage={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
  recordEditionPurchase(purchase('ord_blocked'));recordEditionPurchase(purchase('ord_blocked'));assert.equal(count,1);
});
test('test purchases use a separate event and local demos emit no revenue', () => {
  const w=browser();const names=[];w.addEventListener(ANALYTICS_EVENT,e=>{names.push(e.detail.name);e.preventDefault()});
  recordEditionPurchase(purchase('ord_test_event',{testMode:true}));recordEditionPurchase(purchase('ord_demo',{mode:'local'}));
  assert.deepEqual(names,['trip_edition_test_purchased']);
});
test('operator notification never reports a failed Discord response as delivered', async () => {
  process.chdir(scratch);process.env.DISCORD_WEBHOOK_URL='https://example.test/webhook';global.fetch=async()=>new Response('',{status:429});
  assert.deepEqual(await notifyOperator({kind:'test',subject:'test',text:'fixture',logFile:'test.jsonl',logEntry:{fixture:true}}),{delivered:false});
  global.fetch=async()=>new Response(null,{status:204});
  assert.deepEqual(await notifyOperator({kind:'test',subject:'test',text:'fixture',logFile:'test.jsonl',logEntry:{fixture:true}}),{delivered:true});
});

test('the real analytics bridge maps live purchase once, excludes test revenue, and removes private URL data', () => {
  const React = require('react');
  const navigation = require('next/navigation');
  const navigationModule = require.cache[require.resolve('next/navigation')];
  navigationModule.exports = {...navigation, usePathname: () => '/en/success'};
  const oldEffect = React.useEffect, oldStore = React.useSyncExternalStore;
  const w = browser(); let cleanup;
  w.location = {search:'?ga_debug=1&checkout_id=private',href:'https://example.test/en/success?ga_debug=1&checkout_id=private&customer_id=hidden&signature=secret'};
  w.sessionStorage = w.localStorage;
  global.document = {referrer:'https://example.test/en/success?token=secret'};
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = 'G-TESTFIXTURE';
  React.useEffect = fn => {cleanup = fn();}; React.useSyncExternalStore = () => true;
  const log = console.info;console.info = () => {};
  try {
    const {AnalyticsBridge} = require('../src/components/AnalyticsBridge.tsx');
    AnalyticsBridge();
    recordEditionPurchase(purchase('ord_bridge'));recordEditionPurchase(purchase('ord_bridge'));
    recordEditionPurchase(purchase('ord_bridge_test',{testMode:true}));
    const events=w.dataLayer.filter(row=>row[0]==='event');
    assert.equal(events.filter(row=>row[1]==='purchase').length,1);
    assert.equal(events.find(row=>row[1]==='purchase')[2].value,4.45);
    assert.equal(events.find(row=>row[1]==='purchase')[2].tax,0.45);
    assert.equal(events.find(row=>row[1]==='purchase')[2].transaction_id,'ord_bridge');
    assert(!JSON.stringify(w.dataLayer).includes('private'));assert(!JSON.stringify(w.dataLayer).includes('secret'));
    w.location.href='https://example.test/en/editions';
    require('../src/lib/analytics-events.ts').emitAnalyticsEvent('trip_edition_viewed');
    assert.equal(w.dataLayer.at(-1)[2].page_location,'https://example.test/en/editions');
  } finally {navigationModule.exports = navigation;cleanup?.();React.useEffect=oldEffect;React.useSyncExternalStore=oldStore;console.info=log;delete global.document;}
});

const { EDITION_PDF_FILES } = require('../src/data/edition-pdf-files.ts');
test('one confirmed order downloads all six independent language files without bypassing payment', async () => {
  const token = commerce.issueEditionAccessToken('ch_test');
  for (const [locale, filename] of Object.entries(EDITION_PDF_FILES)) {
    const response = await download(new NextRequest(`https://example.test/api/download?token=${token}&locale=${locale}`));
    assert.equal(response.status, 200, locale);
    assert(response.headers.get('content-disposition').includes(filename));
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), fs.readFileSync(path.join(root, 'output/pdf', filename)));
  }
  for (const locale of ['fr', '../secret', 'zh-TW']) {
    assert.equal((await download(new NextRequest(`https://example.test/api/download?token=${token}&locale=${encodeURIComponent(locale)}`))).status, 400);
  }
  transaction.refunded_amount = 490;
  assert.equal((await download(new NextRequest(`https://example.test/api/download?token=${token}&locale=zh-hant`))).status, 403);
});
test('Traditional Chinese checkout preserves return and document language', async () => {
  await commerce.createEditionCheckout('https://preview.example', 'zh-hant', true);
  const payload = JSON.parse(calls[1].options.body);
  assert.equal(payload.success_url, 'https://preview.example/zh-hant/editions/old-seoul-on-screen/success?ga_debug=1');
  assert.equal(payload.metadata.pdf_locale, 'zh-hant');
});
