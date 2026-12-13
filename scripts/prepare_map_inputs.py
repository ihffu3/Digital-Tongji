"""Maintainer tool. Create attributed, minimized geography inputs from local map sources.
The already published extracts in data/geo are sufficient for a Blender rebuild.
The photographs, satellite tiles and university map are NOT build dependencies.
"""
import json
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'data/geo'
TAGS=set(('area amenity building building:levels bridge construction entrance height highway '
          'junction landuse leisure name natural oneway railway ref residential service subway '
          'tunnel type water waterway').split())
FIELDS={'id','@geometry_source','@height_source','sources','is_underground','has_parts',
        'version','subtype','class','height','num_floors','level'}

def streets():
    original=ET.parse(ROOT/'ref/osm/jiading.osm')
    cleaned=ET.Element('osm',version='0.6',generator='Digital Tongji',
         copyright='OpenStreetMap contributors',attribution='https://www.openstreetmap.org/copyright',
         license='https://opendatacommons.org/licenses/odbl/1-0/')
    refs={int(c.attrib['ref'])for c in original.iter('nd')}
    for item in original.getroot():
        if item.tag not in {'node','way','relation'}: continue
        keys={'id','lat','lon'} if item.tag=='node' else {'id'}
        parts=[p for p in item if p.tag in {'nd','member'} or (p.tag=='tag' and p.get('k') in TAGS)]
        if item.tag=='node' and int(item.attrib['id']) not in refs and not parts:continue
        new=ET.SubElement(cleaned,item.tag,{k:v for k,v in item.attrib.items() if k in keys})
        for t in parts:ET.SubElement(new,t.tag,t.attrib)
    ET.indent(cleaned,space='  ')
    ET.ElementTree(cleaned).write(OUT/'jiading.osm',encoding='utf-8',xml_declaration=True)
    print('OSM',len(cleaned))

def context(kind):
    name=kind+'.local.geojson'
    src=json.loads((ROOT/'ref/overture'/name).read_bytes())
    for feature in src['features']:
        attrs=feature['properties']
        feature['properties']={k:v for k,v in attrs.items()if k in FIELDS}
    src['attribution']='Overture Maps Buildings / © OpenStreetMap contributors / Shi et al. East Asian Buildings. See THIRD_PARTY.md.'
    src['coordinate_system']='Local metres, X east and Y north relative to 121.20945 E, 31.28652 N. See source/geo.py.'
    (OUT/name).write_text(json.dumps(src,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8')
    print(kind,len(src['features']))

if __name__=='__main__':
    OUT.mkdir(exist_ok=True,parents=True)
    streets()
    context('nearby')
    context('skyline')
