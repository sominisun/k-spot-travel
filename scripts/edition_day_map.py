"""Vector basemap for the paid day overview; OSM attribution stays on the page."""
import json,math
from pathlib import Path
from reportlab.lib.colors import HexColor
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/'public/editions/old-seoul-on-screen/day-map-data.json'
TRANSIT=json.loads((ROOT/'src/data/transit-lines.json').read_text())['lines']
ROUTE_COLORS={'line1':TRANSIT['1']['color'],'line3':TRANSIT['3']['color'],'walk':'#087c83'}

def draw_day_map(c,x,top,w,h,page_height,edition):
 d=json.loads(DATA.read_text());south,west,north,east=d['bounds'];cos=math.cos(math.radians((north+south)/2));scale=min(w/((east-west)*cos),h/(north-south))
 ox=x+(w-(east-west)*cos*scale)/2;oy=page_height-top-h+(h-(north-south)*scale)/2
 def project(p):return ox+(p[1]-west)*cos*scale,oy+(p[0]-south)*scale
 def line(points,color,width=1,dash=None):
  if len(points)<2:return
  c.setStrokeColor(HexColor(color));c.setLineWidth(width);c.setDash(dash or [])
  path=c.beginPath();path.moveTo(*project(points[0]))
  for p in points[1:]:path.lineTo(*project(p))
  c.drawPath(path)
 def arrow(points,fraction,color,reverse=False):
  pts=[project(p) for p in points];lengths=[math.dist(a,b) for a,b in zip(pts,pts[1:])];target=sum(lengths)*fraction
  for (a,b),length in zip(zip(pts,pts[1:]),lengths):
   if target>length:target-=length;continue
   if length==0:continue
   px=a[0]+(b[0]-a[0])*target/length;py=a[1]+(b[1]-a[1])*target/length;dx=(b[0]-a[0])/length;dy=(b[1]-a[1])/length
   if reverse:dx=-dx;dy=-dy
   c.setFillColor(HexColor(color));path=c.beginPath();path.moveTo(px+dx*4,py+dy*4);path.lineTo(px-dx*3-dy*3,py-dy*3+dx*3);path.lineTo(px-dx*3+dy*3,py-dy*3-dx*3);path.close();c.drawPath(path,stroke=0,fill=1);break
 def tag(label,px,py,color='#536678',size=8):
  c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),size);label=edition.get('_mapLabels',{}).get(label,label);tw=c.stringWidth(label,edition.get('_mapFonts', {}).get('bold', 'Bold'),size);c.setFillColor(HexColor('#ffffff'));c.roundRect(px-3,py-3,tw+6,size+6,2,fill=1,stroke=0);c.setFillColor(HexColor(color));c.drawString(px,py,label)
 c.saveState();path=c.beginPath();path.rect(x,page_height-top-h,w,h);c.clipPath(path,stroke=0,fill=0)
 c.setFillColor(HexColor('#f4f6f3'));c.rect(x,page_height-top-h,w,h,fill=1,stroke=0)
 for f in d['features']:
  t=f['tags'];p=f['coordinates']
  if t.get('leisure')=='park' or t.get('historic') in ['palace','archaeological_site']:
   if len(p)>3 and p[0]==p[-1]:
    c.setFillColor(HexColor('#e3ebdc'));path=c.beginPath();path.moveTo(*project(p[0]))
    for q in p[1:]:path.lineTo(*project(q))
    path.close();c.drawPath(path,fill=1,stroke=0)
 for f in d['features']:
  t=f['tags'];hw=t.get('highway')
  if hw in ['primary','secondary','tertiary','trunk']:line(f['coordinates'],'#d1d8d3',3.7);line(f['coordinates'],'#ffffff',2.5)
  elif hw in ['residential','unclassified','living_street','pedestrian']:line(f['coordinates'],'#ffffff',1.3)
  if t.get('waterway') in ['river','stream'] and not t.get('tunnel') and not t.get('layer','0').startswith('-'):line(f['coordinates'],'#82c6d8',3)
 # Network geometry: one shared Line 3 section is travelled in both directions.
 colors=ROUTE_COLORS
 for r in d['routes']:
  line(r['coordinates'],'#ffffff',5)
  line(r['coordinates'],colors[r['id']],2.8,[3,2] if r['id']=='walk' else None)
 for r in d['routes']:
  for frac in ([.28,.73] if r['id']=='line1' else [.38,.65] if r['id']=='line3' else [.5]):arrow(r['coordinates'],frac,colors[r['id']],r['id']=='line3' and frac==.65)
 # Station-to-stop approaches remain dotted; exact exits require live directions.
 approaches=[(d['stops'][0]['point'],d['stations'][0]['point']),(d['stops'][1]['point'],d['stations'][1]['point']),(d['stops'][2]['point'],d['stations'][3]['point'])]
 for a,b in approaches:line([a,b],'#607485',1,[1,2])
 # Geographic reference labels and scale.
 for label,p in [('Jongno',[37.57125,126.9805]),('Cheonggyecheon',[37.5675,126.983]),('JONGNO-GU',[37.5776,126.994])]:
  px,py=project(p);tag(label,px,py,size=7)
 for i,s in enumerate(d['stations']):
  px,py=project(s['point']);c.setDash([]);c.setStrokeColor(HexColor(TRANSIT['3' if i==1 else '1']['color']));c.setLineWidth(1.2);c.setFillColor(HexColor('#ffffff'));c.circle(px,py,3,fill=1,stroke=1)
  if i==2:
   c.setStrokeColor(HexColor(TRANSIT['3']['color']));c.circle(px,py,4.8,fill=0,stroke=1)
  offsets=[(5,-12),(5,-10),(-44,9),(-25,10)];dx,dy=offsets[i];tag(s['name'],px+dx,py+dy,size=7)
 for s in d['stops']:
  px,py=project(s['point']);c.setFillColor(HexColor('#17243d'));c.setStrokeColor(HexColor('#ffffff'));c.setLineWidth(2);c.roundRect(px-11,py-10,22,20,4,fill=1,stroke=1);c.setFillColor(HexColor('#ffffff'));c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),10);c.drawCentredString(px,py-3.5,f"{s['index']+1:02d}")
  dx,dy=[(-8,18),(-42,18),(-20,-28),(-16,-28)][s['index']];tag(s['label'],px+dx,py+dy,'#17243d',8)
  c.linkRect('',f"p{s['index']+4}",(px-12,py-12,px+12,py+12),relative=0,thickness=0)
 c.restoreState()
 c.setFillColor(HexColor('#17243d'));c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),8);c.drawString(x+8,page_height-top-14,'N ↑')
 length=500/111200*scale;bx=x+10;by=page_height-top-h+12;c.setStrokeColor(HexColor('#536678'));c.setLineWidth(1.5);c.setDash([]);c.line(bx,by,bx+length,by);c.line(bx,by-2,bx,by+2);c.line(bx+length,by-2,bx+length,by+2);c.setFont(edition.get('_mapFonts', {}).get('body', 'Body'),7);c.drawString(bx,by+5,'500 m')
 c.setStrokeColor(HexColor('#dce4e9'));c.setLineWidth(.6);c.rect(x,page_height-top-h,w,h,fill=0,stroke=1)

def draw_context_map(c,x,top,w,h,page_height,edition,mode):
 """Geographic context only: never synthesize an indoor transfer passage."""
 d=json.loads(DATA.read_text());nav=edition['navigation']
 bounds={'jongno':[37.5695,126.9895,37.5723,126.9952],'anguk':[37.5753,126.981,37.5781,126.9882]}.get(mode,d['bounds'])
 south,west,north,east=bounds;cos=math.cos(math.radians((north+south)/2));scale=min((w-14)/((east-west)*cos),(h-18)/(north-south))
 ox=x+(w-(east-west)*cos*scale)/2;oy=page_height-top-h+(h-(north-south)*scale)/2
 def project(p):return ox+(p[1]-west)*cos*scale,oy+(p[0]-south)*scale
 def line(points,color,width=1,dash=None):
  if len(points)<2:return
  c.setStrokeColor(HexColor(color));c.setLineWidth(width);c.setDash(dash or [])
  path=c.beginPath();path.moveTo(*project(points[0]))
  for p in points[1:]:path.lineTo(*project(p))
  c.drawPath(path)
 def label(value,px,py,size=8):
  c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),size);value=edition.get('_mapLabels',{}).get(value,value);tw=c.stringWidth(value,edition.get('_mapFonts', {}).get('bold', 'Bold'),size);c.setFillColor(HexColor('#ffffff'));c.roundRect(px-2,py-2,tw+4,size+4,2,fill=1,stroke=0);c.setFillColor(HexColor('#17243d'));c.drawString(px,py,value)
 def pin(value,p,skip=False):
  px,py=project(p);c.setDash([]);c.setLineWidth(1);c.setStrokeColor(HexColor('#607485'));c.setFillColor(HexColor('#ffffff' if skip else '#17243d'));c.roundRect(px-8,py-8,16,16,3,fill=1,stroke=skip);c.setFillColor(HexColor('#607485' if skip else '#ffffff'));c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),8);c.drawCentredString(px,py-3,value)
  if skip:c.line(px-9,py-9,px+9,py+9)
  return px,py
 def station(value,p):
  px,py=project(p);c.setDash([]);c.setFillColor(HexColor(TRANSIT[value]['color']));c.circle(px,py,7,fill=1,stroke=0);c.setFillColor(HexColor('#ffffff' if value=='1' else '#17243d'));c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),9);c.drawCentredString(px,py-3,value);return px,py
 c.saveState();clip=c.beginPath();clip.rect(x,page_height-top-h,w,h);c.clipPath(clip,stroke=0,fill=0)
 c.setFillColor(HexColor('#f4f6f3'));c.rect(x,page_height-top-h,w,h,fill=1,stroke=0)
 for f in d['features']:
  t=f['tags'];hw=t.get('highway')
  if hw in ['primary','secondary','tertiary','trunk']:line(f['coordinates'],'#d1d8d3',3);line(f['coordinates'],'#ffffff',2)
  elif hw in ['residential','unclassified','living_street','pedestrian']:line(f['coordinates'],'#ffffff',1)
  if t.get('waterway') in ['river','stream'] and not t.get('tunnel') and not t.get('layer','0').startswith('-'):line(f['coordinates'],'#82c6d8',2)
 for r in d['routes']:
  if (mode in ['jongno','anguk','tired'] and r['id']=='walk') or (mode=='anguk' and r['id']=='line1'):continue
  points=r['coordinates']
  if mode=='late' and r['id']=='line1':points=[p for p in points if p[1]>=d['stations'][2]['point'][1]]
  line(points,ROUTE_COLORS[r['id']],2,[3,2] if r['id']=='walk' else None)
 if mode=='jongno':
  px,py=station('1',d['stations'][2]['point']);label('Line 1',px+12,py-9)
  px,py=station('3',nav['jongno3Line3']['point']);label('Line 3',px+12,py+5)
  label('Jongno',*project([37.57005,126.9898]),7)
 elif mode=='anguk':
  px,py=station('3',d['stations'][1]['point']);label('Anguk',px+11,py-3)
  px,py=pin('E1',nav['angukExit1']['point']);label('Exit 1',px+10,py-12)
  px,py=pin('M',nav['museum']['point']);label('Craft museum',px-57,py+15)
  label('Yunboseon-gil',*project([37.5775,126.9843]),7)
 else:
  a=next(a for a in edition['alternatives'] if a['id']==mode)
  for s in d['stops']:
   if mode=='rain' and s['index']==1:
    # Keep the skipped stop visible; offset its badge away from the museum.
    point=[s['point'][0]-.0025,s['point'][1]+.004]
    line([s['point'],point],'#607485',.6)
    pin('02',point,True);continue
   pin(f"{s['index']+1:02d}",s['point'],s['index'] in a['map']['skippedStops'])
  if mode=='rain':pin('M',nav['museum']['point'])
  handoff=a['handoff']
  if handoff['startPin']:
   point=nav['museum']['point'] if handoff['startPin']=='M' else d['stops'][int(handoff['startPin'])-1]['point']
   px,py=project(point);label(handoff['mapStartLabel'],px-17,py+13,6)
  px,py=project(d['stops'][int(handoff['endPin'])-1]['point'])
  label(handoff['mapEndLabel'],min(px-12,x+w-42),py-20,6)
 c.restoreState();c.setDash([])
 c.setStrokeColor(HexColor('#dce4e9'));c.setLineWidth(.6);c.rect(x,page_height-top-h,w,h,fill=0,stroke=1)
 c.setFillColor(HexColor('#17243d'));c.setFont(edition.get('_mapFonts', {}).get('bold', 'Bold'),7);c.drawString(x+5,page_height-top-10,'N ↑')
 metres=100 if mode in ['anguk','jongno'] else 500;length=metres/111200*scale;by=page_height-top-h+7
 bx=x+7 if mode in ['anguk','jongno'] else x+w-length-7
 c.setStrokeColor(HexColor('#536678'));c.setLineWidth(1);c.line(bx,by,bx+length,by);c.setFont(edition.get('_mapFonts', {}).get('body', 'Body'),6.5);c.drawString(bx,by+3,str(metres)+' m')
