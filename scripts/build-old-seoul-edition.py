#!/usr/bin/env python3
"""Build the ten-page mobile edition from the same data as the product page."""
import json
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape
from fontTools.ttLib import TTFont as FontToolsFont
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph
from reportlab.lib.utils import ImageReader
from reportlab.graphics import renderPDF
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from edition_day_map import draw_day_map, draw_context_map, ROUTE_COLORS, TRANSIT

ROOT=Path(__file__).resolve().parents[1]
d=json.loads((ROOT/'src/data/old-seoul-edition.json').read_text())
TMP=ROOT/'tmp/pdfs/edition-integrated';TMP.mkdir(parents=True,exist_ok=True)
OUT=ROOT/'output/pdf'/d['product']['downloadFilename'];OUT.parent.mkdir(parents=True,exist_ok=True)
W,H,M=360,720,22
INK,BLUE,TEAL,GRAY='#1b2940','#3158e7','#176b84','#5c6b78'
for name,file in [('Body','Pretendard-Regular'),('Bold','Pretendard-SemiBold'),('Title','Paperlogy-8ExtraBold')]:
 f=FontToolsFont(ROOT/f'public/fonts/{file}.woff2');f.flavor=None;target=TMP/f'{file}.ttf';f.save(target);pdfmetrics.registerFont(TTFont(name,str(target)))
c=Canvas(str(OUT),pagesize=(W,H),pageCompression=1)
c.setTitle('Old Seoul on Screen — Trip Edition 01, v'+d['product']['version']);c.setAuthor('K-SPOT Korea Lens')
regions=[]
def txt(value,y,size=12.5,font='Body',color=INK,x=M,width=W-2*M):
 p=Paragraph(escape(value),ParagraphStyle('text',fontName=font,fontSize=size,leading=size*1.3,textColor=HexColor(color),splitLongWords=False))
 _,h=p.wrap(width,H)
 assert y+h<=H-45,(c.getPageNumber(),value,y,h)
 p.drawOn(c,x,H-y-h);regions.append(dict(page=c.getPageNumber(),text=value,top=y,height=h,x=x,width=width));return y+h

def link(label,url,y,internal=False,size=12):
 bottom=txt(label,y,size,'Bold',TEAL)
 rect=(M,H-bottom-4,W-M,H-y+3)
 if internal:c.linkRect('',url,rect,relative=0,thickness=0)
 else:c.linkURL(url,rect,relative=0,thickness=0)
 return bottom+12

def nav(query):return 'https://map.naver.com/p/search/'+quote(query)
def start(n,title,kicker):
 c.bookmarkPage(f'p{n}');c.addOutlineEntry(title,f'p{n}',0,False)
 txt(kicker,23,9,'Bold',TEAL)
 y=txt(title,44,25,'Title',BLUE)+18
 c.setStrokeColor(HexColor('#dce4e9'));c.line(M,35,W-M,35)
 for x,label,page in [(M,'Help 02',2),(94,'Map 03',3),(166,'Moves 08',8),(238,'Plan B 09',9)]:
  c.setFont('Bold',9);c.setFillColor(HexColor(TEAL));c.drawString(x,21,label);c.linkRect('',f'p{page}',(x,12,x+64,33),relative=0,thickness=0)
 c.setFont('Body',8);c.drawRightString(W-M,21,f'{n:02d}/10')
 return y

def photo(stop,y,h=133):
 path=ROOT/'public'/stop['photo']['file'].lstrip('/')
 im=ImageReader(str(path));iw,ih=im.getSize();width=W-2*M-12;scale=(min if stop['photo'].get('role')=='entrance-reference' else max)(width/iw,h/ih)
 c.setFillColor(HexColor('#f1f3f5'));c.rect(M-3,H-y-h-24,W-2*M+6,h+28,fill=1,stroke=0)
 c.setFillColor(HexColor('#ffffff'));c.rect(M,H-y-h-21,W-2*M,h+24,fill=1,stroke=0)
 c.saveState();p=c.beginPath();p.rect(M+6,H-y-h,width,h);c.clipPath(p,stroke=0,fill=0)
 c.drawImage(im,M+6+(width-iw*scale)/2,H-y-h+(h-ih*scale)/2,width=iw*scale,height=ih*scale);c.restoreState()
 txt(f"{stop['photo']['artist']} · {stop['photo']['license']}",y+h+4,7.5,color=GRAY,x=M+6,width=width)
 return y+h+35

def block(label,body,y,size=12.5):
 y=txt(label.upper(),y,9,'Bold',TEAL)+4
 return txt(body,y,size)+12

y=start(1,'Old Seoul on Screen','K-SPOT TRIP EDITION 01')
# Use plain text paragraphs throughout; no HTML-only line-break tokens.
y=photo(d['stops'][2],y,210)
y=txt('Three screen stories. One usable Seoul day.',y,21,'Title')+13
y=txt('True Beauty → Street Food → Vincenzo. Palace stone, public lanes, a seated lunch and the real Geumga Plaza.',y)+17
y=block('YOUR DAY','09:00–17:00 · Tuesday–Saturday\nCity Hall → Anguk → Gwangjang → Sewoon Cheonggye',y)
y=link('Start with the day map →','p3',y,True)
y=txt(f"10 mobile pages · English · v{d['product']['version']} / revised {d['product']['revisedOn']}",y,10,color=GRAY)+8
txt(d['product']['reviewNote'],y,10,color=GRAY);c.showPage()

y=start(2,'Use it on the street','SAVE ONCE. FIND YOUR NEXT MOVE.')
y=txt(d['offlineGuide']['save'],y,11)+10
for title,page in [('Find my stop and Korean address · 03','p3'),('Check the transfer / exit maps · 08','p8'),('Change the day: rain, late or tired · 09','p9')]:
 y=link(title,page,y,True,size=11)-4
y=txt('YOUR THREE MOVES · PLANNING ALLOWANCES',y+3,9,'Bold',TEAL)+6
for move in d['offlineGuide']['moves']:
 y=txt(move['label'],y,10,'Bold')+3
 y=txt(move['text'],y,10.5)+9
y=txt(d['offlineGuide']['limit'],y,9.5,color=GRAY)+8
y=txt('RAIN REPLACEMENT · SHOW THIS NAME / ADDRESS',y,9,'Bold',TEAL)+4
y=txt(d['offlineGuide']['museumName']+' · '+d['offlineGuide']['museumAddress'],y,10,'Bold')+3
y=txt(d['offlineGuide']['ask'],y,10)+9
y=txt('MONDAY: '+d['variants']['monday'],y,9.5)+8
y=txt(d['day']['distance']+'. '+d['day']['budget']+'. Moderate slopes / stairs. Bring a transit card and allergy card if needed.',y,9.5,color=GRAY)
y=txt(d['food']['booking'],y+8,9.5,color=GRAY)
c.showPage()

y=start(3,'Your Seoul day','SEOUL · FOUR STOPS · 09:00–17:00')
y=txt('01–04 mark visits, not subway lines. Tap a square or stop name to open its PDF page offline.',y,11,color=GRAY)+10
map_top=y
draw_day_map(c,M,map_top,W-2*M,290,H,d)
y=map_top+298
y=txt('© OpenStreetMap contributors · ODbL',y,7.5,color=GRAY)+2
y=link('openstreetmap.org/copyright','https://www.openstreetmap.org/copyright',y,size=7.5)-4
for x,key in [(M,'1'),(112,'3')]:
 color=TRANSIT[key]['color']
 c.setFillColor(HexColor(color));c.circle(x+6,H-y-6,6,stroke=0,fill=1)
 c.setFillColor(HexColor('#ffffff' if key=='1' else INK));c.setFont('Bold',8);c.drawCentredString(x+6,H-y-8.8,key)
 txt(TRANSIT[key]['label'],y,9,'Bold',INK,x=x+17,width=75)
txt('- - Walk corridor',y,9,'Bold',ROUTE_COLORS['walk'],x=207,width=110)
y+=23
for i,stop in enumerate(d['stops']):
 y=link(f"{i+1:02d}  {stop['arrival']}  {stop['displayName']} · p{i+4:02d}",f'p{i+4}',y,True,size=11.5)-7
 detail=(d['transfers'][i]['allowance']+' to stop '+str(i+2)) if i<3 else '16:05 finish · café / stroll until 17:00 optional'
 y=txt(detail,y,9.5,color=GRAY)+10
# Station approaches and walking corridors are not turn-by-turn instructions.
txt('Rail lines show the mapped network; Line 3 is used both ways. Dotted approaches / walking corridor are approximate. Live directions: Moves 08.',y,8.5,color=GRAY)
c.showPage()

hooks=['A historical prologue, not a claimed filming scene.','True Beauty: the public Yunboseon-gil approach.','Street Food: one featured stall in a much larger market.','Vincenzo: destination 160. Photo: adjacent 159 building, context only.']
for i,s in enumerate(d['stops']):
 y=start(i+4,s['displayName'],f"{i+1:02d} · ARRIVE {s['arrival']} / LEAVE {s['depart']}")
 photo_top=y
 y=photo(s,y,120)
 widget=QrCodeWidget(s.get('entryCandidateUrl',nav(s['naverQuery'])));bounds=widget.getBounds();scale=52/(bounds[2]-bounds[0]);drawing=Drawing(52,52,transform=[scale,0,0,scale,0,0]);drawing.add(widget)
 c.setFillColor(HexColor('#ffffff'));c.rect(W-M-60,H-photo_top-120,60,60,fill=1,stroke=0);renderPDF.draw(drawing,c,W-M-56,H-photo_top-116)
 y=txt(hooks[i],y,14,'Bold')+11
 y=block('ENTER',s['entrance'],y,11.5)
 if i==2:y=link('Exit 8 → East Gate: live walking route ↗',d['mapReview']['routes'][2]['modes'][0]['url'],y,size=8)-9
 y=block('HOURS + COST',s['hours']+' '+s['price'],y,10.8)
 if i==2:
  y=block('ORDER A MEAL','Choose one anchor dish: bindaetteok, kalguksu or mandu. Check the price before ordering. 일 인분 주세요 = one serving, please. Show an allergy card; shared surfaces are common.',y,10.8)
 else:y=block('ON THE GROUND',s['etiquette'],y,11)
 y=txt(s['koreanName']+' · '+s['koreanAddress'],y,10,'Bold')+5
 y=link('Open the corrected building pin · Naver ↗' if i==3 else 'Open this destination in Naver Map ↗',s.get('entryCandidateUrl',nav(s['naverQuery'])),y,size=11)
 next_text='NEXT: '+(d['transfers'][i]['time']+' · '+d['transfers'][i]['allowance'] if i<3 else '16:05–17:00 optional café or stroll.')
 y=link(next_text,f'p{i+5}' if i<3 else 'p3',y,True,size=11)-5
 y=block('IF PLANS CHANGE',s['planB'],y,10.8)
 y=txt(s['photo']['caption'],y,8.5,color=GRAY)+3
 c.showPage()

y=start(8,'Know the change','JONGNO 3-GA + ANGUK EXIT 1')
y=txt(d['accessReview']['transferCaption'],y,10.5,color=GRAY)+10
for mode,title,body in [
 ('jongno','Jongno 3-ga / change lines','Outbound: Line 1 → Line 3 for Anguk. Return: Line 3 → Line 1 for Jongno 5-ga. Stay inside the paid area; follow transfer signs.'),
 ('anguk','Anguk / leave by Exit 1',d['navigation']['museumPdfApproach'])]:
 y=txt(title,y,13,'Title')+5
 draw_context_map(c,M,y,W-2*M,108,H,d,mode);y+=114
 y=txt(body,y,10.5)+12
y=txt('YOUR THREE MOVES',y,9,'Bold',TEAL)+7
for t in d['transfers']:
 y=link(t['label']+'  '+t['time']+' · '+t['allowance'],t.get('directionsUrl',nav(t['query'])),y,size=10.2)-5
y=txt(d['accessReview']['movesNote'],y,9.5,color=GRAY)+8
y=link('© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright',y,size=7.5)-6
y=link('Information pavilion: official 1F plan ↗',d['navigation']['museumFloorSource'],y,size=7.5)-6
link('Entrance photo · published Nov 2025 ↗',d['navigation']['museumEntrancePhotoSource'],y,size=7.5);c.showPage()

y=start(9,'Change the day','THREE MAPS. THREE CLEAR DECISIONS.')
y=txt('01 Palace · 02 Bukchon · 03 Market · 04 Sewoon Cheonggye · M Craft museum · crossed pin = skip',y,10,color=GRAY)+8
for a in d['alternatives']:
 y=txt(a['label'],y,9,'Bold',TEAL)+6
 draw_context_map(c,M,y,145,105,H,d,a['id'])
 right=M+155
 handoff=a['handoff'];bottom=y
 for label,value in [('Skip',handoff['skip']),(handoff['startLabel'],handoff['start']),(handoff['endLabel'],handoff['end'])]:
  bottom=txt(label.upper()+': '+value,bottom,10,'Bold',x=right,width=161)+2
 bottom=txt(a['shortGuard'],bottom+2,9.5,x=right,width=161)
 y=max(y+105,bottom)+7
 label={'rain':'Open museum map ↗','late':'Start at Anguk Exit 1 ↗','tired':'Journey home from Jongno 5-ga ↗'}[a['id']]
 y=link(label,nav(a['query']),y,size=10.5)
 if a['id']=='rain':y=link('Check museum hours ↗',d['navigation']['museumApproachSource'],y,size=9)-3
y=txt('Line 1 blue / Line 3 orange. Dashed teal = walk corridor, not turn-by-turn. Monday changes: page 02.',y,9,color=GRAY)+7
link('© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright',y,size=7.5);c.showPage()

y=start(10,'Evidence you can open','SOURCES + PHOTO CREDITS')
for i,s in enumerate(d['sources']):
 y=link(f"{i+1:02d}  {s['title']}",s['url'],y,size=9.6)-6
 y=txt(s['supports']+' · checked '+s['checkedAt'],y,8.0,color=GRAY)+5
y=txt('PHOTO CREDITS · image adaptations retain source licenses',y+3,9,'Bold',TEAL)+6
for s in d['stops']:
 p=s['photo'];y=link(s['displayName']+' · '+p['artist']+' · '+p['license'],p['source'],y,size=8.2)-6
 if p.get('role')=='entrance-reference':y=txt(p['title'],y,6.8,color=GRAY)+2
 c.linkURL(p['licenseUrl'],(M,H-y-9,W-M,H-y),relative=0,thickness=0)
 y=txt('Source: Wikimedia Commons · license ↗ · '+('resized; no crop' if p.get('role')=='entrance-reference' else 'viewport crop'),y,7,color=GRAY)+5
y=txt(d['product']['reviewNote']+' Recheck official opening notices on your travel morning. Map links need internet; this PDF keeps the sequence offline.',y+4,9,color=GRAY)+3
link('Corrections: hello@kspottravel.com','mailto:hello@kspottravel.com',y,size=10)
c.showPage();c.save();(TMP/'regions.json').write_text(json.dumps(regions,ensure_ascii=False,indent=2));print(OUT)
