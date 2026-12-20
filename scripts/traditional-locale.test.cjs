/* eslint-disable @typescript-eslint/no-require-imports */
const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),ts=require('typescript');
const root=path.resolve(__dirname,'..'), resolve=Module._resolveFilename;
Module._resolveFilename = function(name, ...args) { let target = name.startsWith('@/') ? path.join(root, 'src', name.slice(2)) : name.startsWith('.') ? path.resolve(path.dirname(args[0].filename), name) : name; if (!path.extname(target) && fs.existsSync(target+'.ts')) target += '.ts'; return resolve.call(this, target, ...args); };
Module._extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const {traditionalText,taiwanCopy}=require('../src/i18n/traditional.ts');
const {LOCALES,LANGUAGE_TAGS}=require('../src/i18n/config.ts');
function facts(a,b,p='root'){
 assert.equal(typeof b,typeof a,p);
 if(typeof a==='string'){
  assert.deepEqual(b.match(/\d+(?:[.,:]\d+)*/g),a.match(/\d+(?:[.,:]\d+)*/g),p+' numeric facts');
  assert.deepEqual(b.match(/https?:\/\/[^\s]+/g),a.match(/https?:\/\/[^\s]+/g),p+' URLs');
 } else if(Array.isArray(a)){assert.equal(a.length,b.length,p);a.forEach((v,i)=>facts(v,b[i],p+'.'+i));}
 else if(a&&typeof a==='object'){assert.deepEqual(Object.keys(b),Object.keys(a),p);for(const k of Object.keys(a))facts(a[k],b[k],p+'.'+k);}
 else assert.equal(a,b,p);
}
test('Taiwan wording, display order and Chinese script tags are explicit',()=>{
 assert.deepEqual(LOCALES,['en','ja','zh-hant','zh','ko','es']);
 assert.equal(LANGUAGE_TAGS.zh,'zh-Hans');assert.equal(LANGUAGE_TAGS['zh-hant'],'zh-Hant');
 assert.equal(traditionalText('出租车、公交车、换乘、二维码'),'計程車、公車、轉乘、QR Code');
 assert.equal(traditionalText('黑道律師文森佐'),'黑道律師文森佐');
 assert.equal(traditionalText('https://example.com/简体?x=1'),'https://example.com/简体?x=1');
});
test('Traditional route and operating copy preserve numeric facts, URLs and data shape',()=>{
 for(const [file,key] of [['edition-route-copy','EDITION_ROUTE_COPY'],['edition-operations-copy','EDITION_OPERATIONS']]){
  const d=require('../src/data/'+file+'.ts')[key];facts(d.zh,d['zh-hant'],file);
 }
});
test('all Chinese content catalogs preserve facts and full coverage',()=>{
 let slots=0;
 function visit(v,p){if(!v||typeof v!=='object')return;if('zh' in v){assert('zh-hant' in v,p);facts(v.zh,v['zh-hant'],p);slots++;}for(const [k,c]of Object.entries(v))if(k!=='zh-hant')visit(c,p+'.'+k);}
 for(const file of fs.readdirSync(path.join(root,'src/data/l10n')).filter(f=>f.endsWith('.json')&&!f.startsWith('._'))){visit(JSON.parse(fs.readFileSync(path.join(root,'src/data/l10n',file))),file);}
 assert(slots>5);
});
test('conversion retains immutable identifiers and non-text fields',()=>{
 const v={id:'old-seoul-on-screen',url:'/zh/shows',coordinates:[37.5,126.9],hours:'10:00–18:00',label:'出租车'};
 facts(v,taiwanCopy(v));assert.equal(taiwanCopy(v).label,'計程車');
});
