#!/usr/bin/env python3
"""motion-studio 작품 폴더에서 박자 시간표와 짧은 프롬프트를 읽어 lib/motion-data.json 으로 옮깁니다.
사용: python3 scripts/import-motion.py <motion-studio/intro 경로>"""
import json, re, sys, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent.parent / "lib" / "motion-data.json"
FOLDERS = {"reel": "reel2", "logo3d": "logo3d", "chrome": "chrome", "keynote": "keynote", "bauhaus": "bauhaus", "kinetic-type": "kinetic-type",
           "tunnel": "tunnel", "infinite-zoom": "infinite-zoom", "isometric": "isometric", "papertown": "papertown", "lighthouse": "lighthouse",
           "effectary-launch": "effectary-launch", "effectary-demo": "effectary-demo", "explainer": "explainer", "velune": "velune",
           "liquid": "liquid", "glitch": "glitch", "chart-race": "chart-race", "split-screen": "split-screen", "parallax": "parallax", "map-route": "map-route",
           "receipt": "receipt", "soft-sheet": "soft-sheet", "pixel-voxel": "pixel-voxel", "chronicle": "chronicle",
           "line-boil": "line-boil", "cutout": "cutout", "assembly": "assembly", "neon": "neon", "type-mask": "type-mask", "handwriting": "handwriting", "cutaway": "cutaway", "bae": "bae", "nun": "nun", "seom": "seom", "gil": "gil", "bam": "bam",
           "glass": "glass", "ascii": "ascii", "datamosh": "datamosh", "flow": "flow",
           "chain": "chain", "bullet": "bullet", "knolling": "knolling", "round": "round", "diaper": "diaper", "fieldtrip": "fieldtrip", "grow": "grow"}
# 새 작품의 구간 이름을 화면의 구간 이름표에 맞춥니다.
RENAME = {"build": "hook", "tour": "journey", "break": "mend"}
NEW = {"liquid", "glitch", "chart-race", "split-screen", "parallax", "map-route", "receipt", "soft-sheet", "pixel-voxel", "chronicle", "line-boil", "cutout", "assembly", "neon", "type-mask", "handwriting", "cutaway", "bae", "nun", "seom", "gil", "bam", "glass", "ascii", "datamosh", "flow", "chain", "bullet", "knolling", "round", "diaper", "fieldtrip", "grow"}
data = {}
for slug, folder in FOLDERS.items():
    t = json.load(open(src / folder / "build" / "timeline.json"))
    md = (src / folder / "prompt.md").read_text()
    m = re.search(r"## 짧은 프롬프트\s*```[^\n]*\n(.*?)```", md, re.S)
    data[slug] = {
        "bpm": round(t["bpm"], 1), "duration": t["duration"],
        "sections": [{"type": RENAME.get(s["type"], s["type"]) if slug in NEW else s["type"], "start": round(s["start"], 3), "end": round(s["end"], 3)} for s in t["sections"]],
        "silences": [[round(a, 3), round(b, 3)] for a, b in t.get("silences", [])],
        "drop": round(t["main_drop"], 3) if "main_drop" in t else None,
        "logo": round(t["logo"], 3) if "logo" in t else None,
        "prompt": m.group(1).strip() if m else "",
    }
# 시간표 파일이 없는 예전 작품은 소스와 음원에서 옮겨 적은 값을 씁니다.
data.update(json.loads((pathlib.Path(__file__).resolve().parent / "motion-older.json").read_text()))
out.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
print("wrote", out)
