import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={part:'u8',sway:'f32'},local=true,pointerEvents='none'
// The flutter weights are in cutting-table coordinates. The edges of the roll
// move with the cloth beneath them; the free tips of the tie are independent.
export const shader=material({}, {},0,{
 vertex:`if(savile_part(k)<0.5){
 let p=v.at;let w=savile_sway(k); let skirt=1.-smoothstep(-.18,.1,p.y);
 let roll=smoothstep(.21,.52,p.y)*(1.-smoothstep(.54,.62,p.y))*smoothstep(.085,.14,-p.z);
 let tip=smoothstep(.013,.063,abs(p.x))*smoothstep(.545,.59,p.y)*smoothstep(.108,.128,-p.z);
 c.at=toWorld(p+vec3f(.005*w*skirt,.003*w*tip*sign(p.x)+.009*abs(w)*skirt,(.086+.21*abs(w))*p.z*skirt-.003*roll*w-.004*tip*w),k);
 }`,
 fragment:`let p=c.local;let eyeDir=normalize(camera.at-c.at);let edge=1.-clamp(abs(dot(eyeDir,s.normal)),0.,1.);
 let q=vec2f(p.x+.69*p.z,p.y-.23*p.z);
 let fiber=sin(3120.*q.x+1700.*q.y)*sin(3580.*q.y-1590.*q.x);
 let fine=1.-smoothstep(.0006,.0025,length(fwidth(q)));
 let wool=smoothstep(.46,.68,s.roughness);s.color*=1.+fiber*fine*.065*wool;
 s.roughness+=.039*fine*fiber;
 if(savile_part(c.thing)<.5){let front=smoothstep(.02,.1,-p.z);let a=abs(p.x);
 let shade=.82+.14*clamp(s.normal.y-.53*s.normal.x,-1.,1.);let neck=smoothstep(.638,.68,p.y);
 let rollShadow=exp(-pow(abs(a-.012-.44*(p.y-.16))/.008,2.))*smoothstep(.16,.32,p.y)*(1.-smoothstep(.46,.51,p.y));
 s.color*=mix(vec3f(shade-.23*rollShadow*front),vec3f(.65,.56,.5),neck);
 }
 s.emissive+=s.color*(.028+.08*wool*edge*edge)+vec3f(.016,.018,.022)*(1.-wool)*edge*edge;`
})
const {sin,cos,abs,max,min,PI,sqrt}=Math,T=2*PI
const ivory='#eee9dc',cotton='#faf9f6',silk='#f6f1e5',welt='#cabfaf'
// mm: station, half-span, fore depth, back depth, cutaway
const cut=[[-160,193,126,144,103],[-157,194,128,145,81],[-147,194,128,145,59],[-131,194,128,144,42],[-104,193,127,142,27],[-63,191,124,135,15],[-12,186,120,124,7],[52,176,117,114,2],[117,165,114,103,-2],[151,161,113,99,-5],[170,162,114,99,-3],[200,166,116,101,4],[237,172,120,106,11],[304,185,129,116,23],[356,198,135,123,34],[414,211,138,127,44],[467,218,134,126,54],[511,222,123,120,63],[550,224,109,112,71],[577,220,94,100,75],[591,205,81,92,77],[600,172,77,87,74],[609,127,72,80,66],[621,88,63,75,50],[633,65,53,66,34]]
function row(a,y){let i=1;while(i<a.length-1&&a[i][0]<y)i++;let b=a[i-1],c=a[i],t=max(0,min(1,(y-b[0])/(c[0]-b[0])));return b.map((x,j)=>x+(c[j]-x)*t)}
function front(x,y,h=0){let [,r,d]=row(cut,y);return [x,y,-d*max(.001,1-abs(x/r)**2.65)**(1/2.65)-h]}
function path(g,f,n,r,color){g.color(color).tube(Array.from({length:n+1},(_,i)=>f(i/n)),r,6)}
function shell(g,rows,n=32){g.parametric((u,v)=>{let [y,w,d,z=0]=rows[Math.round(v*(rows.length-1))];return [w*sin(u*T),y,z-d*cos(u*T)]},n,rows.length-1)}
function coat(g){
 g.smooth(1).color('#181921').roughness(.7);shell(g,[[-119,0,0],[-107,122,83],[-75,166,112],[-15,174,113],[53,164,109],[87,157,106],[89,0,0]])
 g.color('#121217').roughness(.29);shell(g,[[42,163,108],[44,168,111],[75,163,109],[78,157,105]])
 g.color('#918979').metalness(.85);g.box([-21,47,-114],[21,72,-109],2);g.color('#15161a').metalness(0).box([-15,50,-115],[16,69,-113],.8)
 g.color('#b97958').roughness(.55);shell(g,[[555,91,79],[607,72,69],[660,62,62],[688,61,62],[712,62,62],[743,63,60],[768,57,54],[793,43,39],[807,3,3]])
 g.color(cotton).roughness(.63);shell(g,[[555,82,85],[595,83,83],[624,80,76],[653,73,71],[656,61,61]])
 // Pleated bib, raised centre placket, nacre buttons.
 function bib(u,y,h){let x=u*(max(3,row(cut,y)[4])+11);return front(x,y,h-7)}
 g.parametric((u,v)=>bib(2*u-1,151+474*v,0),20,48)
 for(let i=-5;i<=5;i++){
 let x=11*i,y0=165+abs(x)*4.9,w=i?5.5:12;
 g.color(i?'#f2f2ee':cotton).parametric((u,v)=>front(x+w*(2*u-1),y0+(602-y0)*v,-6+(i?2.7*u:3)+.5*sin(v*30+i)),3,26)
 if(i)path(g,v=>front(x+w,y0+(602-y0)*v,-3),22,.7,cotton)
 }
 for(let y of [259,342,425,508]){let [,,z]=front(0,y,-3);g.roughness(.24).color('#d1c9bd').cylinder([0,y,z+1],[0,y,z-2],5.7,5.3,16);g.color('#fffdf6').sphere([0,y,z-2],[4.5,4.5,1.2],10)}
 for(let s of [-1,1]){
 // Split foreparts over one continuous back, with soft suppression at waist.
 function body(u,y){let [,r,a,b,o]=row(cut,y),ang=Math.asin(Math.sign(o)*abs(o/r)**1.325),t=ang+(PI-ang)*u,c=cos(t),x=s*r*max(0,abs(sin(t)))**(1/1.325)*Math.sign(sin(t));let z=-(c>0?a:-b)*abs(c)**(1/1.325);
 let fold=(sin(32*u+y*.008)+.52*sin(54*u-y*.011))*max(0,1-abs(y-155)/194)*2.4+1.8*cos(53*u)*max(0,1-(y+160)/192);
 return [x+fold*sin(t)*s,y,z-fold*c]}
 g.color(ivory).roughness(.76).parametric((u,v)=>body(u,cut[Math.round(v*(cut.length-1))][0]),36,cut.length-1)
 let rim=cut.map(([y])=>body(0,y));g.color(welt).tube(rim,2,7);g.color(ivory).tube(rim.map(([x,y,z])=>[x+1*s,y,z-1]),1.65,7)
 path(g,u=>body(u,-159),36,1.7,ivory);path(g,u=>body(.64,u*725-158),45,.96,'#d8d1c5')
 g.color(ivory).parametric((u,v)=>{let [x,y,z]=body(u,633);return [x*v,y,z*v]},32,1)
 // Front darts, twin jetted pockets and high breast welt
 path(g,v=>front(s*(90+9*sin(5*v)),63+296*v,1),20,.77,'#d8cfc1')
 function pocket(x,y,w,h,k){let p=(u,v)=>front(s*(x+w*u),y+k*u+h*v,3+2*sin(PI*v));g.color(ivory).roughness(.68).parametric(p,16,4);path(g,u=>p(u,0),16,1.45,'#bbafa0');path(g,u=>p(u,1),16,1.4,silk)}
 pocket(40,64,130,9,-12);if(s<0)pocket(84,399,96,17,10)
 // Peak, gorge and lapel roll, fitted over the chest instead of a planar flap.
 const lap=[[161,0,6],[190,2,20],[271,15,55],[382,34,101],[462,49,143],[515,58,170],[543,63,181],[554,66,181],[565,68,145],[576,70,107],[592,73,87]]
 function roll(u,y){let [,a,b]=row(lap,y);return front(s*(a+(b-a)*u),y,7+6*sin(PI*u)*min(1,(b-a)/36))}
 g.color(silk).roughness(.39).parametric((u,v)=>roll(u,161+431*v),10,64)
 for(let j of [0,1]){path(g,v=>roll(j,161+431*v),64,2.6,welt);path(g,v=>{let [x,y,z]=roll(j,161+431*v);return [x,y,z-1.75]},64,1.5,silk)}
 // Fold over collar and shirt points
 let collar=(u,v)=>{let x=(64+u*70)*(1-v)+(66+22*u)*v,y=(548+18*u)*(1-v)+(628-4*u)*v;return front(x*s,y,14+3*sin(PI*u))};g.color(ivory).parametric(collar,10,15);path(g,u=>collar(u,0),12,1.6,welt)
 let point=(u,v)=>[s*((6+66*u)*(1-v)+(60+6*u)*v),646-13*(1-u)-v*(96-9*u),-(81-40*u)*(1-v)-126*v-12*sin(v*PI)];g.color(cotton).roughness(.54).parametric(point,9,10);path(g,v=>point(0,v),10,1.7,cotton)
 // Separate pleated silk wings, slightly uneven hand tied ends
 for(let layer of [1,0]){
 g.roughness(.235).color(layer?'#0b0b10':'#111218');g.parametric((u,v)=>{let a=T*v,w=10+20*u+3*sin(PI*u),b=sin(a);return [s*(7+u*(57-layer*4)+b*3),599-u*(5+s*2)+b*w+5*layer,-125+layer*8-7*cos(a)-3*sin(b*6+u*2)*sin(PI*u)-4*u]},12,24)
 }
 }
 g.color('#111117').sphere([0,600,-131],[15,14,12],18)
 g.roughness(.7);path(g,u=>bodySeam(u),48,1,'#d3ccbc');function bodySeam(u){let y=-160+784*u;return [0,y,row(cut,y)[3]]}
 g.color('#b3a999').sphere([0,160,-120],[11,11,4],18);g.color(silk).roughness(.3).sphere([0,160,-124],[10,10,3],18)
 path(g,t=>front(-107-23*t,515+7*t,15),7,1.9,'#8c8076');path(g,t=>front(-107-23*t,513+7*t,15),7,1.1,ivory)
 // Carnation with curled and finely scalloped petal rims
 g.color('#49502b').roughness(.8).sphere([-116,529,-132],[13,21,10],12)
 for(let j=0;j<4;j++)for(let i=0;i<10-j*2;i++){
 let angle=T*i/(10-2*j)+1.7*j
 g.color(['#a61024','#ca1825','#d42d31','#8a091e','#bd0a16'][(3*i+j)%5]).roughness(.82).parametric((u,v)=>{
 let t=angle+(u-.5)*(.7+j*.28)*(.5+v),r=3+(32-j*8+2*sin(u*35+i)+3*cos(i*6.9))*v;
 return [-117+r*cos(t),545+r*sin(t),-134-6*j-v*(9+5*cos(u*14+i)+3*sin(26*u))-6*sin(PI*v)]},14,5)
 }
}
// Last sections through the quarter, vamp and almond toe
function oxford(g){
 const last=[[-228,0,-59],[-225,17,-43],[-218,32,-33],[-199,44,-26],[-172,51,-23],[-145,55,-20],[-119,54,-13],[-94,49,1],[-71,45,17],[-49,44,35],[-27,45,45],[0,46,43],[33,45,27],[56,41,21],[68,29,12],[74,16,0],[77,0,-32]]
 function upper(z,t,out=0){let [,r,h]=row(last,z),a=cos(t),d=sin(t);return [(r+out)*Math.sign(d)*abs(d)**(a<0?.18:.8),-62+(h+62)*(a>0?.31+.69*a**.8:.31*(1+a)**3),z]}
 g.color('#101117').roughness(.178).smooth(1).parametric((u,v)=>upper(last[Math.round(v*(last.length-1))][0],u*T),32,last.length-1)
 g.color('#191820').roughness(.42);g.parametric((u,v)=>{let [z,r]=last[Math.round(v*(last.length-1))],t=T*u,a=cos(t),f=max(0,min(1,(z+111)/86));return [r*1.04*(1-.06*a*a)*Math.sign(sin(t))*abs(sin(t))**.33,-72+9*f+14*Math.sign(a)*abs(a)**.36+max(0,-z-183)*.25,z]},20,last.length-1)
 g.color('#101114').box([-40,-88,-7],[40,-66,64],6)
 for(let s of [-1,1]){
 path(g,v=>upper(-161+v*6,s*v*1.77,1),16,1.2,'#292933')
 path(g,v=>upper(-127+159*v,s*(1.62-.68*sin(PI*v)),1),18,1.25,'#24232c')
 for(let i=0;i<5;i++){let z=-112+i*11;path(g,v=>{let [x,y,b]=upper(z+8*v,s*(v-.5)*.59,1);return [x,y+2,b]},7,1.45,'#20212a')}
 }
}
export function mesh(m,lod,o){let shoe=o.savile.part===1;build(m,g=>{g.scale(.001,.001,.001);if(shoe)oxford(g);else coat(g)})}
