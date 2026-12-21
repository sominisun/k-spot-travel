import subsetFont from 'subset-font';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Converter } from 'opencc-js/cn2t';
const convert=Converter({from:'cn',to:'twp'});
function files(dir){return readdirSync(dir,{withFileTypes:true}).filter(e=>!e.name.startsWith('._')).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);}
const text=files('src').filter(p=>/\.(ts|tsx|json)$/.test(p)).map(p=>readFileSync(p,'utf8')).join('');
const chars=[...new Set((text+convert(text)).match(/[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/g))].join('');
const vf=readFileSync('src/assets/fonts/NotoSansTC-VF.ttf');
for(const [name,wght] of [['Regular',400],['Bold',700]]){
 const font=await subsetFont(vf,chars,{targetFormat:'woff2',variationAxes:{wght}});
 writeFileSync(`public/fonts/NotoSansTC-${name}.woff2`,font);
 console.log(name,chars.length,'characters',Math.round(font.length/1024),'KB');
}
