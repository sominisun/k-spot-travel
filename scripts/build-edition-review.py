#!/usr/bin/env python3
"""Build three review-only mobile PDF pages; leave the sold edition untouched."""
import json
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape

from fontTools.ttLib import TTFont as FontToolsFont
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output/pdf/old-seoul-core-pages-review.pdf'
TMP = ROOT / 'tmp/pdfs/edition-review'
TMP.mkdir(parents=True, exist_ok=True)
OUT.parent.mkdir(parents=True, exist_ok=True)
data = json.loads((ROOT / 'src/app/design-preview/edition-review.json').read_text())
edition = json.loads((ROOT / 'src/data/old-seoul-edition.json').read_text())
W, H, M = 420, 780, 24
INK, BLUE, TEAL, GRAY = '#1b2940', '#3158e7', '#176b84', '#5c6b78'
for name, filename in [('Body', 'Pretendard-Regular'), ('Bold', 'Pretendard-SemiBold'), ('Title', 'Paperlogy-8ExtraBold')]:
    font = FontToolsFont(ROOT / f'public/fonts/{filename}.woff2')
    font.flavor = None
    target = TMP / f'{filename}.ttf'
    font.save(target)
    pdfmetrics.registerFont(TTFont(name, str(target)))

c = Canvas(str(OUT), pagesize=(W, H), pageCompression=1)
c.setTitle('Old Seoul on Screen - map, transfers and alternatives - structure review')
c.setAuthor('K-SPOT Korea Lens')
regions = []

def box(x, top, width, height, color, radius=5):
    c.setFillColor(HexColor(color))
    c.roundRect(x, H-top-height, width, height, radius, stroke=0, fill=1)

def text(value, x, top, width, size=12, font='Body', color=INK, leading=None):
    p = Paragraph(escape(value), ParagraphStyle('p', fontName=font, fontSize=size,
        leading=leading or size*1.35, textColor=HexColor(color), splitLongWords=False))
    _, height = p.wrap(width, H)
    assert top+height <= H-28, (value, top, height)
    p.drawOn(c, x, H-top-height)
    regions.append({'page':c.getPageNumber(), 'text':value, 'x':x, 'top':top, 'width':width, 'height':height})
    return top+height

def line(x1,y1,x2,y2,color='#dbe2e5',width=1):
    c.setStrokeColor(HexColor(color)); c.setLineWidth(width)
    c.line(x1,H-y1,x2,H-y2)

def link(label, url, x, top, width=160, size=11):
    bottom = text(label,x,top,width,size,'Bold',TEAL)
    c.linkURL(url,(x,H-bottom-4,x+width,H-top+4),relative=0,thickness=0)
    return bottom

def maplink(query,x,top,width=300,label=None):
    return link(label or f'Open map · {query}', 'https://map.naver.com/p/search/'+quote(query), x,top,width)

def header(num,kicker,title,subtitle):
    text('K-SPOT  /  OLD SEOUL ON SCREEN',M,22,310,9,'Bold',TEAL)
    text(f'{num:02d} / 03',W-65,22,44,9,'Bold',GRAY)
    line(M,44,W-M,44)
    text(kicker,M,60,W-2*M,10,'Bold',TEAL)
    text(title,M,80,W-2*M,28,'Title',BLUE,31)
    text(subtitle,M,119,W-2*M,12,'Body',GRAY)
    line(M,H-30,W-M,H-30)
    c.setFillColor(HexColor(GRAY)); c.setFont('Body',8)
    c.drawString(M,15,'STRUCTURE REVIEW · 16 SEP 2026 · NOT THE CURRENT PAID DOWNLOAD')

def finish():
    c.showPage()

# 01: orientation and clickable destinations, rather than a timeline called a map.
header(1,'WHERE THE DAY TAKES YOU','Your Seoul day.','Palace → hanok streets → market table → Geumga Plaza')
box(M,151,W-2*M,244,'#f1f5f6')
text('AREA ORIENTATION · NOT TO SCALE',M+12,162,280,9,'Bold',GRAY)
text('N ↑',W-62,161,32,10,'Bold',TEAL)
# North-up schematic; the connecting arrows show visit order, not walking roads.
points=[(68,340),(159,218),(336,304),(249,326)]
for (a,b),(d,e) in zip(points,points[1:]):
    line(a,b,d,e,BLUE,1.7)
    import math
    angle=math.atan2(e-b,d-a)
    x,y=(a+d)/2,(b+e)/2
    for delta in (-.55,.55):
        line(x,y,x-7*math.cos(angle+delta),y-7*math.sin(angle+delta),BLUE,1.7)
labels=[('Deoksugung',35,359),('Bukchon',123,191),('Gwangjang',285,258),('Sewoon',224,346)]
for i,((x,y),(name,lx,ly)) in enumerate(zip(points,labels)):
    c.setFillColor(HexColor(BLUE)); c.circle(x,H-y,12,stroke=0,fill=1)
    c.setFillColor(white); c.setFont('Bold',11); c.drawCentredString(x,H-y-4,str(i+1))
    text(name,lx,ly,102,11,'Bold')
text('Visit order, not street routes. Tap a stop below for navigation.',M+12,377,350,9,'Body',GRAY)
row=410
for i,(name,stop,reason) in enumerate(zip(['Deoksugung','Bukchon','Gwangjang','Sewoon Arcade'],edition['stops'],["Historical opening · editor’s pairing",'True Beauty · filming area','Street Food · featured market','Vincenzo · Geumga Plaza'])):
    text(f'0{i+1}',M,row,27,13,'Bold',BLUE)
    text(stop['arrival'],M+32,row,49,12,'Bold')
    link(name+' ↗','https://map.naver.com/p/search/'+quote(stop['naverQuery']),M+91,row,255,14)
    text(reason,M+91,row+21,260,11,'Body',GRAY)
    line(M,row+48,W-M,row+48)
    row+=61
box(M,664,W-2*M,66,'#f5f7fc')
text('BEST TUE–SAT · 09:00–17:00',M+12,674,340,11,'Bold',TEAL)
text('About 5 km on foot + two subway legs. Budget ₩22,000–45,000 per person, excluding shopping.',M+12,695,340,12)
finish()

# 02: separate transfer allowances from the lunch buffer.
header(2,'GETTING BETWEEN PLACES','Know your next move.','Two subway legs, one walk. Each subway leg changes lines.')
y=158
for i,leg in enumerate(data['transfers']):
    box(M,y,W-2*M,174,'#f5f7fc' if i<2 else '#f0f6f5')
    text(leg['label']+'  /  '+leg['time'],M+12,y+11,270,10,'Bold',TEAL)
    text(leg['title'],M+12,y+29,345,18,'Title')
    text(leg['allowance'],M+12,y+56,345,12,'Bold',BLUE)
    text(leg['steps'],M+12,y+78,345,12)
    text(leg['note'],M+12,y+119,345,10,'Body',GRAY)
    maplink(leg['query'],M+12,y+148,345)
    y+=188
text('Planning allowances, not live travel times. Open the map, choose Directions and use your current location.',M,726,W-2*M,9,'Body',GRAY,11)
finish()

# 03: alternatives state what to drop, retain and expect.
header(3,'WHEN PLANS CHANGE','Change a part.','Choose the situation that fits. These are editorial alternatives.')
y=156
for i,item in enumerate(data['alternatives']):
    line(M,y,W-M,y)
    text(item['label'],M,y+9,340,10,'Bold',TEAL)
    text(item['title'],M,y+27,365,17,'Title',INK,21)
    top=text(item['replace'],M,y+55,365,12)
    top=text(item['keep'],M,top+5,365,11,'Body',GRAY)
    top=text(item['impact'],M,top+5,365,11,'Bold')
    maplink(item['query'],M,top+6,205, 'Open replacement map ↗' if i<2 else 'Open the station map ↗')
    if item['source']: link('Check visiting rules ↗',item['source'],M+215,top+6,150,10)
    y+=174
box(M,687,W-2*M,50,'#fff6da')
text('CHECK BEFORE YOU GO',M+10,695,350,9,'Bold',TEAL)
text('Museum: normally closed Monday. Bukchon: Sunday rest day. Heavy rain: skip the stream. Shorter ≠ step-free.',M+10,710,350,10,'Body',INK,12)
finish()
c.save()
(TMP/'text-regions.json').write_text(json.dumps(regions,ensure_ascii=False,indent=2))
print(OUT)
