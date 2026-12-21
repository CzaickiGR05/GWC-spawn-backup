import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=4
// Tangent-space pebble relief, with staggered rows of overlapping scales.
function scales(){let c=new OffscreenCanvas(256,256),a=c.getContext('2d'),im=a.createImageData(256,256)
for(let j=0;j<256;j++)for(let i=0;i<256;i++){let y=j%32/16-1,x=(i+16*(Math.floor(j/32)%2))%32/16-1,h=Math.max(0,1-x*x-y*y),k=(j*256+i)*4;im.data.set([128+210*x*h,128+210*y*h,255*h,255],k)}a.putImageData(im,0,0);return c}
export const textures={dragonRelief:{source:scales()}}
export const shader=material().split('fn fragment')[0].replace('uv: vec2f }','uv: vec2f, modelPos: vec3f }').replace('c.uv = v.uv;', 'c.uv = v.uv; c.modelPos=v.at;')+`
fn fragment(c:VertexOutput)->Lit{
 let id=floor(dragonCut(c.thing)/20.);let eye=normalize(camera.at-c.at);var n=normalize(c.normal);if(dot(n,eye)<0.){n=-n;}
 let q=c.modelPos;let base=c.color.rgb;let l=dot(n,normalize(vec3f(-.5,.84,-.38)));let edge=dot(n,eye);let uv=c.pixel.xy;
 let bump=textureSample(dragonRelief,repeatSampler,(q.xy+q.z*vec2f(.63,-.85))*select(7.,4.1,id==4.));
 if(id==1.){let a=base*(.81+.3*l+.035*cos(floor(q.y*72.)*3.));return Lit(a*.24,c.at,n,1.,0.,a*.74);}
 if(id==2.){let pencil=fract(52.982*fract(dot(floor(uv),vec2f(.06711,.00584))));let lines=step(.8,fract((uv.x+uv.y)*.17))+step(.9,fract((uv.x-uv.y)*.146));var a=base*(select(.63,1.14,l>.02)+.14*pencil+select(0.,.24,l>.72));if(l<.08){a*=1.-.18*lines;}if(edge<.17+.1*pencil){a=vec3f(.017,.007,.021);}return Lit(vec3f(0.),c.at,n,1.,0.,a);}
 var a=base;let hide=base.b>base.r*1.25 && c.material.x>.5;
 if(hide){let t=normalize(cross(n,select(vec3f(0,1,0),vec3f(1,0,0),abs(n.y)>.95)));n=normalize(n+(t*(bump.r-.5)+cross(n,t)*(bump.g-.5))*select(.47,.88,id==4.));a*=.83+.27*bump.b;}
 let glow=select(.084,.24+.17*(1.-edge),c.material.x>.86 && id==3.);return Lit(a,c.at,n,c.material.x,c.material.y,a*glow);
}`
const {sin,cos,PI,hypot}=Math
export function mesh(m,l,t){let id=Math.floor(t.dragonCut/20),n=t.dragonCut%20,R=id===1,C=id===2,L=id===3,S=id===4
build(m,g=>{
let P=R?[.54,.18,299]:C?[.32,.067,317]:L?[.56,.224,304]:[.365,.141,282],G=C?[.69,.221,33]:S?[.69,.144,61]:[.86,.17,87],O=C?G:S?[.57,.144,44]:R?[.59,.16,34]:[.71,.189,49],H=R?[.66,.114,59]:G,B=[.15,.04,305],W=[.99,.008,90],A=[P[0]+.11,P[1]*.72,P[2]],I=R?B:C?[.68,.16,235]:L?[.48,.21,297]:[.59,.186,33]
if(R)g.flat();else g.smooth(1.22)
function dye(c){g.color(c);g.roughness(c===G||c===H?.36:c===O?.92:c===I||c===B?.2:.68);g.metalness(c===G||c===H?.22:0)}
function join(a,b){for(let i=0;i<b.length;i++){let j=(i+1)%b.length;g.quad(a[i],a[j],b[j],b[i])}}
function oval(c,x,y,z,w,h=w,d=w,rz=0,rx=0){dye(c);g.save();g.translate(x,y,z);g.rotate(rx,0,rz);let last,N=R?7:18,M=R?4:12;for(let i=0;i<=M;i++){let row=[],a=i*PI/M;for(let j=0;j<N;j++){let b=j*2*PI/N;row.push([w*sin(a)*cos(b),h*cos(a),d*sin(a)*sin(b)])}if(last)join(last,row);last=row}g.restore()}
function tube(c,path,band=false,wide=1){let last,N=R?6:12,ref=Math.abs(path[0][2]-path.at(-1)[2])>Math.abs(path[0][0]-path.at(-1)[0]);for(let i=0;i<path.length;i++){let [x,y,z,r]=path[i],a=path[i-1]||path[i],b=path[i+1]||path[i],X=b[0]-a[0],Y=b[1]-a[1],Z=b[2]-a[2],D=hypot(X,Y,Z)||1;X/=D;Y/=D;Z/=D;let u=ref?0:-Y,v=ref?-Z:X,w=ref?Y:0,h=hypot(u,v,w)||1;u/=h;v/=h;w/=h;let row=[];for(let j=0;j<N;j++){let p=r*cos(j*2*PI/N),q=r*sin(j*2*PI/N);row.push([x+wide*(p*u+q*(Y*w-Z*v)),y+p*v+q*(Z*u-X*w),z+p*w+q*(X*v-Y*u)])}dye(band&&i%2===0?[c[0]*.82,c[1],c[2]]:c);if(last)join(last,row);if(i===0||i===path.length-1)for(let j=1;j<N-1;j++)g.tri(row[0],row[j],row[j+1]);last=row}}
if(n===0){let width=S?.263:L?.194:.225;oval(P,0,0,0,width,S?.241:.212,.441);tube(P,[[0,0,-.19,width],[0,.13,-.29,width*.82],[0,.31,-.34,L?.107:.145],[0,.46,-.37,.134]])
for(let i=0;i<7;i++){let y=-.138+i*.074,z=[-.33,-.398,-.425,-.437,-.445,-.446,-.439][i],w=width*(.87-.068*i);if(R)oval(A,0,y,z,w+.025,.085,.079);oval(G,0,y,z-.018,w,.069,.107);if(L)for(let s of [-1,1])tube(G,[[s*w*.72,y,z,.037],[s*(w+.041),y-.031,z+.018,0]])}
for(let i=0;i<6;i++){let z=-.14+i*.097,y=.18-.07*(z/.35)**2;tube(G,[[0,y,z,.056],[0,y+.08,z+.032,.036],[0,y+(C?.15:.108),z+.084,0]])}}
if(n===1){let w=S?.319:C?.21:L?.221:.264,h=S?.24:C?.257:.232,ex=S?.147:C?.083:.099,ez=S?-.205:C?-.173:-.197,mz=S?-.211:C?-.222:-.249,mw=S?.216:L?.149:C?.16:.226
oval(P,0,.018,0,w,h,.226);oval(B,0,-.157,mz+.026,mw*.94,.052,.156);oval(P,0,-.101,mz,mw,S?.081:.097,S?.127:.165)
for(let s of [-1,1]){let y=C&&s===1?.005:.047,eh=C&&s<0?.14:S?.078:R?.112:.093;oval(B,s*ex,y,ez+.005,.087,eh+.011,.055);oval(W,s*ex,y,ez,.081,eh,.059);oval(I,s*(ex-.011),y-.018,ez-.052,.05,.059,.019);oval(B,s*(ex-.011),y-.018,ez-.063,.034,.044,.014);oval(W,s*(ex-.026),y+.004,ez-.077,.013);oval(P,s*ex,y+eh*.83,ez,.12,.039,.067,s*(C?.51:R?.22:.36));oval(P,s*mw*.44,-.061,mz-(S?.091:.128),.037,.031,.034);oval(B,s*mw*.44,-.052,mz-(S?.118:.155),.015,.013,.011)
 tube(B,[[s*mw*.63,-.16,mz-.066,.009],[s*mw*.96,-.13,mz+.012,.01],[s*(w-.023),-.081,-.108,.003]])
 let horn=[];for(let i=0;i<=16;i++){let a=i/16;horn.push([s*(w*.61+(L?.29:C?.318:.213)*a),.159+(L?.114*a+.16*a**7:C?.31*a*a:.156*a+.163*a**3),.056+(C?.29:.223)*a,(S?.103:C?.061:.084)*(1-a*.68)*(i%2?.91:1)*(i===16?0:1)])}tube(H,horn,true)}
for(let i=0;i<3;i++){let z=-.11+i*.113,y=.205-.019*i,x=R?(i-1)*.093:C?(i-1)*.049:0;tube(G,[[x,y,z,.064],[x,y+.096,z+.024,.052],[x*(C?2.1:1.51),y+.186+(i===1?.061:0),z+(R?.021:L?.051:.127),0]],false,.68)}}
if(n===2){let w=S?.191:R?.202:.147;oval(P,0,-.018,-.078,w,.058,S?.117:.159);if(S||L)for(let s of [-1,1])tube(W,[[s*.109,.011,-.155,.022],[s*.11,.077,-.163,0]])}
if(n===3){let r=S?.127:L?.078:.099;oval(P,0,-.085,.015,r,.174,r*1.16);tube(P,[[0,-.128,.033,r*.83],[0,-.225,.042,r*.71],[0,-.327,-.008,r*.61]]);oval(R?A:P,0,-.348,-.049,r*1.15,.061,.132);for(let j=-1;j<=1;j++){let x=j*r*.68,z=-.137+.019*Math.abs(j);oval(P,x,-.36,z,r*.47,.047,.077);tube(R?A:C?G:S?[.845,.023,255]:[.94,.04,86],[[x,-.35,z-.041,.027],[x,-.362,z-.085,.022],[x,-.393,z-(S?.141:.115),0]])}}
if(n===4){let path=[];for(let i=0;i<=12;i++){let a=i/12,y=.22*a*a-.073*sin(a*PI),z=a*.83,r=.119-.083*a;path.push([0,y,z,r]);if(i%2===1)tube(G,[[0,y+r*.7,z,.036],[0,y+r+.067,z+.052,0]])}tube(P,path);let tip=[];for(let i=0;i<=10;i++){let a=i/10;tip.push([0,.22+.135*a-.098*a*a,.81+(R?.146:.282)*a,(S?.139:R?.064:.096)*(1-a)*(1+.68*sin(a*PI))*(i%2?.89:1)])}tube(C?P:R?O:G,tip,!C,C?1.64:.83)}
if([5,6,15,16].includes(n)){let s=n>10?-1:1,F=S||C?P:G,k=L?1.16:S?1.04:.89
function pt(x,y,z,r){return [s*x*k,y*k,z*k,r]}
let root=pt(0,0,0,.048),joint=pt(.27,.16,.041,.034),peak=pt(.51,.346,.055,.031);tube(F,[root,joint,peak]);tube(S?[.74,.026,270]:F,[peak,pt(.562,.399,.04,.018),pt(.642,.405,.066,0)])
let ends=[pt(.044,-.061,.44,.007),pt(.4,-.081,.57,.006),pt(.791,-.123,.53,.006),pt(1.095,-.112,.365,.005)]
for(let i=0;i<4;i++){let end=ends[i],rib=[];for(let j=0;j<=8;j++){let a=j/8;rib.push([peak[0]*(1-a)+a*end[0],peak[1]*(1-a)+a*end[1]+sin(a*PI)*(i===3?.121:.039),peak[2]*(1-a)+a*end[2],(.023-.017*a)*(i===3?1:.61)])}tube(i===0?F:i===3?F:S?P:G,rib);if(i===0){dye(O);g.tri(root,joint,end);g.tri(joint,peak,end)}if(i===3)continue
let last;for(let j=0;j<=8;j++){let row=[],a=j/8;for(let b=0;b<=8;b++){let v=b/8;let p=rib[j],e=ends[i+1];row.push([p[0]+a*v*(e[0]-end[0]),p[1]+a*v*(e[1]-end[1])+.072*a*a*sin(v*PI)+(i===2?.082:0)*v*sin(a*PI),p[2]+a*v*(e[2]-end[2])+.027*sin(v*PI)*sin(a*PI)])}dye(O);if(last)for(let b=1;b<=8;b++)g.quad(last[b-1],last[b],row[b],row[b-1]);last=row}}}
})}
