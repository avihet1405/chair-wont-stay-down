import subprocess, os
from concurrent.futures import ThreadPoolExecutor
P = os.path.expanduser("~/earn/chair/env/bin/python"); J = [("back", 5, .3, 40), ("right", 5, .3, 40), ("left", 5, .3, 40)]
def go(j): r = subprocess.run([P, "robust.py", *map(str, j), "bl", f"init_bl_{j[0]}.npz"], capture_output=True, text=True); print(j, r.stdout.strip().split("\n")[-1], r.stderr[-200:], flush=True)
with ThreadPoolExecutor(3) as e: list(e.map(go, J))
