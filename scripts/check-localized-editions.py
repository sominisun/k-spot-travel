"""Run after export-edition-locales.cjs and build-localized-editions.py."""
from pathlib import Path
import json, hashlib, re
from pypdf import PdfReader
ROOT=Path(__file__).resolve().parents[1]
locales={'en':'en','ko':'ko','ja':'ja','zh':'zh-Hans','zh-hant':'zh-Hant','es':'es'}
report=[]; reference=None
for locale,lang in locales.items():
    path=ROOT/'output/pdf'/f'old-seoul-on-screen-trip-edition-v1.3-{locale}.pdf'
    doc=PdfReader(path,strict=True)
    assert len(doc.pages)==10 and len(doc.outline)==10,locale
    assert doc.trailer['/Root']['/Lang']==lang,locale
    texts=[p.extract_text() for p in doc.pages]
    assert all(len(t)>100 for t in texts),locale
    assert all('\ufffd' not in t and '\u25a0' not in t for t in texts),locale
    plain=re.sub(r'\s','', ''.join(texts))
    data=json.loads((ROOT/'tmp/pdfs/localized'/f'{locale}.json').read_text())
    for field in ['prices','hours']:
        for text in data['operations'][field]:
            assert re.sub(r'\s','',text) in plain,(locale,field,text)
    assert '22,000' in plain and '45,000' in plain and '12:30' in plain,locale
    urls=set(); internal=0
    for page in doc.pages:
        for ref in page.get('/Annots',[]):
            ann=ref.get_object()
            if '/Dest' in ann: internal+=1
            action=ann.get('/A',{})
            if '/URI' in action:urls.add(str(action['/URI']))
    assert internal>=40,(locale,internal)
    if reference is None:reference=urls
    else:assert urls==reference,(locale,'external routes differ')
    report.append({'locale':locale,'pages':10,'bookmarks':10,'internalLinks':internal,'externalTargets':len(urls),'bytes':path.stat().st_size,'sha256':hashlib.sha256(path.read_bytes()).hexdigest()})
    print('PASS',locale,'10 pages, operational facts and same route/source links')
(ROOT/'tmp/pdfs/localized/verification.json').write_text(json.dumps(report,indent=2))
