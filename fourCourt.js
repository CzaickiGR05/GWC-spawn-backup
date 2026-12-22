import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=22
export const shader=material()
export function mesh(m){build(m,g=>{
const pi=Math.PI, tau=pi*2,C=Math.cos,S=Math.sin
const bronze=[.409,.029,65],patina=[.332,.028,182],high=[.496,.041,69],black=[.236,.016,212],gold=[.719,.096,78],stone=[.756,.024,88],slate=[.33,.032,227]
function paint(c){g.color(...c);g.metalness(c===stone?.04:c===slate?.23:.71);g.roughness(c===stone?.49:.305)}
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function spin(c,...profile){paint(c);let prev;for(let [r,y] of profile){let ring=Array.from({length:128},(_,i)=>[r*S(i*tau/128),y,r*C(i*tau/128)]);if(prev)join(prev,ring);prev=ring}}
spin(stone,[4.94,-.13],[4.94,.05],[4.88,.103],[4.53,.103],[4.52,.19],[4.46,.22],[4.19,.22],[4.19,.65],[4.28,.69],[4.28,.78],[4.23,.82],[3.83,.82],[3.76,.77],[3.76,.27],[0,.27]);spin(slate,[4.2,.27],[4.2,.645]);spin(gold,[4.21,.31],[4.21,.35]);spin(gold,[4.21,.57],[4.21,.595]);spin(slate,[2.53,.27],[2.53,.75],[2.44,.83],[2.33,.83],[2.27,.97],[2.16,1.02],[0,1.02]);spin(gold,[2.28,.935],[2.28,.96]);spin(patina,[2.05,1.02],[2.05,1.09],[1.97,1.15],[0,1.15]);
const unit=a=>a.map(v=>v/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
function tube(c,...p){paint(c);let prev,v=[0,0,1];for(let i=0;i<p.length;i++){let [x,y,z,r,d=r]=p[i],a=p[Math.max(0,i-1)],b=p[Math.min(i+1,p.length-1)],w=unit([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),u=unit(cross(w,v));v=unit(cross(u,w));let ring=Array.from({length:16},(_,j)=>[x,y,z].map((k,h)=>k+u[h]*r*C(j*pi/8)+v[h]*d*S(j*pi/8)));if(prev)join(prev,ring);else for(let j=1;j<15;j++)g.tri(ring[0],ring[j],ring[j+1]);prev=ring}for(let j=1;j<15;j++)g.tri(prev[0],prev[j],prev[j+1])}
function oval(c,x,y,z,w,h,d,n=16){paint(c);let prev;for(let i=0;i<=n;i++){let t=i*pi/n,ring=Array.from({length:n},(_,j)=>[x+w*S(t)*C(j*tau/n),y+h*C(t),z+d*S(t)*S(j*tau/n)]);if(prev)join(prev,ring);prev=ring}}
for(let i=0;i<16;i++){let a=tau*i/16;oval(gold,3.58*S(a),.62,3.58*C(a),.121,.135,.121)}
// portrait planes, brows, fingers and combed bronze locks
function face(x,y,z,k,turn,tilt,long=false){g.save();g.translate(x,y,z);g.rotate(0,turn,tilt);g.scale(k,k,k);oval(bronze,0,0,0,10,13,10);tube(bronze,[0,-2,1,9,9],[0,7,2,8,8],[0,12,4,5.4,5]);for(let s of [-1,1]){oval(bronze,s*9.7,2,0,1.6,3,2);oval(black,s*4,1,9.58,3,.82,1);oval(high,s*4,1,10,1.5,.53,.8);tube(bronze,[s*.8,0,10,1.3],[s*4,-1.1,10,1.46],[s*8,-.7,7,.5])}tube(bronze,[0,-1,9,1],[0,5,12,1.87],[0,6,10,1.2]);oval(black,0,8,9.68,3.5,.5,.7);oval(patina,0,-6,-1,10.85,8,10.78);for(let j=-5;j<=5;j++){let a=j*1.78;tube(j%2?patina:bronze,[a,-4-.4*j,8-Math.abs(a)*.51,1.33],[a,-10,6,2],[a,-13,0,2],[a,-8,-8,2.1],[a,6,-8,2.3],[a*(long?1.56:1),long?20:8,-6,long?3:.2],[a*(long?1.27:1),long?27+3*S(j):9,-4,.3])}g.restore()}
function fist(x,y,z,k){oval(bronze,x,y,z,6*k,6*k,5*k);for(let j=-1.5;j<=1.5;j++)oval(high,x+j*2.8*k,y-1,z+3*k,1.52*k,4*k,2.8*k);oval(bronze,x-4*k,y+2*k,z+5*k,4*k,2.5*k,2*k)}
g.save();g.translate(0,1.15,0);g.scale(.016,-.016,.016);g.translate(-236,-484,0)
// central jet of cast metal supporting the leaping pair
tube(patina,[180,484,-48,42],[186,403,-48,24],[202,292,-48,11],[229,201,-44,6],[248,174,-39,4]);
// airborne torch
tube(bronze,[270,27,-31,9],[260,44,-33,17,12],[257,55,-34,19,13],[262,71,-35,12],[261,84,-35,15,11]);face(273,25,-29,1,.48,.36)
tube(bronze,[263,84,-35,9],[277,94,-23,10],[301,80,-17,9],[302,86,-18,7],[282,111,-17,6],[288,131,-11,4],[290,136,-10,1]);tube(bronze,[256,79,-38,10],[256,108,-37,11],[250,167,-39,8],[247,175,-40,7],[230,197,-44,8],[204,261,-48,4],[201,279,-48,1]);tube(bronze,[255,49,-33,10],[243,44,-35,8],[206,60,-29,6],[183,68,-25,6],[155,81,-21,3]);tube(bronze,[270,45,-35,9],[285,44,-34,7],[302,44,-30,6],[303,36,-27,6],[299,17,-19,3.6]);fist(296,16,-19,1);fist(154,81,-21,.88)
// floating figure on left
face(99,88,-18,1.18,-.24,-.17,true);tube(bronze,[99,98,-17,8],[102,111,-16,20,12],[106,123,-15,17,14],[113,136,-14,12,10],[118,151,-14,18,14],[121,161,-15,17,14]);tube(patina,[112,135,-14,13,11],[114,140,-14,13,11]);tube(bronze,[114,112,-16,7],[126,97,-20,6],[151,82,-21,3]);tube(bronze,[88,113,-13,8],[80,116,-11,7],[74,125,-5,5],[62,127,0,6],[40,138,8,3],[34,136,10,4]);for(let j=0;j<4;j++)tube(high,[36,136+j,10,1.25],[26-j,132+j,10,1],[21-j,123+j*3,10,.55]);tube(bronze,[111,155,-8,11],[112,177,-4,13],[132,228,1,8],[137,230,1,7],[160,224,-7,8],[197,237,-25,4],[215,250,-28,2]);tube(bronze,[128,151,-22,11],[143,175,-18,13],[167,212,-16,8],[188,226,-18,7],[248,268,-27,4],[263,283,-27,1]);
// elastic figure and long trailing arm
tube(bronze,[405,207,-29,7],[400,222,-28,17,11],[385,237,-28,17,12],[366,251,-28,11],[335,270,-27,10],[296,290,-18,7],[237,314,-14,7],[174,346,-9,8],[109,364,-5,7],[75,361,-5,1]);face(410,204,-26,1,.99,-.65);tube(bronze,[403,222,-22,8],[379,242,-14,6],[348,259,-7,5],[307,277,0,3]);fist(304,280,0,.87);tube(bronze,[386,228,-38,8],[350,255,-43,5],[297,290,-41,4],[253,331,-36,4],[243,351,-35,1]);
// crouched stone guardian
g.flat();tube(bronze,[279,307,29,26],[279,325,31,41,25],[281,347,32,40,25],[272,375,32,30,20],[263,397,29,38,21]);for(let s of [-1,1]){tube(bronze,[269+s*19,389,32,20],[266+s*35,404,46,24],[263+s*75,438,57,17],[263+s*82,466,45,14],[263+s*87,476,63,16]);oval(bronze,263+s*88,476,68,22,10,28,8);oval(bronze,280+s*20,333,49,23,17,11,7);oval(high,279+s*11,361,51,12,9,7,7)}
tube(bronze,[247,324,25,21],[212,318,23,17],[201,303,23,15],[203,276,28,10]);fist(202,267,29,2.36);tube(bronze,[309,333,34,19],[332,363,40,15],[341,375,40,14],[354,366,54,17]);fist(363,362,62,2.73);oval(bronze,291,301,49,19,24,20,9);oval(bronze,292,313,58,16,12,13,8);for(let s of [-1,1]){oval(black,292+s*8,305,66,7,2.4,3,7);oval(high,292+s*8,300,66,10,5,5,7)}oval(black,292,315,70,10,1.6,1,7);for(let j=0;j<19;j++){let a=j*2.4;oval(j%4?bronze:high,292+15*S(a),293+8*C(a*3),49+15*C(a),7,7,7,6)}g.restore()
})}
