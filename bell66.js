import {build,material} from 'lib/mesh'
import {shell} from './bellDome'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none'
const ink=new OffscreenCanvas(1024,1024),ctx=ink.getContext('2d')
ctx.textAlign='center';ctx.textBaseline='middle'
function label(txt,y,color,font,w=965){ctx.font='900 '+font+'px sans-serif';ctx.fillStyle=color;ctx.fillText(txt,512,y,w)}
ctx.fillStyle='#cb6253';ctx.fillRect(0,0,1024,256)
label('OCEANIC REPELLENT',71,'#302328',114);label('B A T   S P R A Y S',186,'#302328',90)
ctx.fillStyle='#15152a';ctx.fillRect(0,256,1024,640)
;['BARRACUDA','WHALE','MANTA-RAY','SHARK'].forEach((t,i)=>{label(t,303+i*160,'#ff5428',109);label('R E P E L L E N T',378+i*160,'#ff6531',56)})
ctx.fillStyle='#b62130';ctx.fillRect(0,896,1024,128);label('N3079G',960,'#121323',120)
export const textures={bellPrint:{source:ink}},shader=material({},textures,0)
const P=Math.PI,S=Math.sin,C=Math.cos,red='#cf1e33',edge='#ff3741',black='#101121',iron='#394459',alloy='#b6cbd5',bone='#ffefd6',gold='#ffcb21',sides=[-1,1]
function draw(g,id){
 const mat=(c,r=.29,m=.39)=>g.color(c).roughness(r).metalness(m),box=(c,x,y,z,w,h,d,b=.004)=>{mat(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)},rod=(c,a,b,r,s=r,n=9)=>{mat(c);g.cylinder(a,b,r,s,n)},tube=(c,path,r)=>{mat(c);g.tube(path,r,8)},at=(x,y,z,f,a=0,b=0,c=0)=>{g.save();g.translate(x,y,z);g.rotate(a,b,c);f();g.restore()},seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),print=(v,h)=>{mat('#ffffff',.31,.15);g.texture('bellPrint');return (u,t)=>[u,(v+t*h)/1024]}
 function can(i){
 mat('#15152a',.22,.55);g.lathe([[0,-.149],[.038,-.149],[.044,-.143],[.044,.092],[.039,.099],[.037,.108],[.03,.116],[.022,.12],[0,.12]],32)
 for(let y of [-.142,.092])g.torus([0,y,0],[0,1,0],.044,.0027,32)
 let uv=print(257+i*160,158);g.parametric((u,v)=>[.0446*S((v-.5)*2),-.025+.221*(u-.5),.0446*C((v-.5)*2),...uv(u,v)],1,22);g.texture(null)
 rod(gold,[0,.114,0],[0,.15,0],.022,.02,24)
 for(let j=0;j<18;j++)at(0,0,0,()=>box('#ffe245',0,.132,.021,.002,.028,.002,0),0,j*P/9)
 rod(black,[0,.134,.021],[0,.134,.023],.004)
 }
 if(id===4){at(0,0,0,()=>can(3),0,P);return}
 if(id===5){can(3);return}
 if(id===3){for(let s of sides){let x=.26*s;rod('#c7a662',[x,0,0],[x,-.325,0],.016);rod('#7b4021',[x,-.226,0],[x,-.292,0],.028);for(let y of [-.226,-.288])rod(gold,[x,y,0],[x,y-.008,0],.029)}rod('#f8c270',[-.3,-.26,0],[.3,-.26,0],.024);return}
 if(id){let tail=id===2,r=tail?.86:5.65,w=tail?.103:.34
 rod(iron,[0,-.1,0],[0,.1,0],w*.53);rod(alloy,[0,.09,0],[0,.125,0],w*.33)
 for(let s of sides)at(0,0,0,()=>{
 rod(alloy,[0,0,0],[r*.17,0,0],w*.24,w*.12);box(iron,r*.123,0,0,r*.085,w*.34,w*.6)
 for(let [lo,hi,c] of [[.15,.929,tail?red:black],[.929,.946,bone],[.946,.975,red],[.975,1,gold]])box(c,r*(lo+hi)/2,0,0,r*(hi-lo),w*.13,w,w*.04)
 if(!tail){rod(iron,[0,.055,0],[0,.055,1.12],.023);box(black,0,.055,1.08,.08,.085,.29)}
 },0,s<0?P:0);return}
 // Bubble lower shell; angular stations for the five scallops and the swept ears.
 const rim=[[0,.03],[.12,.017],[.24,-.05],[.32,-.12],[.39,.139],[.447,-.29],[.55,-.39],[.66,-.408],[.8,-.32],[.9,-.215],[1,-.41],[1.21,-.48],[1.36,-.37],[1.45,-.18],[1.58,-.445],[1.81,-.46],[1.94,-.22],[2.18,.08],[2.55,.27],[P,.31]]
 for(let s of sides){let lip=[]
 for(let j=1;j<rim.length;j++){
 let [a,b]=rim[j-1],[e,f]=rim[j],p=(u,v)=>shell(s*(a+(e-a)*u),-P/2+(P/2+b+(f-b)*u)*v,1.005)
 mat(a>=1.36?red:black,.185,.42);g.parametric(p,5,14);lip.push(...seq(4,u=>p(u,1)).slice(0,-1))}
 tube(edge,lip,.013);tube(bone,seq(35,u=>shell(s*2.08,-.115+1.685*u)),.021)
 tube(alloy,seq(26,u=>shell(s*.004,-.01+1.57*u)),.006)
 let door=seq(32,u=>{let a=1.05+u*1.06;return shell(s*a,Math.acos(.81/(1.08*S(a))))});tube(bone,door,.018)
 let x=s*1.04
 tube(alloy,[[x,.044,2.49],[x,.044,-1.18],[x,.064,-1.34],[x,.134,-1.49],[x,.3,-1.68]],.043)
 for(let z of [-.87,1.53]){rod(alloy,[x,.045,z],[x,.67,z],.036);tube(alloy,[[x,.65,z],[x*.94,.71,z],[0,.71,z]],.04);rod(iron,[x,.044,z],[x,.044,z+.15],.046)}
 tube(alloy,[[x,.36,-1.08],[x,.36,.41],[.74*s,.57,.49]],.022);box(iron,x,.365,-.41,.19,.023,1.15)
 // seats, pedals, control stick
 x=s*.4
 box(iron,x,.768,-.32,.54,.16,.55,.045);box('#282337',x,.855,-.36,.557,.117,.543,.05)
 at(x,1.18,-.148,()=>{box('#302b40',0,0,0,.54,.72,.122,.058);for(let j=-3;j<=3;j++)box('#443849',j*.065,0,-.061,.063,.615,.019,.008)},.112)
 for(let d of sides){let p=x+.126*d;rod(alloy,[p,.684,-1.04],[p,.805,-1.14],.014);box(iron,p,.779,-1.137,.164,.06,.051);for(let j=-2;j<=2;j++)box(black,p+j*.026,.78,-1.107,.014,.052,.01)}
 tube(alloy,[[x,.7,-.778],[x,1.066,-.79],[x,1.196,-.734]],.019);rod(black,[x,1.112,-.776],[x,1.266,-.713],.03);rod(edge,[x,1.253,-.72],[x,1.269,-.711],.018)
 // auxiliary tank with enamel badge
 at(.696*s,1.97,.935,()=>{
 mat(red,.214,.29);g.lathe([[0,-.73],[.16,-.684],[.235,-.618],[.286,-.47],[.286,.47],[.24,.61],[.155,.689],[0,.73]],32)
 for(let y of [-.437,.437])g.torus([0,y,0],[0,1,0],.285,.007,32)
 },P/2)
 at(.98*s,1.97,.935,()=>{
 mat(gold);g.sphere([0,0,0],[.245,.134,.035],28)
 mat(black);let outline=[[0,.047],[.024,.071],[.033,.045],[.081,.043],[.102,.089],[.161,.062],[.21,.019],[.215,-.016],[.17,-.009],[.128,-.052],[.09,-.029],[.045,-.044],[0,-.094]];g.translate(0,0,.034);g.extrude(outline.concat(outline.slice(1,-1).reverse().map(([a,b])=>[-a,b])),.006)
 },0,s*P/2)
 // ribbed, cambered bat wings
 let wing=(u,v)=>{let h=u*4,t=h-Math.floor(h),k=1-u;return [s*(.54+u*3.06),.92+.47*u+.11*S(v*P)*k,.038+.77*u*u+v*(k*2.73-.425*Math.sqrt(k)*S(t*P))]}
 mat('#121323',.305,.23);g.parametric(wing,72,7);tube(red,seq(32,u=>wing(u,0)),.024);tube(edge,seq(80,u=>wing(u,1)),.011)
 for(let i=0;i<4;i++){tube(iron,seq(9,v=>wing(i/4,v)),.012);if(i<3)rod(iron,[s*.413,.66,1.44],wing((i+1)/4,.67),.018)}
 at(s*.982,1.069,-.11,()=>{let uv=print(896,128);g.parametric((u,v)=>[(u-.5)*.314,(.5-v)*.076,0,...uv(u,v)],1,1)},0,s*P/2)
 }
 box(black,0,.616,-.12,1.57,.131,1.942,.054);box(black,0,.69,-1.043,1.317,.088,.33)
 box(iron,0,1.427,.156,1.46,1.436,.159,.077)
 rod(iron,[0,.747,-1.12],[0,1.204,-1.3],.117)
 box(black,-.18,1.262,-1.332,.711,.421,.241,.064)
 for(let i=0;i<10;i++){let x=-.45+(i%5)*.134,y=i<5?1.336:1.197
 rod(alloy,[x,y,-1.22],[x,y,-1.195],.061,.061,24);rod(black,[x,y,-1.195],[x,y,-1.19],.055,.055,24)
 for(let j=0;j<11;j++)at(x,y,-1.188,()=>box(bone,0,.045,0,.004,.009,.003,0),0,0,j*.48-2.4)
 rod(edge,[x,y,-1.186],[x+.042*S(i*5),y+.042*C(i*5),-1.186],.004,.002)}
 // sprays; removable right can
 at(.401,1.29,-1.255,()=>{
 box(iron,0,0,-.067,.465,.475,.061,.025);box(alloy,0,0,-.032,.437,.446,.017);box(black,0,.148,-.014,.411,.124,.008)
 let uv=print(1,254);g.parametric((u,v)=>[(u-.5)*.409,.207-v*.118,-.008,...uv(u,v)],1,1);g.texture(null)
 box(iron,0,-.214,.023,.44,.022,.115)
 for(let j=0;j<4;j++)at((j-1.5)*.103,-.055,.024,()=>{if(j!==3)can(j);tube(alloy,seq(22,u=>[.047*S(u*4.05-2.025),-.124,.047*C(u*4.05-2.025)]),.006)})
 })
 // power plant, cooler and spotlight
 rod(black,[0,.56,-1.134],[0,.373,-1.271],.097,.109);rod(alloy,[0,.386,-1.26],[0,.355,-1.293],.113);rod(bone,[0,.352,-1.297],[0,.344,-1.305],.094)
 box(iron,0,1.114,.88,.699,.826,1.282,.086);rod(alloy,[0,1.039,.679],[0,2.735,.679],.075)
 for(let j=0;j<8;j++)rod(j%2?iron:alloy,[0,1.42+j*.102,.679],[0,1.492+j*.102,.679],.332-.026*j,.315-.026*j)
 for(let s of sides){for(let j=0;j<3;j++){let z=.526+j*.378;for(let i=0;i<7;i++)rod(i%2?iron:alloy,[s*(.3+i*.054),1.352,z],[s*(.35+i*.054),1.352,z],.152,.152,12);tube(black,[[s*.656,1.352,z],[s*.69,1.179,z],[s*.47,.89,z]],.036)}tube(iron,[[s*.43,.91,.515],[s*.45,.828,1.22],[s*.42,.82,1.801]],.066)}
 // triangulated open boom
 let ring=u=>{let z=1+u*6.44,h=.97+u*.697,r=.53-u*.472;return [[0,h+r,z],[r,h-r*.59,z],[-r,h-r*.59,z]]}
 for(let i=0;i<13;i++){let a=ring(i/13),b=ring((i+1)/13);for(let j=0;j<3;j++){rod(red,a[j],b[j],.018);rod(red,a[j],a[(j+1)%3],.01);rod(red,a[j],b[(j+1)%3],.012)}}
 rod(iron,[0,1.58,1],[0,1.753,7.435],.022);rod(red,[-.15,1.671,7.44],[.282,1.671,7.44],.067)
 tube(red,[[0,1.6,7.41],[0,.93,7.91],[0,.67,7.934],[0,.522,7.821],[0,.473,7.49],[0,.67,7.211],[0,1.46,6.877]],.021)
 for(let s of sides){let tail=(u,v)=>[s*(.104+u*.92),1.531+u*.07,6.25+v*((1-u)*.876-.128*S(3*u*P)*Math.sqrt(1-u))];mat(black);g.parametric(tail,30,1);tube(red,seq(31,u=>tail(u,1)),.011)}
 for(let s of sides)rod(iron,[s*.26,.63,.65],[s*.26,.008,.65],.023)
}
export function mesh(m,l,t){build(m,g=>draw(g,t.bell66))}
function part(id,parent=66,x=0,y=0,z=0){return spawn({at:[parent,x,y,z],rotation:[0,0,0],passable:true,bell66:id})}
export function makeCan(){return part(4)}
export function makeBell(){let root=part(0);return {root,glass:spawn({at:[root,0,0,0],bellDome:true,passable:true}),main:part(1,root,0,2.71,.679),tail:part(2,root,.277,1.671,7.44),can:part(5,root,.5555,1.235,-1.231),rope:[]}}
export function poseBell(o,x,y,z,yaw,pitch,roll,len,t,taken){
 let {root,main,tail,rope}=o;root.at=[66,x,y,z];root.rotation=[pitch,yaw,roll];main.rotation.y=t*34;tail.rotation=[0,t*79,1.570796]
 if(taken&&o.can){destroy(o.can);o.can=null}else if(!taken&&!o.can)o.can=part(5,root,.5555,1.235,-1.231)
 let n=Math.ceil(Math.max(0,len)/.325)
 while(rope.length>n)destroy(rope.pop())
 if(rope.length&&rope.length<n)rope[rope.length-1].size=[1,1,1]
 while(rope.length<n)rope.push(part(3,root,0,-rope.length*.325,.65))
 if(n){rope[n-1].size=[1,Math.max(.012,len/.325-n+1),1]}
}
export function dropBell(o){for(let t of [...o.rope,o.can,o.tail,o.main,o.glass,o.root])if(t)destroy(t)}
