import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',surfaces={hide:'cdn/texture-leather.png.pbr.json',cloth:'cdn/texture-canvas.png.pbr.json',jean:'cdn/texture-denim.png.pbr.json',iron:'cdn/texture-iron.png.pbr.json'},shader=material(surfaces,{},0,{recolor:Object.keys(surfaces)})
const kinds=['hood','pipe','gun','rifle','heavy','boss','cop','civilian'],{sin,cos,sqrt,max,min,hypot,atan2,acos,asin,PI}=Math
export function mesh(m,l,t){build(m,g=>{
let id=t.caseRig,n=id>>4,k=id%16,b=n===4||n===5,c=n===7,p=n===6,r=n===2||n===3,f=n===5,near=m.lod<=2,
sk=['#bc8262','#87503a','#b07759','#84533c','#b48a70','#93644b','#855337','#cb8866'][n],coat=['#774037','#342d29','#393c42','#41483e','#494339','#352c28','#273453','#ad733f'][n],trim=f?'#ae492e':p?'#445575':'#605849',black='#201f22',steel='#838589',pants=c?'#333040':p?'#232d46':b?'#52524a':'#363b41'
g.scale(.001,.001,.001)
function mat(x=black,s='hide'){g.surface(s,s==='cloth'?.2:.34).color(x).metalness(s==='iron'?.72:0).roughness(s==='iron'?.36:s==='hide'?.49:.78).emissive('#000',0)}
let skin=(x=sk)=>mat(x,null),metal=(x=steel)=>mat(x,'iron'),box=(x,y,z,a,h,d,v=0)=>g.box([x-a,y-h,z-d],[x+a,y+h,z+d],v),o=(x,y,z,a,h,d,N=12)=>g.sphere([x,y,z],[a,h,d],N),wire=(ps,w,N=6)=>g.tube(ps,w,N),line=(a,d,w,h=w)=>g.cylinder(a,d,w,h,10),both=fn=>{for(let s of [-1,1]){g.save();g.scale(s,1,1);fn(s);g.restore()}},form=(rows,N=16)=>{for(let i=1;i<rows.length;i++)g.parametric((u,v)=>{let [y,x,z,d]=rows[i].map((a,j)=>a*v+(rows[i-1][j]||0)*(1-v));return [sin(u*PI*2)*x,y,cos(u*PI*2)*z+(d||0)]},N,1)},strap=(path,w=20)=>wire(path,[[-w,-5],[w,-5],[w,5],[-w,5]])
mat()
if(n===8){
 if(k<=1){metal('#655a4e');line([0,-188,0],[0,665,0],20);for(let y of [-166,527,566,655]){metal();line([0,y,0],[0,y+18,0],25)}mat();line([0,-93,0],[0,195,0],22);skin('#151416');line([0,673,0],[0,674,0],17);if(k) {metal('#753e2e');wire([[0,660,0],[0,722,0],[0,756,-33],[0,744,-105]],19)}}
 if(k===2||k===3){let L=k===3;mat();box(0,-6,0,19,76,26,6);metal('#34373c');box(0,62,L?-77:-53,22,27,L?148:104,5);box(0,85,-68,14,9,15);wire([[0,36,-86],[0,-6,-72],[0,-6,0]],5);if(L){box(0,23,132,20,45,84,9);box(0,-24,-115,18,75,26,5);line([0,61,-208],[0,61,-434],15);mat('#483831');box(0,48,-266,29,36,77,8);metal();for(let i=0;i<6;i++)box(0,48,-200-i*24,30,37,5)}metal();box(0,62,44,23,18,5);skin('#161617');line([0,62,L?-435:-167],[0,62,-145],10)}
 if(k===4||k===5){let purse=k===4,w=purse?154:255;mat(purse?'#943833':'#374036',purse?'hide':'cloth');box(0,-225,0,w,purse?92:128,purse?68:129,43);both(()=>{mat(purse?'#633026':black);wire([[w*.6,-301,-(purse?67:130)],[w*.6,-136,-(purse?55:106)],[40,-5,0],[0,0,0]],12);metal('#cca05c');box(w*.6,-146,-(purse?60:109),17,16,9,4)});if(purse)box(0,-211,-70,21,15,5)}
 if(k===6){skin('#ffbf52');g.emissive('#ff941b',8);o(0,0,0,39,46,112)}
 return
}
if(k===0){if(b)g.scale(1.18,1,1.13);skin();form([[435,132,90],[506,104,81],[552,67,69,-9],[632,65,61,-15]])
 mat(coat,n===1||b?'hide':'cloth');form([[-88,90,70],[-47,163,118],[85,154,111],[135,c?130:152,100],[280,c?153:189,119],[360,c?169:223,145,-8],[431,c?166:225,129],[476,176,96],[507,82,74],[498,0,0]],24)
 if(c){form([[-183,211,158],[-65,185,135],[112,140,110]]);mat('#752c34','cloth');o(0,500,0,126,69,107);box(46,388,-136,40,131,23,11)}
 if(n===0){o(0,478,59,156,85,123);both(()=>{mat('#dfcaab','cloth');wire([[64,501,-58],[57,460,-122],[72,315,-155]],4)})}
 if(!c){mat();form([[7,174,128],[83,168,121]]);metal();box(0,49,-125,41,29,9,5);mat();box(0,49,-135,27,18,3);wire([[0,85,-116],[0,249,-121],[0,362,-155],[0,443,-132],[0,501,-77]],6)
 both(s=>{mat();box(121,55,-92,38,52,34,9);mat('#393334');box(121,74,-125,39,21,7,4);metal();box(121,66,-134,5,5,3)
 if(b||r||p){mat(b?'#282522':'#24272b',b?'hide':'cloth');strap([[120,54,100],[147,360,115],[146,493,56],[134,503,-49],[115,435,-126],[91,342,-151],[60,198,-114],[34,77,-115]],27);metal();box(113,422,-132,30,22,6,3);mat();box(113,422,-139,19,12,3)
 if(b){mat(trim);for(let i=0;i<3;i++)wire([[162-i*9,349-i*67,-93],[115-i*7,325-i*67,-123],[72-i*13,312-i*67,-136]],10);if(near){metal();for(let i=0;i<4;i++)o(90+i*9,462-i*21,-121-i*5,5,5,5,6)}if(s>0){mat('#b29b74','cloth');box(78,366,-154,47,20,5);skin('#35322a');for(let x=45;x<114;x+=13)box(x,365,-160,4,12,2)}}
 else {mat('#25272c','cloth');box(63,304,-130,66,108,29,18);for(let i=0;i<3;i++){mat(trim,'cloth');box(63,234+i*44,-164,63,13,6,4)}if(p&&s>0){metal('#e9b956');o(78,369,-162,28,34,7)}}}
 else{mat('#3a3333','cloth');wire([[19,140,-109],[102,213,-97]],9)}})}
 if(r){mat('#766448','cloth');strap([[-170,463,74],[-180,496,-12],[-131,430,-113],[0,306,-184],[160,158,-42],[170,134,50]],22)}
}
if(k===1){if(b)g.scale(1.09,1.03,1.1);if(c)g.scale(.93,1,.97);skin();form([[-102,0,0,-54],[-99,c?29:41,35,-58],[-84,c?50:67,61,-40],[-43,71,83,-15],[5,82,96,-4],[51,82,101,1],[88,68,85,6],[111,41,57,6],[120,0,0,6]],24)
 both(()=>{skin();o(79,-6,3,13,28,17);o(44,-14,-79,26,23,10);skin('#633c32');o(33,8,-91,24,12,6);skin('#c9b6a0');o(33,6,-97,16,5,3);skin('#211b19');o(32,6,-100,5,5,2,8);wire([[10,15,-102],[39,c?26:21,-94],[61,20,-76]],c?4:7);skin();o(13,-24,-99,9,7,7);if(!c) {skin('#734637');wire([[20,-31,-99],[35,-51,-89],[35,-64,-87]],2)}})
 skin();line([0,23,-94],[0,-23,-115],6,12);skin(c?'#982f31':'#865349');o(0,-55,-99,27,7,5);skin('#37201b');wire([[-29,-54,-94],[0,-53,-105],[27,-52,-95]],2)
 if(b||n===1){skin('#773931');wire([[-33,68,-90],[-48,25,-94],[-52,4,-88],[-61,-23,-85]],3);if(near)for(let i=0;i<4;i++)line([-52-i*2,-i*9,-91],[-43-i*3,-4-i*9,-94],1.5)}
 if(r){mat('#232327','cloth');form([[-133,78,83],[-76,82,99,-14],[-25,91,117,-7],[-7,88,105,-6],[1,50,65]]);form([[12,80,99],[23,94,112],[79,84,101],[121,49,66],[136,0,0]]);both(()=>o(75,2,3,21,84,68));for(let i=0;i<3;i++){mat('#474340');box(0,-44-i*13,-123+i*2,22,3,3)}}
 if(n<=1||p||n===3){mat(p?'#253554':n===0?'#363239':'#632c24','cloth');form([[27,91,109],[48,p?107:94,115],[98,p?112:84,109],[136,60,77],[146,0,0]]);mat();form([[29,95,111],[49,96,113]]);if(p){o(0,37,-87,95,8,87);metal('#c9a356');o(0,80,-111,21,25,6)}}
 if(f){mat('#342422','cloth');for(let i=0;i<10;i++){let a=i*.27;line([0,92*sin(a),-85*cos(a)],[0,172*sin(a),-128*cos(a)],21,7)}}
 if(c){mat('#3e2320');o(0,57,22,100,92,107);o(0,101,109,71,68,61);both(()=>o(79,3,35,24,96,80))}
}
if(k===2){if(b)g.scale(1.31,1,1.33);if(c)g.scale(.85,1,.84);if(b)skin();else mat(coat,n===1?'hide':'cloth');form([[72,0,0],[57,58,59],[8,84,84],[-64,78,84],[-116,65,71],[-169,68,78,-8],[-227,58,64],[-266,64,66],[-315,46,52],[-327,0,0]]);if(b||p){mat();form([[-80,79,85],[-108,74,82]]);metal(p?'#cda251':steel);o(0,-99,-82,19,17,6)}if(b){mat(coat);wire([[0,48,55],[0,71,0],[0,43,-58],[0,-37,-87]],19)}}
if(k===3){if(b)g.scale(1.22,1,1.22);if(c)g.scale(.77,1,.75);if(b)skin();else mat(coat,n===1?'hide':'cloth');form([[46,0,0],[13,55,60],[-55,65,71],[-118,55,63],[-183,42,48],[-219,45,48],[-257,36,35]]);mat();form([[-178,49,54],[-235,46,49]]);if(b){metal();for(let y of [-192,-218])form([[y,53,57],[y-9,53,57]])}}
if(k===4||k===10){if(c)g.scale(.84,.86,.84);if(c||b||n===1)skin();o(0,0,0,42,55,48);for(let i=0;i<4;i++)o(7,-28,(i-1.5)*22,39,27,12,8);o(32,1,-24,21,35,20,8);if(k===10)for(let i=0;i<4;i++)line([0,-21,(i-1.5)*21],[i*6-11,-122+i*9,(i-1.5)*28],13,9)}
if(k===5||k===6){mat(pants,p?'cloth':'jean');if(b)g.scale(1.17,1,1.17);if(c)g.scale(.79,1,.79)
 if(k===5){form([[76,0,0],[20,91,105],[-69,99,109],[-213,85,101],[-293,73,85],[-324,81,91],[-350,74,78],[-394,75,81],[-454,57,60],[-471,0,0]]);if(!c){mat(trim);box(79,-202,0,26,84,63,10);mat();box(105,-153,0,8,30,63,4);if(b||r)form([[-277,84,94],[-311,82,95]])}}
 else{form([[60,0,0],[11,71,78],[-92,74,77,8],[-166,68,69,12],[-210,61,68],[-242,71,74],[-270,61,60]]);mat();if(b||r){o(0,0,-58,69,87,42);metal('#464341');box(0,0,-94,49,59,16,14)}mat();form([[-216,68,76],[-256,72,78],[-287,56,64],[-408,53,63]]);if(!c)for(let i=0;i<4;i++)line([-38,-276-i*29,-54],[38,-281-i*29,-54],6)}}
if(k===7){mat();box(0,-39,-61,63,49,134,29);mat('#16171b');box(0,-85,-61,66,15,140,10)}
})}
const sat=x=>min(1,max(0,x)),smooth=x=>sat(x)**2*(3-2*sat(x))
export function dress(root,kind){let n=kinds.indexOf(kind),serial=3+2*sin(root.at.x*1.6+root.at.z+n),h={root,n,a:[],t:serial*2.4,gait:serial*2,hands:[],drop:0};pose(h,'idle',0,0,0);h.first=true;return h}
export function undress(h){while(h.a.length)destroy(h.a.pop())}
export function pose(h,A,P,S,d){let {n,root,a}=h,B=n===4||n===5,C=n===7,G=n===2||n===3||n===6,L=n===3,W=n===1||B,T=h.t+=d,w=sat(S/2),scale=B?1.135:C?.94:1,i=0,e=h.first||!d?1:1-Math.exp(-d*(A==='strike'||A==='fire'?39:19));h.first=false
let down=A==='down',D=down?smooth(P*1.35):0,Y=A==='yield'?smooth(P*1.8):0,H=A==='hit'?sin(PI*P):0,M=A==='menace',R=A==='panic',J=A==='lean',K=A==='cover',F=A==='fire'?sin(PI*P):0,U=A==='reload'?sin(PI*P):0,Q=A==='aim'||A==='fire'||J,N=A==='snatch'?sin(P*PI):0,V=A==='thanks',wind=A==='wind'?smooth(P):A==='strike'?1-smooth(P*3):0,hit=A==='strike'?smooth(P*3)*(1-smooth((P-.54)*2.15)):0,bag=A==='loot'||A==='load',load=A==='load'?smooth(P):0,carry=C&&(R||V)||A==='flee'&&n===0||A==='snatch'&&P>.48,armed=!down&&!Y&&!bag,move=J||down?0:w,reach=M?.5+.5*sin(5*T):N,breath=sin(T*3),gait=h.gait+=d*min(16,max(5,S*3.95)),stride=min(.37,S*PI/(2*min(16,max(5,S*3.95))*scale)),sway=sin(gait),bend=(K?.29:J?.2:0)+.13*wind+.09*hit+.12*H+.12*N+.03*+R+.03*move*(1-cos(2*gait)),height=.899-bend-.786*D+.006*breath,tilt=-.067-.23*move-.52*N-.21*reach-.29*hit+.22*wind+.41*H-.36*+J-.23*+K-.25*load+.009*breath,twist=.15*move*sway+.68*wind-.69*hit+.39*H+.08*sin(T*2)
function part(k,parent,x,y,z,X=0,Z=0,turn=0){let id=k>=128?k:n*16+k,q=a[i++]
 if(!q||q.caseRig!==id){if(q)destroy(q);return a[i-1]=spawn({at:[parent,x*scale,y*scale,z*scale],size:[scale,scale,scale],passable:true,caseRig:id,rotation:[X,turn,Z]})}
 q.at=[parent,x*scale,y*scale,z*scale];let r=q.rotation,f=k===2||k===3?1:e;r.x+=(X-r.x)*f;r.y+=(turn-r.y)*f;r.z+=(Z-r.z)*f;return q}
let body=part(0,root,0,height,0,tilt*(1-D)+1.55*D,.07*move*cos(gait)+.2*H,twist*(1-D)),head=part(1,body,0,.624,-.026,-tilt*.72*(1-D)-.09+.07*sin(2*T)+(V?.23*sin(6*T):0)+.31*H,.09*H+.05*sin(T*1.7),-.68*twist+(Q?0:.25*sin(T*1.37)))
for(let s of [-1,1]){
 let f=(gait/(2*PI)+(s<0?.5:0))%1,step=f<.5?0:sin(PI*(f-.5)*2),z=move*stride*(f<.5?4*f-1:cos((f-.5)*2*PI))+.105*s*(1-move)+.23*s*+K,y=max(.24,height-.1-step*move*(.11+.16*sat(S/5))),alpha=atan2(-z,y),ang=acos(min(1,hypot(y,z)/.82)),hip=(alpha+ang)*(1-D)+1.54*D,shin=-2*ang*(1-D)-.11*D
 let leg=part(5,root,s*(B?.122:.099),height,0,hip,s*(.064+.09*wind+.17*D)),calf=part(6,leg,0,-.412,0,shin);part(7,calf,0,-.408,0,(-hip-shin-.44*step*move)*(1-D),0,-s*.13)
}
let gunX=.17,gunY=Q?.514+.055*F:.253+.12*U,gunZ=Q?-.532+.084*F:-.397+.09*U,gunA=Q?-tilt+.17*F:-.59+.95*U,pipeA=-.29+.35*wind-1.52*hit,hand,ox,oy,oz
for(let s of [1,-1]){
 let side=s>0,wide=B?.275:C?.19:.23,xx=wide*s,x=(wide+.085)*s,y=-.12+.18*move,z=-.204-.27*move*s*sway
 if(G&&armed){x=side?gunX:L?.058:.084;y=gunY+(side?0:L?.24*sin(gunA):-.04);z=gunZ-(side?0:L?.22*cos(gunA):.01);if(U&&!side){x=-.05;y-=.24*U}}
 else if(W&&armed&&side){x=wide+.058-.21*hit;y=.17+.64*wind+.17*hit;z=-.31-.31*hit+.18*wind}
 else if(!C&&!bag&&!carry&&(M||wind||hit||!move)){x=s*.161;y=.235+.19*+!side+.063*breath+.22*wind;z=-.28-(side?.31*(hit+reach):.03)}
 if(R){x=.36*s;y=.57+.12*sin(7*T+s);z=-.283}
 if(V){x=s*.13;y=.35;z=-.238}
 if(bag||carry&&side||N&&side){x=(wide+.124)*s;y=-.11+.5*load+.43*N;z=-.145-.39*load-.45*N+.11*move*s*sway}
 if(H){x=s*.57;y=.14;z=.15}
 if(Y||D){x=s*(.36+.13*D);y=.43+.53*Y-.31*D;z=-.115-.06*D}
 let goal=h.hands[s+1]??=[x,y,z];x=goal[0]+=(x-goal[0])*e;y=goal[1]+=(y-goal[1])*e;z=goal[2]+=(z-goal[2])*e
 // Solve two bones to grip point, elbow pole out and behind
 let dx=x-xx,dy=y-.443,dz=z,len=hypot(dx,dy,dz)||1,dist=min(.596,len),ux=dx/len,uy=dy/len,uz=dz/len,mid=dist*.5,bow=sqrt(.09-mid*mid),px=s*.56,py=-1,pz=.86,dot=ux*px+uy*py+uz*pz;px-=dot*ux;py-=dot*uy;pz-=dot*uz;let a0=bow/max(.001,hypot(px,py,pz)),ex=ux*mid+px*a0,ey=uy*mid+py*a0,ez=uz*mid+pz*a0,fx=ux*dist-ex,fy=uy*dist-ey,fz=uz*dist-ez
 const angle=(y,z)=>{let a=atan2(-z,-y);return a<-1.65?a+PI*2:a}
 part(2,body,xx,.443,0,angle(ey,ez),asin(max(-1,min(1,ex/.3))))
 part(3,body,xx+ex,.443+ey,ez,angle(fy,fz),asin(max(-1,min(1,fx/.3))))
 x=xx+ux*dist;y=.443+uy*dist;z=uz*dist
 let open=Y||R&&!side||V&&!side||D
 part(open?10:4,body,x,y,z,open?-2.85:G?gunA:W?pipeA:.25,s>0?0:PI)
 if(side){ox=x;oy=y;oz=z}
}
if(armed&&G){let gun=part(L?131:130,body,ox,oy,oz,gunA);if(F>.59)part(134,gun,0,.061,L?-.48:-.204)}
if(armed&&W)part(n===5?129:128,body,ox,oy,oz,pipeA)
if(carry||bag)part(bag?133:132,body,ox,oy,oz,-tilt+.26*move*cos(gait),.08,load||N?0:1.4)
while(a.length>i)destroy(a.pop())
}
