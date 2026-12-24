import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material()
export function mesh(m,l,t){build(m,g=>{
const i=t.curbside,steel='#89939a',iron='#252e32',dark='#101618',gold='#ffbd61',wood='#875236',red='#c94029'
function color(c,e=0){g.color(c);g.emissive(c,e);g.roughness(.54)}function b(x,y,z,w,h,d,c,r=0){color(c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}function pole(h,r,y,c=steel,x=0,z=0,R=r){color(c);g.cylinder([x,y,z],[x,y+h,z],r,R,12)}
if(i===1){pole(.17,.29,0,iron);pole(.56,.19,.16,steel,0,0,.116);pole(6.28,.106,.7,steel,0,0,.058);color(steel);g.tube([[0,6.11,0],[0,6.65,.13],[0,7.02,.51],[0,7.19,1.2],[0,7.19,2.53]],[.08,.079,.07,.06,.052],9);g.sphere([0,7.16,2.5],[.265,.15,.59],14);color(gold,5);g.sphere([0,7.057,2.59],[.196,.105,.38],14);for(let s of [-1,1])pole(.08,.035,.16,steel,s*.179,.13);return}
if(i===2){pole(.18,.25,0,iron);pole(5.9,.098,.16,steel);b(0,5.51,0,3.4,.56,.09,'#1e4d48',.038);for(let s of [-1,1])b(0,5.775+s*.255,.05,3.31,.02,.02,'#bacaca');b(0,1.07,.114,.16,.3,.13,gold,.03);color(iron);g.cylinder([0,1.21,.18],[0,1.21,.213],.05,.05,10);return}
if(i>=3&&i<=5){b(0,3.68,0,.56,1.53,.28,iron,.06);b(0,3.74,.145,.48,1.41,.12,dark,.045);for(let k=0;k<3;k++){let y=4.91-k*.46,c=['#ff3317','#ffac0b','#08ee88'][k];color(iron);g.cylinder([0,y,.19],[0,y,.25],.201,.201,16);color(i===k+3?c:'#222831',i===k+3?3:0);g.cylinder([0,y,.25],[0,y,.264],.149,.149,18);color(iron);for(let j=0;j<10;j++){let p=(j,z)=>[.19*Math.cos(j*.314),y+.19*Math.sin(j*.314),z];g.quad(p(j,.23),p(j+1,.23),p(j+1,.47),p(j,.47))}}return}
if(i===6){for(let s of [-1,1]){let x=s*.43;pole(.84,.344,0,s>0?'#265c57':iron,x);for(let a=0;a<16;a++)b(x+.34*Math.cos(a*.393),.06,.34*Math.sin(a*.393),.029,.76,.029,steel);pole(.08,.38,.83,iron,x);pole(.14,.338,.9,dark,x,0,.255);pole(.02,.21,1.04,steel,x);pole(.025,.17,1.04,dark,x)}return}
if(i===7){pole(.14,.23,0,iron);pole(.66,.15,.1,'#d69930');pole(.08,.19,.71,gold);color('#d69930');g.sphere([0,.79,0],[.17,.13,.17],12);pole(.07,.054,.91,steel);for(let s of [-1,1]){color(iron);g.cylinder([s*.1,.53,0],[s*.25,.53,0],.098,.108,10);color(steel);g.cylinder([s*.245,.53,0],[s*.28,.53,0],.05,.05,6)}return}
if(i===8){pole(10,.155,0,wood,0,0,.116);b(0,8.79,0,.19,.17,3.1,wood);for(let s of [-1,0,1])pole(.24,.082,8.93,iron,0,s);pole(1.12,.329,6.38,steel,.38);for(let y of [6.46,7.42])pole(.064,.35,y,iron,.38);for(let n of [-1,0,1]){let path=[];for(let j=0;j<=20;j++)path.push([-60+3*j,9.15-.95*Math.sin(j*.157),n]);color(dark);g.tube(path,.019,5)}return}
if(i===9){for(let j=0;j<6;j++)b(0,.095,j*.057-.15,1.06,.013,.032,iron);return}
if(i===10){for(let j=-3;j<=3;j++)b(j*2.7,0,0,.16,.89,.13,steel);for(let y of [.53,.73])b(0,y,0,18,.124,.29,steel,.038);for(let j of [-8,8])b(j,.85,0,.23,.094,.19,gold);return}
for(let x of [-.74,.74]){color(iron);g.tube([[x,0,-.21],[x,.45,-.24],[x,.45,.21],[x,0,.21]],.042,7);g.tube([[x,.42,.22],[x,.69,.21],[x,.69,-.22],[x,1,-.33]],.032,7)}for(let k=0;k<6;k++)b(0,.45,k*.091-.23,1.9,.054,.073,wood,.009);for(let k=0;k<4;k++)b(0,.61+k*.115,-.235-.026*k,1.9,.091,.057,wood,.009)
})}
