import {patina} from './patina'
// A run of three narrow buildings on a common lot. Local +Z faces the street.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',lods=[278,132,52]
const shops=['CÀ PHÊ','TIỆM MAY','HỦ TIẾU','BÁNH MÌ','NHÀ SÁCH','PHỞ BÒ','HOA TƯƠI','KHÁCH SẠN','TRÀ SEN','BƯU ĐIỆN','MÌ QUẢNG','ĐÈN LỒNG','CHỢ BẾN THÀNH','CARVER   MEDIA   GROUP']
const signColors=['#922f29','#12524e','#1a3651','#be5b32','#7b3055','#245867']
const signs=shops.map((s,i)=>{let a=new OffscreenCanvas(512,104),c=a.getContext('2d');c.fillStyle=i===12?'#efe2c3':i===13?'#212228':signColors[i%6];c.fillRect(0,0,512,104);c.strokeStyle=c.fillStyle=i===12?'#883623':'#ffeed2';c.lineWidth=2;c.strokeRect(6,6,500,92);c.textAlign='center';c.font='bold 63px Arial';c.fillText(s,256,78,471);return a})
export const textures={hieu:{source:signs}}
export const surfaces={limecoat:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,textures,0,{fragment:patina(.078,.31),recolor:['limecoat']})+`
fn keep(c:VertexOutput)->bool{
 let k=c.thing;let d=distance(mainCamera.at.xz,vec2f(at_x(k),at_z(k)));
 if(d<1860.){return true;}
 return fract(52.982*fract(dot(floor(c.pixel.xy),vec2f(.06711,.005837))))>=smoothstep(1860.,2460.,d);
}`
export function sign(g,id,x,y,z,w,h){g.save().surface(null).color('#fff').texture('hieu',id).roughness(.42).emissive('#ffce8b',id===12?0:.11).quad([x-w/2,y,z,0,1],[x+w/2,y,z,1,1],[x+w/2,y+h,z,1,0],[x-w/2,y+h,z,0,0]);g.restore()}
const chalk='#eee5cb',glass='#273f48',jade='#236458',dark='#31343b',colors=['#fff2db','#e1c288','#b3cdc4','#f2e6c9','#ebdbc6','#d9a68b','#ebebdb','#faf0e2','#c5d2d5','#fff9ed']
export function rowPlan(i,j){let a=i*23+j*47+5,kind=(i+j*5)%9;let floors=2+((a*13+i*i+j*2)%4)+(i%7===1?1:0);if(i%5===0)floors=3;return {h:3.4*floors+.75,floors,kind,a}}
export function mesh(m,l,t){build(m,g=>{
 const i=t.saigon,close=l<2,low=l>=2,far=l>=3
 function b(c,x,y,z,w,h,d,r=0){g.color(c).surface(null).roughness(c===glass?.23:.78).emissive('#000',0).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],l===0?r:0)}
 function pane(c,x,y,z,w,h){g.color(c).surface(null).roughness(.28).quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z])}
 if(i===32){ // A second, white hotel on the low western shoulder of the skyline.
  b(chalk,0,-1,0,24,10,23);b('#e4dbcd',0,9,0,21,76,18);b(dark,0,85,0,20,3,17)
  for(let j=0;j<21;j++){let y=9.5+3.58*j;b('#48525a',0,y,0,21.24,2.48,18.24);b('#fff3db',0,y+2.32,0,22,.41,19)}
  for(let s of [-1,1]){for(let a of [-1,1])b(chalk,s*9.6,9,a*9,1.8,77,1.3);b(chalk,3,8,s*9,3.5,79,2);b(dark,3,9,s*10,2.2,75,.1);g.color(chalk).torus([3,84,s*10],[0,0,1],1.47,.36,16)}return
 }
 if(!far)b('#bbb1a0',0,-2,0,24,2.16,21)
 for(let j=0;j<3;j++){
  let {h,floors,kind,a}=rowPlan(i,j),wall=colors[(a+3*i)%10],awn=signColors[(a+i)%6],tile=kind===0||kind===4||kind===6
  g.save().translate((j-1)*7.6,0,0)
  g.color(wall).roughness(.8).surface(low?null:'limecoat',4).box([-3.8,-3,-9],[3.8,h,9],l===0?.047:0).surface(null)
  if(tile){for(let s of [-1,1]){g.save().translate(s*1.95,h+.65,0).rotate(0,0,-s*.35);b(kind===6?'#647073':'#a85139',0,0,0,4.3,.26,18.6);g.restore()}for(let s of [-1,1])g.color(wall).tri([-3.8,h,s*9],[0,h+1.48,s*9],[3.8,h,s*9])}
  else{b(chalk,0,h,0,7.79,.39,18.45);if(kind%2)b(wall,1,h,-2,4,2.34,6)
   if(!low){for(let s of [-1,1])b(wall,3.7*s,h,0,.16,.81,18);g.color('#79848b').cylinder([-1.6,h,5],[-1.6,h+1.82,5],.89,.89,12);g.color('#434f54').cylinder([-1.6,h+1.82,5],[-1.6,h+1.96,5],.95,.95,12)}
  }
  for(let s of [-1,1]){g.save().rotate(0,s===1?0:Math.PI,0)
   for(let f=0;f<floors;f++){
    let y=f?f*3.4+.89:.15
    if(far){pane('#69716d',0,y+.36,9.02,4.65,1.7);continue}
    if(!f){b(glass,0,y,9,6.64,3.32,.24);if(close)for(let x of [-2.9,-1,1,2.9])b('#978468',x,y,9.16,.11,3.15,.16);continue}
    for(let x of [-1.68,1.68]){pane(glass,x,y+.24,9.02,1.83,2.29);
     if(close){for(let k of [-1,1])b(kind%3?jade:awn,x+k*1.1,y+.24,9.09,.39,2.29,.15);b(chalk,x,y+.15,9.14,2.7,.17,.34);b('#c2c6b5',x,y+.24,9.07,.075,2.29,.07);b(chalk,x,y+2.58,9.09,2.7,.18,.31)}}
    if(s===1&&(kind%2||f===1)){b(chalk,0,y,9.48,7.6,.18,1.3);b(kind%3?wall:jade,0,y+.21,10,7.34,.69,.17);b(chalk,0,y+.9,10,7.6,.1,.24)
     if(l===0){for(let k=-8;k<=8;k++)b(dark,k*.41,y+.32,10.1,.046,.59,.045);g.color('#a24c30').cylinder([2.6,y+.18,9.61],[2.6,y+.67,9.61],.21,.34,8);g.color(jade).sphere([2.6,y+.97,9.61],[.54,.56,.52],8)}}
   }
   if(s===1&&!far){g.save().translate(0,3.31,9.81).rotate(.22,0,0);b(awn,0,0,0,7.21,.14,2.1);if(close)for(let k=-4;k<=4;k++)b(chalk,k*.78,.14,0,.34,.025,2.1);g.restore();b(awn,0,2.86,10.86,7.18,.32,.07);sign(g,(i*5+j*7)%12,0,3.26,9.23,6.71,.94)
    if(close&&kind%2){b(dark,-3.33,4.7,10,.38,3.84,1.62);g.save().translate(-3.33,4.7,10.84).rotate(0,0,Math.PI/2);sign(g,(i*5+j*7)%12,1.92,-.24,0,3.84,.48);g.restore();g.color('#f56445').emissive(kind%3?'#f54542':'#25d7e1',1.24).box([-3.54,4.72,10.86],[-3.46,8.54,10.94]).emissive('#000',0)}
   }
   g.restore()
  }
  if(j!==1&&!far){g.save().rotate(0,(j-1)*Math.PI/2,0);for(let f=1;f<floors;f++)for(let x of [-6.4,-3.2,0,3.2,6.4])pane('#516166',x,f*3.4+1.24,3.82,1.46,1.88);if(close){b('#bba784',-7,.16,3.93,.13,h,.14);for(let f=1;f<floors;f++)b('#e0daca',4.4,f*3.4+1.48,4,.94,.63,.53)}g.restore()}
  g.restore()
 }
},surfaces,textures,l)}
