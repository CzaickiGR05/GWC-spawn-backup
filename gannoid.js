import {ENABLE_GANNOIDS_ECONOMY,add} from './catalog'
import {column} from './land/ground'
import {sound} from 'lib/sound'
import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u32',local=true,pointerEvents='none'
let last=-9,total=0,note=0,toast=null
export function drop(at,amount,from=null){
 if(!ENABLE_GANNOIDS_ECONOMY)return
 let n=amount===500?10:Math.min(6,amount),phase=time.now*7
 for(let i=0;i<n;i++){
 let a=phase+6.283*i/n,r=(.78+.44*Math.sin(3.7*i+phase))*(amount===12?2.5:1),x=at[1]+r*Math.cos(a),z=at[3]+r*Math.sin(a),y=Math.max(.04,column(x,z,1))+.42
 let t=spawn({at:from||at,gannoid:Math.floor(amount/n)+(i<amount%n?1:0),passable:true,size:[.25,.25,.25],rotation:[0,a,0],ends:time.now+45})
 t.flight={a,x,y,z,start:from||at,age:0,duration:(from?1.12:.55)+.045*i,height:(from?4:1)+.32*Math.sin(i*5),pull:false}
 }}
function collect(t,p){if(!add(p,t.gannoid))return
 let gap=time.now-last
 if(gap>1.4){total=0;note=0}
 total+=t.gannoid
 if(gap>.05||!note){sound('cdn/sfx-short-bright-gold-coin-pickup-crystal-ping.mp3',null,{gain:.36,rate:1+Math.min(.76,note++*.092)})}
 last=time.now
 if(toast)destroy(toast)
 toast=spawn({text:`+${total}   GANNOIDS     /     ${p.voyage.gannoidsBalance}`,style:`position:absolute;top:18%;left:50%;transform:translateX(-50%);background:#0a192cd9;border-bottom:2px solid #ffca52;padding:8px 17px;font:bold 14px Arial;letter-spacing:1px;color:#ffe18b;white-space:nowrap;pointer-events:none;`,ends:time.now+1.6})
 destroy(t)}
export function step(t,dt){let f=t.flight;if(!f){destroy(t);return}
 let p;for(let u of having('voyage','player'))if(u.player===me)p=u
 if(!p||!p.voyage.inGame){destroy(t);return}if(p.voyage.mode!==3)return
 let b=t.at,c=p.at,d=Math.hypot(c.x-b.x,c.y-b.y,c.z-b.z),age=f.age+=dt,s=Math.min(1,age/f.duration),h=Math.max(0,age-f.duration),v=p.voyage
 let turn=mainCamera?Math.atan2(mainCamera.at.x-b.x,mainCamera.at.z-b.z):0
 t.rotation.y=turn+(1-s)*6.28+.55*Math.sin(age*3+f.a);t.rotation.z=.09*Math.cos(f.a+age*4)
 if(d<(v.seat?6:2.65)&&v.hp>0&&(age>.39||v.seat))f.pull=true
 if(f.pull&&d<18){let k=Math.min(1,dt*(8+9/d));b.x+=(c.x-b.x)*k;b.y+=(c.y-b.y)*k;b.z+=(c.z-b.z)*k;if(d<.52)collect(t,p);return}
 b.x=f.start[1]*(1-s)+s*f.x;b.z=f.start[3]*(1-s)+s*f.z;b.y=f.start[2]*(1-s)+s*f.y+4*f.height*s*(1-s)+.42*Math.abs(Math.sin(h*10))*Math.exp(-4*h)+.067*Math.sin(h*4+f.a)*Math.min(1,h*3)
}
// Extruded open ring, squared-off cross stroke, two polished bevels.
export function mesh(m){build(m,g=>{
 const rows=[]
 for(let i=0;i<=60;i++){let a=.68+(Math.PI*2-.85)*i/60;rows.push([.38*Math.cos(a),.38*Math.sin(a),Math.cos(a),Math.sin(a)])}
 rows.push([.375,-.046,1,0],[.16,-.046,0,-1],[.026,-.046,0,-1])
 // join the radial section directly to the horizontal bar at the right edge
 rows.splice(60,2,[.38,-.105,1,0],[.38,.015,1,0]);rows[62]=[.155,-.095,0,-1];rows[63]=[.02,-.095,0,-1]
 const ring=([x,y,u,v])=>[[.079,.079],[-.079,.079],[-.11,.05],[-.11,-.05],[-.079,-.079],[.079,-.079],[.11,-.05],[.11,.05]].map(([r,z])=>[x+u*r,y+v*r,z])
 let prev
 for(let row of rows){let next=ring(row);if(prev)for(let j=0;j<8;j++){let k=(j+1)%8;g.quad(prev[j],prev[k],next[k],next[j])}prev=next}
 for(let row of [rows[0],rows[63]]){let r=ring(row);for(let j=1;j<7;j++)g.tri(r[0],r[j],r[j+1])}
})}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let n=c.normal;let v=normalize(camera.at-c.at);let r=reflect(-v,n);let a=.5+.5*sin(6.*r.y+3.*r.x+camera.time*3.);let hot=pow(a,16.);let col=mix(vec3f(.65,.18,.008),vec3f(2.45,1.44,.075),.24+.46*a+.30*n.y)+hot*vec3f(2.,2.,.82);return vec4f(fogged(col,c.at),1.);}`
