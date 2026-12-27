// Roads are 120 m links. Keep the same driver from one district to the next.
let nodes=new Map(),cars=[],boats=[],last=-1
export function resetTransit(){nodes.clear();cars=[];boats=[];last=-1}
const tau=Math.PI*2
export function phase(t,h){let u=(t+(h?15:0))%30;return u<11?159:u<13?158:170}
function node(x,z){let key=x*10000+z,n=nodes.get(key);if(!n){n={x,z,out:[],key};nodes.set(key,n)}return n}
function choose(c){let n=c.b,opts=n.out.filter(o=>o!==c.a),straight=opts.find(o=>o.x+c.a.x===2*n.x&&o.z+c.a.z===2*n.z)
 c.seed=(Math.imul(1664525,c.seed)+1013904223)>>>0
 c.next=straight&&c.seed%10<6?straight:opts[(c.seed>>>8)%opts.length]||c.a
 c.turn=c.next!==straight
}
function init(street,put,air){for(let [x,z,h] of street){let dx=h?60:0,dz=h?0:60,a=node(x-dx,z-dz),b=node(x+dx,z+dz);a.out.push(b);b.out.push(a)}
let i=0;for(let a of nodes.values())for(let b of a.out){i++;if((i*47)%100>48)continue;let kind=[161,162,165,164,240,163,241,162,161,243,246,242,165,244,162,247,163,245,240,162,161][i%21],car=put(air,kind,a.x,6.07,a.z);car.isMetallic=true;let c={a,b,car,kind,seed:i*871,s:21+i*31%66,speed:6,cruise:kind===164?9:10+i%5};choose(c);cars.push(c)}
// Open turning basins between the Tricorner and east bridge piers, plus the outer sound.
for(let [x,z,w,d,m] of [[-50,367,168,39,3],[650,358,245,41,4],[1340,-35,190,445,2]])for(let j=0;j<m;j++){let hull=put(air,x>1100?254:176,x,0,z);boats.push({x,z,w,d,a:tau*j/m,speed:4,hull})}}
function place(c){let {a,b,next:n,s,car}=c,dx=(b.x-a.x)/120,dz=(b.z-a.z)/120,ex=(n.x-b.x)/120,ez=(n.z-b.z)/120
 let x=a.x+s*dx-3.6*dz,z=a.z+s*dz+3.6*dx
 if(s>104){let q=(s-104)/32,f=1-q,X=b.x-16*dx-3.6*dz,Z=b.z-16*dz+3.6*dx,U=b.x+16*ex-3.6*ez,V=b.z+16*ez+3.6*ex
 let k=n===a?20:16-3.6*(dx*ez-dz*ex),cx=X+k*dx,cz=Z+k*dz
 x=f*f*X+2*f*q*cx+q*q*U;z=f*f*Z+2*f*q*cz+q*q*V;dx=f*(cx-X)+q*(U-cx);dz=f*(cz-Z)+q*(V-cz)}
 car.at.x=x;car.at.z=z;car.rotation.y=Math.atan2(dx,dz)
}
function obstruction(p,x,z,dx,dz,y,width){let o=p.voyage.seat||p;if(Math.abs(o.at.y-y)>width+2)return 999;let u=o.at.x-x,v=o.at.z-z,r=u*dx+v*dz;return r>0&&Math.abs(u*dz-v*dx)<width+(o===p?0:2)?r-(o===p?0:3):999}
export function transit(p,t,street,put,air){if(!nodes.size)init(street,put,air);let dt=Math.min(.08,Math.max(0,t-last));last=t
let lanes=new Map(),busy=new Set()
for(let c of cars){if(c.car.lifted||c.car.crashDC)continue;let id=c.a.key+':'+c.b.key;if(!lanes.has(id))lanes.set(id,[]);lanes.get(id).push(c);if(c.s>100)busy.add(c.b)}
for(let c of cars){let {a,b,car,s}=c;if(car.lifted||car.crashDC)continue
let dx=(b.x-a.x)/120,dz=(b.z-a.z)/120,limit=c.cruise,gap=999
if(s>74&&c.turn)limit=Math.min(limit,Math.sqrt(25+6*Math.max(0,104-s)))
for(let f of lanes.get(a.key+':'+b.key))if(f.s>s)gap=Math.min(gap,f.s-s-7)
if(s<=100){let light=phase(t,dx!==0),stop=b.out.length>2&&(light===170||light===158&&s<93)
if(stop||busy.has(b))gap=Math.min(gap,100-s)
for(let f of lanes.get(b.key+':'+c.next.key)||[])if(f.s<28)gap=Math.min(gap,100-s)}
let r=car.rotation.y;gap=Math.min(gap,obstruction(p,car.at.x,car.at.z,Math.sin(r),Math.cos(r),7,1.7)-4)
limit=Math.min(limit,Math.sqrt(7*Math.max(0,gap)),Math.max(0,gap*1.4));let braking=limit<c.speed-.45||limit<1
c.speed+=Math.max(-dt*6,Math.min(dt*2.6,limit-c.speed));c.s+=Math.min(Math.max(0,gap),dt*c.speed);if(c.s>100)busy.add(b)
if(c.s>=136){c.s-=120;c.a=b;c.b=c.next;choose(c)}place(c);let model=braking?(c.kind>=240?c.kind+20:c.kind-11):c.kind;if(car.dcForm!==model)car.dcForm=model}
for(let o of boats){if(o.hull.crashDC||o.hull.lifted)continue;let {x,z,w,d,hull:b}=o,u=-w*Math.sin(o.a),v=d*Math.cos(o.a),len=Math.hypot(u,v),dx=u/len,dz=v/len,free=obstruction(p,b.at.x,b.at.z,dx,dz,1,6)
for(let f of boats)if(f!==o&&f.x===x){let q=(f.a-o.a+tau)%tau;if(q<1)free=Math.min(free,q*Math.min(w,d))}
let want=Math.min(6,2.4+3.6*Math.abs(Math.sin(o.a)),Math.max(0,(free-(x>1100?65:19))*.32));o.speed+=(want-o.speed)*dt*1.5;o.a=(o.a+o.speed*dt/len)%tau;b.at.x=x+w*Math.cos(o.a);b.at.z=z+d*Math.sin(o.a);b.at.y=.16*Math.sin(t*1.3+x);b.rotation.y=Math.atan2(u,v);b.rotation.x=.021*Math.sin(t*1.6+z);b.rotation.z=.036*Math.cos(t+x)}
}
