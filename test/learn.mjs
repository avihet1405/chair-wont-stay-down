import load from '@mujoco/mujoco'; import { Gym, Learner } from '../src/learn.js'; import { STEPS } from '../src/chair.js';
const mj = await load(), g = new Gym(mj); let q = +process.argv[2] || 1; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647; const L = new Learner(40, +process.argv[3] || 5, rnd); const t0 = performance.now(); const line = [];
for (let r = 0; r < (+process.argv[4] || 40); r++) { const o = L.ask().map(p => g.attempt(p)); L.tell(o); line.push(o.filter(x => x.ok).length); }
console.log('seed', process.argv[2], 'best', L.best.score.toFixed(2), L.best.ok, 'standing per round:', line.join(' '), ((performance.now() - t0) / 1000).toFixed(0) + 's', 'us/step', ((performance.now() - t0) * 1000 / (L.g * 40 * STEPS)).toFixed(0));
