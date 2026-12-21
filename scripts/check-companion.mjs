// Run with Node; transpile only the local data modules needed for these assertions.
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import ts from 'typescript';
const load = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (id, parent, ...args) {
  const resolved = id.startsWith('@/') ? path.join(root, 'src', id.slice(2)) : id;
  const candidate = resolved.startsWith('.') && parent?.filename ? path.resolve(path.dirname(parent.filename), resolved) : resolved;
  return originalResolve.call(this, path.isAbsolute(candidate) && fs.existsSync(candidate + '.ts') ? candidate + '.ts' : resolved, parent, ...args);
};
load.extensions['.ts'] = function (module, filename) {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true, resolveJsonModule: true } }).outputText, filename);
};
const { companionAnswer: answer } = load('../src/lib/companion-answer.ts');
const { allShows, allSpots } = load('../src/lib/data.ts');
const { lShow, lSpot } = load('../src/lib/localize.ts');
const { getGuideDecision } = load('../src/data/guide-decisions.ts');
const { EDITION_OPERATIONS } = load('../src/data/edition-operations-copy.ts');
const copy = load('../src/data/l10n/companion-copy.json');
const base = { path: '/', savedIds: [], myLens: null };
const tests = [];
function check(label, q, locale, ctx, predicate, history = []) {
 const a = answer(q, locale, ctx, history);
 assert(predicate(a), `${label}: ${JSON.stringify(a)}`);
 assert(!/undefined|NaN/.test(a.reply), label);
 for (const link of a.links) assert(/^\/(?!\/)|^https:\/\//.test(link.href), link.href);
 tests.push({label,locale,q,reply:a.reply,links:a.links});
}
for (const locale of ['en','ko','ja','zh','zh-hant','es']) {
 const ed = {...base,path:`/${locale}/editions/old-seoul-on-screen`};
 check('starter airport',copy[locale].starter[2],locale,base,a=>a.topic==='guide/airport-to-seoul' && a.reply.includes(getGuideDecision('airport-to-seoul',locale).copy.fit));
 check('product',copy[locale].starter[1],locale,base,a=>a.reply===copy[locale].product);
 check('edition budget',copy[locale].followups[1],locale,ed,a=>a.reply.includes(EDITION_OPERATIONS[locale].facts[2])&&!a.reply.includes('undefined'));
 check('rain',copy[locale].followups[2],locale,ed,a=>a.links.some(x=>x.href.includes('plan_b=rain')));
 check('followup airport budget',copy[locale].followups[1],locale,base,a=>a.reply.includes(getGuideDecision('airport-to-seoul',locale).copy.budget),[copy[locale].starter[2]]);
 check('unmatched', 'xyzzy 12345',locale,base,a=>a.reply===copy[locale].noMatch);
 check('ambiguous budget',copy[locale].followups[1],locale,base,a=>a.reply===copy[locale].clarify);
 for (const s of allShows) check('catalog show '+s.slug,lShow(s,locale).title,locale,base,a=>a.links.some(l=>l.href===`/shows/${s.slug}`));
 for (const s of allSpots) check('catalog spot '+s.slug,lSpot(s,locale).name,locale,base,a=>a.links.some(l=>l.href===`/spots/${s.slug}`));
}
check('private entrance','Can I walk into Aston House?', 'en',base,a=>/reserv|private|permission/i.test(a.reply)&&a.topic==='spots/aston-house-walkerhill');
check('Korean cost not rain','실제 총비용은?', 'ko',{...base,path:'/ko/editions/old-seoul-on-screen'},a=>/22,000/.test(a.reply)&&!a.links.some(l=>l.href.includes('plan_b=rain')));
check('monday rain closure','월요일에 비가 오면?', 'ko',{...base,path:'/ko/editions/old-seoul-on-screen'},a=>/박물관도 통상 월요일 휴관/.test(a.reply));
check('Japanese free paid','無料と有料の違いは？','ja',base,a=>a.reply===copy.ja.product);
check('new topic overrides context','How do I get from the airport to Seoul?', 'en',{...base,path:'/en/shows/goblin'},a=>a.topic==='guide/airport-to-seoul');
check('unknown saved id not echoed','my saved places','en',{...base,savedIds:['fake-secret-place']},a=>!a.reply.includes('fake-secret')&&a.reply===copy.en.savedEmpty);
check('payment no second charge','I paid but cannot download, refund?', 'en',base,a=>a.reply===copy.en.support);
check('live no guarantee','Is Aston House available now?', 'en',base,a=>a.reply.includes(copy.en.live));
check('access no false promise','wheelchair access?', 'en',base,a=>a.reply.includes(copy.en.access));
check('Chinese selected titles','显示我所选的作品','zh',{...base,myLens:{selected:['moving']}},a=>a.links.some(l=>l.href==='/shows/moving'));
check('saved Lens choice','my saved places','en',{...base,savedIds:['lens:when-life-gives-you-tangerines:east-jeju']},a=>a.links.some(l=>l.href.includes('lens=east-jeju')));
fs.mkdirSync(path.join(root,'tmp/companion-qa-20260922'),{recursive:true});
fs.writeFileSync(path.join(root,'tmp/companion-qa-20260922/answers.json'),JSON.stringify(tests,null,2));
console.log(`PASS: ${tests.length} companion cases; source-linked answers across six languages`);
