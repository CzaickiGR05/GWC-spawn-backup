import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=32,shader=material({}, {},0)
const {sin,cos,PI,abs}=Math
const tau=2*PI,N=16,period=38
export function mesh(m,l,t){build(m,g=>{
 const white=[.95,.018,225],blue=[.52,.115,242],steel=[.36,.065,239],gold=[.85,.17,77],ice=[.77,.107,218],red=[.62,.218,25],ink=[.26,.047,265]
 function box(x,y,z,w,h,d,c,lit=false){g.color(...c);if(lit)g.emissive(...c,1.7);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2]);if(lit)g.emissive(0,0,0,0)}
 let k=t.skyline
 if(k===1){for(let j=0;j<128;j++){let a=j*tau/128;g.save();g.rotate(0,0,a);box(0,-12,0,.61,.72,.57,white);box(0,-11.45,0,.57,.35,.43,blue);if(j%2===0)box(0,-12,.325,.24,.24,.1,j%4?ice:gold,true)
 if(j%8===0){box(0,-6,0,.36,11,.35,steel);box(0,-6,.19,.15,11,.06,ice);box(0,-12,.98,.36,.36,2.13,steel);box(0,-12,1.96,.64,.62,.51,gold)}
 if(j%4===0)box(0,-4.5,.25,.91,.32,.2,white);g.restore()}
 for(let i=0;i<4;i++)box(0,0,i*.22,3.6-i*.86,3.6-i*.86,.25,[steel,white,red,gold][i],i===3)
 }else{let c=k===2?red:blue
 box(0,-.03,0,2.66,.23,2.03,steel);box(0,.31,0,2.54,.45,1.94,c);box(0,.57,-.31,2.37,.12,.84,ink);box(0,.86,-.86,2.42,.65,.15,ink)
 for(let i of [-1,1]){box(i*1.23,.69,0,.18,.62,1.91,c);box(i*1.23,1.66,0,.13,1.35,.14,white);box(i*1.23,1.03,0,.24,.1,2,gold);box(i*1.16,.89,.83,.12,.74,.13,steel);box(i*1.06,2.29,.95,.26,.22,.23,gold,true)}
 box(0,1.22,.83,2.43,.105,.12,gold);box(0,.34,.99,2.42,.09,.08,white);box(0,.34,1.05,.38,.34,.09,gold);box(0,2.3,0,2.9,.16,2.22,white);for(let j=-3;j<=3;j++)box(j*.38,2.47,0,.38,.2,1.96,j%2?c:white);box(0,2.64,0,1.88,.15,1.27,c)}
 },{}, {})}
let pieces=[]
function frame(w,i){let a=(time.now/period+i/N)*tau*w;return [10,42+34*w+12*sin(a),19.72-12*cos(a),6.28]}
function piece(i,k,at,z){let o=pieces[i];if(!o)pieces[i]=o=spawn({skyline:k,at,rotation:[0,0,z],passable:true});else{o.at=at;o.rotation.z=z}}
export function wheels(on){if(!on){for(let o of pieces)destroy(o);pieces=[];return}let n=0;for(let w of [-1,1]){piece(n++,1,[10,42+w*34,22.4,4.32],w*time.now*tau/period);for(let i=0;i<N;i++)piece(n++,2+i%2,frame(w,i),0)}}
export function boardWheel(w){let n=Math.round(time.now*N/period),i=(((-n)%N)+N)%N;return spawn({at:frame(w,i),rotation:[0,PI,0],motorArt:40,coaster:{wheel:w,cabin:i,start:time.now},passable:true})}
export function lift(t){let r=t.coaster;t.at=frame(r.wheel,r.cabin);return time.now-r.start}
export function vista(c,t){let a=c.eye.look.turn,b=Math.max(-.86,Math.min(.42,c.eye.look.tilt)),d=(3.04+2.8*Math.min(1,(t.at.y-7.72)/10))*cos(b),p=t.at;c.at=[10,p.x+d*sin(a),p.y+1.37-d*Math.tan(b),p.z+d*cos(a)];c.rotation=[b,a,0];c.camera=1.02}
export {period}
