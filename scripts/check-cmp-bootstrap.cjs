async function checkBootstrap() {
 const { default: assert } = await import('node:assert/strict');
 const fs = await import('node:fs');
 const vm = await import('node:vm');
 const { default: ts } = await import('typescript');
 const filename = 'src/components/AdSenseBridge.tsx';
 const js = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
 function run({ enabled = false, consent = false, eligible = true } = {}) {
  const effects = [], elements = new Map(), events = {};
  const win = {}; let ready = false;
  const state = { adConsentAllowed: () => consent, subscribeToAds: () => () => {}, setAdConsent: value => { if(!value && win.adsbygoogle) win.adsbygoogle.pauseAdRequests=1; }, setAdScriptReady: () => { ready=true; }, setCmpReady: () => {} };
  const doc = { getElementById: id => elements.get(id), createElement: () => ({ addEventListener: (name, callback) => { events[name]=callback; }, remove() { elements.delete(this.id); } }), head: { appendChild(script) { assert.equal(win.adsbygoogle.pauseAdRequests, enabled && consent && eligible ? 0 : 1); elements.set(script.id,script); } } };
  const modules = { react: { useEffect: callback => effects.push(callback), useSyncExternalStore: (_,get) => get() }, 'next/navigation': {usePathname: () => '/en/guide/airport-to-seoul'}, '@/lib/site': { ADSENSE: {client:'ca-pub-1234567890123456',cmpPublished:true,enabled}}, '@/lib/ad-consent':state, '@/lib/monetization-policy': {contentPath: () => eligible} };
  const exports = {}; vm.runInNewContext(js, { exports, require:id => { assert(modules[id],id); return modules[id]; }, window:win, document:doc });
  exports.AdSenseBridge(); const cleanup=effects[0]();
  return { win, elements, events, cleanup, rerun: effects[0], ready: () => ready };
 }
 for(const enabled of [false,true]) {
  const x=run({enabled}); assert.equal(x.elements.size,1); assert.equal(x.win.adsbygoogle.pauseAdRequests,1);
  x.events.load(); assert(x.ready()); x.rerun(); assert.equal(x.elements.size,1);
  x.events.error(); assert.equal(x.elements.size,0); assert.equal(x.win.adsbygoogle.pauseAdRequests,1);
  x.rerun(); assert.equal(x.elements.size,1);
 }
 const granted=run({enabled:true,consent:true}); assert.equal(granted.win.adsbygoogle.pauseAdRequests,0); granted.cleanup(); assert.equal(granted.win.adsbygoogle.pauseAdRequests,1);
 assert.equal(run({enabled:false,consent:true}).win.adsbygoogle.pauseAdRequests,1);
 assert.equal(run({eligible:false}).elements.size,0);
 console.log('CMP bootstrap: paused before insertion, consent gate, disabled ads, duplicate load, retry and cleanup PASS');
}

checkBootstrap().catch(error => { console.error(error); process.exitCode = 1; });
