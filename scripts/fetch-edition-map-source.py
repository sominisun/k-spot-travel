import json,urllib.request,urllib.parse
from pathlib import Path
Path('tmp/pdfs/day-map').mkdir(parents=True,exist_ok=True)
bbox='37.562,126.971,37.584,127.006'
q=f'''[out:json][timeout:40];(way[highway]({bbox});way[waterway]({bbox});way[railway=subway]({bbox});way[leisure=park]({bbox});way[historic]({bbox});node[railway=station]({bbox});node[railway=subway_entrance]({bbox});node[historic=city_gate]({bbox}););out geom;'''
req=urllib.request.Request('https://overpass-api.de/api/interpreter',data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'KSpotEditionCartography/1.0'})
with urllib.request.urlopen(req,timeout=55) as r:data=json.load(r)
Path('tmp/pdfs/day-map/osm.json').write_text(json.dumps(data,ensure_ascii=False))
print('elements',len(data['elements']))
