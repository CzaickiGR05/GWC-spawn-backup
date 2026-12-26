import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema={cut:'u8',part:'u8',sway:'f32'},local=true,pointerEvents='none'
// The flutter weights are in cutting-table coordinates. The edges of the roll
// move with the cloth beneath them; the free tips of the tie are independent.
export const shader=material({}, {},0,{
 vertex:`if(savile_part(k)<0.5){
 let p=v.at;let w=savile_sway(k); let skirt=1.-smoothstep(-.18,.1,p.y);
 let roll=smoothstep(.21,.52,p.y)*(1.-smoothstep(.54,.62,p.y))*smoothstep(.085,.14,-p.z);
 let tip=smoothstep(.013,.063,abs(p.x))*smoothstep(.545,.59,p.y)*smoothstep(.108,.128,-p.z);
 var wind=vec3f(0.);if(savile_cut(k)==11.&&abs(p.x)>.055){let flutter=(1.-smoothstep(-.13,.48,p.y))*smoothstep(.01,.11,-p.z);wind=vec3f(sign(p.x)*.024,-.007,-.041)*flutter*(w+.35*sin(camera.time*6.+p.x*17.+p.y*9.));}
 if(savile_cut(k)==25.){let hem=1.-smoothstep(-.41,.02,p.y);wind+=hem*vec3f(.039*w,.013*sin(camera.time*4.+17.*p.x),.16*abs(w)*sign(p.z)+.026*sin(p.x*27.+camera.time*6.));}
 c.at=toWorld(p+wind+vec3f(.005*w*skirt,.003*w*tip*sign(p.x)+.009*abs(w)*skirt,(.086+.21*abs(w))*p.z*skirt-.003*roll*w-.004*tip*w-select(0.,.018*abs(w)*(1.-smoothstep(.2,.59,p.y)),savile_cut(k)==24.&&abs(p.x)<.05&&p.z<-.115&&p.y>.2)),k);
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
 let k=i32(savile_cut(c.thing));
 if(k>=25){let st=vec2f(p.x+.7*p.z,p.y);let mask=1.-smoothstep(.001,.006,length(fwidth(st)));
 if(k==38&&p.y<.628&&s.roughness>.67&&savile_part(c.thing)==0.){let a=abs(fract(st*8.)-.5);s.color=select(select(vec3f(.91,.48,.038),vec3f(.65,.03,.012),min(a.x,a.y)<.123),vec3f(.009,.126,.073),max(a.x,a.y)>.447);}
 if(k==37&&s.roughness>.9){s.color*=1.+edge*.48+fiber*.12*fine;}if(k==35&&savile_part(c.thing)==0.&&abs(p.y-.39)<.012){s.color=vec3f(.93);}if(k==35){s.color*=1.+.1*sin(1100.*st.x)*mask;}
 if(k==25&&s.roughness>.79){let a=fract(st*24.)-.5;let b=fract(st*24.+.5)-.5;s.color*=1.+.64*mask*(1.-smoothstep(.018,.051,min(abs(length(a)-.34),abs(length(b)-.33))));}
 if(k==32&&s.color.r>.26){s.color*=mix(vec3f(.49,.65,.84),vec3f(1.2),.5+.5*sin(p.x*860.)*mask);}
 if(k==26&&s.roughness<.3){s.color*=1.+.31*mask*sin(st.x*410.)*sin(st.y*413.);}
 if(k==30||k==34){s.color*=vec3f(.86,.75,.72);}if(k==27){s.color*=1.+.15*edge+.09*fine*sin(1850.*st.x+1360.*st.y);}
 if(k==30){s.color*=1.-.11*mask*max(step(.88,fract(st.x*170.)),step(.88,fract(st.y*170.)));}
 if(savile_part(c.thing)==1.&&(k==26||k==28)){s.color*=vec3f(5.,2.,1.);}}
 
 if(k>1&&savile_part(c.thing)==0.){
 let q2=vec2f(p.x+p.z*.86,p.y);let rnd=hash(u32(i32(floor(q2.x*653.))),u32(i32(floor(q2.y*653.)))).x-.5;
 let yarn=sin(q2.y*1710.)*sin(q2.x*1580.+4.*sin(q2.y*180.));
 let tweed=sin(1230.*q2.y+abs(fract(q2.x*80.)-.5)*11.);
 let grain=select(.12*yarn+.14*rnd,select(.27*rnd+.19*tweed,.52*rnd+.16*yarn,k==2),k==2||k==4);
 s.color*=1.+grain*(1.-smoothstep(.001,.004,length(fwidth(q2))));
 if(k==13&&s.roughness>.65){let cell=fract(q2*13.)-.5;let ink=cos(atan2(cell.y,cell.x)*6.)*.058+.177-length(cell);s.color=mix(vec3f(.82,.84,.92),vec3f(.043,.065,.137),max(smoothstep(-.02,.01,ink),step(.92,cos((q2.x+q2.y)*151.))));}
 if(k==11&&s.roughness>.68&&p.y<.626){let ging=step(vec2f(.5),fract(q2*66.));s.color=mix(vec3f(.93,.86,.79),vec3f(.72,.13,.19),.5*(ging.x+ging.y))*(.86+.12*s.normal.y+grain*.44);}
 }
 if(savile_part(c.thing)==1.&&(k==4||k==3)){s.color*=vec3f(4.,2.3,1.3);}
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
export function mesh(m,lod,o){let shoe=o.savile.part===1;build(m,g=>{g.scale(.001,.001,.001);let k=o.savile.cut;if(k>=35)return late(g,k,o.savile.part);if(k>=25)return resort(g,k,o.savile.part);if(k>1){if(shoe&&k===24)oxford(g);else if(shoe)foot(g,k);else if(o.savile.part===2)hat(g,k);else tailor(g,k)}else if(shoe)oxford(g);else coat(g)})}
function foot(g,k){if(k===12){g.color('#d7300e').roughness(.38);shell(g,[[-82,58,110,-51],[-46,59,137,-62],[40,55,56],[109,53,51]]);g.box([-64,-87,-285],[64,-67,65],9);return}
 if(k===13||k===14){g.color('#9b784d').box([-55,-88,-217],[55,-63,61],8);g.color(k===13?'#b67651':'#fffdf9').sphere([0,-32,-72],[51,41,135],24);g.color('#171824').tube([[-48,-51,-84],[0,13,-127],[48,-51,-84]],9,12);return}
 if(k===15||k===16){g.color(k===15?'#64412c':'#15171c');shell(g,[[-40,56,63],[107,53,52]]);oxford(g);return}if(![2,6,8,10,11].includes(k)){oxford(g);return}
 let boot=k===8;g.color(boot?'#14151c':k===10?'#39281d':'#c69f76').roughness(boot?.23:.54).save().translate(0,0,-73).scale(1,1,2.49);shell(g,[[-79,0,0],[-77,56,57],[-52,57,60],[-24,52,57],[-8,45,42,10],[6,35,30,18],[13,0,0,19]]);g.color(boot?'#24242b':'#eee3cc');shell(g,[[-88,0,0],[-87,56,59],[-68,59,61],[-64,54,57]]);g.restore();if(boot){g.color('#14151c');shell(g,[[-45,57,62],[40,59,58],[143,71,74],[147,73,76],[154,72,74],[155,0,0]])}else g.color('#eee2cb').tube([[-43,-18,-121],[0,-2,-121],[43,-18,-121]],5,10)}
function hat(g,k){if(k===15)return nellie(g);g.smooth(1);let navy='#172337',black='#101017'
 if(k===11){for(let s of [-1,1]){g.save().translate(39*s,-3,-107).rotate(0,-s*.23,0);g.color(black).roughness(.16).box([-34,-22,-4],[34,22,4],7);g.color('#302f2d').roughness(.08).box([-29,-18,-5],[29,17,2],6);g.restore();g.color(black).tube([[s*69,10,-104],[s*80,12,-67],[s*84,9,16],[s*81,-12,34]],4,10)}g.box([-14,4,-114],[14,13,-108],2);return}
 if(k===8){let sand='#d1c1a4';g.color(sand).roughness(.42);shell(g,[[48,137,167],[115,128,153],[141,111,128],[155,68,85],[156,0,0]],48);shell(g,[[-238,191,157],[-196,168,164],[-155,135,157],[-116,133,171]],48)
 g.parametric((u,v)=>{let a=.78+u*(T-1.56),r=146+4*sin(a*12+v*3);return [r*sin(a),-120+172*v,-201*cos(a)]},64,14)
 for(let s of [-1,1])g.color(sand).box([s*110-18,-117,-151],[s*110+18,51,-105],6)
 for(let [x,y,w,h] of [[0,54,104,7],[0,-118,104,8],[-98,-32,6,85],[98,-32,6,85]])g.color('#554e40').box([x-w,y-h,-155],[x+w,y+h,-144],3);return}
 let golf=k===3;g.color(golf?'#413737':navy).roughness(.84);shell(g,golf?[[41,88,110],[86,94,112],[149,83,100],[155,71,85],[137,47,65],[136,0,0]]:[[43,91,108],[79,102,122],[117,131,153,-16],[136,117,137,-22],[143,0,0]],56)
 g.color(golf?'#443938':black).roughness(golf?.74:.19).parametric((u,v)=>{let a=(u-.5)*(golf?T:2.65);return [(84+v*(golf?54:29))*sin(a),53+v*(golf?8-18*cos(a):-31*cos(a)),-(103+v*58)*cos(a)]},64,8)
 g.color(golf?'#241e23':'#111422');shell(g,[[49,96,116],[88,97,118]])
 for(let y of golf?[58,67,76]:[55]){g.color(golf?'#876e61':'#ccccbe');shell(g,[[y,98,119],[y+3,98,119]])}
 if(!golf){g.color('#f6f3e3').metalness(.55).torus([0,108,-168],[0,0,1],5,2,16);for(let s of [-1,1])g.tube([[0,106,-169],[0,80,-169],[s*13,86,-169],[s*16,94,-169]],2,8);g.box([-10,97,-171],[10,100,-167])}}
function tailor(g,k){let col=k===24?'#59697d':['','','#89b8eb','#511e39','#60513e','#191b29','#b2d3ef','#482e26','#d4c5a7','#202433','#202e48','#ed9a99','#e3340e','#eef0ff','#12131c','#ece1cf','#6d7585','#757882','#d6cbb6'][k],pants=k===24?col:['','','#89b8eb','#30303a',col,'#161929','#aabbd2',col,col,col,'#191c29','#ee807a',col,col,'#8b8993','#c9b494','#22232b',col,col][k],shirt=k===18?'#99b6ef':k===9?'#cee2fa':'#fffefb',open=k===11,casual=[2,3,6,11].includes(k),suit=[24,4,5,9,17,18].includes(k),short=[2,6,11,15].includes(k),low=[12,14,15,16].includes(k)?75:casual&&!open?69:k===10?-204:-126
 g.smooth(1).color(pants).roughness(.66);shell(g,[[-111,0,0],[-101,150,107],[-62,176,118],[71,170,117],[94,165,111],[95,0,0]])
 g.color(k===6?'#433730':pants);shell(g,[[58,175,120],[85,174,120],[89,167,114]])
 if(casual)g.color(k===11?'#ffa8a0':'#b3ab92').box([-23,61,-125],[23,83,-118],3)
 g.color('#b97958').roughness(.54);shell(g,[[544,96,79],[608,74,69],[660,63,62],[775,57,54],[805,0,0]])
 function gap(y){return [12,16].includes(k)?0:open?74+9*sin(y*.013):suit?max(0,(y-180)*.18):k===8||k===7?0:max(0,(y-(k===3?394:455))*.39)}
 if(k!==7&&k!==8&&k!==12&&k!==16){g.color(short?'#af7052':shirt).roughness(.59).parametric((u,v)=>{let y=85+531*v,x=(u-.5)*191;return front(x,y,-5+(open?6*sin(x*.036)**2*sin(v*PI):0))},32,48)
 if(short)for(let i=1;i<290;i++){let y=320+i*.93,x=sin(i*237)*min(51,(y-300)*.2),z=front(x,y,-2)[2];g.color('#583628').tube([[x,y,z],[x+3,y+3,z-2],[x+2,y+6,z]],.45,4)}
 g.color(short?'#ae7054':shirt);shell(g,[[550,79,85],[611,80,79],[646,68,68],[649,61,61]])}
 for(let s of [-1,1]){
 function piece(u,y){let [,w,d,b]=row(cut,y),a=Math.asin(min(.99,gap(y)/w)**1.325)+u*(PI-Math.asin(min(.99,gap(y)/w)**1.325)),c=cos(a),f=(k===8?9:casual?3:1.6)*sin(a*16+y*.018)*sin(PI*(y-low)/(623-low));return [s*(w+f)*max(0,sin(a))**.755,y,-(c>0?d:b)*Math.sign(c)*abs(c)**.755-f*c]}
 g.color(col).roughness(k===7?.46:k===8?.42:k===3?.94:.78).parametric((u,v)=>piece(u,low+(623-low)*v),44,60);path(g,u=>piece(u,low),40,2,col);path(g,v=>piece(0,low+(623-low)*v),48,2,col)
 g.color(col).parametric((u,v)=>{let [x,y,z]=piece(u,623);return [x*v,y,z*v]},36,2)
 if([8,12,13,14,16].includes(k))continue
 function flap(rows,color,rough=.69,height=9){let p=(u,v)=>{let y=rows[0][0]+v*(rows[rows.length-1][0]-rows[0][0]),[,a,b]=row(rows,y);return front(s*(a+(b-a)*u),y,height+5*sin(u*PI))};g.color(color).roughness(rough).parametric(p,12,45);path(g,v=>p(1,v),42,2,color)}
 if(suit||k===10){flap(k===5?[[181,0,4],[305,21,65],[445,46,108],[521,60,123],[578,69,108],[608,74,81]]:[[178,0,4],[341,27,77],[508,55,k===10?180:146],[524,58,112],[531,60,150],[601,72,92]],k===5?'#282933':col,k===5?.21:.68)}
 if(k!==7){let color=short?col:k===3?'#d7d5cc':shirt;g.color(color).roughness(.59).parametric((u,v)=>[s*((8+70*u)*(1-v)+(60+u*(casual?55:12))*v),644-15*u-v*(casual?145-27*u:90),-84+39*u-v*(62+12*u)-10*sin(v*PI)],15,16)}
 if(k===3)path(g,t=>front(s*(4+69*t),396+t*171,4),28,9,col)
 if(k===5){for(let i=1;i<6;i++)path(g,v=>front(i*s*9,204+i*53+(582-204-i*53)*v,-3),24,1.8,shirt);g.color('#101018').roughness(.22).parametric((u,v)=>[s*(7+57*u),595+(12+19*u)*sin(T*v),-128-8*cos(T*v)-4*sin(11*v)],14,26)}
 if(k===10)for(let i=0;i<4;i++)g.color('#161821').roughness(.24).sphere(front(s*75,34+i*109,12),[14,14,5],18)
 if(s<0&&[2,4,5,7,9].includes(k)){let h=k===2?110:16;flap([[410-h,83,173],[418,83,173]],col,.72,5);if([5,7,9].includes(k))flap([[417,88,169],[428,89,165],[433,146,161]],shirt,.46,8)}
 }
 if(k===7){g.color(col).roughness(.45);shell(g,[[582,102,95],[622,82,85],[661,77,79],[662,65,65]])}
 if(k===24)for(let s of [-1,1]){let flap=(u,v)=>front(s*(90+84*u),68+26*u-38*v,7+4*sin(PI*v));g.color(col).roughness(.74).parametric(flap,24,12);path(g,u=>flap(u,1),28,1.4,col)}if(k>=12&&k!==24)kit(g,k,col)
 if(k===15)for(let y=101;y<445;y+=63)g.color('#8c7a66').sphere(front(0,y,6),6,12)
 if(suit){let tie=k===24?'#531522':k===18?'#959da9':k===4?'#32231c':'#101223';if(k===24){g.color(tie).roughness(.26);g.parametric((u,v)=>[(24-11*v)*Math.cos(u*T),619-42*v,-132-(14-4*v)*Math.sin(u*T)-4*v],36,10)}else g.color(tie).roughness(k===4?.81:.24).sphere([0,600,-134],k===24?[24,24,16]:[17,16,11],20);if(k!==5)g.parametric((u,v)=>front((u-.5)*(k===24?Math.min(27+76*v,Math.max(1,(1-v)*188)):32+(k===17?43:16)*v),596-390*v,5+(k===24?5*sin(PI*u)+4*sin(PI*v):0)+19*(1-v)**9),10,42)}
 if(k===8||k===2||k===7)path(g,v=>front(0,low+v*((k===2?454:603)-low),3),42,3,k===7?'#251e18':'#a39f94')
 for(let y of suit?[155]:k===7?[144,233,322,411,500,589]:open?[143,235,327,419,511]:k===2?[443]:[])g.color(open?'#faf5eb':'#292425').roughness(.28).sphere(front(open?gap(y)+9:0,y,7),[8,9,4],14)
}
function nellie(g){g.smooth(1).color('#f8f6ef').roughness(.64);shell(g,[[24,99,118],[43,101,123],[85,92,115],[118,63,80],[133,34,43],[138,0,0]],56);g.parametric((u,v)=>{let a=(u-.5)*2.8;return [99*sin(a),27-11*v,-(116+37*v)*cos(a)]},40,6)
 for(let s of [-1,1]){g.metalness(.76).color('#949498').cylinder([78*s,-12,0],[108*s,-12,0],56,44,32);g.color('#282933').cylinder([108*s,-12,0],[115*s,-12,0],33,32,32);g.color('#ece6df').metalness(0).tube([[s*94,-35,0],[s*58,-112,-46],[s*31,-142,-69],[0,-144,-77]],10,12)}
 g.color('#191922').roughness(.25).cylinder([0,70,-93],[0,70,-148],36,33,40);g.color('#305278').roughness(.08).sphere([0,70,-147],[24,24,9],32);g.color('#141821').tube([[108,-29,-12],[88,-81,-74],[46,-91,-127]],4,10);g.color('#585863').sphere([43,-91,-127],17,16);path(g,t=>[107+6*cos(t*155),-40-162*t,7*sin(t*155)+62*t],170,2,'#131319')}
function kit(g,k,col){let dark='#141824',silver='#b9bdc3';g.smooth(1)
 if(k===12){g.color(col);shell(g,[[572,106,103],[605,95,87],[645,76,71],[645,62,61]]);for(let s of [-1,1]){g.save().translate(s*78,0,210).metalness(.79).roughness(.29).color(silver);shell(g,[[24,0,0],[26,53,53],[43,69,69],[494,69,69],[523,61,61],[546,31,31],[552,20,20],[592,20,20],[593,0,0]],40);g.color(dark).box([-32,579,-18],[32,603,18],5);for(let y of [93,413])shell(g,[[y,72,72],[y+30,72,72]]);g.restore();g.color(dark).tube([[s*156,135,-52],[s*138,324,-119],[s*137,467,-135],[s*127,575,-98],[s*125,618,-52],[s*125,619,59],[s*119,493,160]],(t,a)=>[23*cos(a),9*sin(a)],18);g.color(silver).box([s*135-26,342,-140],[s*135+26,361,-125],4)}
 path(g,t=>front(0,90+t*522,6),38,4,dark);g.color(dark);shell(g,[[32,192,135],[99,183,133]]);for(let x of [-124,-67,0,67,124]){let z=-142+x*x*.002;g.color(silver).metalness(.75).box([x-23,41,z],[x+23,91,z+26],6)}g.metalness(0)}
 if(k===13||k===14){let robe=k===13;g.color(robe?col:'#202029').roughness(robe?.84:.35);if(robe)g.parametric((u,v)=>{let a=T*u;return [(191+57*v+7*cos(a*14))*sin(a),103-786*v,-(140+88*v+8*cos(14*a))*cos(a)]},96,22)
 for(let s of [-1,1]){let f=(u,v)=>front(s*(-96+177*v+40*u),110+496*v,12+s*6);g.color(robe?col:dark).roughness(robe?.79:.36).parametric(f,8,46);path(g,v=>f(0,v),38,4,robe?'#324264':'#faf8f6');if(!robe){g.color('#f2efed').sphere(front(s*138,451,8),[19,19,6],24);g.color(dark).sphere(front(s*138,451,14),[7,7,2],14)}}g.color('#14182a').roughness(.56);shell(g,[[54,203,151],[62,204,151],[158,185,137],[161,178,129]]);g.box([-35,76,-164],[35,135,-137],9);for(let s of [-1,1])g.tube([[0,96,-149],[s*62,102,-145],[s*83,52,-148]],17,12)}
 if(k===16){g.color(col).roughness(.86);shell(g,[[572,100,102],[622,88,89],[677,81,81],[679,63,66]]);for(let i=0;i<90;i++){let a=T*i/90;g.tube([[88*sin(a),615,89*cos(a)],[82*sin(a),673,82*cos(a)]],2,6)}g.color(dark);shell(g,[[42,177,122],[77,176,122]]);g.color(silver).box([-25,44,-127],[25,75,-121],3)}
 if(k===17){for(let s of [-1,1]){let f=(u,v)=>{let y=-433+1032*v,[,w,d,b]=row(cut,y),a=.48+u*(PI-.48),r=max(0,145-y)*.12;return [s*(w+22+r)*sin(a)**.75,y,-((cos(a)>0?d:-b)+(26+r))*abs(cos(a))**.75]};g.color('#f5f1e5').roughness(.71).parametric(f,42,62);path(g,v=>f(0,v),45,3,'#dcd8ce');g.parametric((u,v)=>f(u*(.12*sin(v*PI)),.58+.414*v).map((x,j)=>j===2?x-12:x),14,28);g.color('#f8f6f0').parametric((u,v)=>f(.036+.14*u,.21+.132*v).map((x,j)=>j===2?x-7:x),16,12)}}}
function resort(g,k,part){
 const robe=k===25,sand=k===26,grey=k===27,safari=k===28,duel=k===29,ski=k===30,tux=k===31,blue=k===32,navy=k===33,space=k===34,open=safari||duel||robe,formal=sand||grey||blue||tux
 const col=['#171737','#bfa582','#a7afb6','#778768','#efe5ce','#ffb80a','#101019','#212838','#132038','#e9b542'][k-25],black='#12131a',gold='#edbb52',red='#b81124',white=sand?'#fff2d7':blue?'#c1d5ec':'#fffdfa',ink=navy?gold:formal?'#27232a':open?'#c9bda0':black
 const bead=(p,c,r=7,m=0)=>{g.color(c).metalness(m).roughness(.27).sphere(p,[r,r,r*.45],16).metalness(0)}
 g.smooth(1)
 if(part===2){g.translate(0,12,0);g.color(red).roughness(.92);shell(g,[[3,94,107],[19,104,122],[67,102,121],[109,88,110],[131,54,76],[139,0,0]],60);for(let i=0;i<90;i++){let a=i*T/90;path(g,v=>[(104-v*v*19)*sin(a),12+99*v,-(122-v*v*13)*cos(a)],8,1.6,'#cd192b')}
 g.color(white);shell(g,[[29,107,126],[60,107,126]],54)
 for(let s of [-1,1]){g.save().translate(s*45,46,-117).rotate(0,-s*.32,0);g.color('#edab12').roughness(.38).box([-47,-31,-18],[47,31,8],11);g.color('#131524').roughness(.08).metalness(.45).box([-41,-25,-20],[41,25,-12],7);g.restore()}return}
 if(part===1){if(robe){g.color(black);shell(g,[[-87,0,0,-68],[-83,57,141,-68],[-64,59,144,-68],[-24,54,139,-68],[4,42,83,-28],[21,0,0]]);g.color('#333045').tube([[-48,-24,-99],[0,3,-120],[48,-24,-99]],6,9);return}oxford(g);if(space||ski||navy||safari){g.color(black).roughness(.36);shell(g,[[-50,54,72,-12],[26,64,68],[104,74,79],[125,73,76],[128,0,0]]);g.box([-59,-88,-231],[59,-65,78],9);for(let y of [24,79]){g.color(space?gold:'#353442').metalness(.52);shell(g,[[y,75,81],[y+17,75,81]]);g.color('#999fac').box([-26,y,-86],[26,y+16,-78],3)}}return}
 g.color(safari?'#49382a':open?black:col);shell(g,[[-110,0,0],[-99,137,89],[-51,180,119],[83,175,118],[95,0,0]])
 g.color('#b77958').roughness(.56);shell(g,[[530,91,78],[620,69,68],[764,57,56],[802,0,0]])
 let low=robe?-409:formal?-146:navy?-53:77,rough=space?.33:robe?.91:ski?.46:grey?.54:navy?.94:.76
 let gap=y=>max(0,formal?(y-(tux?264:177))*(tux?.22:.17):open?(y-(robe?339:475))*(robe?.31:.5):0)
 if(open||formal){g.color(open?'#b87958':white).roughness(.61).parametric((u,v)=>front((u-.5)*(open?2*gap(147+475*v)+12:198),147+475*v,open?-10:-5),32,48);if(formal){shell(g,[[550,90,85],[613,81,83],[651,70,69],[652,61,60]])}}
 if(ski||navy||space){g.color(navy?col:white).roughness(.72);shell(g,[[544,102,99],[616,89,85],[666,73,76],[669,62,63]])}
 for(let s of [-1,1]){
 const body=(u,v)=>{let y=low+(626-low)*v,[,w,a,b]=row(cut,y),start=Math.asin(min(.99,gap(y)/w)**1.325),t=start+(PI-start)*u,c=cos(t),d=max(0,-y/409),fold=(robe?11:formal?1.7:5)*sin(t*17+y*.013)*sin(PI*v)+(robe?d*13*sin(t*19):0)+(ski||space?4*sin(y*.094+u*20):0);return [s*(w+fold+d*(robe?58:0))*sin(t)**.755,y,-(c>0?a:b)*Math.sign(c)*abs(c)**.755-c*(fold+d*(robe?63:0))]}
 g.color(col).roughness(rough).metalness(space?.32:0).parametric(body,53,76);path(g,u=>body(u,0),51,2,col);path(g,v=>body(0,v),66,2,col);g.parametric((u,v)=>{let [x,y,z]=body(u,1);return [x*v,y,z*v]},44,2);g.metalness(0)
 const panel=(rows,color=col,r=rough,h=8)=>{let f=(u,v)=>{let y=rows[0][0]+v*(rows[rows.length-1][0]-rows[0][0]),[,a,b]=row(rows,y);return front(s*(a+(b-a)*u),y,h+sin(PI*u)*(robe?12:4))};g.color(color).roughness(r).parametric(f,15,48);for(let i of [0,1])path(g,v=>f(i,v),48,robe?5:1.6,color)}
 if(formal){let lap=tux?'#191924':col;panel(tux?[[252,0,5],[391,26,96],[561,64,177],[566,66,119],[609,75,88]]:[[176,0,5],[349,27,sand?92:77],[505,54,sand?166:141],[520,57,109],[530,59,152],[601,70,88]],lap,tux?.18:rough);panel([[526,65,119],[539,68,149],[613,73,95]],lap,tux?.22:rough,12)
 let pocket=(u,v)=>front(s*(57+114*u),46+(grey?31:12)*u-(tux?9:39)*v,5+sin(PI*v)*2);g.color(col).roughness(rough).parametric(pocket,22,8);path(g,u=>pocket(u,1),24,1.8,col);if(s<0)panel([[407,85,175],[420,85,175]])
 if(tux){for(let y of [69,189,309])bead(front(s*77,y,11),black,12);g.color(black).roughness(.19).parametric((u,v)=>[s*(7+57*u),599+(12+20*u)*sin(T*v),-132-10*cos(T*v)-4*sin(12*v)],19,32)}
 }
 if(formal||safari||duel||ski){let cloth=formal?white:col;g.color(cloth).roughness(.62).parametric((u,v)=>[s*(((formal?6:30)+61*u)*(1-v)+((ski?91:60)+u*(formal?12:ski?67:39))*v),646-13*u-v*((formal?94:141)-19*u),-85+35*u-v*(65+10*u)-11*sin(v*PI)],18,21)}
 if(robe)panel([[133,-49,-33],[323,-11,60],[531,54,132],[605,62,112],[626,53,81]],col,.85,13+s*6)
 if(safari||navy){g.save().translate(s*154,614,-6).rotate(0,0,-s*.17);g.color(col).box([-76,-13,-44],[76,5,44],6);if(navy){g.color(gold).metalness(.68).roughness(.31);for(let x of [4,29,54])g.box([s*x-8,4,-44],[s*x+8,9,44],2);g.torus([-s*19,10,0],[0,1,0],17,5,22)}g.color(navy?gold:'#988b65').cylinder([-s*58,3,0],[-s*58,11,0],9,9,14);g.restore();panel([[288,52,153],[410,46,161]]);panel([[363,97,99],[381,46,163],[411,46,163]],col,rough,15);bead(front(s*100,384,21),ink,7,navy?.72:0)}
 if(ski){g.color(red).roughness(.64).tube([[s*183,139,61],[s*185,261,-70],[s*160,411,-111],[s*139,557,-105],[s*133,620,-64],[s*137,625,81],[s*131,524,175]],(t,a)=>[21*cos(a),9*sin(a)],20);g.color(black).box([s*153-23,448,-125],[s*153+23,467,-105],4)}
 }
 if(formal){let silk=sand?'#412c24':blue?'#5184d7':black;g.color(silk).roughness(.24).sphere([0,598,-136],tux?[17,17,14]:[22,25,16],24);if(!tux){g.parametric((u,v)=>front((u-.5)*min(26+(blue?83:69)*v,226*(1-v)),591-401*v,6+sin(PI*u)*6+18*(1-v)**11),19,49);bead(front(0,160,7),ink,11)}}
 if(safari||duel||navy){path(g,t=>front(10,90+t*(navy?517:384),5),42,2,col);for(let y=135;y<(navy?610:480);y+=81)bead(front(0,y,8),ink,7,navy?.75:0)}
 if(open||space){let b=robe?'#111128':space?gold:safari?'#39251b':black;g.color(b).roughness(.43);shell(g,[[44,176,122],[46,185,130],[robe?139:91,181,127],[robe?144:94,170,115]]);g.color(robe?col:space?gold:'#b8b8b5').metalness(robe?0:.7).box([-28,49,-144],[28,robe?129:89,-125],6);g.metalness(0);if(robe)for(let s of [-1,1])g.tube([[0,99,-143],[s*69,107,-152],[s*85,45,-161],[s*75,-123+s*38,-167]],(t,a)=>[24*cos(a),10*sin(a)],16)}
 if(ski||space){path(g,v=>front(0,98+517*v,8),48,3,space?black:'#bc760c');g.color('#aaa8a4').metalness(.8).box([-6,539,-134],[6,575,-126],3);g.metalness(0)}
 if(ski){g.color(red).roughness(.55).box([-178,60,104],[178,659,332],74);g.color('#971325').box([-155,110,299],[155,511,369],42);g.color('#122448').box([-94,264,368],[94,369,373],3);
 for(let c of ['#fffcf0',red])for(let a of [0,1.571,.49,-.49]){let w=(c===red?9:15)*(a===0||a>1?1:.5),d=a>1?52:a===0?94:99;g.save().translate(0,317,c===red?376:374).rotate(0,0,a).color(c).box([-d,-w,0],[d,w,1]);g.restore()}
 for(let y of [191,489])g.color('#461a24').box([-173,y,286],[173,y+20,371],9)}
 if(space){for(let s of [-1,1]){g.save().translate(s*127,59,-103).rotate(0,-s*.55,0);g.color(col).roughness(.32).metalness(.41).box([-51,-55,-32],[51,62,24],11).box([-52,19,-39],[52,64,-20],7);g.restore()}g.save().translate(-108,437,-136).rotate(0,.28,0);g.color(black).cylinder([0,0,12],[0,0,-3],55,55,54);g.color(gold).metalness(.51).torus([0,0,-4],[0,0,1],48,3,52);g.torus([0,0,-5],[.38,.46,1],31,2,40);g.translate(0,0,-8).extrude([[-22,-24],[0,36],[22,-24],[0,-8]],3,1);g.restore()}
}
function late(g,k,part){
 const knit=k===35,army=k===36,vest=k===37,circ=k===38,snow=k===39,c=['#102257','#464934','#514737','#ffb530','#eff4fa'][k-35],white='#fffefa',ink='#17161b',gold='#f5c567',red='#ce101d',shirt=army?'#bcad92':'#9ca3ac'
 g.smooth(1)
 function star(x,y,z,r){g.color(gold).metalness(.7).roughness(.32);for(let i=0;i<10;i++){let p=j=>[x+sin(j*T/10)*r*(j%2?.47:1),y+cos(j*T/10)*r*(j%2?.47:1),z];g.tri(p(i),p(i+1),[x,y,z-4])}g.metalness(0)}
 if(part===2){if(circ){g.color(red).roughness(.18).sphere([0,-37,-121],[22,21,21],40);return}
 if(army){g.color(c).roughness(.83);shell(g,[[23,97,119],[39,103,124],[100,113,132],[123,112,131],[131,78,95],[134,0,0]],64);g.color('#343728');shell(g,[[28,101,124],[52,107,128]],64)
 let rim=(u,v)=>{let a=(u-.5)*2.3;return [102*sin(a),39-19*v,-(122+47*v)*cos(a)]};g.color(c).parametric(rim,56,8);path(g,u=>rim(u,1),48,3,ink);for(let i=0;i<32;i++){g.save().translate(...rim((i+.5)/32,.72)).rotate(.4,-(i-15.5)*.05,.45).color(gold).metalness(.6).sphere([0,0,0],[6,2,4],12).restore()}
 g.color(ink).cylinder([0,65,-123],[0,65,-138],31,31,48);g.color(gold).torus([0,65,-138],[0,0,1],30,2,48);g.color('#4383b5').cylinder([0,65,-138],[0,65,-140],22,22,40);star(0,65,-141,18)
 for(let s of [-1,1])for(let i=0;i<34;i++){let x=i*1.04;g.color(i%3?'#43291d':'#291a13').roughness(.83).tube([[s*x,-53-x*.28,-104+x*.39],[s*(x+2),-59-x*.22,-108+x*.39],[s*(x+4),-68-x*.21,-105+x*.36]],[1,2,.55],6)}return}
 g.color('#645346').roughness(.45);g.parametric((u,v)=>{let a=T*u;return [155*sin(a)*cos(v*PI/2),-11+184*cos(a)*cos(v*PI/2),-95+269*sin(v*PI/2)]},80,32)
 g.color(c).parametric((u,v)=>{let a=T*u;return [159*sin(a)*cos(v*PI/2),-11+188*cos(a)*cos(v*PI/2),-95+275*sin(v*PI/2)]},80,32);let P=(a,r,z)=>[(145+r)*sin(a),-12+(177+r)*cos(a),z-94];g.color('#937454').tube(Array.from({length:90},(_,i)=>P(i*T/90,0,0)),46,20,true)
 for(let i=0;i<2900;i++){let a=T*i*.618,b=sin(i*42)*2.5,d=44+10*cos(i*83);g.color(['#be9468','#926c4d','#d4b388','#8b664b','#e0c69f'][i%5]).roughness(.98).tube([P(a,39*sin(b),-39*cos(b)),P(a+.022,d*sin(b),-d*cos(b)),P(a+.12,(d+10)*sin(b),-d*cos(b)-9)],[5,3,.35],5)}return}
 if(part===1){let leather=circ?red:snow?white:vest?'#442c1e':ink;g.color(ink).roughness(.61);let l=circ?179:145;shell(g,[[-88,0,0,-68],[-86,69,l,-68],[-64,70,l,-68]]);g.color(leather).roughness(.4);shell(g,[[-65,70,l,-68],[-32,71,l,-68],[-14,66,l-10,-65],[13,58,97,-26],[49,69,81],[119,73,79],[124,0,0]]);for(let y of [24,71,98]){g.color(circ?gold:'#37373c');shell(g,[[y,74,86,-4],[y+12,75,85,-4]]);g.color('#adaeb1').box([-24,y,-96],[24,y+12,-87],3)}return}
 g.color(vest?ink:c);shell(g,[[-110,0,0],[-82,154,105],[-14,180,119],[97,163,112],[100,0,0]])
 g.color('#b77958');shell(g,[[524,90,80],[622,69,68],[763,57,56],[790,0,0]])
 let low=knit?9:vest?77:-116,pad=snow?19:circ?8:0,gap=y=>max(0,knit?(y-464)*.42:army?(y-251)*.19:vest?14+max(0,y-489)*.38:0),F=(x,y,h)=>front(x,y,h+pad)
 if(knit||snow){g.color(white).roughness(.89);shell(g,[[530,101,103],[620,83,83],[674,73,74],[677,59,59]]);for(let i=0;i<82;i++){let a=T*i/82;path(g,t=>[(85-t*12)*sin(a),608+t*65,(85-t*12)*cos(a)],6,1.7,white)}}
 if(!circ&&!snow)g.color(knit?white:shirt).parametric((u,v)=>front(164*u-82,72+553*v,-4),30,56)
 if(vest){g.color(ink);shell(g,[[29,180,123],[79,177,121]]);g.color(gold).box([-23,35,-127],[23,70,-119],3);g.color('#ae7659').tri([0,515,-125],[-52,617,-83],[52,617,-83])}
 for(let s of [-1,1]){
 let body=(u,v)=>{let y=low+(626-low)*v,[,w,d,b]=row(cut,y),a=Math.asin(min(.999,gap(y)/w)**1.325),t=a+u*(PI-a),z=cos(t),fold=(snow?7:2)*sin(18*t+.05*y)*sin(PI*v);return [s*(w+pad+fold)*max(0,sin(t))**.755,y,-((z>0?d:b)*abs(z)**.755+pad+fold)*Math.sign(z)]};g.color(c).roughness(snow?.41:vest?.97:.86).parametric(body,60,92);path(g,v=>body(0,v),60,knit?8:3,c)
 const panel=(x,w,y,h,d,col)=>{let f=(u,v)=>F(s*(x+u*w),y+h*v,d+3*sin(PI*u));g.color(col).parametric(f,20,12);path(g,u=>f(u,0),18,1.6,col)}
 if(knit){for(let x=12;x<160;x+=24)for(let j of [-1,1])path(g,v=>front(s*(x+j*5*sin(v*41)),64+295*v,3+j*2*cos(v*41)),80,3,'#172d61');for(let x=2;x<162;x+=5)path(g,v=>front(s*x,12+48*v,2),6,2,c);continue}
 if(army||vest){g.color(shirt).parametric((u,v)=>front(s*((vest?40:13)+v*39+u*(1-v)*64),534+v*98+38*(1-u)*(1-v),24),18,20);if(army){g.color(c).parametric((u,v)=>front(s*(gap(255+341*v)+u*91*sin(v*2.5)),255+341*v,10+5*sin(u*PI)),16,40);g.save().translate(s*150,604,-40).rotate(-.67,0,-s*.17).box([-68,-7,-31],[68,6,31],4);g.color(ink).sphere([-46*s,8,0],[10,5,10],16);g.rotate(PI/2,0,0);star(26*s,0,-10,21);g.restore()}}
 if(army||vest||snow){for(let y of [114,365]){panel(59,95,y-62,103,9,c);panel(55,103,y+9,37,16,c);g.color(army?gold:ink).roughness(.34).sphere(F(105*s,y+24,21),[6,6,4],16);if(vest)for(let i=0;i<5;i++)panel(60+i*18,13,y-44,36,18,'#655842')}}
 if(snow){g.color(white).roughness(.44).sphere([s*91,587,-62],[77,67,89],28);g.color('#cbcbd1').tube([[s*62,613,-134],[s*49,520,-157],[s*67,431,-171]],4,9);g.color(ink).sphere([s*67,431,-171],[7,12,7],16)}
 if(circ){g.color(c).roughness(.84).parametric((u,v)=>F(s*(17+52*v+u*105*sin(v*2.6)),249+351*v,15),18,32);g.save().translate(s*73,549,-167).rotate(0,0,s*.09).color(red).roughness(.47).parametric((u,v)=>[s*(117*u-58),(24+45*u)*sin(v*T),-(17+12*u)*cos(v*T)+4*sin(u*6+v*18)],32,44);for(let [x,y] of [[-33,0],[8,24],[14,-20],[42,40],[43,-6]])g.color(ink).sphere([s*x,y,-22-x*.08+y*y*.005],[12,12,6],18);g.restore()}
 }
 if(circ)g.color(red).roughness(.48).box([-25,520,-196],[25,578,-138],11)
 if(army){g.color(ink).roughness(.32).parametric((u,v)=>front((2*u-1)*(min(34-15*v,60*v)),250+332*v,4),14,42);g.box([-19,564,-116],[19,600,-87],6)}
 if(!knit)for(let y=18;y<(army?240:510);y+=72)g.color(army?gold:snow?white:ink).metalness(army?.61:0).roughness(.3).sphere(F(0,y,6),[10,10,5],18)
}
