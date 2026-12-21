export const schema='bool',local=true
export function step(t,dt){if(!t.lane||t.taxi!==undefined)return
let [x,s,j,cross,start,len,speed]=t.lane
if(!speed)return
let d=((j*59.57+x*5.283+s*13+900000-s*time.now*speed)%len)+start
if(cross)t.at.x=d;else t.at.z=d
if(t.avatar)t.at.y=t.size.y/2+(Math.abs((d+1600)%80-40)<9.5?.18:.31)
}
