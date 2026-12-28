import load from '@mujoco/mujoco'; import { Gym } from './learn.js';
let gym; const ready = load({ locateFile: f => new URL(f, self.location.href).href }).then(mj => { gym = new Gym(mj); });
onmessage = async e => { await ready; const out = e.data.ps.map(p => gym.attempt(p)); postMessage({ id: e.data.id, out }, out.map(o => o.track.buffer)); };
