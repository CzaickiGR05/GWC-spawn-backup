import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=520
export const shader=material().replace('return Painted_(color,',`let p=c.at;let n=c.normal;let coord=select(select(p.xy,p.zy,abs(n.x)>.7),p.xz,abs(n.y)>.7);let grain=fract(sin(dot(floor(coord*58.),vec2f(18.61,3.9)))*652.);color*=.89+.18*grain;
if(color.b>color.r*1.65 && abs(n.y)<.7){let ray=reflect(normalize(p-camera.at),n);let h=smoothstep(-.14,.23,ray.y+.046*sin(ray.x*41.));let q=fract(coord/vec2f(1.72,3.36));let tinting=fract(sin(dot(floor(coord/vec2f(1.72,3.36)),vec2f(1.27,41.)))*187.);color=mix(vec3f(.011,.038,.043),vec3f(.28,.45,.52),h)*(.52+tinting*.33);if(min(q.x,q.y)<.03){color*=.18;}}
else if(color.r>.36){let q=fract(coord/vec2f(2.52,1.27));color*=.68+.32*smoothstep(.0,.014,min(q.x,q.y));}return Painted_(color,`)
export function mesh(m){build(m,g=>{
const W=[.86,.009,118],S=[.63,.012,148],D=[.31,.009,180],G=[.34,.062,215],K=[.22,.006,125],R=[.47,.067,29],A=[.42,.006,105],Y=[.84,.142,82],L=[.98,.02,90],pi=Math.PI
function paint(c){g.color(...c);g.roughness(c===G?.13:c===A?.89:.43);g.metalness(c===G?.56:c===A?0:.25);g.emissive(...L,c===L?2:0)}
function lid(c,a){paint(c);for(let i=2;i<a.length;i++)g.tri(a[0],a[i-1],a[i])}
function join(c,a,b){paint(c);for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function slab(c,a,y,h){let row=y=>a.map(([x,z])=>[x,y,z]);join(c,row(y),row(y+h));lid(c,row(y+h));lid(c,row(y))}
function box(c,x,y,z,w,h,d){let a=w/2,b=d/2;slab(c,[[x-a,z-b],[x+a,z-b],[x+a,z+b],[x-a,z+b]],y,h)}
function line(c,x,z,X,Z,w,y=.34,h=.025){let l=Math.hypot(X-x,Z-z)*2/w,a=(Z-z)/l,b=(x-X)/l;slab(c,[[x+a,z+b],[X+a,Z+b],[X-a,Z-b],[x-a,z-b]],y,h)}
function disk(c,x,z,r,y,h){slab(c,Array.from({length:80},(_,i)=>[x+r*Math.cos(i*pi/40),z+r*Math.sin(i*pi/40)]),y,h)}
function arc(c,x,z,r,w,y,a=0,b=2*pi){paint(c);let P=(t,R)=>[x+R*Math.cos(t),y,z+R*Math.sin(t)];for(let i=0;i<96;i++){let t=a+(b-a)*i/96,u=t+(b-a)/96;g.quad(P(t,r),P(t,r+w),P(u,r+w),P(u,r))}}
function emblem(x,y,z,s,roof=false,c=D){g.save();g.translate(x,y,z);if(roof)g.rotate(-pi/2,0,0);g.scale(s,s,s);let p=(x,y)=>[x,y,0];paint(c);for(let i=0;i<84;i++){let t=i*pi/42,u=t+pi/42,f=(t,r)=>p(r*Math.cos(t),r*Math.sin(t));if(i<49||i>53)g.quad(f(t,.82),f(t,.98),f(u,.98),f(u,.82))}g.quad(p(-1,-.94),p(-.69,-.94),p(.34,1.3),p(.05,1.3));g.quad(p(.11,.09),p(.38,.31),p(.38,1.3),p(.11,1.3));g.quad(p(-.42,-.24),p(.24,-.24),p(.24,.01),p(-.42,.01));g.tri(p(.2,-.4),p(.56,-.12),p(.2,.17));g.quad(p(.11,-.58),p(.38,-.58),p(.38,-.34),p(.11,-.13));g.restore()}
// elevated command crescent, plinth recessed behind the approach
let curve=[];for(let i=0;i<=32;i++){let t=i*pi/64;curve.push([-3-31*Math.cos(t),-17+29*Math.sin(t)])}curve.push([18,12],[18,-35],[-34,-35]);
box(G,-1,.18,-10,35,7,32);box(D,2,6,-10,44,1.4,34)
for(let [c,y,h] of [[S,7,1],[W,8,1],[G,9,11.3],[W,20.3,1.8],[S,22.1,.35]])slab(c,curve,y,h)
for(let i=0;i<32;i++){let [x,z]=curve[i],[a,b]=curve[i+1];line(S,x,z,a,b,.18,14.5,.13);box(D,x,8.77,z,.13,11.8,.16)}
for(let x=-2;x<18;x+=2.5)box(S,x,7,12.24,.024,15,.017);box(W,7.5,7,12,21,15.2,.46);emblem(3,17.6,12.26,2.02)
// folding east wing, dark diagonal window
for(let [y,h,c] of [[.2,6,D],[6.2,1,S],[7.2,13,G],[20.2,.7,W]])box(c,32,y,-11,29,h,38)
function face(c,...points){paint(c);g.quad(...points.map(([x,y])=>[x,y,12.21]))}
box(G,32,7,10,29,14,4);face(W,[17.5,7],[47,7],[47,10],[17.5,17]);face(W,[17.5,21],[47,21],[47,16],[17.5,22.2]);box(W,45,7,12.2,5,14,.5)
for(let j=0;j<3;j++)face(S,[18,18+j],[43,12+j],[43,12.09+j],[18,18.09+j]);
for(let x of [-14,-6,2,10]){box(S,x,.25,6.12,.26,6,.31);box(S,x,3.8,6.2,8,.15,.24)}box(D,0,4.5,7,12,.36,5);for(let i=-2;i<=2;i++)box(W,i*1.49,.35,6.3,.066,4,.11)
function plant(x,z,y){box(D,x,y,z,6,.35,4);box(S,x,y+.35,z,5.6,1.1,3.6);for(let d of [-1.24,1.24]){disk(K,x+d,z,1,y+1.45,.11);for(let j=-3;j<=3;j++)box(S,x+d,y+1.56,z+.22*j,1.56,.04,.05)}}
for(let x of [-20,-10,0,10]){plant(x,-25,22.45);box(S,x,22.45,-14,7,.32,10);for(let j=0;j<8;j++)box(G,x,22.78,-18+j*1.15,6.8,.09,1)}
for(let x of [-11,10]){disk(S,x,0,1,22.44,1.6);disk(R,x,0,1.1,24,.45);disk(L,x,0,.26,24.46,.19)}
// aviation hall, glazed bays and standing seam roof
box(S,-128,.16,-47,139,15,52);box(G,-128,1,-20.9,138,13,.5);box(W,-128,15,-47,142,1.3,55);box(D,-128,14,-20,140,1,1)
for(let i=0;i<=34;i++){let x=-196+i*4;box(S,x,.32,-20.45,.29,14,.48);box(W,x,16.3,-47,.11,.12,54);if(i<28&&i%3===0)plant(x,-49,16.36)}
for(let j=0;j<13;j++)box(S,-128,1+j,-20.6,137,.072,.1);emblem(-82,16.49,-46,12,true);box(A,-125,.2,-9,151,.15,24)
for(let x=-190;x<-65;x+=12)box(W,x,.35,-9,.12,.03,21)
// operations, waterside labs and security gate
function office(x,z,w,d,h,c){box(D,x,.13,z,w,h,d);box(G,x,1,z,w+.2,h-2,d+.2);for(let y=0;y<h;y+=4){box(c,x,y+.6,z,w+.65,.66,d+.65);for(let j=2;j<w;j+=4)box(c,x-w/2+j,y+.4,z+d/2,.24,4,.36)}box(c,x,h,z,w+1,.53,d+1);box(A,x,h+.52,z,w-.7,.13,d-.7);for(let j=5;j<w-2;j+=12)plant(x-w/2+j,z,h+.65)}
office(66,-18,20,68,9,S);office(34,-64,79,22,10,D);office(-27,95,44,14,5,R);office(-23,96,17,11,10,R);office(-162,71,66,24,8,D);office(-178,36,33,17,5,D);office(-113,87,29,28,6,S);office(64,52,17,44,7,S)
for(let x of [0,7]){box(S,x,.31,96,.5,1.1,.5);box(R,x,1.4,96,5.9,.17,.17);for(let j=-2;j<=2;j++)box(W,x+j,1.39,96,.42,.2,.19)}
// curved vehicle loop with inset lane lines
function road(points,w=10){for(let k=0;k<points.length-1;k++){let [x,z]=points[k],[a,b]=points[k+1];line(A,x,z,a,b,w,.31,.06);disk(A,x,z,w/2,.31,.06);let n=Math.floor(Math.hypot(a-x,b-z)/6);for(let i=0;i<n;i++){let X=x+(a-x)*i/n,Z=z+(b-z)*i/n;line(W,X,Z,X+(a-x)*.42/n,Z+(b-z)*.42/n,.11,.378)}}}
road([[40,130],[40,113],[9,84],[-19,75],[-100,75],[-142,48],[-142,9],[-123,-5]]);road([[3,86],[3,111],[39,122]]);road([[-19,75],[19,71],[37,63],[49,49],[51,20],[51,-45],[-41,-45],[-44,-6],[-64,0],[-143,9]]);road([[-11,76],[-14,49]],6)
for(let i=0;i<22;i++){let x=-142+i*7;box(S,x,.3,81,.16,5,.16);box(S,x,5.3,80.5,.26,.13,1.19);box(L,x,5.24,80.08,.23,.06,.46)}
for(let [x,z] of [[-59,37],[-86,56],[-110,22],[19,33]]){disk(S,x,z,4,.31,.25);disk(D,x,z,3.65,.55,.07);line(S,x,z,x+11,z+16,1.5,.32,.04)}
for(let i=0;i<17;i++){let a=i*.088;line(S,-15+20*Math.cos(a),39+20*Math.sin(a),-15+20*Math.cos(a+.088),39+20*Math.sin(a+.088),1,.31,1.15);line(W,-15+20*Math.cos(a),39+20*Math.sin(a),-15+20*Math.cos(a+.088),39+20*Math.sin(a+.088),1.08,1.46,.11)}
for(let i=0;i<6;i++)box(S,-15,.3,59-i*.49,7,.15*(i+1),.5);
for(let i=0;i<4;i++)box(S,-15,.4,19+i*.49,8,.2*(i+1),.5);
box(S,-12,.21,19,39,.2,26);disk(D,-15,39,19,.29,.78);disk(A,-15,39,18.7,1.07,.13);arc(W,-15,39,17,.4,1.21);arc(Y,-15,39,14,.22,1.22);arc(S,-15,39,15,.07,1.22);
for(let i=0;i<32;i++){let t=i*pi/16;arc(i%4?L:Y,-15,39,17.7,.38,1.24,t,t+.039)}
// parked swept wing interceptor
 g.save();g.translate(-15,1.23,39);g.rotate(0,-.46,0);let prev;for(let [z,w,h,y] of [[13,.24,.18,2],[8,2.3,1.12,2.35],[4,3.5,1.64,2.5],[-3,4.2,1.55,2.4],[-10,2.41,.93,2.3]]){let row=[[-w,y,z],[-w*.55,y+h,z],[w*.55,y+h,z],[w,y,z],[w*.48,y-h,z],[-w*.48,y-h,z]];if(prev)join(A,prev,row);else lid(D,row);prev=row}lid(D,prev);let canopy;for(let [z,w,h] of [[9,.64,3.46],[6,1.6,4.68],[3,1.55,4.54],[1,1.4,4]]){let a=[[-w,3,z],[-w*.64,h,z],[w*.64,h,z],[w,3,z]];if(canopy)join(G,canopy,a);else lid(G,a);lid(D,a);canopy=a}for(let s of [-1,1]){slab(D,[[2*s,3],[5*s,2],[6*s,-5],[2*s,-8]],3,.38);slab(R,[[6*s,.8],[12*s,-4.3],[7*s,-1.22]],2.94,.08);box(K,s*4,1.7,-8,1.95,1.42,.68);box(S,s*4,3.41,-3,.23,.1,6)}
for(let s of [-1,1]){slab(S,[[2*s,6],[14*s,-5],[13*s,-8],[2*s,-5]],2.48,.39);slab(D,[[3*s,4],[12*s,-5],[4*s,-3]],2.9,.18);box(D,s*4,1.55,-3,2.4,1.77,10);box(K,s*4,1.72,2,2,.95,.21);box(D,s*2,0,-4,.46,1.67,1.12);paint(S);g.quad([s*4,3,-8],[s*4,3,-3],[s*7,8,-9],[s*7,8,-11]);box(L,s*13.6,2.8,-5,.23,.15,.26)}box(K,0,0,6,.46,1.6,.8);g.restore()
})}
