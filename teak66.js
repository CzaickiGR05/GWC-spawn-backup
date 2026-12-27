import './teakSignal'
import {build,material} from 'lib/mesh'
import {captain} from './teakSkipper'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',pointerEvents='none'
export const surfaces={lacquer:'cdn/texture-walnut.png.pbr.json',linen:'cdn/texture-canvas.png.pbr.json'}
export const shader=material(surfaces,{},0,{normalScale:.27,recolor:['lacquer','linen'],vertex:`
if(teak66(k)==2.){let d=c.at.z-13.7;c.at.x+=d*.14*sin(d*6.-camera.time*5.+c.at.y);}
let f=teakSignal(k);if(f>0.){c.at.x+=.21*f*f*sin(floor(c.at.y*13.)*34.+floor(camera.time*23.));}
`,fragment:`
let f=teakSignal(c.thing);
if(f>0.){
 let tick=floor(camera.time*32.);
 let row=fract(sin(floor(c.at.y*39.)*7.34+tick)*287.26);
 let grain=fract(sin(dot(floor(c.at*117.),vec3f(9.987,12.1,63.))+tick)*1174.);
 let pulse=.55+.45*sin(c.at.y*95.-camera.time*33.);
 let w=min(1.,f*2.4);
 s.emissive+=vec3f(.08,1.21,1.85)*w*(.23+row*row+pulse*.47+grain*.39);
 s.color=mix(s.color,s.color*vec3f(.03,.73,1.),w);
}
`})+`
fn keep(c:VertexOutput)->bool{
 let f=teakSignal(c.thing);if(f<=0.){return true;}
 let tick=floor(camera.time*32.);
 let row=fract(sin(floor(c.at.y*39.)*7.34+tick)*287.26);
 let grain=fract(sin(dot(floor(c.at*117.),vec3f(9.987,12.1,63.))+tick)*1174.);
 return row*.58+grain*.42>f*f;
}`
export function makeTeak(){let parts=[]
 function put(id,x=0,y=0,z=0,parent=66){let p=spawn({at:[parent,x,y,z],rotation:[0,0,0],teak66:id,teakSignal:0,passable:true});parts.push(p);return p}
 put(1);put(2);let body=put(3,1,2.4,9),head=put(4,0,1.55,0,body),arm=put(5,-.216,1.433,0,body),fore=put(6,-.317,0,0,arm),hand=put(7,0,.273,0,fore)
 let o={parts,head,arm,fore,hand};poseTeak(o,0,0);return o}
export function poseTeak(o,t,f=0){let {sin,cos}=Math,w=t*7+.6*sin(3*t),b=.5+.5*cos(t*1.85)
 o.head.rotation=[-.31-.19*sin(t*1.75),.43*sin(t*1.17),.07*cos(t*2.6)]
 o.arm.rotation=[.09,-.24+.09*sin(w),-.49-.28*b+.06*cos(w)]
 o.fore.rotation=[.21+.12*cos(w),0,.8+.24*b+.52*sin(w)]
 o.hand.rotation=[-.08+.14*sin(w),.31*sin(w-.8),.29*sin(w-.7)]
 if(o.last!==f){for(let p of o.parts)p.teakSignal=f;o.last=f}}
export function dropTeak(o){for(let i=o.parts.length-1;i>=0;i--)destroy(o.parts[i]);o.parts.length=0}
export function mesh(m,l,t){build(m,g=>{
 let id=t.teak66,{cos,sin,PI}=Math
 let paint=(c,r=.47,a=0,s=null)=>g.surface(s,s==='linen'?.21:1.5).color(c).roughness(r).metalness(a),wood=(c='#ab5125')=>paint(c,.27,0,'lacquer'),chrome=()=>paint('#d6e1eb',.19,.83),gold=()=>paint('#efb357',.24,.73),ivory=()=>paint('#fff8df',.31),glass=()=>paint('#173648',.105,.55),box=(x,y,z,a,b,c,r=.01)=>g.box([x-a,y-b,z-c],[x+a,y+b,z+c],r),rod=(a,b,r=.018,n=8)=>g.cylinder(a,b,r,r,n),both=f=>{for(let s of [-1,1]){g.save();g.scale(s,1,1);f(s);g.restore()}},ball=(p,r,n=16)=>g.sphere(p,r,n)
 if(id>=3)return captain(g,id,{paint,chrome,gold,box,rod,both,ball})
 if(id===2){ // streamed British ensign; all panels share the flutter displacement
 function cloth(u,v){return [.14*sin(9*u+v)*u,5.88-1.46*v-.62*u+.12*u*cos(u*8+v),13.7+u*2.76]}
 paint('#d62621',.76,0,'linen');g.parametric(cloth,32,14)
 for(let i=0;i<11;i++)for(let s of [-1,1]){
 let cross=i>4,vertical=i%2===0,r=i>8?.046:i>6?.093:i>4?.103:i>2?.023:.051
 paint(i===0?'#17264e':i===3||i===4||i>=9?'#cd2228':'#ffffff');g.parametric((u,v)=>{let a=(v*2-1)*r,b=i===0?v:cross?.5+a:Math.max(0,Math.min(1,(vertical?1-u:u)+a));let p=cloth((cross&&vertical?b:u)*.5,(cross&&vertical?u:b)*.5);p[0]+=.002*s*(1+i);return p},16,6)}
 return}
 // Loft waterlines from a fine entry through the full midsection into a tucked transom.
 let stations=[[-14,.035],[-13,.77],[-12,1.42],[-11,1.94],[-10,2.37],[-9,2.7],[-8,2.94],[-7,3.12],[-6,3.24],[-5,3.32],[-4,3.37],[-2,3.4],[0,3.4],[2,3.39],[4,3.36],[6,3.31],[8,3.24],[10,3.15],[12,3.03],[13,2.91],[13.65,2.68],[14,2.16]]
 function width(z){let j=1;while(j<stations.length-1&&z>stations[j][0])j++;let [a,b]=stations[j-1],[c,d]=stations[j];return b+(d-b)*(z-a)/(c-a)}
 let edge=(z)=>2.4+.55*(Math.max(0,-z-7)/7)**2
 function section(z,x,v){let [y,k,d]=v;return [x*k,y+(edge(z)-2.4)*Math.max(0,y/2.4),z+d*(z<0?1:-.32)*(Math.abs(z)/14)**3]}
 let profile=[[-1.83,.004,2.2],[-1.7,.34,2.1],[-1.42,.6,1.9],[-.94,.78,1.71],[-.32,.86,1.44],[.08,.877,1.25],[.23,.886,1.17],[1,.921,.77],[2.19,.991,.09],[2.29,.997,.045],[2.4,1,0]]
 both(()=>{
 for(let i=1;i<profile.length;i++){
 paint(i<=4?'#751e1e':i<=6?'#092f56':i===9?'#e6cf9f':'#fff9e9',.29)
 stations.forEach(([z,x],j)=>{let a=section(z,x,profile[i-1]),b=section(z,x,profile[i]);if(j){let [q,r]=stations[j-1];g.quad(a,b,section(q,r,profile[i]),section(q,r,profile[i-1]))}if(!j||j===stations.length-1)g.quad(a,b,[0,b[1],b[2]],[0,a[1],a[2]])})}
 wood('#6b321d');for(let i=1;i<stations.length;i++){let [a,b]=stations[i-1],[c,d]=stations[i];g.quad([0,2.387,a],[b,2.387,a],[d,2.387,c],[0,2.387,c]);g.quad([b,2.38,a],[d,2.38,c],[d,edge(c),c],[b,edge(a),a])}
 for(let i=0;i<22;i++){
 let x=.16*i+.003,X=x+.154
 wood(['#bc7042','#d58c59','#c37f4a','#d89053','#c7763f'][i%5]);for(let j=1;j<stations.length;j++){let [a,b]=stations[j-1],[c,d]=stations[j];if(Math.max(b,d)<=x)continue
 let marks=[a,c];for(let r of [x,X])if((r-b)*(r-d)<0)marks.push(a+(c-a)*(r-b)/(d-b));marks.sort((a,b)=>a-b)
 for(let k=1;k<marks.length;k++){let u=marks[k-1],v=marks[k];if(width((u+v)*.5)>x)g.quad([x,2.4,u],[Math.min(width(u),X),2.4,u],[Math.min(width(v),X),2.4,v],[x,2.4,v])}}}
 for(let [h,r] of [[.04,.106],[.44,.013],[.96,.023],[1,.034]]){if(h===.04||h===1)wood();else chrome();let line=stations.map(([z,x])=>[Math.max(0,x-.078),edge(z)+h,z]);line.push([0,2.4+h,14]);g.tube(line,r,8)}
 chrome();for(let z=-13;z<=13;z+=1.3){let x=width(z)-.078,y=edge(z);rod([x,y,z],[x,y+.99,z],.019);rod([x,y,z],[x,y+.135,z],.042)}
 for(let x of [0,1.37])rod([x,2.4,14],[x,3.4,14])
 for(let z of [-8,-6,-4,2,4,5.6,7.2,9,11.2,12.6]){let x=width(z)*.96;chrome();ball([x,1.77,z],[.081,.163,.19]);glass();ball([x+.043,1.77,z],[.049,.124,.145])}
 // cabin wall, recessed coloured glazing and varnished joinery
 for(let [y,z,Z,h,a] of [[2.4,-6,5,2.35,2.2],[4.75,-1,4,1.45,1.94]]){
 let mid=(z+Z)/2,len=(Z-z)/2
 wood();box(a/2,y+h*.5,mid,a/2,h*.5-.07,len,.066)
 wood('#79351b');box(a/2,y+.096,mid,a/2+.056,.087,len+.05,.026)
 ivory();box(a/2,y+h-.085,mid,a/2+.13,.085,len+.21,.059)
 wood('#c06731');box(a/2,y+h-.159,mid,a/2+.15,.035,len+.22,.023)
 let n=y<4?5:3,W=len/n-.15,H=h*.239
 for(let i=0;i<n;i++){let p=z+(2*i+1)*len/n
 wood('#de8441');box(a,y+h*.593,p,.062,H+.095,W+.09,.056);chrome();box(a+.053,y+h*.593,p,.031,H+.027,W+.029,.029);glass();box(a+.08,y+h*.593,p,.023,H,W,.02)
 if(i%2===0){gold();box(a+.11,y+h*.593,p,.014,H,.015)}
 }
 for(let [end,s] of [[z,-1],[Z,1]])for(let i of [.242,.72]){chrome();box(a*i,y+h*.6,end,.218*a,H,.042,.034);glass();box(a*i,y+h*.6,end+s*.043,.211*a,H-.037,.02,.016)}
 wood();rod([a+.085,y+h*.303,z],[a+.085,y+h*.303,Z],.039)
 }
 for(let [y,z,x,r] of [[3.09,-5.14,2.37,.42],[5.32,3.16,2.13,.37],[3.12,5.29,1.49,.41]]){g.save();g.translate(x,y,z);if(z<5)g.rotate(0,PI/2,0);ivory();g.torus([0,0,0],[0,0,1],r,.091,32);for(let i=0;i<4;i++){g.rotate(0,0,PI/2);gold();rod([-.029,r,0],[.029,r,0],.098,14)}g.restore()}
 // hooded deck ventilator, rail cleats, liferaft, stern benches
 chrome();rod([1.58,2.4,-8],[1.58,2.98,-8],.108);ball([1.58,3,-8],.2);paint('#791f19');rod([1.58,3,-8.12],[1.58,3,-8.16],.148,16)
 for(let z of [-11,-4,6,12]){let x=width(z)-.34;chrome();for(let d of [-.09,.09])rod([x,2.39,z+d],[x,2.55,z+d],.039);rod([x,2.55,z-.27],[x,2.55,z+.27],.042)}
 ivory();box(2.22,2.61,-7.62,.305,.222,.579,.14);for(let d of [-.32,.32]){paint('#786252');box(2.22,2.61,-7.62+d,.32,.235,.032,.03)}
 wood();box(2.5,2.586,9.44,.287,.19,1.83,.06);ivory();box(2.5,2.85,9.44,.306,.092,1.87,.079);box(2.8,3.02,9.44,.076,.261,1.87,.068)
 chrome();rod([.52,2.4,-13.1],[0,13.78,-7],.013);rod([3.22,2.4,-4],[0,12.65,-7],.013);rod([2,6.17,2],[0,13.82,-7],.011)
 })
 wood();box(0,2.68,-9.22,.88,.275,.727,.065);wood('#663022');box(0,2.95,-9.22,.925,.082,.763,.069)
 chrome();for(let x of [-.31,.31]){rod([x,2.4,-11.7],[x,2.82,-11.7],.129,18);rod([x,2.8,-11.7],[x,2.91,-11.7],.19,18)}
 gold();g.cylinder([0,2.38,-7],[0,14,-7],.142,.048,16);ball([0,14,-7],.098);rod([-1.64,10.7,-7],[1.64,10.7,-7],.051)
 ivory();rod([0,6.2,1],[0,7.34,1],.103);box(0,7.4,1,1,.077,.133,.045);rod([0,2.4,13.7],[0,6,13.7],.047)
 for(let y of [6,9.17,11.4,13.57]){ivory();rod([0,y,-7],[0,y+.182,-7],.16);chrome();rod([0,y+.17,-7],[0,y+.21,-7],.17)}
 })}
