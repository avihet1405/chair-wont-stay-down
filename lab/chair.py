"""A wooden chair with a hip and a knee in each leg. It has to learn to stand up."""
import numpy as np

SEAT = .23            # half width of the seat
THIGH, SHIN = .215, .215
LEGS = [("fl", 1, 1), ("fr", 1, -1), ("bl", -1, 1), ("br", -1, -1)]


def xml(weak=1.0, gone=""):
    legs, motors = "", ""
    for name, sx, sy in LEGS:
        k = .12 if name == gone else 1.0          # a sawn-off leg leaves a stump
        T_, S_ = THIGH * k, SHIN * (.01 if name == gone else 1)
        x, y = sx * (SEAT - .03), sy * (SEAT - .03)
        legs += f"""
      <body name="{name}_thigh" pos="{x} {y} -.02">
        <joint name="{name}_swing" axis="0 1 0" range="-150 150" damping=".9" armature=".01"/>
        <joint name="{name}_side" axis="1 0 0" range="-60 60" damping=".9" armature=".01"/>
        <geom name="{name}_thigh" type="box" size=".019 .019 {T_/2}" pos="0 0 {-T_/2}" density="600"/>
        <body name="{name}_shin" pos="0 0 {-T_}">
          <joint name="{name}_knee" axis="0 1 0" range="-150 150" damping=".7" armature=".008"/>
          <geom name="{name}_shin" type="box" size="{.017 if k == 1 else .002} {.017 if k == 1 else .002} {S_/2}" pos="0 0 {-S_/2}" density="600" friction="1.1 .02 .001"/>
        </body>
      </body>"""
        motors += "".join(f'<position joint="{name}_{j}" kp="{kp*weak**.5}" kv="{kv*weak**.5}" forcerange="-{f*weak} {f*weak}" ctrlrange="-2.6 2.6"/>'
                          for j, kp, kv, f in (("swing", 90, 3, 34), ("side", 90, 3, 34), ("knee", 70, 2.4, 26)))
    h = .44
    return f"""<mujoco><compiler angle="degree"/><option timestep=".004" integrator="implicitfast" iterations="20"/>
  <default><geom friction=".8 .02 .001" solref=".008 1" condim="4"/></default>
  <worldbody>
    <geom name="floor" type="plane" size="20 20 .1"/>
    <body name="seat" pos="0 0 .5"><freejoint/>
      <geom name="seat" type="box" size="{SEAT} {SEAT} .02" density="620"/>
      <geom name="postl" type="box" size=".018 .018 {h/2}" pos="{-SEAT+.02} {SEAT-.03} {h/2+.02}" density="560"/>
      <geom name="postr" type="box" size=".018 .018 {h/2}" pos="{-SEAT+.02} {-SEAT+.03} {h/2+.02}" density="560"/>
      <geom name="rail1" type="box" size=".012 {SEAT-.045} .05" pos="{-SEAT+.02} 0 {h-.04}" density="520"/>
      <geom name="rail2" type="box" size=".010 {SEAT-.045} .022" pos="{-SEAT+.02} 0 {h*.52}" density="520"/>{legs}
    </body>
  </worldbody>
  <actuator>{motors}</actuator></mujoco>"""


BODIES = ["seat"] + [f"{n}_{p}" for n, *_ in LEGS for p in ("thigh", "shin")]
STAND = .43 + .02     # height of the seat's middle when all four legs are straight
