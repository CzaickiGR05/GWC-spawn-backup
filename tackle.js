import {sidearm} from './revolver'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const surfaces={crateOak:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json'}
export const local=true,schema='u8',shader=material(surfaces).replace('c.uv = v.uv;',`c.uv = v.uv;
 if(tackle(k)==5.0 || tackle(k)==6.0){
  let amount=sightLock_blend(k);
  if(amount>0.0){
   let anchor=vec3f(0.,sightLock_grip(k),0.);
   let kick=sightLock_kick(k);
   let forward=camera.forward*cos(kick)+camera.up*sin(kick);
   let up=cross(camera.right,forward);
   let frame=mat3x3f(camera.right,up,-forward);
   c.at=mix(c.at,toWorld(anchor,k)+frame*(v.at-anchor),amount);
   c.normal=normalize(mix(c.normal,frame*v.normal.xyz,amount));
  }
 }`)
export function mesh(m,l,t){build(m,g=>{
let n=t.tackle;if(n===5||n===12)return sidearm(g,n===12)
function oval(x,y,z,w,h,d,c){g.color(...c);let last;for(let i=0;i<=18;i++){let a=Math.PI*i/18,r=[];for(let j=0;j<24;j++){let b=j*Math.PI/12;r.push([x+w*Math.sin(a)*Math.cos(b),y+h*Math.sin(a)*Math.sin(b),z+d*Math.cos(a)])}if(last)for(let j=0;j<24;j++){let k=(j+1)%24;g.quad(last[j],last[k],r[k],r[j])}last=r}}
let blue=[.39,.04,240],white=[.88,.02,90],black=[.19,.01,220],wood=[.53,.09,55],gold=[.82,.17,85]
if(n===1){oval(0,0,0,.89,.96,3.7,blue);oval(0,-.32,.43,.84,.73,3.1,white);oval(0,-.29,3.32,.69,.56,.49,white);oval(0,-.29,3.46,.64,.49,.46,[.2,.07,22]);for(let s of [-1,1]){oval(.51*s,.23,2.77,.12,.12,.13,black);oval(.54*s,.27,2.86,.034,.034,.034,white);for(let i=0;i<11;i++){let x=(i-5)*.096;oval(x,-.29+s*(.38-x*x*.51),3.87-x*x*.49,.046,.095,.053,white)}for(let i=0;i<5;i++)oval(s*(.78-i*.019),0,1+i*.13,.042,.32,.043,black)}g.color(...blue);function fin(x,y,z,a,b){let p=[-.09,0,z],q=[.09,0,z],r=[x,y,a],u=[0,0,b];g.tri(p,q,r);g.tri(p,r,u);g.tri(q,r,u)}fin(0,2,-1,0,1);for(let s of [-1,1]){fin(0,s*1.5,-3,-4.45,-3.8);fin(s*2.5,-.48,1,-1,-.45)}return}
function box(x,y,z,w,h,d,c){g.color(...c);let r=s=>[[-w,-h],[w,-h],[w,h],[-w,h]].map(([a,b])=>[x+a,y+b,z+d*s]);let a=r(-1),b=r(1);g.quad(...a);g.quad(...b);for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(a[i],a[j],b[j],b[i])}}
if(n===15)return
if(n===16||n===17){let sea=n===17;g.emissive(...(sea?[.81,.065,209,.46]:[.82,.18,51,3.8]));for(let i=0;i<8;i++){let a=i*2.4;oval(.21*Math.cos(a),.17*Math.sin(i*4),.21*Math.sin(a),.24,.27,.25,sea?white:gold)}return}
if(n===2){
 function plank(x,y,z,w,h,d){g.save();g.surface('crateOak',1.38);let last;for(let [v,r] of [[-1,.008],[-.91,0],[.91,0],[1,.008]]){let row=[[-w+r,-h+r],[w-r,-h+r],[w-r,h-r],[-w+r,h-r]].map(([a,b])=>[x+a,y+b,z+d*v]);if(last)for(let j=0;j<4;j++){let k=(j+1)%4;g.quad(last[j],last[k],row[k],row[j])}if(r)g.quad(...row);last=row}g.restore()}
 for(let i=-2;i<=2;i++)plank(i*.19,0,0,.093,.466,.464)
 for(let j=0;j<4;j++){g.save();g.rotate(0,j*1.570796,0);for(let s of [-1,1]){plank(0,s*.412,.482,.503,.055,.022);plank(s*.423,0,.482,.05,.357,.02);for(let v of [-1,1]){oval(.42*s,.414*v,.505,.013,.013,.006,black);oval(.365*s,.414*v,.505,.01,.01,.006,black)}}g.rotate(0,0,.786);plank(0,0,.485,.465,.047,.021);g.restore()}return
}
else if(n===3||n===4){let prev;g.metalness(.42);g.roughness(.38);for(let [z,r,c] of [[-.56,0,black],[-.56,.08,black],[-.44,.08,black],[-.42,.19,gold],[-.36,.275,white],[-.31,.285,white],[-.2,.285,white],[-.195,.302,black],[-.15,.302,black],[-.145,.285,black],[.22,.285,white],[.23,.301,black],[.27,.301,black],[.28,.285,black],[.43,.285,white],[.47,.245,white],[.47,0,black]]){let row=Array.from({length:32},(_,i)=>[r*Math.sin(i*.19635),r*Math.cos(i*.19635),z]);g.color(...(n===3&&c===white?gold:c));if(prev)for(let j=0;j<32;j++){let k=(j+1)%32;g.quad(prev[j],prev[k],row[k],row[j])}prev=row}}
else if(n===8||n===13){
 const club=n===13
 function shaft(c,z,rings){g.color(...c);let last;for(let [d,r] of rings){let row=[];for(let j=0;j<18;j++){let a=j*Math.PI/9;row.push([Math.cos(a)*r,Math.sin(a)*r,z-d])}if(last)for(let j=0;j<18;j++){let i=(j+1)%18;g.quad(last[j],last[i],row[i],row[j])}last=row}}
 if(club)shaft(wood,0,[[-.105,0],[-.1,.029],[-.075,.021],[.085,.02],[.32,.042],[.51,.045],[.54,.032],[.55,0]])
 else {shaft(black,0,[[-.088,0],[-.085,.021],[-.078,.023],[.19,.023],[.212,.035],[.261,.035],[.267,.032],[.267,0]]);shaft(white,0,[[.267,.027],[.269,.026],[.269,0]]);shaft(gold,0,[[.218,.036],[.227,.036]])}
 for(let i=0;i<11;i++)shaft([.29,.017,70],-.07+i*.014,[[0,.022],[.002,.024],[.007,.024],[.009,.022]])
}
else if(n>=5&&n<=7){box(0,-.07,0,.045,.13,.05,wood);box(0,.05,-.14,.044,.055,n===5?.21:.54,black);if(n!==5)box(0,0,.15,.06,.07,.23,wood);oval(0,.12,-.06,.055,.055,.15,n===6?gold:black);if(n===5){oval(0,.05,-.09,.067,.073,.072,[.36,.015,245]);box(0,.118,-.315,.013,.019,.012,black)}if(n===6){for(let i=-1;i<=1;i+=2)box(.042*i,.09,-.45,.008,.01,.32,gold);oval(0,.09,-.78,.032,.025,.12,white)}if(n===7){oval(0,.18,-.1,.046,.046,.25,black);box(0,.14,-.1,.024,.05,.05,black)}}
else {if(n===9)g.emissive(1,.13,70,6);oval(0,0,0,.44,.5,.41,n===9?gold:n===10?white:wood)}
},surfaces)}
