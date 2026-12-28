// The chair as the physics engine sees it: a wooden seat and back, and four legs with a hip and a knee each.
export const SEAT = .23, THIGH = .215, SHIN = .215, BACK = .44, STAND = .45, DT = .004, WEAK = .3;
export const LEGS = [['fl', 1, 1], ['fr', 1, -1], ['bl', -1, 1], ['br', -1, -1]];
export const BODIES = ['seat', ...LEGS.flatMap(([n]) => [n + '_thigh', n + '_shin'])];
export const JOINTS = [['swing', 90, 3, 34], ['side', 90, 3, 34], ['knee', 70, 2.4, 26]];
export function xml(gone = '', weak = { '': .3 }[''] ?? WEAK, walls = false) {
  let legs = '', motors = ''; const q = Math.sqrt(weak);
  for (const [n, sx, sy] of LEGS) {
    const cut = n === gone, T = THIGH * (cut ? .12 : 1), S = SHIN * (cut ? .01 : 1), w = cut ? .002 : .017;
    legs += `<body name="${n}_thigh" pos="${sx * (SEAT - .03)} ${sy * (SEAT - .03)} -.02"><joint name="${n}_swing" axis="0 1 0" range="-150 150" damping=".9" armature=".01"/><joint name="${n}_side" axis="1 0 0" range="-60 60" damping=".9" armature=".01"/><geom type="box" size=".019 .019 ${T / 2}" pos="0 0 ${-T / 2}" density="600"/><body name="${n}_shin" pos="0 0 ${-T}"><joint name="${n}_knee" axis="0 1 0" range="-150 150" damping=".7" armature=".008"/><geom type="box" size="${w} ${w} ${S / 2}" pos="0 0 ${-S / 2}" density="600" friction="1.1 .02 .001"/></body></body>`;
    for (const [j, kp, kv, f] of JOINTS) motors += `<position joint="${n}_${j}" kp="${kp * q}" kv="${kv * q}" forcerange="${-f * weak} ${f * weak}" ctrlrange="-2.6 2.6"/>`;
  }
  const h = BACK, wall = walls ? `<geom type="plane" size="20 20 .1" pos="0 1.9 0" zaxis="0 -1 0"/><geom type="plane" size="20 20 .1" pos="-2.6 0 0" zaxis="1 0 0"/><geom type="plane" size="20 20 .1" pos="2.6 0 0" zaxis="-1 0 0"/><geom type="plane" size="20 20 .1" pos="0 -1.5 0" zaxis="0 1 0"/>` : '';
  return `<mujoco><compiler angle="degree"/><option timestep="${DT}" integrator="implicitfast" iterations="20"/><default><geom friction=".8 .02 .001" solref=".008 1" condim="4"/></default><worldbody><geom name="floor" type="plane" size="20 20 .1"/>${wall}<body name="seat" pos="0 0 .5"><freejoint/><geom type="box" size="${SEAT} ${SEAT} .02" density="620"/><geom type="box" size=".018 .018 ${h / 2}" pos="${-SEAT + .02} ${SEAT - .03} ${h / 2 + .02}" density="560"/><geom type="box" size=".018 .018 ${h / 2}" pos="${-SEAT + .02} ${-SEAT + .03} ${h / 2 + .02}" density="560"/><geom type="box" size=".012 ${SEAT - .045} .05" pos="${-SEAT + .02} 0 ${h - .04}" density="520"/><geom type="box" size=".010 ${SEAT - .045} .022" pos="${-SEAT + .02} 0 ${h * .52}" density="520"/>${legs}</body></worldbody><actuator>${motors}</actuator></mujoco>`;
}
// Which way is down, seen from the chair? Every fall ends in one of four ways to lie.
export const down = (q, o = 3) => [2 * (q[o] * q[o + 2] - q[o + 1] * q[o + 3]), -2 * (q[o + 2] * q[o + 3] + q[o] * q[o + 1]), 2 * (q[o + 1] ** 2 + q[o + 2] ** 2) - 1];
export const POSES = { back: [-1, 0, 0], face: [1, 0, 0], left: [0, 1, 0], right: [0, -1, 0] };
export function lying(q) { const g = down(q); if (g[2] < -.93) return q[2] > STAND * .88 ? 'stand' : 'sit'; return Object.entries(POSES).map(([n, a]) => [n, a[0] * g[0] + a[1] * g[1]]).sort((a, b) => b[1] - a[1])[0][0]; }
// A get-up move is a table: 9 moments, 12 joints. Between two moments the joints glide.
export const KNOTS = 9, TIME = 5, NU = 12, STEPS = Math.round(TIME / DT);
export function move(p, t, u) { const T = TIME * .72 / (KNOTS - 1), k = Math.min(KNOTS - 1, Math.floor(t / T)), e = Math.min(1, t / T - k), f = k < KNOTS - 1 ? e * e * (3 - 2 * e) : 0, n = Math.min(KNOTS - 1, k + 1); for (let j = 0; j < NU; j++) u[j] = p[k * NU + j] * (1 - f) + p[n * NU + j] * f; return u; }
// Left and right are mirror pictures, so a move for one side also gives the other.
export const mirror = p => { const o = new Array(p.length); for (let k = 0; k < KNOTS; k++) for (let l = 0; l < 4; l++) for (let j = 0; j < 3; j++) o[k * NU + l * 3 + j] = p[k * NU + (l ^ 1) * 3 + j] * (j === 1 ? -1 : 1); return o; };
