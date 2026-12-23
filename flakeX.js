import {sheltered} from './shelter'
export const schema='bool'
export function step(t,dt){let a=t.at;if(t.spray){let v=t.spray;a.x+=dt*v[0];a.y+=dt*v[1];a.z+=dt*v[2];v[1]-=dt*10;if(a.y>7.57||a.y<5.84)destroy(t);return}let x=a.x+dt*.83,y=a.y-dt*1.68,z=a.z
if(a.space===11?sheltered(x,y,z):a.space===7&&Math.abs(x+5000)<24.2&&Math.abs(z+1510)<16.3&&y<111.7){destroy(t);return}
a.x=x;a.y=y}
