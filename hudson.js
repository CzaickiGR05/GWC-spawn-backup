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
// Ground floor. Continuous slab, no scene change.
const oak=[.36,.069,41],wal=[.26,.042,33],ink=[.23,.026,253],ice=[.8,.126,206],gold=[.68,.102,72],linen=[.78,.023,84]
function wall(x,z,w,d,c=W){box(c,x,.36,z,w,5.66,d)}
function rail(x,z,X,Z,y){line(S,x,z,X,Z,.07,y,.07)}
function portal(x,z){for(let s of [-1,1]){box(D,x+s*2.84,.4,z,.32,4.15,.56);box(L,x+s*2.65,.5,z+.22,.05,3.93,.06)}box(D,x,4.42,z,6,1.56,.55);box(L,x,4.4,z,5.31,.07,.53)}
box(linen,-1,.2,-1.5,35,.21,15);box(D,2,6,-10,44,1.4,34)
for(let s of [-1,1]){wall(s*9.7,6,13.5,.22,G);for(let i=0;i<7;i++)box(S,s*(3.3+i*2.13),.38,6.15,.12,5.65,.24);disk(S,s*3.75,3,.24,.38,5.62);disk(S,s*3.75,-5,.24,.38,5.62);wall(s*6,3.5,.26,5);wall(s*6,-6,.26,6);box(D,s*6,4,-1,.31,2,4);box(L,s*6,3.93,-1,.29,.07,4);box(G,s*5.77,.42,-6,.14,4.4,5.7);box(S,s*5.5,.41,-6,.6,.43,5.4);box(ink,s*5.4,.84,-6,.74,.16,5.4);wall(s*10,-9,14,.24);box(S,s*2,.41,0,.09,.02,11)}
portal(0,6);portal(0,-9);wall(-17.5,6,2,.23,G);wall(16.45,-10,.22,32);wall(-18.4,-1.5,.22,15);wall(-1,-26,35,.25,D)
for(let j=0;j<9;j++){box(W,0,5.84,4-j*1.53,11.8,.16,1.33);box(L,0,5.8,4-j*1.53,8,.05,.14)}
function seat(x,z,r){g.save();g.translate(x,0,z);g.rotate(0,r,0);disk(D,0,0,.32,.42,.08);disk(S,0,0,.054,.5,.4);box(ink,0,.87,0,.71,.16,.62);box(ink,0,.96,-.3,.72,.75,.12);for(let s of [-1,1]){box(S,s*.34,1,0,.042,.23,.06);box(D,s*.34,1.22,0,.07,.05,.45)}g.restore()}
function bench(x,z,w,d,c=S){for(let a of [-1,1])for(let b of [-1,1])box(D,x+a*(w/2-.11),.4,z+b*(d/2-.12),.085,.92,.085);box(c,x,1.31,z,w,.11,d);box(D,x,.62,z,w-.15,.07,d-.18)}
// rosewood strategy library
for(let i=0;i<40;i++)box(i%3?oak:wal,6.2+i*.256,.41,-1.5,.251,.04,14.8)
for(let i=0;i<13;i++){box(wal,6.5+i*.78,.41,-8.81,.77,5.56,.17);box(oak,16.25,.4,-8.3+i*1.12,.18,5.6,1.1)}
for(let j=0;j<14;j++)for(let i=0;i<10;i++)box(L,6.73+i*.98,5.77,5-j, .81,.09,.8)
disk(wal,11.8,-2,.71,.42,.78);disk(oak,11.8,-2,2.18,1.19,.16);disk(linen,11.8,-2,1.77,1.35,.035)
for(let i=0;i<8;i++){let t=i*pi/4;seat(11.8+2.66*Math.sin(t),-2+2.66*Math.cos(t),t+pi);box(W,11.8+1.51*Math.sin(t),1.39,-2+1.51*Math.cos(t),.32,.03,.42)}
for(let i=0;i<6;i++){box(wal,7.7,.48+i*.51,3.24,2.9,.065,.5);for(let j=0;j<22;j++)box([R,oak,linen,G,ink][(i+j)%5],6.37+j*.126,.55+i*.51,3.24,.114,.26+.042*((i*7+j)%4),.34)}
for(let x of [8,15]){disk(gold,x,-7,.05,.42,1.72);disk(L,x,-7,.39,2,.51)}box(ink,11.4,.45,-7.4,5,.53,1.26);box(ink,11.4,.98,-7.91,5,.76,.26)
// containment lab
for(let j=0;j<10;j++){let z=5-j*1.4;box(S,-18,.42,z,.65,5.42,1.36);box(W,-17.61,.55,z,.16,4.9,1.26);disk(D,-17.44,z,.1,1.42,1.89);for(let i=0;i<4;i++)box(i===1?ice:K,-17.51,3.4,z+i*.22-.3,.12,.2,.14);box(L,-12,5.71,z,9,.17,.42)}
for(let z of [-5,2.6]){bench(-12,z,6,1.48);for(let i=0;i<10;i++){let x=-14.65+i*.53;disk(i%2?G:S,x,z,.15,1.42,.34+.18*(i%3));disk(D,x,z,.076,1.76+.18*(i%3),.14);disk(W,x,z,.085,1.89+.18*(i%3),.05)}box(D,-9.6,1.43,z,.15,1.47,.15);box(S,-10.2,2.83,z,1.36,.09,.09)}
box(D,-12,.45,-8.72,5.5,4.68,.3);for(let s of [-1,1]){box(S,-12+s*1.18,.45,-8.51,2.34,4.24,.17);box(ink,-12+s*1.16,2.3,-8.38,1.83,.56,.12)}
// tactical gallery
box(ink,2.25,.28,-17.5,28.5,.13,17);wall(-12,-11,.26,4,D);wall(-12,-23,.26,6,D);box(D,-12,4,-16.5,.26,2,7)
for(let i=0;i<11;i++){let x=-11+i*2.64;box(S,x,5.54,-17.6,.4,.47,16.4);box(L,x,5.53,-17.6,.17,.03,12);box(S,x,.42,-25.75,.35,5.6,.3);box(G,x+1.3,.44,-25.76,2.22,5.34,.27)}
function display(x,y,z,w,h){box(K,x,y,z,w,.0+h,.16);box(G,x,y+.1,z+.1,w-.22,h-.2,.09);for(let j=0;j<13;j++){let l=w*(.15+.21*Math.sin(j*47)**2);box(j%4?ice:L,x-w*.41+l*.5,y+h*(.13+j*.056),z+.16,l,.035,.025)}for(let i=0;i<19;i++)box(ice,x+w*(.025+i*.021),y+h*.18,z+.16,.086,h*(.15+.52*Math.sin(i*4)**2),.026)}
display(0,1,-25.38,10,4);for(let s of [-1,1]){bench(s*6,-20,5,1.45);for(let j=-1;j<=1;j++){display(s*6+j*1.47,1.42,-20,1.3,.89);seat(s*6+j*1.47,-18.7,pi)}}
disk(S,0,-16,2,.41,.72);disk(D,0,-16,2.48,1.12,.27);arc(L,0,-16,2.19,.063,1.4);for(let j=0;j<52;j++){let x=Math.sin(j*3.7)*1.45,z=Math.cos(j*5)*1.25;box(j%4?G:ice,x,1.4,z-16,.21,.15+.86*Math.sin(j*53)**4,.24)}
// fabrication bay and enclosed ascending gangway
box(S,-21,.18,-17.5,18,.23,17);box(D,-21,6,-17.5,18,.45,17);wall(-24,-9,12,.24);wall(-23,-26,14,.24);wall(-30,-11,.2,4);wall(-30,-22,.2,8)
for(let j=0;j<6;j++){let x=-14-j*2.72;box(L,x,5.81,-17.5,.85,.2,13);box(D,x,.4,-25,2.5,4.62,1.28);for(let i=0;i<5;i++){box(S,x,.65+i*.81,-24.25,2.47,.12,.53);for(let k=0;k<4;k++)box([A,R,ink,D][k],x-.89+k*.58,.78+i*.81,-24.24,.49,.31+.09*(k%3),.4)}}
for(let x of [-16,-23]){bench(x,-21,4.4,1.68);bench(x,-11,4.4,1.68);seat(x,-19.41,pi);display(x,1.42,-21,1.55,1);for(let i=0;i<5;i++){disk(D,x+i*.63-1.3,-11,.22,1.42,.25);disk(gold,x+i*.63-1.3,-11,.12,1.66,.14)}}
// bridge crosses above perimeter road to the hangar's apron
for(let i=0;i<26;i++){let h=.415+i*.2;box(S,-26.2-i*.42,.31,-15.5,.423,h-.31,4.94);box(S,-62.3-i*.42,.32,-15.5,.423,5.405-i*.2,4.94)}
box(S,-49.54,5.11,-15.5,25.46,.31,5);
for(let z of [-13,-18]){for(let i=0;i<18;i++){let x=-37-i*1.48;box(S,x,5.4,z,.09,3.82,.11);box(G,x,5.4,z,1.47,1,.08)}rail(-37,z,-62,z,8.92)}box(W,-49.6,9,-15.5,26,.24,5.3)

for(let [c,y,h] of [[S,7,1],[W,8,1],[G,9,11.3],[W,20.3,1.8],[S,22.1,.35]])slab(c,curve,y,h)
for(let i=0;i<32;i++){let [x,z]=curve[i],[a,b]=curve[i+1];line(S,x,z,a,b,.18,14.5,.13);box(D,x,8.77,z,.13,11.8,.16)}
for(let x=-2;x<18;x+=2.5)box(S,x,7,12.24,.024,15,.017);box(W,7.5,7,12,21,15.2,.46);emblem(3,17.6,12.26,2.02)
// folding east wing, dark diagonal window
for(let [y,h,c] of [[.2,6,D],[6.2,1,S],[7.2,13,G],[20.2,.7,W]])box(c,32,y,-11,29,h,38)
function face(c,...points){paint(c);g.quad(...points.map(([x,y])=>[x,y,12.21]))}
box(G,32,7,10,29,14,4);face(W,[17.5,7],[47,7],[47,10],[17.5,17]);face(W,[17.5,21],[47,21],[47,16],[17.5,22.2]);box(W,45,7,12.2,5,14,.5)
for(let j=0;j<3;j++)face(S,[18,18+j],[43,12+j],[43,12.09+j],[18,18.09+j]);
box(D,0,4.5,7,12,.36,5);
function plant(x,z,y){box(D,x,y,z,6,.35,4);box(S,x,y+.35,z,5.6,1.1,3.6);for(let d of [-1.24,1.24]){disk(K,x+d,z,1,y+1.45,.11);for(let j=-3;j<=3;j++)box(S,x+d,y+1.56,z+.22*j,1.56,.04,.05)}}
for(let x of [-20,-10,0,10]){plant(x,-25,22.45);box(S,x,22.45,-14,7,.32,10);for(let j=0;j<8;j++)box(G,x,22.78,-18+j*1.15,6.8,.09,1)}
for(let x of [-11,10]){disk(S,x,0,1,22.44,1.6);disk(R,x,0,1.1,24,.45);disk(L,x,0,.26,24.46,.19)}
// aviation hall, glazed bays and standing seam roof
box(S,-128,.12,-47,139,.29,52);box(W,-128,.4,-72.8,139,15,.4);for(let x of [-197.3,-58.7])box(S,x,.4,-47,.4,15,52);for(let x of [-81,-69])box(S,x,.4,-20.9,.23,13.6,.55);box(S,-75,7.92,-20.9,12,.16,.55);
for(let i=0;i<22;i++){let x=-194+i*6.25;box(W,x,14,-47,.46,1,52);box(L,x,13.91,-47,.17,.12,40);box(S,x,.4,-71.8,.83,14,1.3);for(let j=0;j<8;j++){let z=-68+j*6;box(D,x,.412,z,5.68,.021,5.4);box(G,x,.44,z,5.25,.014,5.1);line(S,x-2.6,z-2.5,x+2.6,z+2.5,.12,.46,.01)}}
box(W,-75,.43,-71,16,14,1);emblem(-75,9,-70.44,3.6);for(let i=0;i<13;i++){let x=-96-i*7;box(D,x,.47,-32,2,1.15,1.5);box(S,x,1.62,-32,2.11,.13,1.59);box(Y,x,1,-31.22,.55,.12,.05)}
box(W,-128,15,-47,142,1.3,55);box(D,-128,14,-20,140,1,1)
for(let i=0;i<=34;i++){let x=-196+i*4;if(x< -81||x> -69)box(S,x,.32,-20.45,.29,14,.48);box(W,x,16.3,-47,.11,.12,54);if(i<28&&i%3===0)plant(x,-49,16.36)}
for(let j=0;j<=4;j++){let y=.47+j*3.36;for(let [x,w] of [[-139,116],[-65,12],[-75,12]])if(x!==-75||y>8)box(S,x,y,-20.71,w,.094,.26)}emblem(-82,16.49,-46,12,true);box(A,-125,.2,-9,151,.15,24)
for(let x=-190;x<-65;x+=12)box(W,x,.35,-9,.12,.03,21)
// operations, waterside labs and security gate
function office(x,z,w,d,h,c){box(D,x,.13,z,w,h,d);box(G,x,1,z,w+.2,h-2,d+.2);for(let y=0;y<h;y+=4){box(c,x,y+.6,z,w+.65,.66,d+.65);for(let j=2;j<w;j+=4)box(c,x-w/2+j,y+.4,z+d/2,.24,4,.36)}box(c,x,h,z,w+1,.53,d+1);box(A,x,h+.52,z,w-.7,.13,d-.7);for(let j=5;j<w-2;j+=12)plant(x-w/2+j,z,h+.65)}
office(66,-18,20,68,9,S);office(34,-64,79,22,10,D);office(-27,95,44,14,5,R);office(-23,96,17,11,10,R);office(-162,71,66,24,8,D);office(-178,36,33,17,5,D);office(-113,87,29,28,6,S);office(64,52,17,44,7,S)
for(let x of [0,7]){box(S,x,.31,96,.5,1.1,.5);box(R,x,1.4,96,.17,5.9,.17);for(let j=-2;j<=2;j++)box(W,x,1.39+j*.53,96,.22,.2,.22)}
// curved vehicle loop with inset lane lines
// asphalt and markings continue directly on the terrain
for(let x of [11,49]){box(D,x,.22,102,.15,6,.15);box(S,x,6,101,.21,.16,2);box(L,x,5.89,100.25,.35,.1,.68)}
for(let i=0;i<22;i++){let x=-142+i*7;box(S,x,.3,81,.16,5,.16);box(S,x,5.3,80.5,.26,.13,1.19);box(L,x,5.24,80.08,.23,.06,.46)}
for(let [x,z] of [[-59,37],[-86,56],[-110,22],[19,33]]){disk(S,x,z,4,.31,.25);disk(D,x,z,3.65,.55,.07);line(S,x,z,x+11,z+16,1.5,.32,.04)}
for(let i=0;i<17;i++){let a=i*.088;line(S,-15+20*Math.cos(a),39+20*Math.sin(a),-15+20*Math.cos(a+.088),39+20*Math.sin(a+.088),1,.31,1.15);line(W,-15+20*Math.cos(a),39+20*Math.sin(a),-15+20*Math.cos(a+.088),39+20*Math.sin(a+.088),1.08,1.46,.11)}
for(let i=0;i<6;i++)box(S,-15,.3,59-i*.49,7,.15*(i+1),.5);
for(let i=0;i<4;i++)box(S,-15,.4,19+i*.49,8,.2*(i+1),.5);
box(S,-12,.21,19,39,.2,26);disk(D,-15,39,19,.29,.78);disk(A,-15,39,18.7,1.07,.13);arc(W,-15,39,17,.4,1.21);arc(Y,-15,39,14,.22,1.22);arc(S,-15,39,15,.07,1.22);
for(let i=0;i<32;i++){let t=i*pi/16;arc(i%4?L:Y,-15,39,17.7,.38,1.24,t,t+.039)}
// parked swept wing interceptor
for(let [px,py,pz] of [[-15,1.23,39],[-112,.47,-52],[-159,.47,-52]]){ g.save();g.translate(px,py,pz);g.rotate(0,-.46,0);let prev;for(let [z,w,h,y] of [[13,.24,.18,2],[8,2.3,1.12,2.35],[4,3.5,1.64,2.5],[-3,4.2,1.55,2.4],[-10,2.41,.93,2.3]]){let row=[[-w,y,z],[-w*.55,y+h,z],[w*.55,y+h,z],[w,y,z],[w*.48,y-h,z],[-w*.48,y-h,z]];if(prev)join(A,prev,row);else lid(D,row);prev=row}lid(D,prev);let canopy;for(let [z,w,h] of [[9,.64,3.46],[6,1.6,4.68],[3,1.55,4.54],[1,1.4,4]]){let a=[[-w,3,z],[-w*.64,h,z],[w*.64,h,z],[w,3,z]];if(canopy)join(G,canopy,a);else lid(G,a);lid(D,a);canopy=a}for(let s of [-1,1]){slab(D,[[2*s,3],[5*s,2],[6*s,-5],[2*s,-8]],3,.38);slab(R,[[6*s,.8],[12*s,-4.3],[7*s,-1.22]],2.94,.08);box(K,s*4,1.7,-8,1.95,1.42,.68);box(S,s*4,3.41,-3,.23,.1,6)}
for(let s of [-1,1]){slab(S,[[2*s,6],[14*s,-5],[13*s,-8],[2*s,-5]],2.48,.39);slab(D,[[3*s,4],[12*s,-5],[4*s,-3]],2.9,.18);box(D,s*4,1.55,-3,2.4,1.77,10);box(K,s*4,1.72,2,2,.95,.21);box(D,s*2,0,-4,.46,1.67,1.12);paint(S);g.quad([s*4,3,-8],[s*4,3,-3],[s*7,8,-9],[s*7,8,-11]);box(L,s*13.6,2.8,-5,.23,.15,.26)}box(K,0,0,6,.46,1.6,.8);g.restore()}

// Quantum Tunnel • east aviation bay
 g.save();g.translate(-77.5,.47,-43.5)
 const gun=[.286,.018,224],rim=[.48,.019,198],rubber=[.162,.007,205],aqua=[.79,.135,185],brass=[.62,.087,75]
 function rod(c,a,b,r,n=8){let [x,y,z]=b.map((v,i)=>v-a[i]),d=Math.hypot(x,y,z),h=Math.hypot(x,z),u=h?z/h:1,v=h?-x/h:0;function ring(o){return Array.from({length:n},(_,i)=>{let t=i*2*pi/n,l=r*Math.cos(t),k=r*Math.sin(t)/d;return [o[0]+u*l+v*y*k,o[1]+h*k,o[2]+v*l-u*y*k]})}join(c,ring(a),ring(b))}
 function led(c){paint(c);if(c===aqua)g.emissive(...aqua,1.7)}
 function tier(c,r,R,y,Y,n=96){let row=(r,y)=>Array.from({length:n},(_,i)=>[r*Math.cos(2*pi*i/n),y,r*Math.sin(2*pi*i/n)]);join(c,row(r,y),row(R,Y))}
 disk(rubber,0,0,3.45,0,.32);tier(gun,3.4,2.96,.32,1.32);tier(rubber,2.96,4.78,1.32,2.07);tier(rim,4.78,4.88,2.07,2.18);disk(gun,0,0,4.9,2.18,.18);disk(A,0,0,4.62,2.36,.04)
 for(let r of [1.1,1.24,3.42,4.26,4.55])arc(r===3.42?aqua:rubber,0,0,r,.052,2.415)
 for(let i=0;i<24;i++){g.save();g.rotate(0,i*pi/12,0);box(rubber,0,2.408,2.38,.022,.012,3.65);box(S,0,2.37,4.74,.21,.025,.12);box(gun,0,1.39,3.5,.68,.62,.64);box(rim,0,1.63,3.84,.48,.13,.07);g.restore()}
 // Eight caterpillar housings, rams and concentric C poles
 for(let i=0;i<8;i++){g.save();g.rotate(0,(i+.5)*pi/4,0);box(rubber,0,.03,4.58,1.76,.64,2.91);box(gun,0,.66,4.4,1.44,.22,2.44)
 for(let j=0;j<12;j++)box(j%3?gun:rim,0,.68,3.35+j*.236,1.83,.09,.17)
 for(let s of [-1,1]){rod(gun,[s*.55,.69,4.07],[s*.55,2.06,5.57],.23,12);rod(S,[s*.55,1.17,4.59],[s*.55,2.12,5.64],.15);rod(rubber,[s*.53,1,5.32],[s*.53,2,4.28],.16);rod(rim,[s*.83,1.15,4.59],[s*.25,1.15,4.59],.24);box(gun,s*.48,2.05,5.12,.22,.21,2.07)}
 box(K,0,2.22,5.43,1.58,.16,1.58);box(rim,0,2.39,5.43,1.32,.07,1.39);box(gun,0,2.46,5.55,.51,.23,.68)
 for(let j=0;j<4;j++){let r=[1.31,1.23,1.1,.78][j],p=t=>[j===1?.15:0,3.88+r*Math.sin(t),5.38+r*Math.cos(t)];for(let k=0;k<42;k++){let a=-1.74+k*.082;rod(j===2?aqua:j===3?rim:gun,p(a),p(a+.082),[.103,.045,.025,.022][j]);if(!j&&k%5===0){rod(S,p(a),p(a+.042),.119);let [x,y,z]=p(a);rod(rim,[x,y,z],[x,y-.33*Math.sin(a),z-.33*Math.cos(a)],.031)}}}
 box(R,0,2.53,5.91,.28,.1,.09);g.restore()}
 // suspended matrix of hexagonal coils and tension lines
 disk(rubber,0,0,2.3,11.85,1.24);disk(gun,0,0,2.6,11.8,.26);for(let j=0;j<3;j++)disk(rim,0,0,2.47,12.18+j*.35,.06)
 for(let i=-7;i<=7;i++)for(let j=-8;j<=8;j++){let x=(i+.5*(j&1))*.84,z=j*.73,r=Math.hypot(x,z);if(r>6.04)continue;let y=7.21+.033*r*r+.095*Math.sin(i*7+j*29);let ring=(r,y)=>Array.from({length:6},(_,k)=>[x+r*Math.sin(k*pi/3),y,z+r*Math.cos(k*pi/3)]);join(gun,ring(.401,y),ring(.401,y+.17));join(rim,ring(.401,y),ring(.3,y-.054));join(rubber,ring(.3,y-.054),ring(.227,y-.025));let a=ring(.227,y-.024);led((i+j)%4?aqua:S);for(let k=0;k<6;k++)g.tri(a[k],a[(k+1)%6],[x,y+.014,z]);for(let s of [-1,1])rod(K,[x+s*.26,y+.1,z],[x*.36+s*.08,11.91,z*.36],.024,5)}
 // ramp rises 2.4 m over 6.7 m, flush with the deck
 let edge=(x,z)=>[x,2.41*(11.3-z)/6.7,z];paint(rim);g.quad(edge(-1.21,4.6),edge(1.21,4.6),edge(1.21,11.3),edge(-1.21,11.3));for(let j=0;j<67;j++){let z=4.6+j*.1;paint(rubber);let f=(x,z)=>{let p=edge(x,z);p[1]+=.009;return p};g.quad(f(-1.12,z),f(1.12,z),f(1.12,z+.041),f(-1.12,z+.041))}
 for(let s of [-1,1]){rod(S,edge(1.22*s,4.6),edge(1.22*s,11.3),.077);for(let j=0;j<4;j++){let z=5+j*2,p=edge(1.21*s,z);rod(gun,p,[p[0],p[1]+.46,z],.04)}let a=edge(1.21*s,5),b=edge(1.21*s,11);a[1]+=.46;b[1]+=.46;rod(rim,a,b,.041)}
 g.restore()
})}
