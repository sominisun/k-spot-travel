#!/usr/bin/env python3
"""Six protected editions; text is exported from the same locale copy as the web."""
import copy, json, re, sys
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape
from fontTools.ttLib import TTFont as FontToolsFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase.pdfdoc import PDFString
from reportlab.platypus import Paragraph
from reportlab.lib.utils import ImageReader
from reportlab.graphics import renderPDF
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from edition_day_map import draw_day_map, draw_context_map, ROUTE_COLORS

ROOT=Path(__file__).resolve().parents[1]
TMP=ROOT/'tmp/pdfs/localized';TMP.mkdir(parents=True,exist_ok=True)
OUT=ROOT/'output/pdf';OUT.mkdir(parents=True,exist_ok=True)
BASE=json.loads((ROOT/'src/data/old-seoul-edition.json').read_text())
W,H,M=360,800,22
INK,BLUE,TEAL,GRAY='#1b2940','#3158e7','#176b84','#5c6b78'
LOCALES=['en','ko','ja','zh','zh-hant','es']
texts=''.join((TMP/f'{l}.json').read_text() for l in LOCALES)+json.dumps(BASE,ensure_ascii=False)+Path(__file__).read_text()
chars=set(map(ord,texts+'0123456789→↗↑·-'))

def register(name,source,weight=None):
 target=TMP/(name+'.ttf')
 if not target.exists() or target.stat().st_mtime<source.stat().st_mtime or target.stat().st_mtime<max((ROOT/'src/data/edition-pdf-copy.ts').stat().st_mtime,Path(__file__).stat().st_mtime):
  f=FontToolsFont(source)
  if weight is not None: f=instantiateVariableFont(f,{'wght':weight},inplace=True)
  f.flavor=None
  options=subset.Options();options.notdef_glyph=True;options.recommended_glyphs=True
  ss=subset.Subsetter(options=options);ss.populate(unicodes=chars);ss.subset(f);f.save(target)
 pdfmetrics.registerFont(TTFont(name,str(target)))
 return set(FontToolsFont(target).getBestCmap())

cmap={}
for name,file in [('Body','Pretendard-Regular'),('Bold','Pretendard-SemiBold'),('Title','Paperlogy-8ExtraBold')]:
 cmap[name]=register(name,ROOT/f'public/fonts/{file}.woff2')
for region in ['TC','JP','SC','KR']:
 for suffix,weight in [('Body',400),('Bold',700)]:
  name=region+suffix;cmap[name]=register(name,ROOT/f'src/assets/fonts/NotoSans{region}-VF.ttf',weight)

for locale in (sys.argv[1:] or LOCALES):
 data=json.loads((TMP/f'{locale}.json').read_text());p=data['pdf'];r=data['route'];o=data['operations'];u=p['labels'];d=copy.deepcopy(BASE)
 d['_mapLabels']={**p['mapLabels'], 'Bukchon start':p['mapLabels']['Bukchon']+' · '+u['start']}
 for a in d['alternatives']:
  aid=a['id'];a['handoff']['mapStartLabel']=u['start']+' '+str(a['handoff']['startPin']) if a['handoff']['startPin'] else None
  a['handoff']['mapEndLabel']=(u['finish'] if aid=='tired' else u['rejoin'])+' '+a['handoff']['endPin']
 filename=f'old-seoul-on-screen-trip-edition-v1.3-{locale}.pdf'
 c=Canvas(str(OUT/filename),pagesize=(W,H),pageCompression=1)
 c.setTitle(p['title']+' · '+u['language']+' · v1.3');c.setAuthor('K-SPOT Korea Lens')
 c._doc.Catalog.Lang=PDFString({'zh':'zh-Hans','zh-hant':'zh-Hant'}.get(locale,locale))
 regions=[];missing=set();region={'zh-hant':'TC','zh':'SC','ja':'JP'}.get(locale,'')
 def markup(value,font):
  preferred=(region+('Body' if font=='Body' else 'Bold')) if region else font
  runs=[];last=None
  for ch in str(value).replace('\n',' '):
   chosen=next((f for f in [preferred,font,'KRBody' if font=='Body' else 'KRBold','TCBody' if font=='Body' else 'TCBold'] if ord(ch)in cmap[f]),None)
   if not chosen:
    if not ch.isspace():missing.add(ch)
    chosen=preferred
   if chosen!=last:runs.append([chosen,'']);last=chosen
   runs[-1][1]+=ch
  return ''.join(f'<font name="{f}">{escape(t)}</font>'for f,t in runs)
 def txt(value,y,size=12,font='Body',color=INK,x=M,width=W-2*M):
  text=Paragraph(markup(value,font),ParagraphStyle('text',fontName=font,fontSize=size,leading=size*1.38,textColor=HexColor(color),wordWrap='CJK' if locale in ['ja','zh','zh-hant'] else None,splitLongWords=True))
  _,h=text.wrap(width,H)
  assert y+h<=H-47,(locale,c.getPageNumber(),str(value)[:90],y,h)
  text.drawOn(c,x,H-y-h);regions.append(dict(page=c.getPageNumber(),text=value,top=y,height=h,x=x,width=width));return y+h
 def link(label,url,y,internal=False,size=11):
  bottom=txt(label,y,size,'Bold',TEAL);rect=(M,H-bottom-3,W-M,H-y+2)
  if internal:c.linkRect('',url,rect,relative=0,thickness=0)
  else:c.linkURL(url,rect,relative=0,thickness=0)
  return bottom+10
 def block(label,body,y,size=11):
  return txt(body,txt(label,y,9,'Bold',TEAL)+4,size)+11
 def start(n,title,kicker='K-SPOT · TRIP EDITION 01'):
  c.bookmarkPage(f'p{n}');c.addOutlineEntry(title,f'p{n}',0,False)
  txt(kicker,20,8.5,'Bold',TEAL)
  c.setFont('Body',8);c.setFillColor(HexColor(GRAY));c.drawRightString(W-M,H-27,f'{n:02d}/10')
  y=txt(title,39,24,'Title')+17
  c.setStrokeColor(HexColor('#dce4e9'));c.line(M,38,W-M,38)
  for x,label,page in zip([M,99,176,253],p['footer'],[2,3,8,9]):
   text=Paragraph(markup(label,'Bold'),ParagraphStyle('footer',fontSize=8,leading=10));text.wrap(72,20);text.drawOn(c,x,21);c.linkRect('',f'p{page}',(x,12,x+70,35),relative=0,thickness=0)
  return y
 def photo(stop,y,h=135):
  im=ImageReader(str(ROOT/'public'/stop['photo']['file'].lstrip('/')));iw,ih=im.getSize();width=W-2*M-12;scale=(min if stop['photo'].get('role')=='entrance-reference' else max)(width/iw,h/ih)
  c.setFillColor(HexColor('#edf0f2'));c.rect(M-3,H-y-h-25,W-2*M+6,h+28,fill=1,stroke=0)
  c.setFillColor(HexColor('#ffffff'));c.rect(M,H-y-h-23,W-2*M,h+25,fill=1,stroke=0)
  c.saveState();clip=c.beginPath();clip.rect(M+6,H-y-h,width,h);c.clipPath(clip,stroke=0,fill=0)
  c.drawImage(im,M+6+(width-iw*scale)/2,H-y-h+(h-ih*scale)/2,width=iw*scale,height=ih*scale);c.restoreState()
  txt(stop['photo']['artist']+' · '+stop['photo']['license'],y+h+4,7.5,color=GRAY,x=M+6,width=width)
  return y+h+35
 def nav(query):return 'https://map.naver.com/p/search/'+quote(query)
 def map_fonts():
  # The map renderer uses Body/Bold directly; regional glyphs are embedded.
  if region:
   pdfmetrics.registerFont(TTFont('MapBody',str(TMP/(region+'Body.ttf'))));pdfmetrics.registerFont(TTFont('MapBold',str(TMP/(region+'Bold.ttf'))))
  else:
   pdfmetrics.registerFont(TTFont('MapBody',str(TMP/'KRBody.ttf')));pdfmetrics.registerFont(TTFont('MapBold',str(TMP/'KRBold.ttf')))
 d['_mapFonts']={'body':'MapBody','bold':'MapBold'};map_fonts()
 # 01 Cover: same itinerary and factual budget across languages.
 y=start(1,p['title']);y=photo(d['stops'][2],y,210)
 y=txt(p['hook'],y,20,'Title')+12
 y=txt('True Beauty → Street Food → Vincenzo',y,12,'Bold')+12
 y=block(u['day'],d['day']['start']+'–'+d['day']['finish']+' · '+r['startTitle'],y)
 y=txt(o['facts'][0]+' · '+o['facts'][2],y,10.5)+12
 y=link(u['map']+' →','p3',y,True)
 y=txt(u['version']+' · '+u['language']+' · v1.3 / '+u['revised']+' 2026-09-22',y,9.5,color=GRAY)+8
 txt(p['review'],y,10,color=GRAY);c.showPage()
 # 02 Offline instructions and return context.
 y=start(2,p['pages'][1]);y=txt(p['offline'],y,11)+10
 for title,page in [(p['pages'][2]+' · 03','p3'),(p['pages'][7]+' · 08','p8'),(p['pages'][8]+' · 09','p9')]:y=link(title,page,y,True)-4
 y=txt(u['moves'],y+2,9,'Bold',TEAL)+6
 for i,t in enumerate(d['transfers']):
  y=txt(t['label']+' · '+t['time'],y,10,'Bold')+3
  y=txt(r['routes'][i],y,10)+7
 y=txt(p['planning'],y,9.5,color=GRAY)+8
 y=txt(p['limits'],y,9.5,color=GRAY)+8
 y=block(u['address'],d['offlineGuide']['museumName']+' · '+d['offlineGuide']['museumAddress'],y,10)
 y=txt(p['phrase'],y,10)+8
 if p['regional']:y=txt(p['regional'],y,9.5,color=GRAY)+8
 txt(p['booking'],y,9.5,color=GRAY);c.showPage()
 # 03 Vector map and offline jump targets.
 y=start(3,p['pages'][2]);y=txt(p['mapHelp'],y,11)+9
 draw_day_map(c,M,y,W-2*M,315,H,d);y+=322
 y=link('© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright',y,size=7.5)-3
 y=txt(r['mapLegend'],y,9,'Bold',TEAL)+10
 for i,s in enumerate(d['stops']):
  y=link(f'{i+1:02d} · '+s['arrival']+'–'+s['depart']+' · '+r['stopNames'][i],f'p{i+4}',y,True,size=11)-3
 y=txt(p['planning'],y,9.5,color=GRAY)+8
 txt(r['mapDisclaimer'],y,9.5,color=GRAY);c.showPage()
 # 04–07 Stop pages, source-checked factual copy shared with the web.
 for i,s in enumerate(d['stops']):
  y=start(i+4,r['stopNames'][i],f'{i+1:02d} · '+s['arrival']+'–'+s['depart'])
  top=y;y=photo(s,y,115)
  url=s.get('entryCandidateUrl',nav(s['naverQuery']));qr=QrCodeWidget(url);b=qr.getBounds();scale=48/(b[2]-b[0]);drawing=Drawing(48,48,transform=[scale,0,0,scale,0,0]);drawing.add(qr)
  c.setFillColor(HexColor('#ffffff'));c.rect(W-M-56,H-top-115,56,56,fill=1,stroke=0);renderPDF.draw(drawing,c,W-M-52,H-top-111)
  y=txt(r['stopContexts'][i],y,12,'Bold')+10
  y=block(u['enter'],r['entrances'][i],y,10.8)
  y=block(u['hours'],o['hours'][i]+' '+o['prices'][i],y,10.3)
  y=block(u['meal'] if i==2 else u['ground'],p['meal'] if i==2 else o['safety'][0] if i==1 else p['ground'],y,10.3)
  y=txt(s['koreanName']+' · '+s['koreanAddress'],y,10,'Bold')+4
  y=link(r['openStops'][i]+' · Naver ↗',url,y,False,size=10.5)
  y=link(u['next']+': '+(d['transfers'][i]['time'] if i<3 else u['optional']),f'p{i+5}' if i<3 else 'p3',y,True,size=10.5)-3
  y=block(u['alternative'],o['alternatives'][i],y,10.3)
  txt(p['photos'][i],y,8.5,color=GRAY);c.showPage()
 # 08 Transfer maps: never draw an unverified indoor passage.
 y=start(8,p['pages'][7]);y=txt(p['transferScope'],y,10.5,color=GRAY)+10
 for mode,title,body in [('jongno',p['mapLabels']['Jongno 3-ga'],r['routes'][0]+' '+r['routes'][1]),('anguk',p['mapLabels']['Anguk']+' · '+p['mapLabels']['Exit 1'],p['museumApproach'])]:
  y=txt(title,y,13,'Title')+5;draw_context_map(c,M,y,W-2*M,112,H,d,mode);y+=119;y=txt(body,y,10.3)+12
 for i,t in enumerate(d['transfers']):y=link(t['label']+' · '+t['time']+' · Naver ↗',t.get('directionsUrl',nav(t['query'])),y,size=10.3)-3
 y=txt(p['planning'],y,9.5,color=GRAY)+7
 y=link(r['craftMuseum']+' · '+u['source'],d['navigation']['museumFloorSource'],y,size=9)-3
 link('© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright',y,size=7.5);c.showPage()
 # 09 Three explicit skip / start / rejoin decisions.
 y=start(9,p['pages'][8]);y=txt(r['mapStops'],y,9.5,color=GRAY)+9
 for a in d['alternatives']:
  aid=a['id'];y=txt(r['planLabels'][aid],y,10,'Bold',TEAL)+6
  draw_context_map(c,M,y,133,92,H,d,aid);bottom=y
  for label,value in [(r['skip'],r['planSkips'][aid]),(r['keep'] if aid=='tired' else u['start'],r['planStarts'][aid]),(u['finish'] if aid=='tired' else u['rejoin'],r['planEnds'][aid])]:bottom=txt(label+': '+value,bottom,9.5,'Bold',x=M+143,width=173)+3
  y=max(y+92,bottom)+6;y=txt(r['planGuards'][aid],y,9.5)+6
  y=link(r['openPlan'][aid]+' ↗',nav(a['query']),y,size=10)
 y=txt(o['monday'],y,9,color=GRAY)+5
 link(r['museumHours']+' ↗',d['navigation']['museumApproachSource'],y,size=9);c.showPage()
 # 10 Every source, unchanged dates, original photo attribution/license links.
 y=start(10,p['pages'][9])
 for i,s in enumerate(d['sources']):
  y=link(f'{i+1:02d} '+p['sourceNames'][i],s['url'],y,size=10)-5
  y=txt(u['checked']+' '+s['checkedAt'],y,8,color=GRAY)+4
 y=txt(u['credits'],y+4,9,'Bold',TEAL)+6
 for i,s in enumerate(d['stops']):
  ph=s['photo'];y=link(f'{i+1:02d} '+ph['artist']+' · '+ph['license'],ph['source'],y,size=8.5)-5
  y=link(u['source']+' · Wikimedia Commons',ph['licenseUrl'],y,size=7.5)-4
 y=txt(p['review'],y+5,9,color=GRAY)+6
 link(u['help']+': hello@kspottravel.com','mailto:hello@kspottravel.com',y,size=10)
 c.showPage();c.save()
 assert not missing,(locale,'Missing glyphs',missing)
 (TMP/f'{locale}-regions.json').write_text(json.dumps(regions,ensure_ascii=False,indent=2))
 print(OUT/filename)
