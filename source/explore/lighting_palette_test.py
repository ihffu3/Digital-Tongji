"""Check the released material table after decompression and slot lookup."""

import base64
import gzip
import json
from pathlib import Path
import sys


root = Path(__file__).resolve().parents[2]


def palette(folder):
    raw = (folder / 'core.js').read_bytes().split(b'"')[-2]
    data = gzip.decompress(base64.b64decode(raw, validate=True))
    end = 4 + int.from_bytes(data[:4], 'little')
    meta = json.loads(data[4:end])
    names = json.loads((root / 'source/material_slots.json').read_bytes())
    assert len(names) == len(meta['palette'])
    result = {}
    for name, row in zip(names, meta['palette']):
        if row == [128, 128, 128, 0, 0, 0, 0, 0]:
            continue  # an inactive stable slot
        result.setdefault(name, set()).add((row[3], row[7]))
    return result


def verify(folder):
    groups = {
        0: 'kwlight tjlight txlight gdlight dclight rocklight sandlight cblight orchardlight',
        2: 'zzpane0 zzpane1 zzpane2 zzpane3 zzpane4 zzpane5 zzdoor vcglass vcglass1 nyglass1 nyglass2 nyglass3 nyglass4 nyglass5 nyglass6 nyjade nycanopy zxg1 zxg2 zxg3 zxg4 zxg5 zxg6 zxg7 zxg8',
        6: 'vclite vcflare vcbulb zzlight vccode vcchart nyglow nystrip nyscreen nyorange nyember zxled zxvelum zxwhite zxsnow zxflare kwvelum kwatrium facled dcled aqled kstriplight pgstrip foodlit lamp nwled archlamp',
        7: 'vcchrome vcsilver vcbolt vciron vcaloy zzchrome zzsteel vcmotor nygrid nybrass nynickel nybronze nyface zxchrome zxbronze zxalum zxmill zxbrass zxwire',
        9: 'vcbench vcpine vcrow nylid nybeech nyhoney zxoak zxoak2 zxoak3 zxash zxmaple zxmaple2 zxback kwoak kwoak2 kwoak3',
        12: 'nymusic',
        17: 'vcorange vcarm vcyellow vcfloor vctile vcblue vcrib vcblack vccoat nypiano nylacquer nykey nysharp nybody nyred nyacrylic nystripes nycar',
        21: 'kwmetal kwmetal2 kwmetal3',
        22: 'gatelight blade_light pglow wxglow',
        23: (
            'libcarpet libseat libcloth yjseat4 yjcarpet perfseat perfseat2 perfcarpet kseatgray '
            'pgcurt nwwool nwseat pgcarpet drseat dcblue dcplush dcpiping pgfold pgfabric zxteal zxplush zxseam'
        ),
    }
    rows = palette(folder)
    for kind, names in groups.items():
        for name in names.split():
            assert name in rows and {k for k, _ in rows[name]} == {kind}, (name, rows.get(name))
    assert rows['gatelight'] == {(22, round(255 * 0.128))}
    assert rows['blade_light'] == {(22, round(255 * 0.901))}
    print('Verified', sum(len(s.split()) for s in groups.values()), 'material assignments')


if __name__ == '__main__':
    verify(Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'output/导览资源/model')
