async function checkBootstrap() {
 const { default: assert } = await import('node:assert/strict');
 const fs = await import('node:fs');
 const vm = await import('node:vm');
 const { default: ts } = await import('typescript');
 const js = ts.transpileModule(fs.readFileSync('src/components/AdSenseBridge.tsx', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
 function run({ enabled = false, consent = false, eligible = true, tag = true, loaded = false } = {}) {
  const effects = [], events = {};
  const win = loaded ? { adsbygoogle: { loaded: true, pauseAdRequests: 1 } } : {}; let ready = false;
  const state = { adConsentAllowed: () => consent, subscribeToAds: () => () => {}, setAdScriptReady: () => { ready=true; } };
  const script = { addEventListener: (name, callback) => { events[name]=callback; }, removeEventListener: name => { delete events[name]; } };
  const doc = { querySelector: selector => { assert.match(selector, /adsbygoogle\.js/); return tag ? script : null; }, createElement: () => assert.fail('the tag must stay static') };
  const modules = { react: { useEffect: callback => effects.push(callback), useSyncExternalStore: (_,get) => get() }, 'next/navigation': {usePathname: () => '/en/guide/airport-to-seoul'}, '@/lib/site': { ADSENSE: {client:'ca-pub-1234567890123456',enabled}}, '@/lib/ad-consent':state, '@/lib/monetization-policy': {adEligiblePath: () => eligible} };
  const exports = {}; vm.runInNewContext(js, { exports, require:id => { assert(modules[id],id); return modules[id]; }, window:win, document:doc });
  exports.AdSenseBridge(); assert.equal(effects.length,2);
  const cleanup=effects[0](); const detach=effects[1]();
  return { win, events, cleanup, detach, ready: () => ready };
 }
 for(const enabled of [false,true]) {
  const x=run({enabled}); assert.equal(x.win.adsbygoogle.pauseAdRequests,1); assert.equal(x.ready(),false);
  x.events.load(); assert(x.ready());
 }
 const granted=run({enabled:true,consent:true}); assert.equal(granted.win.adsbygoogle.pauseAdRequests,0); granted.cleanup(); assert.equal(granted.win.adsbygoogle.pauseAdRequests,1);
 assert.equal(run({enabled:false,consent:true}).win.adsbygoogle.pauseAdRequests,1);
 assert.equal(run({enabled:true,consent:true,eligible:false}).win.adsbygoogle.pauseAdRequests,1);
 assert(run({loaded:true}).ready());
 const blocked=run({tag:false}); assert.equal(blocked.ready(),false); assert.equal(blocked.win.adsbygoogle.pauseAdRequests,1);
 const waiting=run(); waiting.detach(); assert.equal(waiting.events.load,undefined);
 const layout=fs.readFileSync('src/app/[locale]/layout.tsx','utf8');
 assert(layout.indexOf('ks2-google-consent-default') < layout.indexOf('pagead/js/adsbygoogle.js'), 'requests must be paused before the tag');
 console.log('CMP bootstrap: static tag after pause default, consent gate, disabled ads, ineligible pages, ready detection and cleanup PASS');
}

checkBootstrap().catch(error => { console.error(error); process.exitCode = 1; });
