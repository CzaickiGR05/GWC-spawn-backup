import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=490
export const shader=material().replace('return Painted_(color,',`if(c.at.y>180.19 && c.at.y<180.4 && c.at.x> -2980.){let q=c.at.xz;let grain=fract(sin(dot(floor(q*vec2f(13.,99.)),vec2f(2.13,7.79)))*128.19);let wear=sin(q.x*2.15+sin(q.y*1.57))*sin(q.y*.77+q.x*.81);color*=.94+.12*grain+.08*wear;}if(color.b>color.r*1.6 && color.b<.24){let p=c.at;let r=reflect(normalize(p-camera.at),c.normal);let u=fract(p.y/3.45);let col=fract((p.x*.77+p.z*.62)/1.54);let rnd=fract(sin(floor(p.y/3.45)*19.+floor((p.x*.77+p.z*.62)/1.54)*8.)*141.34);let reflection=mix(vec3f(.019,.035,.061),vec3f(.23,.42,.61),smoothstep(-.28,.45,r.y+.13*sin(17.*r.x)));color=mix(color,reflection,.41)*(.74+.26*rnd);if(u<.065||col<.024){color*=.26;}if(rnd>.988&&u>.26&&u<.71){color+=vec3f(.118,.067,.036);}}return Painted_(color,`)+`
fn keep(c:VertexOutput)->bool{let a=c.at-vec3f(-3000.,181.,0.);let v=camera.at-vec3f(-3000.,181.,0.);let inside=v.x>18.&&v.x<35.1&&v.y>0.&&v.y<11.9&&abs(v.z)<14.;return !(inside&&a.y>.45&&a.y<11.6&&a.x>19.&&abs(a.z)>14.&&abs(a.z)<16.1);}`
export function mesh(m){build({vertex(x,y,z,...a){m.vertex(x,y+14*Math.min(1,Math.max(0,(y-12)/104)),z,...a)}},g=>{
const glass=[.342,.058,237],steel=[.65,.022,245],edge=[.82,.027,80],black=[.219,.025,250],blue=[.56,.13,222],light=[.99,.06,78];let pi=Math.PI
function paint(c){g.color(...c);g.metalness(c===glass?.51:.67);g.roughness(c===glass?.155:.28);g.emissive(...light,c===light?2.5:0)}
function join(c,a,b){paint(c);for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function ring(y,x,z,w,d,n=64,p=.6){return Array.from({length:n},(_,i)=>{let a=i*2*pi/n,F=q=>Math.sign(q)*Math.pow(Math.abs(q),p);return [x+w*F(Math.cos(a)),y,z+d*F(Math.sin(a))]})}
function shell(c,rows,p=.6){let prev;for(let row of rows){let a=ring(...row,64,p);if(prev)join(c,prev,a);else cap(c,a);prev=a}cap(c,prev)}
function cap(c,a){paint(c);for(let i=2;i<a.length;i++)g.tri(a[0],a[i-1],a[i])}
function beam(c,a,b,r,n=10){let [x,y,z]=b.map((q,i)=>q-a[i]),l=Math.hypot(x,y,z),h=Math.hypot(x,z),u=h?z/h:1,v=h?-x/h:0;let path=t=>Array.from({length:n},(_,i)=>{let k=i*2*pi/n,f=r*Math.cos(k),s=r*Math.sin(k)/l;return [t[0]+u*f+v*y*s,t[1]+h*s,t[2]+v*f-u*y*s]});join(c,path(a),path(b))}
// south-east prow, parallel to the causeway
shell(glass,[[0,0,0,18.25,16.25],[118,0,0,18.25,16.25],[166,0,0,18.25,16.25],[184,0,0,18.1,16.1]],.32)
for(let h=4;h<165;h+=3.45)join(black,ring(h,0,0,18.32,16.32,64,.32),ring(h+.095,0,0,18.32,16.32,64,.32))
let curve=[];for(let i=0;i<=36;i++){let a=i*pi/72;curve.push([103+62*Math.sin(a),13+28*(1-Math.cos(a)),0,6,14-3*(1-Math.cos(a))])}shell(glass,curve)
for(let s of [-1,1]){let last;for(let [y,x,z,w,d] of curve){let a=[x+4.95,y,s*d*.78];if(last)beam(edge,last,a,.35);last=a}beam(steel,[17,75,s*13],[27,145,s*12],.96);beam(light,[17,75,s*13.93],[27,145,s*12.93],.21)}
// Cantilever: straight service tracks flowing into a half-round flight deck
const pewter=[.61,.017,75],titanium=[.74,.019,77],gun=[.405,.014,250],carbon=[.288,.009,66],seam=[.175,.005,50],ice=[.94,.052,202]
function path(r,y){let a=[[17,y,-r]];for(let i=0;i<=96;i++){let t=pi*(i/96-.5);a.push([47+r*Math.cos(t),y,r*Math.sin(t)])}a.push([17,y,r]);return a}
let prevDeck
for(let [r,y,c] of [[8,163.98,black],[11,164.48,gun],[12.65,165.24,steel],[13,165.39,edge],[13,165.55,gun],[12.78,165.61,black],[12.78,165.89,black],[13.12,165.97,titanium],[13.12,166.16,titanium],[12.98,166.26,edge],[12.45,166.26,pewter],[12.39,166.21,gun],[11.57,166.21,black],[11.5,166.28,steel],[11.26,166.29,edge],[11.22,166.25,gun]]){let row=path(r,y);if(prevDeck)join(c,prevDeck,row);else cap(c,row);prevDeck=row}cap(seam,prevDeck)
function plate(c,x,X,z,Z,y=166.29){paint(c);g.roughness(.52);let a=[[x,y,z],[X,y,z],[X,y,Z],[x,y,Z]];g.quad(...a);join(gun,a,a.map(([u,v,w])=>[u,v-.065,w]))}
function arc(c,r,R,y,a=-pi,b=pi,n=144){paint(c);g.roughness(.45);let P=(r,i)=>[47+r*Math.cos(a+(b-a)*i/n),y,r*Math.sin(a+(b-a)*i/n)];for(let i=0;i<n;i++)g.quad(P(r,i),P(R,i),P(R,i+1),P(r,i+1))}
for(let i=0;i<7;i++)for(let j=-4;j<4;j++)plate(i<4?gun:(i+j)%3?pewter:[.57,.018,70],19+i*4,22.945+i*4,j*2.8+.03,j*2.8+2.78)
for(let i=0;i<24;i++){let a=-pi/2+i*pi/24;arc(i%5?pewter:titanium,0,11.19,166.29,a+.003,a+pi/24-.003,5);arc(steel,11.66,12.32,166.23,a+.012,a+.026,2);if(i%3===1)arc(light,11.82,12.16,166.265,a+.02,a+.106,5)}
for(let s of [-1,1]){
 for(let j=0;j<60;j++){let x=19+j*.46;plate(j%10===0?light:steel,x,x+.15,11.97*s-.33,11.97*s+.33,166.255)}
 for(let j=0;j<3;j++){let z=s*(8.9+j*.68);plate(j===1?black:titanium,30,47,z-.14,z+.14,166.321);arc(j===1?black:titanium,Math.abs(z)-.14,Math.abs(z)+.14,166.321,s*pi/2,0,72)}
 for(let j=0;j<4;j++){let x=25+j*3.5;plate(titanium,x,x+3.41,s*13.27-1.12,s*13.27+1.12,166.30)}
 beam(steel,[18,165.37,s*14],[37,165.37,s*14],.78);beam(edge,[36,165.37,s*14],[41,165.63,s*12],.59)
 // recessed gallery threshold and diagonal steel braces
 for(let j=2;j<4;j++){let z=s*(j*3.25);beam(gun,[35,167.35,z],[38.9,180.68,z],.14);beam(steel,[35,167.35,z],[38.9,180.68,z+s*3.25],.078)}
 for(let j=0;j<7;j++)beam(steel,[35+j*.58,167.5+j*2,13*s],[35+j*.58,167.5+j*2,j<3?s*6.5:0],.105)
}
for(let [r,R,c,y] of [[0,7.83,seam,166.306],[7.43,7.7,edge,166.313],[6.35,7.15,titanium,166.319],[5.95,6.26,gun,166.323],[0,5.91,carbon,166.329],[5.1,5.28,gun,166.335]])arc(c,r,R,y)
for(let i=0;i<32;i++){let a=i*pi/16;arc(i%4?pewter:edge,5.42,6.76,166.34,a+.019,a+.177,6);arc(i%4?gun:light,5.63,5.92,166.35,a+.04,a+.15,4);arc(gun,0,5.37,166.349,a,a+.006,1)}
for(let s of [-1,1])plate(titanium,43.7,50.3,2.2*s-.46,2.2*s+.46,166.362);plate(titanium,46.55,47.45,-1.75,1.75,166.362)
// swept fin and glazed command gallery
shell(glass,[[164,-3,0,16,16.65],[178,-3,0,16,16.65],[185,-4,0,15,16],[191,-6,0,13,15],[202,-9,0,9.5,14],[208,-10,0,8.5,13]])
shell(steel,[[207.9,-10,0,8.55,13.1],[208.4,-10,0,8.5,13]])
for(let s of [-1,1]){beam(steel,[-18,166,s*8],[-18,207,s*6],.34);beam(steel,[10,185,s*8],[-1.7,208,s*7],.45)}
let roof=(a)=>{let q=ring(0,16+2*a,0,19+2*a,15.8,64,.37);return q.map(([x,y,z])=>[x,167+a*(23-.21*x),z])};// Leave the two front bays open up to the lintel, including every glazing strip.
function facade(c,a,b){paint(c);for(let i=1;i<63;i++)g.quad(a[i],a[i+1],b[i+1],b[i]);if(a[0][1]>=172)for(let i of [63,0]){let j=(i+1)%64;g.quad(a[i],a[j],b[j],b[i])}}
cap(gun,roof(0));facade(black,roof(0),roof(.34));facade(black,roof(.34),roof(1));
// full width, flush approach from the helipad
let slope=(x,y,w)=>[[x,y,-w],[x,y,w],[x,166.22,w],[x,166.22,-w]]
join(pewter,slope(34.8,167.16,6.72),slope(40.4,166.29,6.72));
for(let s of [-1,1]){beam(edge,[35,167,s*6.6],[36.34,172.36,s*6.6],.21);beam(light,[35,167.21,s*6.28],[40.34,166.36,s*6.28],.04);beam(gun,[36.34,172.36,s*6.6],[36.34,172.36,0],.21);for(let i=0;i<8;i++){let x=35+i*.67;let y=167.16-(x-34.8)*.155;beam(gun,[x,y,s*6.4],[x,y,0],.012)}}
cap(steel,roof(1));for(let j=0;j<=10;j++){let a=j/10;facade(j===0||j===10?steel:j===3?light:glass,roof(a),roof(a+(j===10?.045:.016)))}
for(let s of [-1,1])for(let j=0;j<13;j++)beam(steel,[11+j*1.84,167,s*15.5],[12+j*1.91,187-j*.39,s*15.5],.075)
for(let s of [-1,1]){g.save();g.rotate(0,s===1?0:Math.PI,0);g.translate(s*9,177,17.2);for(let j=0;j<72;j++){let a=j*pi/36,b=a+pi/36;for(let [z,c,r] of [[0,black,1.22],[.85,edge,.72],[1.46,light,.35]])beam(c,[7.75*Math.cos(a),7.75*Math.sin(a),z],[7.75*Math.cos(b),7.75*Math.sin(b),z],r)}
let A=[[-6,-9],[1.4,10],[3.7,10],[4.3,1],[6.6,-1.4],[4.3,-4],[4.3,-2.4],[-.7,-2.4],[-3.25,-9]];for(let [z,c] of [[1.6,steel],[2.6,blue]]){let F=i=>[...A[i],z];paint(c);g.quad(F(0),F(1),[3.3,10,z],[-3.95,-9,z]);g.quad([1.95,10,z],F(2),F(6),[1.95,-2.4,z]);g.quad([-1,.15,z],[4.3,.15,z],F(6),F(7));g.tri(F(3),F(4),F(5));if(c===steel)join(c,A.map(p=>[...p,z]),A.map(p=>[...p,2.6]))}g.restore()}
})}
