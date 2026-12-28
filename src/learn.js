// Forty chairs try to get up. The best five decide what the next forty try (the cross-entropy method).
import { xml, move, STAND, DT, STEPS, NU, KNOTS, BODIES } from './chair.js';
export const EVERY = 10, FRAMES = STEPS / EVERY;                      // one stored picture every 40 ms
export class Gym {
  constructor(mj, gone = '') { this.mj = mj; this.m = mj.MjModel.from_xml_string(xml(gone)); this.d = new mj.MjData(this.m); this.ids = BODIES.map(n => mj.mj_name2id(this.m, mj.mjtObj.mjOBJ_BODY.value, n)); this.u = new Float64Array(NU); }
  lie() { const { mj, m, d } = this; mj.mj_resetData(m, d); d.qpos[2] = .34; const a = -Math.PI / 4; d.qpos[3] = Math.cos(a); d.qpos[4] = 0; d.qpos[5] = Math.sin(a); d.qpos[6] = 0; for (let i = 0; i < 900; i++) mj.mj_step(m, d); this.q0 = Float64Array.from(d.qpos); }
  attempt(p) {
    const { mj, m, d, u, ids } = this; if (!this.q0) this.lie(); mj.mj_resetData(m, d); d.qpos.set(this.q0); const track = new Float32Array(FRAMES * BODIES.length * 7); let up = 0, late = 0, half = 0, st = 0, low = 9, wild = 0, e = 0, h = 0, q = 0;
    for (let i = 0; i < STEPS; i++) {
      move(p, i * DT, u); d.ctrl.set(u); mj.mj_step(m, d);
      if (i % EVERY === 0) { const f = i / EVERY * BODIES.length * 7; ids.forEach((b, k) => { for (let j = 0; j < 3; j++) track[f + k * 7 + j] = d.xpos[b * 3 + j]; for (let j = 0; j < 4; j++) track[f + k * 7 + 3 + j] = d.xquat[b * 4 + j]; }); }
      const Q = d.qpos, V = d.qvel, U = 1 - 2 * (Q[4] ** 2 + Q[5] ** 2), s = Math.min(1.05, Math.max(0, Q[2] / STAND)) * Math.min(1, Math.max(0, U)); let v2 = 0; for (const x of V) v2 += x * x; v2 /= V.length; wild += v2;
      if (i > STEPS / 3) { up += U; h++; } if (i > STEPS / 2) { half += s; q++; } if (i > STEPS * .84) { late += U; st += s; low = Math.min(low, s); this.e2 = (this.e2 || 0) + v2; e++; }
    }
    const calm = Math.exp(-this.e2 / e * .4); this.e2 = 0; const ok = low > .93; return { score: 3 * st / e + 1.2 * late / e + .5 * up / h + .6 * half / q + (ok ? 1.5 * calm : 0) - .0004 * wild / STEPS, ok, track, p };
  }
}
export class Learner {
  constructor(pop = 40, keep = 5, rnd = Math.random) { Object.assign(this, { pop, keep, rnd, g: 0, best: { score: -99 }, mu: new Array(KNOTS * NU).fill(0), sig: new Array(KNOTS * NU).fill(.9) }); }
  n() { return Math.sqrt(-2 * Math.log(1 - this.rnd())) * Math.cos(6.28318 * this.rnd()); }
  ask() { return Array.from({ length: this.pop }, (_, i) => i === 0 && this.best.p ? [...this.best.p] : this.mu.map((m, j) => { const k = Math.floor(j / NU); return k === 0 || k === KNOTS - 1 ? 0 : Math.max(-2.5, Math.min(2.5, m + this.sig[j] * this.n())); })); }
  tell(all) { const e = [...all].sort((a, b) => b.score - a.score).slice(0, this.keep); this.mu = this.mu.map((m, j) => .25 * m + .75 * e.reduce((a, r) => a + r.p[j], 0) / this.keep); this.sig = this.sig.map((s, j) => { const m = e.reduce((a, r) => a + r.p[j], 0) / this.keep; return Math.max(.08, .3 * s + .7 * Math.sqrt(e.reduce((a, r) => a + (r.p[j] - m) ** 2, 0) / this.keep)); }); if (e[0].score > this.best.score) this.best = { score: e[0].score, ok: e[0].ok, p: e[0].p }; this.g++; return this.best; }
}
