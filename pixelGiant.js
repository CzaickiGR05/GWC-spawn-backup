import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
const pixels=new OffscreenCanvas(64,64),ctx=pixels.getContext('2d');for(let j=0;j<4096;j++){ctx.fillStyle=['#ababab','#ddd','#eee','#fff'][Math.floor(2+1.95*Math.sin(j*461.34))];ctx.fillRect(j%64,j>>6,1,1)}
export const textures={grain64:{source:pixels}}
export const shader=material({},textures,0,{vertex:`
let tick=floor(camera.time*12.);
let h=dot(round(v.at*65.),vec3f(1.37,2.17,4.91));
let delta=c.at-camera.at;
let z=max(.01,dot(delta,camera.forward));
let grid=clamp(z*camera.fov/234.,.002,.029);
let xy=vec2f(dot(delta,camera.right),dot(delta,camera.up))/grid;
let jump=round(xy+.29*vec2f(sin(h+tick),cos(h*1.9+tick*.87)))-xy;
let layer=floor(camera.time*4.);
let glitch=select(.009,.074,fract(sin(layer*4.51+pixelGiant(k))*39.7)>.81);
let dz=round(z/.052)*.052-z+glitch*sin(layer+h);
c.at+=(jump.x*camera.right+jump.y*camera.up)*grid+delta*(dz/z);
c.local=vec3f((v.at.xy+v.at.z*vec2f(.62,.13)+.018*vec2f(sin(h+tick*.45),cos(h+tick*.43)))*z,z);
`,fragment:`
let uv=c.local.xy/max(.001,c.local.z);
let texel=floor((uv+.035*sin(uv.yx*13.+floor(camera.time*8.)*.21))*22.);
let grain=grain64((fract(texel/32.)*32.+.5)/64.).r;
let cell=vec2u(floor(c.pixel.xy/2.));
let bayer=array<f32,16>(0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
let d=(bayer[(cell.x%4u)+4u*(cell.y%4u)]+.5)/16.;
let rgb=sqrt(max(vec3f(0.),s.color*(.52+.84*grain)));
let q=clamp(floor(rgb*13.+d*1.55-.23)/13.,vec3f(0.),vec3f(1.));
s.color=q*q;
s.roughness=1.;`})
export function mesh(m,l,t){build(m,g=>{let i=t.pixelGiant,s=i%2?1:-1;g.flat().color('#18151b').roughness(1)
if(i===1){g.cylinder([0,.58,0],[0,2.51,0],.445,.546,7).box([-.54,2.3,-.32],[.54,2.61,.3]);g.color('#423d43').cylinder([0,.07,0],[0,.66,0],.32,.36,7);g.color('#fff6ed').box([-.118,1.51,-.55],[.118,1.59,-.501]);g.color('#5e4643').box([-.09,1.54,-.56],[.09,1.561,-.521])}
if(i===2){g.color('#c57868').sphere([0,0,0],[.278,.428,.26],8);for(let j of [-1,1]){g.color('#472627').sphere([j*.121,.067,-.212],[.103,.067,.044],6);g.color('#100f17').sphere([j*.122,.074,-.248],.051,6);g.color('#ffffff').sphere([j*.122,.086,-.299],.013,5);g.color('#130f16').tube([[0,-.158,-.29],[j*.198,-.23,-.226]],.059,5)}g.color('#c77864').cylinder([0,.143,-.231],[0,-.132,-.315],.026,.073,5);g.color('#c45a58').sphere([0,-.264,-.268],[.117,.049,.037],6)}
if(i===3){g.sphere([0,.128,.105],[.316,.34,.278],8);for(let j of [-1,1])for(let k=0;k<8;k++)g.tube([[0,.433,-.058],[j*.255,.218,-.138+k*.044],[j*.31,-.42-k*.041,-.22+k*.053]],[.064,.104,.047],4);g.cylinder([0,-.268,-.142],[0,-.952,-.323],.244,.087,6)}
if(i===4||i===5){g.tube([[0,0,0],[s*.21,-.71,0],[s*.14,-1.56,-.16],[s*.14,-1.67,-.16]],[.21,.104,.093,.19],5);g.tube([[s*.21,-.71,0],[-s*.17,-1.21,0]],.015,4)}
if(i===6||i===7)for(let j=-2;j<=2;j++)for(let k=0;k<31;k++)g.color(['#486633','#718a37','#547034','#e5534e','#cec364','#7751a7'][k%6]).sphere([j*.061+.034*Math.sin(k),-.018*k+.027*j*j+.029*Math.cos(k*3+j),.085*Math.cos(k*j)],.035,4)
if(i===8)g.box([-.04,-.08,-.07],[.04,.08,.07])})}
