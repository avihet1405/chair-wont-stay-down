"""python roll.py GONE POSE good,poses : a move that rolls the chair from POSE into a way of lying it can already get up from -> roll_{gone}_{pose}.npz"""
import sys, json, numpy as np, mujoco
from mujoco import rollout
from chair import xml
gone, pose, good = sys.argv[1], sys.argv[2], sys.argv[3].split(","); m = mujoco.MjModel.from_xml_string(xml(.3, gone)); d = mujoco.MjData(m); g = np.random.default_rng(3); FULL = mujoco.mjtState.mjSTATE_FULLPHYSICS; ns = mujoco.mj_stateSize(m, FULL); D = [mujoco.MjData(m) for _ in range(3)]
AX = {"face": (1, 0, 0), "back": (-1, 0, 0), "left": (0, 1, 0), "right": (0, -1, 0)}
def down(q): return np.stack([2 * (q[..., 0] * q[..., 2] - q[..., 1] * q[..., 3]), -2 * (q[..., 2] * q[..., 3] + q[..., 0] * q[..., 1]), 2 * (q[..., 1] ** 2 + q[..., 2] ** 2) - 1], -1)
def starts(n):
    o = []
    while len(o) < n:
        mujoco.mj_resetData(m, d); d.qpos[2] = .62; q = g.normal(size=4); d.qpos[3:7] = q / np.linalg.norm(q); d.qvel[:3] = g.normal(size=3) * 1.2; d.qvel[3:6] = g.normal(size=3) * 3
        for _ in range(900): mujoco.mj_step(m, d)
        if np.dot(down(d.qpos[3:7]), AX[pose]) > .55: d.qpos[:2] = 0; s = np.zeros(ns); mujoco.mj_getState(m, d, s, FULL); s[0] = 0; o.append(s)
    return np.array(o)
K, T, N = 9, 5.0, 1250; tk = np.linspace(0, T * .72, K); ts = np.arange(N) * .004; seg = np.clip(np.searchsorted(tk, ts, side="right") - 1, 0, K - 1); f = np.where(seg < K - 1, (ts - tk[seg]) / (tk[1] - tk[0]), 0); f = f * f * (3 - 2 * f); B = np.zeros((N, K)); B[np.arange(N), seg] = 1 - f; B[np.arange(N), np.minimum(seg + 1, K - 1)] += f; test = starts(16)
def run(P):
    P = P.copy(); P[:, 0] = 0; U = np.concatenate([np.einsum("nk,bku->bnu", B, P), np.zeros((len(P), 450, m.nu))], 1); st, _ = rollout.rollout(m, D, np.tile(test, (len(P), 1)), np.repeat(U, len(test), 0)); q = st[:, -1, 1:1 + m.nq]; w = down(q[:, 3:7]); hit = np.zeros(len(w), bool)
    for k in good: hit |= (w @ np.array(AX[k]) > .6) if k in AX else (w[:, 2] < -.93) & (q[:, 2] > .38)
    return hit.reshape(len(P), -1).mean(1), (w @ np.array(AX[pose])).reshape(len(P), -1).mean(1)
def mir(p): q = p.reshape(9, 4, 3)[:, [1, 0, 3, 2]].copy(); q[..., 1] *= -1; return q.reshape(9, 12)
M = [np.array(v["p"]).reshape(9, 12) for v in json.load(open("../src/moves.json")).values()]; pool = np.array(M + [mir(p) for p in M]); best = (-1, None)
for i in range(30):
    if i: pool = np.concatenate([np.clip(best[1] + g.normal(size=(24, 9, 12)) * (.5 if i % 2 else 1.0), -2.4, 2.4), np.clip(g.normal(size=(8, 9, 12)) * 1.3, -2.4, 2.4)])
    r, a = run(pool); s = r - .1 * a; j = s.argmax()
    if s[j] > best[0]: best = (s[j], pool[j].copy(), r[j]); print(gone, pose, "round", i, "lands well", r[j], flush=True)
    if best[2] >= 1: break
np.savez(f"roll_{gone}_{pose}.npz", p=best[1], ok=best[2])
