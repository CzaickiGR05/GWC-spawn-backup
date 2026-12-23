import {variant} from "./blockWear"
export const local=true
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',shader=material()
export function mesh(m,l,t){build(m,g=>{
let k=t.cubeCut,u=.05625;g.scale(u,u,u);g.roughness(.96)
let pal={h:[.298,.043,66],s:[.655,.084,48],d:[.51,.085,45],b:[.354,.055,59],w:[.968,0,0],i:[.44,.121,292],t:[.651,.108,192],p:[.462,.156,279],f:[.46,.008,270],c:[.61,.008,260],a:[.84,.144,181],o:[.32,.072,191],r:[.63,.22,27],v:[.61,.21,304],y:[.9,.15,88]}
function paint(c,j=0){let [a,b,d]=pal[c];if(c==='E'){g.color(1,0,0);g.emissive(1,0,0,1.45);return}g.color(a+j,b,d);if(c==='a'||c==='v'||k>=17&&k<40)g.emissive(a,b,d,k>=17?3:.35);else g.emissive(a,b,d,.19)}
function box(c,x,y,z,w,h,d){paint(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}
function pixels(w,h,d,fn){for(let a=0;a<4;a++){g.save();g.rotate(0,a*Math.PI/2,0);let W=a%2?d:w,z=-(a%2?w:d)/2;for(let j=0;j<h;j++)for(let i=0;i<W;i++){let x=i-W/2,y=-j;paint(fn(a,i,j),.035*Math.sin(137*i+57*j+3*a));g.quad([x,y,z],[x+1,y,z],[x+1,y-1,z],[x,y-1,z])}g.restore()}for(let y of [0,-h]){paint(fn(2,1,y? h-1:0));g.quad([-w/2,y,-d/2],[w/2,y,-d/2],[w/2,y,d/2],[-w/2,y,d/2])}}
if(k>=40){variant(g,(k-32)>>3,k%8,pal,pixels,box);return}
if(k===1){g.translate(0,8,0);pixels(8,8,8,(a,i,j)=>a===0?['hhhhhhhh','hhhhhhhh','hssssssh','ssssssss','swissiws','dssddssd','ssbddbss','dsbbbbsd'][j][i]:a===2?j<7?'h':'s':j<3||j<6&&(a===1?i<4:i>3)?'h':'s')}
if(k===2)pixels(8,12,4,(a,i,j)=>!a&&(j===0&&i>=2&&i<=5||j===1&&i>=3&&i<=4)?'d':j===11&&i<6?'p':'t')
if(k===3)pixels(4,12,4,(a,i,j)=>j<4?'t':'s')
if(k===4)pixels(4,12,4,(a,i,j)=>j>=10?'f':'p')
if(k===5){g.rotate(-.85,0,0);box('b',0,1,0,1.3,6,1.3);box('o',0,4,0,2,2,7);box('o',0,10,0,1.5,11,3);box('a',0,10,0,1.6,11,1.7);box('a',0,16,0,1,1,1)}
if(k===6){for(let i=-8;i<=8;i++){box(i%3?'b':'v',0,i,i*i*.067,1,1,1.4)}box('w',0,0,4.5,.15,16,.15);box('a',0,0,-2,.4,.4,13)}
if(k===7){box('b',0,0,-3,2,2,13);box('f',0,0,-8,16,1,2);box('v',0,0,-6,14,.4,.5)}
if(k===8){box('a',0,0,0,5,4,2);box('a',0,0,0,3,6,2);box('w',-1,1,-1,1,1,.1)}
if(k===9||k===10){g.scale(.55,.55,.55);g.translate(0,4,0);pixels(8,8,8,(a,i,j)=>k===9?(i*j%4?'d':'b'):i+j<2||i+j>12?'b':(i+j)%3?'d':'r')}
if(k===11){box('f',0,-7,0,8,14,1);box('c',0,-6,0,6,12,1.1);box('i',0,-14,0,6,2,1)}
if(k===12){g.scale(1/(16*u),1/(16*u),1/(16*u));g.translate(0,8,0);pixels(16,16,16,(a,i,j)=>((i+2*(j>>2))%6===0||j%4===0)?'f':'c');for(let x=-8;x<8;x+=4)for(let z=-8;z<8;z+=4)box('c',x+1.75,.015,z+1.75,3.5,.03,3.5)}
if(k===13){box('b',0,0,0,.45,.45,12);box('w',0,0,-6,1,1,2);box('w',0,0,5,.3,2,2)}
if(k===14){box('r',0,0,0,2,2,6);box('w',0,0,0,2.1,2.1,2);box('y',0,0,4,1,1,2)}
if(k>=17){let c='yravw'[k-17];box(c,0,0,0,.7,3,.7);box(c,0,0,0,3,.7,.7)}
})}
