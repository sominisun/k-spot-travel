"""Prepare an attributed, reproducible OSM extract and planning route geometry."""
import json,math,heapq
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
raw=json.loads((ROOT/'tmp/pdfs/day-map/osm.json').read_text())
ways=[e for e in raw['elements'] if e['type']=='way' and e.get('geometry')]
def dist(a,b):return math.hypot((a[1]-b[1])*88100,(a[0]-b[0])*111200)
def graph_for(predicate):
 graph={};coords={}
 for e in ways:
  if not predicate(e.get('tags',{})):continue
  for n,p in zip(e['nodes'],e['geometry']):coords[n]=(p['lat'],p['lon']);graph.setdefault(n,{})
  for a,b in zip(e['nodes'],e['nodes'][1:]):graph[a][b]=graph[b][a]=dist(coords[a],coords[b])
 return graph,coords

def route(graph,coords,start,end):
 unseen=set(coords);components=[]
 while unseen:
  seed=next(iter(unseen));seen={seed};pending=[seed];unseen.remove(seed)
  while pending:
   for n in graph[pending.pop()]:
    if n in unseen:unseen.remove(n);seen.add(n);pending.append(n)
  a=min(seen,key=lambda n:dist(coords[n],start));b=min(seen,key=lambda n:dist(coords[n],end))
  components.append((dist(coords[a],start)+dist(coords[b],end),a,b))
 _,a,b=min(components)
 assert dist(coords[a],start)<120 and dist(coords[b],end)<120,'Endpoint too far from connected route'
 queue=[(0,a)];cost={a:0};prev={}
 while queue:
  value,n=heapq.heappop(queue)
  if n==b:break
  if value>cost[n]:continue
  for k,weight in graph[n].items():
   new=value+weight
   if new<cost.get(k,float('inf')):cost[k]=new;prev[k]=n;heapq.heappush(queue,(new,k))
 assert b in cost,'Disconnected OSM route'
 path=[b]
 while path[-1]!=a:path.append(prev[path[-1]])
 path.reverse()
 return {'coordinates':[coords[n] for n in path],'lengthMetres':round(cost[b]),'startSnapMetres':round(dist(start,coords[a])),'endSnapMetres':round(dist(end,coords[b]))}
# Station centre and entrance points are from the OSM nodes in this extract.
stations=[{'name':'City Hall','point':[37.5654798,126.977114]}, {'name':'Anguk','point':[37.5768279,126.9861709]}, {'name':'Jongno 3-ga','point':[37.5704405,126.9923242]}, {'name':'Jongno 5-ga','point':[37.5709867,127.0020222]}]
rail1=graph_for(lambda t:t.get('railway')=='subway' and t.get('name')=='서울 지하철 1호선')
rail3=graph_for(lambda t:t.get('railway')=='subway' and t.get('name')=='3호선')
routes=[dict(id='line1',label='Line 1',**route(*rail1,stations[0]['point'],stations[3]['point'])),dict(id='line3',label='Line 3 · both directions',**route(*rail3,stations[2]['point'],stations[1]['point']))]
# Highlight the north-bank street corridor, not an invented turn-by-turn footpath.
# OSM pedestrian topology here is disconnected; do not publish its long detour as a route.
road_ids=[1212424785,732213463]
corridor=[]
for wid in road_ids:
 e=next(w for w in ways if w['id']==wid)
 corridor.extend((g['lat'],g['lon']) for g in e['geometry'] if 126.9953<=g['lon']<=127.0007)
walk_points=[(37.56978,127.00065)]+corridor+[(37.5679798569884,126.995365114169)]
routes.append(dict(id='walk',label='Walking corridor · 15 min planned',coordinates=walk_points,sourceWayIds=road_ids,lengthMetres=round(sum(dist(a,b) for a,b in zip(walk_points,walk_points[1:]))),startSnapMetres=0,endSnapMetres=0))
features=[]
for e in ways:
 t=e.get('tags',{})
 if t.get('railway'):continue
 features.append({'id':e['id'],'tags':{k:v for k,v in t.items() if k in ['highway','waterway','leisure','historic','name','name:en','access','layer','tunnel']},'coordinates':[[g['lat'],g['lon']] for g in e['geometry']]})
result={'source':'https://overpass-api.de/api/interpreter','osmTimestamp':raw['osm3s']['timestamp_osm_base'],'attribution':'© OpenStreetMap contributors','license':'ODbL 1.0','licenseUrl':'https://www.openstreetmap.org/copyright','bounds':[37.5636,126.9732,37.5788,127.0040],'features':features,'stations':stations,'routes':routes,'stops':[{'index':0,'point':[37.56515,126.9765],'label':'Deoksugung','note':'Daehanmun area; OSM way 377289797'}, {'index':1,'point':[37.5761305,126.9843716],'label':'Bukchon start','note':'Anguk Exit 1; OSM node 3403538918'}, {'index':2,'point':[37.56978,127.00065],'label':'Gwangjang','note':'Market area; existing canonical place coordinate'}, {'index':3,'point':[37.5679798569884,126.995365114169],'label':'Sewoon Cheonggye','note':'Building centre at 160 Cheonggyecheon-ro; not a verified door'}],'note':'Mapped network overview, not live turn-by-turn directions. Station and area points are not guaranteed entrances. The final segment is an editorial overview ending at Sewoon Cheonggye, 160 Cheonggyecheon-ro; recheck a live route before departure.'}
out=ROOT/'public/editions/old-seoul-on-screen/day-map-data.json';out.write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
print(out)
for r in routes:print(r['id'],len(r['coordinates']),r['lengthMetres'],r['startSnapMetres'],r['endSnapMetres'])
