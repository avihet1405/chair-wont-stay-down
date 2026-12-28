"""Best move for each way of lying -> src/moves.json"""
import glob, json, re, os, numpy as np
o = {}
for f in glob.glob(os.path.dirname(os.path.abspath(__file__)) + "/rob_*.npz"):
    pose, seed, weak, gone = re.match(r"rob_(\w+?)_(\d+)_([\d.]+?)(bl|fl)?\.npz", os.path.basename(f)).groups(); z = np.load(f); k = f"{gone or ''}|{pose}"; ok = float(z["ok"])
    if gone == "bl" and int(re.search(r"_(\d+)_", os.path.basename(f)).group(1)) < 5: continue      # older moves that do not end in the sturdy stance
    if float(weak) != .3: print("other strength", f, ok); continue
    if k not in o or ok > o[k]["ok"]:
        p = z["p"].copy(); p[0] = 0
        if gone == 'bl': p[-1] = p[-2] = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../src/stance.json'))
        if not gone: p[-1] = 0
        o[k] = {"ok": round(ok, 3), "p": [round(float(x), 3) for x in p.ravel()]}
for f in glob.glob(os.path.dirname(os.path.abspath(__file__)) + "/roll_*.npz"):          # no move of its own: roll over first, then use the move for that side
    g, pose = re.match(r"roll_(\w+)_(\w+)\.npz", os.path.basename(f)).groups(); k = f"{g}|{pose}"
    if o.get(k, {"ok": 0})["ok"] < .5: o[k] = {"ok": 0, "roll": 1, "p": [round(float(x), 3) for x in np.load(f)["p"].ravel()]}
json.dump(o, open(os.path.dirname(os.path.abspath(__file__)) + "/../src/moves.json", "w")); print({k: v["ok"] for k, v in sorted(o.items())})
