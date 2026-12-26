import {build,material} from 'lib/mesh'
import {plans} from './parcels'
import {height,clearance} from './atlas007'
export {attributes} from 'lib/mesh'
export const schema={x:'i8',z:'i8'},local=true
export const surfaces={mewsSeal:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json',pavers007:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['mewsSeal','pavers007'],fragment:`
if(c.at.y>0. && c.color.a<.98){
 let a=abs(fract(c.at.xz/28.)-.5)*28.;let edge=max(a.x,a.y);
 let grid=abs(fract(c.at.xz/vec2f(1.2,.66))-.5);
 let joint=smoothstep(.463,.5,max(grid.x,grid.y));
 let entry=smoothstep(9.,11.6,a.x)*(1.-smoothstep(3.4,4.4,a.y));
 let curb=1.-smoothstep(.08,.135,abs(edge-11.48));
 s.color*=mix(1.-.25*joint,.34+.062*grained(c.at.xz*.5).r,max(entry,smoothstep(11.51,11.56,edge)));
 s.color+=vec3f(.087)*curb*(1.-entry);s.roughness=.68+.15*grained(c.at.xz*.45).g;
}`})
export function mesh(m,l,t){let {x:X,z:Z}=t.mews;build(m,g=>{
 for(let {x,z,lot,b,house,d} of plans(X,Z)){
 let p=(u,v,h=0)=>[x-112*X+u,height(x+u,z+v)+.103+h,z-112*Z+v]
 function rect(u,v,w,h,a=0){g.quad(p(u,v,a),p(u+w,v,a),p(u+w,v+h,a),p(u,v+h,a))}
 g.surface(lot?'mewsSeal':'pavers007',lot?5:3).color(lot?'#43484b':b===6?'#988f83':b===3?'#b4a691':b===4?'#c89770':'#a79e91').opacity(lot?1:.9)
 for(let i=-14;i<14;i+=3.5)for(let j=-14;j<14;j+=3.5){if(d<30&&clearance(x+i+1.75,z+j+1.75)<10)continue;rect(i,j,3.5,3.5)}
 g.surface(null).opacity(1)
 if(lot){
 for(let sign of [-1,1]){
 let a=sign*8.6;g.color('#e4dbbc');rect(a-1.15,-.073,2.3,.146,.032)
 for(let j of [-1,1])g.quad(p(a+.98*sign,0,.037),p(a+.54*sign,0,.037),p(a-.1*sign,j*.62,.037),p(a+.22*sign,j*.62,.037))
 }
 for(let sign of [-1,1]){
 let v=sign*6.25
 for(let k=-3;k<=4;k++){let a=(k-.5)*2.85;g.color('#e8dfbf');for(let j=-2;j<=1;j++)rect(a-.052,v+j*1.32,.104,1.32,.029)
 if(k===4)continue
 rect(a,v+2.57*sign,2.88,.105,.035)
 let [u,h,w]=p(a+1.425,v+sign*2.17);g.color('#aba99a').box([u-.81,h-.04,w-.09],[u+.81,h+.113,w+.09],.024)
 for(let q of [-1,1])g.color('#dbac48').box([u+q*.56-.1,h+.113,w-.09],[u+q*.56+.1,h+.12,w+.09])
 }
 let [u,h,w]=p(sign*10.8,sign*9.7);g.color('#56616a').cylinder([u,h-.2,w],[u,h+2.4,w],.042,.042,8);g.color('#1f507c').box([u-.31,h+1.94,w-.04],[u+.31,h+2.6,w+.04],.032)
 for(let [a,c,r,e] of [[-.13,2.06,.07,.42],[-.06,2.41,.17,.07],[.09,2.25,.07,.19],[-.06,2.22,.19,.07]])g.color('#f9f6e2').box([u+a,h+c,w-.05],[u+a+r,h+c+e,w+.05])
 }
 }else if(house&&d>31){g.color('#333539');rect(11.85,4,.57,1.1,.025);for(let j=0;j<8;j++){g.color('#6a6961');rect(11.88,4.04+j*.13,.5,.05,.04)}}
 }
},surfaces,{},l)}
