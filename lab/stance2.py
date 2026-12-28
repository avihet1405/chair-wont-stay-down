"""Find a way to stand on three legs: constant motor targets that hold the chair high, upright and still. -> stance2_{gone}.npy"""
import sys, numpy as np, mujoco
from mujoco import rollout
from chair import xml, STAND
gone = sys.argv[1]; m = mujoco.MjModel.from_xml_string(xml(.3, gone)); d = mujoco.MjData(m); FULL = mujoco.mjtState.mjSTATE_FULLPHYSICS; ns = mujoco.mj_stateSize(m, FULL); D = [mujoco.MjData(m) for _ in range(4)]; N = 1000; best = (-9, None)
for seed in range(2):
    g = np.random.default_rng(seed); mean = np.array([.0, .1, .0, 0, -.1, 0, -.1, 0, 0, 0, .35, 0]) if gone == 'bl' else np.zeros(m.nu); std = np.full(m.nu, .35)
    for i in range(30):
        P = np.clip(mean + std * g.normal(size=(80, m.nu)), -1.6, 1.6); P[0] = mean; S0 = np.zeros((80, ns)); push = g.normal(size=(6, 3)) * [.8, .8, 0]
        for k in range(80):                      # begin already in the stance, feet on the floor
            mujoco.mj_resetData(m, d); d.qpos[7:19] = P[k]; mujoco.mj_forward(m, d); low = min(d.geom_xpos[j][2] - np.abs(d.geom_xmat[j].reshape(3, 3)[2]) @ m.geom_size[j] for j in range(1, m.ngeom)); d.qpos[2] += .004 - low; mujoco.mj_getState(m, d, S0[k], FULL)
        S4 = np.repeat(S0, 6, 0); S4[:, 1 + m.nq:3 + m.nq] = np.tile(push[:, :2], (80, 1))
        st, _ = rollout.rollout(m, D, S4, np.repeat(np.repeat(P[:, None], N, 1), 6, 0)); q = st[..., 1:1 + m.nq]; v = st[..., 1 + m.nq:1 + m.nq + m.nv]; up = 1 - 2 * (q[..., 4] ** 2 + q[..., 5] ** 2); z = q[..., 2]
        r = np.minimum(z[:, 700:].min(1) / STAND, .86) * 2 + up[:, 700:].min(1) * 3 + 2 * (up[:, -1] > .97) - .3 * (v[:, 700:] ** 2).mean((1, 2)) ; r = r.reshape(80, 6); r = r.min(1) + .3 * r.mean(1) - .02 * (P ** 2).sum(1); z = z[::6]; up = up[::6]; t = np.argsort(-r)[:10]; mean = P[t].mean(0); std = np.maximum(P[t].std(0), .02)
        if r[t[0]] > best[0]: best = (r[t[0]], P[t[0]].copy(), z[t[0], -1], up[t[0], -1])
    print(gone, seed, "score %.2f height %.2f upright %.2f" % (best[0], best[2], best[3]), np.round(best[1], 2), flush=True)
np.save(f"stance2_{gone}.npy", best[1])
