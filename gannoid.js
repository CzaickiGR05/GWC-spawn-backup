import {valleyTrail} from './oaxGold'
import {bankTrail} from './gothamGold'
import {smokedPanel} from './colliderUI'
import {routes as winterRoads} from './lanes'
import {quays as winterPiers,hill as ground11} from './falls'
import {sites,lines,lake} from './cunningham'
import {earnUM,objectHit} from './umRate'
import {owls} from './marvel'
import {ENABLE_GANNOIDS_ECONOMY,add} from './catalog'
import {column} from './land/ground'
import {sound} from './heroMix'
import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u32',local=true,pointerEvents='none'
let last=-9,total=0,note=0,toast=null
export function drop(at,amount,from=null){if(!ENABLE_GANNOIDS_ECONOMY)return

 let n=amount===500?10:Math.min(6,amount),phase=time.now*7
 for(let i=0;i<n;i++){
 let a=phase+6.283*i/n,r=(.78+.44*Math.sin(3.7*i+phase))*(amount===12?2.5:1),x=at[1]+r*Math.cos(a),z=at[3]+r*Math.sin(a),y=Math.max(.04,column(x,z,at[0]===21?21:x< -1500?7:x>950?4:1))+.42
 let t=spawn({at:from||at,gannoid:Math.floor(amount/n)+(i<amount%n?1:0),passable:true,size:[.41,.41,.41],rotation:[0,a,0],ends:time.now+45})
 t.flight={a,x,y,z,start:from||at,age:0,duration:(from?1.12:.55)+.045*i,height:(from?4:1)+.32*Math.sin(i*5),pull:false}
 }}
function collect(t,p){credit(p,t.gannoid,t.at.space===21||t.at.space===22);destroy(t)}
export function bounty(p,tier){let amount=[0,12,35,75][tier];if(p.voyage.destination!==10||p.voyage.story)return;last=-9;credit(p,amount,true,true)}
function credit(p,amount,dc,reward=false){if(!add(p,amount))return
 if(!reward)earnUM(p.voyage,Math.min(12,4*amount))
 let gap=time.now-last
 if(gap>1.4){total=0;note=0}
 total+=amount
 if(gap>.05||!note){sound('cdn/value.4aeef92871057e8c1410d5b4744a054029bbe3ba1561fbb82e74d4c19714d294.mp3',null,{gain:.23,rate:1+Math.min(.76,note++*.092)})}
 last=time.now
 if(!ENABLE_GANNOIDS_ECONOMY&&!dc)return
 if(toast)destroy(toast)
 toast=spawn({text:`+${total}   GANNOIDS     /     ${p.voyage.gannoidsBalance}`,style:`position:absolute;top:18%;left:50%;transform:translateX(-50%);${smokedPanel}border-bottom:1px solid #93dfff88;padding:8px 17px;font:bold 14px Arial;letter-spacing:1px;color:#dff5ff;white-space:nowrap;pointer-events:none;${p.voyage.destination===11?(pointer.touch&&canvas.width<canvas.height?'top:calc(env(safe-area-inset-top) + 67px);left:26%;font-size:10px;line-height:1.2;white-space:normal;text-align:center;width:max-content;max-width:45vw;letter-spacing:.1px;padding:6px 7px;':'top:6%;font-size:12px;max-width:34vw;text-align:center;white-space:normal;'):''}`,ends:time.now+1.6})
 }
export function step(t,dt){if(!ENABLE_GANNOIDS_ECONOMY&&t.at.space!==21&&t.at.space!==22){destroy(t);return}let f=t.flight;if(!f){destroy(t);return}
 let p;for(let u of having('voyage','player'))if(u.player===me)p=u
 if(!p||!p.voyage.inGame||t.at.space===21&&(p.voyage.destination!==10||p.voyage.story)||t.at.space===22&&(p.voyage.destination!==11||p.voyage.story)||area(p)!==(t.at.space===22?11:t.at.space===21?10:t.at.space===11?6:t.at.space===9?4:district(f.x))){destroy(t);return}if(p.voyage.mode!==3)return
 let b=t.at,c=p.voyage.seat?.at||p.deck?.boat?.at||p.at,d=Math.hypot(c.x-b.x,c.y-b.y,c.z-b.z),age=f.age+=dt,s=Math.min(1,age/f.duration),h=Math.max(0,age-f.duration),v=p.voyage
 let turn=mainCamera?Math.atan2(mainCamera.at.x-b.x,mainCamera.at.z-b.z):0
 t.rotation.y=turn+(1-s)*6.28+.55*Math.sin(age*3+f.a);t.rotation.z=.09*Math.cos(f.a+age*4)
 if((b.space===9||f.x< -1500)&&v.hp>0){
 let m=p.motion.move,r=v.jet>.1?7:v.hover||p.weaving?.wall?4:0
 if(r){let u=Math.max(0,Math.min(dt,((c.x-b.x)*m.x+(c.y-b.y)*m.vy+(c.z-b.z)*m.z)/(m.x*m.x+m.vy*m.vy+m.z*m.z+.001)))
 if(Math.hypot(c.x-b.x-u*m.x,c.y-b.y-u*m.vy,c.z-b.z-u*m.z)<r){collect(t,p);return}}
 }
 if(d<(v.seat||v.hero===2?6:2.65)&&v.hp>0&&(age>f.duration+.29||v.seat))f.pull=true
 if((b.space===11||b.space===22)&&v.seat&&f.pull){collect(t,p);return}
 if(f.pull&&d<18){let k=Math.min(1,dt*(8+9/d));b.x+=(c.x-b.x)*k;b.y+=(c.y-b.y)*k;b.z+=(c.z-b.z)*k;if(d<.52)collect(t,p);return}
 b.x=f.start[1]*(1-s)+s*f.x;b.z=f.start[3]*(1-s)+s*f.z;b.y=f.start[2]*(1-s)+s*f.y+4*f.height*s*(1-s)+.42*Math.abs(Math.sin(h*10))*Math.exp(-4*h)+.067*Math.sin(h*4+f.a)*Math.min(1,h*3)
}
// Extruded open ring, squared-off cross stroke, two polished bevels.
export function mesh(m){build(m,g=>{
 const rows=[]
 for(let i=0;i<=60;i++){let a=.68+(Math.PI*2-1.01)*i/60;rows.push([.38*Math.cos(a),.38*Math.sin(a),Math.cos(a),Math.sin(a)])}
 rows.push([.38,-.095,1,-1],[.155,-.095,0,-1],[.02,-.095,0,-1])
 const ring=([x,y,u,v])=>[[.079,.079],[-.079,.079],[-.11,.05],[-.11,-.05],[-.079,-.079],[.079,-.079],[.11,-.05],[.11,.05]].map(([r,z])=>[x+u*r,y+v*r,z])
 let prev
 for(let row of rows){let next=ring(row);if(prev)for(let j=0;j<8;j++){let k=(j+1)%8;g.quad(prev[j],prev[k],next[k],next[j])}prev=next}
 for(let row of [rows[0],rows[63]]){let r=ring(row);for(let j=1;j<7;j++)g.tri(r[0],r[j],r[j+1])}
})}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let n=c.normal;let v=normalize(camera.at-c.at);let r=reflect(-v,n);let a=.5+.5*sin(6.*r.y+3.*r.x+camera.time*3.);let hot=pow(a,16.);let col=mix(vec3f(.65,.18,.008),vec3f(2.45,1.44,.075),.24+.46*a+.30*n.y)+hot*vec3f(2.,2.,.82);return vec4f(fogged(col,c.at),1.);}`

function district(x){return x< -1500?3:x>950?2:1}
function area(p){const a=p.voyage.seat?.at||p.deck?.boat?.at||p.at;return a.space===22?11:a.space===21?10:a.space===11?6:a.space===9?4:district(a.x)}
let region=0
export function trails(p){let id=p.voyage.inGame?area(p):0;let dc=id===10&&p.voyage.destination===10&&!p.voyage.story
 if(dc||region===10)bankTrail(p,dc,gold)
 let ox=id===11&&p.voyage.destination===11&&!p.voyage.story
 if(ox||region===11)valleyTrail(p,ox,gold)
 if(id===11){region=ox?11:0;return}
 if(dc||!ENABLE_GANNOIDS_ECONOMY){region=dc?10:0;return}if(region===id)return;region=id;if(!id)return
function gold(x,z,y){y=(y??Math.max(.04,column(x,z,id===3?7:x>950?4:1)))+.69;let a=[id===11?22:id===10?21:id===6?11:id===4?9:id===2?4:id===3?7:1,x,y,z],o=spawn({at:a,gannoid:1,passable:true,size:id===11?[.64,.64,.64]:id===10?[.72,.72,.72]:id===3&&y>5?[1,1,1]:[.48,.48,.48],rotation:[0,0,0]});o.flight={a:x+z,x,y,z,start:a,age:1,duration:.25,height:0,pull:false};return o}
if(id===6){
 // My pick: grouped runs of five, alternating lanes between runs.
 const used=[]
 function coin(x,z,y){if(used.some(([a,b])=>(a-x)**2+(b-z)**2<13))return;used.push([x,z]);gold(x,z,y)}
 for(let [i,path] of winterRoads.entries()){
 let next=14,along=0,n=0
 for(let j=1;j<path.length;j++){
 let [x,z]=path[j-1],[X,Z]=path[j],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
 while(next<along+l){let offset=((Math.floor(n/5)+i)%2?1:-1)*2.8,d=next-along,a=x+u*d-v*offset,b=z+v*d+u*offset
 if(Math.abs(a)<180&&Math.abs(b)<7)coin(a,b,4.04)
 else if(Math.abs(ground11(a,b)-4)<.25)coin(a,b,4.04)
 n++;next+=n%5?6:92}
 along+=l
 }}
 for(let [x,z] of winterPiers)for(let i=0;i<6;i++)coin(x+2*Math.sin(i),z+48+i*9,4.08)
 for(let i=0;i<20;i++){let a=i*Math.PI/10;coin(-600+23*Math.cos(a),23*Math.sin(a),4.15)}
 for(let [x,z] of [[-624,-49],[-541,-51],[-840,11],[-360,-109],[-600,255],[-480,126],[600,-110],[600,130],[960,10]])for(let i=-2;i<=2;i++)coin(x+i*4,z,4.13)
 return
}
if(id===4){
 const used=[]
 function scatter(x,z){let y=lake(x,z);if(y<-.58||used.some(([a,b])=>(x-a)**2+(z-b)**2<12))return;used.push([x,z]);gold(x,z,y)}
 for(let [,x,z] of sites){
  for(let i=0;i<7;i++)scatter(x+3*Math.sin(i*.78),z+36-4*i)
  for(let side of [-1,1])for(let i=0;i<5;i++)scatter(x+side*(19+i*3.7),z+10+5*Math.cos(i*.63))
 }
 for(let [j,[x,z,u,v]] of lines.entries())if(j%3===1){let len=Math.hypot(u,v);for(let i=-2;i<=2;i++){let t=.5+i*4.6/len;scatter(x+u*t-2*v/len,z+v*t+2*u/len)}}
 for(let [x,z] of [[155,608],[155,602],[155,596],[149,594],[143,594],[137,594],[166,624],[-235,90],[270,-80]])scatter(x,z)
 for(let i=0;i<24;i++){let a=i*Math.PI/12;for(let r=480;r<905;r+=5){let x=r*Math.cos(a),z=.79*r*Math.sin(a);if(lake(x,z)<.1)continue;for(let j=-2;j<=2;j++)scatter(x+6*Math.cos(a)-j*4*Math.sin(a),z+6*Math.sin(a)+j*4*Math.cos(a));break}}
}else if(id===3){
 if(ENABLE_GANNOIDS_ECONOMY)for(let o of owls){for(let i=-2;i<=2;i++)gold(o.x+i*4,o.z+26,.31)
 if([1,2,3,4,5,6,7,20,24,25].includes(o.i))for(let j=0;j<6;j++)gold(o.x-6,o.z+19,9+(o.h-8)*j/5)}
 for(let z of [-120,40,200])for(let j=0;j<16;j++)gold(-2875+10*j,z,.18)
 for(let i=0;i<17;i++){let u=i/16;gold(-2950+30*u,-80*u,168+24*Math.sin(Math.PI*u)+10*u);gold(-2960,40+15*i,126-55*u)}
 for(let i=0;i<12;i++)gold(-2600+21*Math.cos(i*Math.PI/6),408,28+21*Math.sin(i*Math.PI/6))
 }else if(id===2){for(let i=0;i<7;i++){if(i<4)gold(1200,-3-i*3.3,2.12);gold(1216+i*2.9,2+i*.5);gold(1184-i*3,-2-i*.6);gold(1200,-36-i*3)}for(let i=-3;i<=3;i++){gold(1200,-24+3*i,3.3-.18*i*i);gold(1142+i*3,-12);gold(1250+i*2,28);gold(1268+i*1.5,60,24.7);gold(1148+i*3,54)}for(let s of [-1,1])for(let i=0;i<5;i++)gold(1200+s*10,-42-i*2,5.4+i*1.27)}else if(id===1){for(let i=0;i<9;i++)gold(.45,-3-i*3.4,.04);for(let i=-8;i<9;i++)gold(i*5,36);for(let i=0;i<8;i++)gold(49,5+i*3)}else{for(let i=1;i<=6;i++)gold(p.at.x,p.at.z-i*3)}}
