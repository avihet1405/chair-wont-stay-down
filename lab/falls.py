"""How does the chair lie after a random fall, and do the learned moves still get it up from there?"""
import sys, numpy as np, mujoco
from collections import Counter
from chair import xml, STAND
S='/Users/het/earn/chair/'; Z={k:np.load(f'{S}learn_{k}_5_0.25.npz') for k in ('back','face','side','top')}
basis=Z['back']['basis']; m=mujoco.MjModel.from_xml_string(xml(.25)); d=mujoco.MjData(m); g=np.random.default_rng(int(sys.argv[1]) if len(sys.argv)>1 else 0)
def grav():  # direction of 'down' in the chair's own frame
    R=np.zeros(9); mujoco.mju_quat2Mat(R,d.qpos[3:7]); return -R.reshape(3,3)[2]
def fall():
    mujoco.mj_resetData(m,d); d.qpos[2]=.62; q=g.normal(size=4); d.qpos[3:7]=q/np.linalg.norm(q); d.qvel[:3]=g.normal(size=3)*1.2; d.qvel[3:6]=g.normal(size=3)*3
    for _ in range(1000): mujoco.mj_step(m,d)
    return grav(), d.qpos[2], np.abs(d.qpos[7:]).max(), np.abs(d.qvel).max()
def play(p,flip=False):
    q=p.copy(); q[0]=0; q[-1]=0
    if flip: q=q.reshape(9,4,3)[:,[1,0,3,2]]; q=q*np.array([1,-1,1]); q=q.reshape(9,12)
    c=basis@q
    for k in range(1250): d.ctrl[:]=c[k]; mujoco.mj_step(m,d)
    return d.qpos[2]>.9*STAND and -grav()[2]>.95
if __name__=='__main__':
    G=[];C=Counter();ok=Counter()
    for i in range(300):
        a,z,j,v=fall(); n=max((('stand',[0,0,-1]),('top',[0,0,1]),('face',[1,0,0]),('back',[-1,0,0]),('left',[0,1,0]),('right',[0,-1,0])),key=lambda t:np.dot(a,t[1]))[0]; C[n]+=1; G.append((n,*np.round(a,2),round(z,2),round(j,2),round(v,2)))
        if n=='stand': continue
        k={'left':'side','right':'side'}.get(n,n); s=np.zeros(3)
        ok[n]+=play(Z[k]['best'],flip=None or n=='right')
    print(C); print({k:f'{ok[k]}/{C[k]}' for k in C})
    for n in C: print(n,[x[1:] for x in G if x[0]==n][:6])
