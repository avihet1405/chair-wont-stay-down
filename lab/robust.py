"""python robust.py POSE SEED WEAK GENS: learn one get-up move that works from many random falls into POSE (back, face, left)."""
import sys, time, numpy as np, mujoco
from mujoco import rollout
from chair import xml, STAND
pose, seed, WEAK, gens = sys.argv[1], int(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]); GONE = sys.argv[5] if len(sys.argv) > 5 else ""; INIT = sys.argv[6] if len(sys.argv) > 6 else ""
m = mujoco.MjModel.from_xml_string(xml(WEAK, GONE)); d = mujoco.MjData(m); g = np.random.default_rng(seed); K, T, POP, THREADS = 9, 5.0, 40, 3; N = int((T if GONE != 'bl' else 8.0) / m.opt.timestep); HOLD = np.load('stance2_bl.npy') if GONE == 'bl' else None; nu = m.nu
AX = {"face": (1, 0, 0), "back": (-1, 0, 0), "left": (0, 1, 0), "right": (0, -1, 0)}[pose]; FULL = mujoco.mjtState.mjSTATE_FULLPHYSICS; ns = mujoco.mj_stateSize(m, FULL)
def down(q): return np.array([2 * (q[..., 0] * q[..., 2] - q[..., 1] * q[..., 3]), -2 * (q[..., 2] * q[..., 3] + q[..., 0] * q[..., 1]), 2 * (q[..., 1] ** 2 + q[..., 2] ** 2) - 1])
def starts(n):
    out = []
    while len(out) < n:
        mujoco.mj_resetData(m, d); d.qpos[2] = .62; q = g.normal(size=4); d.qpos[3:7] = q / np.linalg.norm(q); d.qvel[:3] = g.normal(size=3) * 1.2; d.qvel[3:6] = g.normal(size=3) * 3
        for _ in range(int(g.uniform(700, 1100))): mujoco.mj_step(m, d)
        if np.dot(down(d.qpos[3:7]), AX) > .6: d.qpos[:2] = 0; s = np.zeros(ns); mujoco.mj_getState(m, d, s, FULL); s[0] = 0; out.append(s)
    return np.array(out)
tk = np.linspace(0, T * .72, K); ts = np.arange(N) * m.opt.timestep; seg = np.clip(np.searchsorted(tk, ts, side="right") - 1, 0, K - 1); f = np.where(seg < K - 1, (ts - tk[seg]) / (tk[1] - tk[0]), 0); f = f * f * (3 - 2 * f); B = np.zeros((N, K)); B[np.arange(N), seg] = 1 - f; B[np.arange(N), np.minimum(seg + 1, K - 1)] += f
def score(S):
    q = S[..., 1:1 + m.nq]; v = S[..., 1 + m.nq:1 + m.nq + m.nv]; up = 1 - 2 * (q[..., 4] ** 2 + q[..., 5] ** 2); z = q[..., 2]; e = slice(int(N * .84), N); st = np.clip(z / STAND, 0, 1.05) * np.clip(up, 0, 1); calm = np.exp(-(v[:, e] ** 2).mean((1, 2)) * .4); ok = st[:, e].min(1) > (.93 if not GONE else .85)
    return 3 * st[:, e].mean(1) + 1.2 * up[:, e].mean(1) + .5 * up[:, N // 3:].mean(1) + .6 * st[:, N // 2:].mean(1) + 1.5 * calm * ok - .0004 * (v ** 2).mean((1, 2)), ok
D = [mujoco.MjData(m) for _ in range(THREADS)]
def run(P, S0):
    P = P.copy(); P[:, 0] = 0
    if not GONE: P[:, -1] = 0
    if HOLD is not None: P[:, -1] = P[:, -2] = HOLD      # with a back leg gone it must end in the stance that holds
    U = np.einsum("nk,bku->bnu", B, P); n, k = len(P), len(S0); st, _ = rollout.rollout(m, D, np.tile(S0, (n, 1)), np.repeat(U, k, 0)); r, ok = score(st); return r.reshape(n, k), ok.reshape(n, k)
mean = np.zeros((K, nu)); std = np.full((K, nu), .9); t0 = time.time(); test = starts(40)
if INIT: mean = np.load(INIT)["p"]; std[:] = .45
z_ = 0; best = (-1, None); few = 3
for i in range(gens):
    few = 3 if i < gens * .5 else 6; S0 = starts(few); P = np.clip(mean + std * g.normal(size=(POP if few == 6 else POP * 2, K, nu)), -2.5, 2.5); P[0] = mean; r, ok = run(P, S0); r = r.mean(1) + .5 * r.min(1); top = np.argsort(-r)[: max(6, len(P) // 8)]; mean = .25 * mean + .75 * P[top].mean(0); std = np.maximum(.3 * std + .7 * P[top].std(0), .04 if i > gens * .7 else .10)
    if i % 10 == 9 or i == gens - 1:
        rt, okt = run(mean[None], test); print(pose, seed, WEAK, "gen", i + 1, "best", round(float(r.max()), 2), "| mean move stands from", f"{int(okt.sum())}/40", f"{time.time()-t0:.0f}s", flush=True)
        if okt.mean() >= best[0]: best = (okt.mean(), mean.copy()); mean[-2:] = HOLD if HOLD is not None else mean[-2:]; np.savez(f"rob_{pose}_{seed}_{WEAK}{GONE}.npz", p=mean, ok=okt.mean(), weak=WEAK)
