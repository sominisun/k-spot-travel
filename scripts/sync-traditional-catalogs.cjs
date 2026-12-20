/* eslint-disable @typescript-eslint/no-require-imports */
// Explicit regeneration from reviewed Simplified Chinese. Review Taiwan terminology before publishing.
const fs=require('fs'),path=require('path'),ts=require('typescript'),vm=require('vm');
let code=ts.transpileModule(fs.readFileSync('src/i18n/traditional.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2021}}).outputText;
const mod={exports:{}};vm.runInNewContext(code,{exports:mod.exports,require:(id)=>id==='opencc-js/cn2t'?require('opencc-js'):require(id)});const convert=mod.exports.traditionalText;
const clone=v=>typeof v==='string'?convert(v):Array.isArray(v)?v.map(clone):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,c])=>[k,clone(c)])):v;
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
let files=0;for(const file of walk('src').filter(p=>p.endsWith('.json')&&!path.basename(p).startsWith('._'))){const d=JSON.parse(fs.readFileSync(file));let changed=false;function visit(v){if(!v||typeof v!=='object')return;if(!Array.isArray(v)&&'zh' in v){v['zh-hant']=clone(v.zh);changed=true;}for(const [k,c]of Object.entries(v))if(k!=='zh-hant')visit(c);}visit(d);if(changed){fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n');files++;}}
console.log('Updated JSON catalogs:',files);
