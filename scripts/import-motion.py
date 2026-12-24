#!/usr/bin/env python3
"""motion-studio 작품 폴더에서 박자 시간표와 짧은 프롬프트를 읽어 lib/motion-data.json 으로 옮깁니다.
사용: python3 scripts/import-motion.py <motion-studio/intro 경로>"""
import json, re, sys, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent.parent / "lib" / "motion-data.json"
FOLDERS = {"reel": "reel2", "logo3d": "logo3d", "chrome": "chrome", "keynote": "keynote", "bauhaus": "bauhaus", "kinetic-type": "kinetic-type",
           "tunnel": "tunnel", "infinite-zoom": "infinite-zoom", "isometric": "isometric", "papertown": "papertown", "lighthouse": "lighthouse",
           "effectary-launch": "effectary-launch", "effectary-demo": "effectary-demo", "explainer": "explainer", "velune": "velune"}
data = {}
for slug, folder in FOLDERS.items():
    t = json.load(open(src / folder / "build" / "timeline.json"))
    md = (src / folder / "prompt.md").read_text()
    m = re.search(r"## 짧은 프롬프트\s*```[^\n]*\n(.*?)```", md, re.S)
    data[slug] = {
        "bpm": round(t["bpm"], 1), "duration": t["duration"],
        "sections": [{"type": s["type"], "start": round(s["start"], 3), "end": round(s["end"], 3)} for s in t["sections"]],
        "silences": [[round(a, 3), round(b, 3)] for a, b in t.get("silences", [])],
        "drop": round(t["main_drop"], 3) if "main_drop" in t else None,
        "logo": round(t["logo"], 3) if "logo" in t else None,
        "prompt": m.group(1).strip() if m else "",
    }
out.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
print("wrote", out)
