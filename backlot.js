import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material()
export function mesh(m,l,t){build(m,g=>{
const n=t.backlot,ink='#263037',cream='#fff1cc',gold='#ffbf67',red='#ca422d',sea='#167e82',steel='#768487',sand='#cdb596',wood='#915332'
function b(x,y,z,w,h,d,c,e=0){g.color(c);g.emissive(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
function line(a,d,r,c,e=0){g.color(c);g.emissive(c,e);g.cylinder(a,d,r,r,8)}
if(n===3){for(let i=-2;i<=2;i++)b(0,.79,i*.17,2.42,.075,.16,wood);for(let s of [-1,1]){b(0,.46,s*.76,2.42,.07,.34,wood);for(let x of [-.76,.76]){line([x,.04,s*.68],[x,.8,s*.22],.065,ink);b(x,.35,0,.12,.11,1.83,ink)}}b(0,.86,0,.24,.19,.16,red);return}
if(n===4){for(let i=0;i<4;i++){g.color('#16191c');g.torus([0,.13+i*.25,0],[0,1,0],.297,.126,16)}return}
if(n===5){b(0,0,0,6,.16,3.25,sand);b(0,.13,0,5.76,.05,3,'#593e2a');return}
let W=[16,14,17][n],H=[5.7,4.5,8][n],D=[6,5,7][n],c=[sea,red,'#cf8434'][n],wall=['#b8c9bf','#e59860','#7a8f93'][n]
b(0,0,0,2*W,H,2*D,wall);b(0,0,0,2*W+.08,.84,2*D+.08,c);b(0,H,0,2*W,.08,2*D,'#484848');for(let s of [-1,1]){b(0,H,s*D,2*W+.25,.39,.21,wall);b(0,H+.38,s*D,2*W+.33,.085,.32,cream);b(s*W,H,0,.21,.43,D*2,wall);b(s*W,H+.38,0,.32,.085,D*2,cream);for(let i=-2;i<=2;i++){let z=i*D*.36;b(s*(W+.06),H-1.56,z,.15,.98,D*.31,ink);for(let k=-1;k<=1;k++)b(s*(W+.14),H-1.49,z+k*D*.098,.054,.84,D*.09,k===1?ink:gold,k===1?0:.41)}
let x=s*(W-5);b(x,H+.08,-2,3,1.24,2.8,steel);for(let k=-1;k<=1;k++){b(x,H+.23+k*.25,-.59,2.76,.11,.04,ink);b(x,H+.61+k*.27,-.59,2.76,.11,.04,ink)}line([x,H+1.33,-2],[x,H+1.44,-2],1,ink);b(x*.5,H+.1,-2,W-7,.52,.87,'#949793');b(s*(W-.31),0,D+.09,.14,H,.15,steel)}
if(n===2)for(let i=-41;i<=41;i++)b(i*.4,0,D+.031,.051,H,.065,steel)
b(0,H-1.03,D+.14,W*2+.28,1.32,.29,c);b(0,H-1.11,D+.17,W*2+.41,.092,.42,cream,.7)
for(let i=-2;i<=2;i++){
let x=i*W*.382,w=W*.347,h=H-1.6,shutter=n===0&&i<1||n===2&&i%2===0;b(x,0,D+.123,w+.27,h+.14,.2,cream);b(x,0,D+.24,w,h,.11,ink)
if(shutter){for(let j=0;j<24;j++)b(x,j*h/24,D+.31,w-.13,h/24-.012,.058,j===6||j===7?gold:j===3?c:'#838785',j===6||j===7?.44:0);for(let s of [-1,1]){b(x+s*w*.52,0,D+.87,.18,1.1,.18,'#ffc339');b(x+s*w*.52,.75,D+.87,.19,.145,.19,ink)}}else{
for(let k=-2;k<=2;k++){b(x+w*k*.195,.69,D+.31,w*.184,Math.min(2,h-.79),.045,k===1?'#543f36':gold,k===1?.1:.77);for(let j=0;j<4;j++)b(x+w*k*.195,2.18+j*.103,D+.355,w*.19,.033,.04,wood)}b(x+w*.195,.04,D+.34,w*.19,.7,.05,c);b(x+w*.13,.88,D+.4,.04,.41,.08,cream);b(x,2.74,D+.3,w-.09,h-2.74,.08,wall)}
if(n===1){for(let j=-5;j<=5;j++){let X=x+w*j/11,C=j%2?cream:i%2?sea:red;g.save();g.translate(X,3.16,D+.18);g.rotate(.34,0,0);b(0,0,1,w/11+.005,.063,2,C);g.restore();b(X,2.26,D+2.06,w/11,.29,.055,C)}}else{b(x,h+.24,D+.57,1.24,.18,.9,ink);b(x,h+.21,D+.62,1.1,.04,.65,cream,3)}
}
if(n===1){for(let x of [-11,0,11]){b(x,0,19,.14,4.71,.14,ink);for(let i=0;i<18;i++){let p=j=>[x,4.58-.91*Math.sin(j*Math.PI/18),5+j*14/18];line(p(i),p(i+1),.018,ink);let a=p(i);line(a,[x,a[1]-.14,a[2]],.024,ink);g.color(gold);g.emissive(gold,4);g.sphere([x,a[1]-.19,a[2]],.081,7)}}}
})}
