/* eslint-disable @typescript-eslint/no-require-imports -- Build-time TypeScript data loader. */
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function(name, ...args) { let target = name.startsWith('@/') ? path.join(root, 'src', name.slice(2)) : name.startsWith('.') ? path.resolve(path.dirname(args[0].filename), name) : name; if (!path.extname(target) && fs.existsSync(target+'.ts')) target += '.ts'; return resolve.call(this, target, ...args); };
Module._extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, file);
const { EDITION_ROUTE_COPY: route } = require('../src/data/edition-route-copy.ts');
const { EDITION_OPERATIONS: operations } = require('../src/data/edition-operations-copy.ts');
const { EDITION_PDF_COPY: pdf } = require('../src/data/edition-pdf-copy.ts');
const { LOCALES } = require('../src/i18n/config.ts');
const dir = path.join(root, 'tmp/pdfs/localized'); fs.mkdirSync(dir, {recursive: true});
for (const locale of LOCALES) fs.writeFileSync(path.join(dir, locale+'.json'), JSON.stringify({ locale, route:route[locale], operations:operations[locale], pdf:pdf[locale] }, null, 2));
console.log('Exported PDF copy for', LOCALES.join(', '));
