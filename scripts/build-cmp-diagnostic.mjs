import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Temporary, noindex diagnostics. Never resumes ad requests or creates ad slots.
const output = process.argv[2];
if (!output) throw new Error('Supply a dedicated diagnostic output directory.');
mkdirSync(output, { recursive: true });
const client = 'ca-pub-3903283205758156';
const tag = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
const observer = `
(() => {
  const started = performance.now();
  const events = [];
  let listening = false;
  let pinged = false;
  let sequence = 0;
  const resourceName = name => { try { const u = new URL(name); return u.origin + u.pathname; } catch { return ''; } };
  const record = (kind, data) => { events.push({ seconds: Math.round((performance.now() - started) / 1000), kind, data }); };
  window.cmpDiagnosticRecord = record;
  window.addEventListener('error', event => record('error', event.target?.src ? resourceName(event.target.src) : String(event.message || 'resource error')), true);
  const observe = () => {
    if (typeof window.__tcfapi === 'function' && !pinged) {
      pinged = true;
      window.__tcfapi('ping', 2, (data, success) => record('tcf-ping', { success, cmpLoaded: data?.cmpLoaded, cmpStatus: data?.cmpStatus, gdprApplies: data?.gdprApplies }));
    }
    if (typeof window.__tcfapi === 'function' && !listening) {
      listening = true;
      window.__tcfapi('addEventListener', 2, (data, success) => record('tcf-event', { success, cmpStatus: data?.cmpStatus, eventStatus: data?.eventStatus, gdprApplies: data?.gdprApplies, storage: data?.purpose?.consents?.[1], personalization: data?.purpose?.consents?.[4], googleVendor: data?.vendor?.consents?.[755] }));
    }
    const box = document.getElementById('diagnostic');
    if (!box) return;
    const state = {
      variant: document.documentElement.dataset.variant,
      elapsedSeconds: Math.round((performance.now() - started) / 1000),
      sample: ++sequence,
      initialPauseAssignedBeforeTag: true,
      pauseProperty: Object.getOwnPropertyDescriptor(window.adsbygoogle || {}, 'pauseAdRequests')?.set ? 'Google setter-only; not readable as a boolean' : window.adsbygoogle?.pauseAdRequests,
      resumeCallsByThisPage: 0,
      standardTagPresent: !!document.getElementById('diagnostic-adsense'),
      tcfApiPresent: typeof window.__tcfapi === 'function',
      googleFcPresent: typeof window.googlefc !== 'undefined',
      revocationApiPresent: typeof window.googlefc?.showRevocationMessage === 'function',
      scripts: [...document.scripts].map(s => s.src).filter(s => /googlesyndication|fundingchoices/.test(s)).map(resourceName),
      frames: [...document.querySelectorAll('iframe')].map(f => ({id: f.id, title: f.title, src: resourceName(f.src)})),
      googleResources: performance.getEntriesByType('resource').filter(r => /googlesyndication|fundingchoices|doubleclick/.test(r.name)).map(r => ({name: resourceName(r.name), durationMs: Math.round(r.duration)})),
      events
    };
    box.textContent = JSON.stringify(state, null, 2);
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('refresh').addEventListener('click', observe);
    observe();
    const timer = setInterval(observe, 1000);
    setTimeout(() => { clearInterval(timer); observe(); }, 45000);
  });
})();`;
const callback = `
window.googlefc = window.googlefc || {};
window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
window.googlefc.callbackQueue.push({CONSENT_API_READY: () => window.cmpDiagnosticRecord('CONSENT_API_READY', true)});`;

for (const variant of ['plain', 'callback', 'dynamic']) {
  const loader = variant === 'dynamic'
    ? `<script>document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('script'); s.id = 'diagnostic-adsense'; s.async = true; s.crossOrigin = 'anonymous'; s.src = ${JSON.stringify(tag)}; s.onload = () => window.cmpDiagnosticRecord('standard-tag-load', true); s.onerror = () => window.cmpDiagnosticRecord('standard-tag-error', true); document.head.appendChild(s); });</script>`
    : `<script id="diagnostic-adsense" async crossorigin="anonymous" src="${tag}" onload="window.cmpDiagnosticRecord('standard-tag-load', true)" onerror="window.cmpDiagnosticRecord('standard-tag-error', true)"></script>`;
  const html = `<!doctype html>
<html lang="en" data-variant="${variant}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>K-SPOT temporary CMP diagnostic — ${variant}</title>
<script>window.adsbygoogle = window.adsbygoogle || []; window.adsbygoogle.pauseAdRequests = 1;</script>
<script>${observer}</script>
${variant === 'plain' ? '' : `<script>${callback}</script>`}
${loader}
<style>body{font:16px system-ui;max-width:900px;margin:32px auto;padding:0 16px;color:#172137;background:white}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f4f5f7;padding:16px;font-size:13px}button{padding:12px}</style></head>
<body><h1>Temporary CMP diagnostic: ${variant}</h1><p>Ad requests are paused. This page does not create ad units, resume advertising, load Analytics or use the site's React application.</p><p>No consent strings or cookies are displayed or sent to K-SPOT. Diagnostic output stays in this page.</p><button id="refresh">Refresh diagnostic status</button><pre id="diagnostic">Waiting for page initialization</pre></body></html>`;
  writeFileSync(resolve(output, `cmp-${variant}-20260922.html`), html);
}
console.log('Created three temporary CMP comparison pages. Ad requests remain paused.');
