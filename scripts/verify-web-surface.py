"""Audit served multilingual pages (not source text). Run with a local review URL."""
import concurrent.futures, json, sys, time, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
BASE=sys.argv[1].rstrip('/') if len(sys.argv)>1 else 'http://localhost:3013'
class Page(HTMLParser):
 def __init__(self):
  super().__init__(); self.main=0; self.h1=0; self.lang=''; self.canonical=[]; self.languages={}; self.images=[]; self.links=[]; self.robots=''; self.title=False; self.title_text=''; self.description=''; self.ogtitle=''; self.ids=set()
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if a.get('id'):self.ids.add(a['id'])
  if t=='main':self.main+=1
  if t=='h1':self.h1+=1
  if t=='html':self.lang=a.get('lang','')
  if t=='title':self.title=True
  if t=='link' and a.get('rel')=='canonical':self.canonical.append(a.get('href'))
  if t=='link' and a.get('hreflang'):self.languages[a['hreflang']]=a.get('href')
  if t=='img':self.images.append(a)
  if t=='a' and a.get('href'):self.links.append(a['href'])
  if t=='meta':
   if a.get('name')=='robots':self.robots=a.get('content','')
   if a.get('name')=='description':self.description=a.get('content','')
   if a.get('property')=='og:title':self.ogtitle=a.get('content','')
 def handle_endtag(self,t):
  if t=='title':self.title=False
 def handle_data(self,d):
  if self.title:self.title_text+=d

def fetch(path):
 t=time.monotonic()
 try:
  with urllib.request.urlopen(BASE+path,timeout=30) as r:return r.status,r.read(),round((time.monotonic()-t)*1000)
 except Exception as e:return str(e),b'',0
s=ET.fromstring(fetch('/sitemap.xml')[1]); urls=set()
for e in s.iter():
 if e.tag.endswith('loc') and e.text:urls.add(urllib.parse.urlsplit(e.text).path)
 if e.get('href'):urls.add(urllib.parse.urlsplit(e.get('href')).path)
urls.update('/'+lang+'/saved' for lang in ['en','ko','ja','zh','es'])
assets=set();rows=[];knownlinks=set()
def audit(path):
 status,body,ms=fetch(path); p=Page();p.feed(body.decode('utf8'));issues=[]; loc=path.split('/')[1];tail='/'.join(path.split('/')[2:]);tail='/'+tail if tail else ''
 if status!=200:issues.append('HTTP '+str(status))
 if p.main!=1 or p.h1!=1:issues.append(f'landmarks main={p.main} h1={p.h1}')
 if p.lang!=loc:issues.append('html language')
 if p.canonical!=[BASE+path]:issues.append('canonical')
 if len(p.languages)!=5 or any(urllib.parse.urlsplit(p.languages.get(l,'')).path!='/'+l+tail for l in ['en','ko','ja','zh','es']):issues.append('alternate route')
 if not p.title_text or not p.description:issues.append('missing title/description')
 if p.ogtitle and not p.title_text.startswith(p.ogtitle):issues.append('share title mismatch')
 for im in p.images:
  if 'alt' not in im:issues.append('image alt missing')
  u=urllib.parse.urlsplit(im.get('src',''));q=urllib.parse.parse_qs(u.query); asset=q.get('url',[u.path])[0] if u.path=='/_next/image' else u.path
  if not u.netloc and asset.startswith('/'):assets.add(asset)
 for href in p.links:
  if href.startswith('/') and not href.startswith('//'):
   u=urllib.parse.urlsplit(href)
   if u.path.startswith('/api/'):continue
   knownlinks.add(u.path.rstrip('/') or '/')
 return {'path':path,'status':status,'ms':ms,'html_bytes':len(body),'images':len(p.images),'issues':list(set(issues))}
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool: rows=list(pool.map(audit,sorted(urls)))
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:asset_results=list(pool.map(lambda p:{'path':p,'status':fetch(p)[0]},sorted(assets)))
extra=sorted(knownlinks-urls-{'/'})
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:link_results=list(pool.map(lambda p:{'path':p,'status':fetch(p)[0]},extra))
report={'base':BASE,'pages':len(rows),'failures':[r for r in rows if r['issues']],'assets':len(assets),'asset_failures':[a for a in asset_results if a['status']!=200],'extra_links':len(extra),'link_failures':[a for a in link_results if a['status']!=200],'rows':rows}
Path('tmp/verification-b').mkdir(parents=True,exist_ok=True);Path('tmp/verification-b/http-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps({k:v for k,v in report.items() if k!='rows'},ensure_ascii=False,indent=2))
sys.exit(bool(report['failures'] or report['asset_failures'] or report['link_failures']))
