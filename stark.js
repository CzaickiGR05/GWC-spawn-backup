import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=450
export const shader=material().replace('return Painted_(color,',`if(color.b>color.r*1.6 && color.b<.24){let p=c.at;let r=reflect(normalize(p-camera.at),c.normal);let u=fract(p.y/3.45);let col=fract((p.x*.77+p.z*.62)/1.54);let rnd=fract(sin(floor(p.y/3.45)*19.+floor((p.x*.77+p.z*.62)/1.54)*8.)*141.34);let reflection=mix(vec3f(.019,.035,.061),vec3f(.23,.42,.61),smoothstep(-.28,.45,r.y+.13*sin(17.*r.x)));color=mix(color,reflection,.41)*(.74+.26*rnd);if(u<.065||col<.024){color*=.26;}if(rnd>.988&&u>.26&&u<.71){color+=vec3f(.118,.067,.036);}}return Painted_(color,`)
export function mesh(m){build(m,g=>{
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
for(let [y,r,h,c] of [[163.8,14,1.4,black],[165,15,.65,steel],[165.65,15,.17,light],[165.82,14.95,.35,edge],[166.17,14.5,.12,black]])shell(c,[[y,36,0,r,r],[y+h,36,0,r,r]],1)
for(let j=0;j<60;j++){let a=j*pi/30,b=a+pi/30;beam(j%5?edge:light,[36+11*Math.sin(a),166.32,11*Math.cos(a)],[36+11*Math.sin(b),166.32,11*Math.cos(b)],.12)}
for(let z of [-3,3])beam(edge,[32,166.34,z],[40,166.34,z],.35);beam(edge,[36,166.34,-3],[36,166.34,3],.35)
// swept fin and glazed command gallery
shell(glass,[[164,-3,0,16,16.65],[178,-3,0,16,16.65],[185,-4,0,15,16],[191,-6,0,13,15],[202,-9,0,9.5,14],[208,-10,0,8.5,13]])
shell(steel,[[207.9,-10,0,8.55,13.1],[208.4,-10,0,8.5,13]])
for(let s of [-1,1]){beam(steel,[-18,166,s*8],[-18,207,s*6],.34);beam(steel,[10,185,s*8],[-1.7,208,s*7],.45)}
let roof=(a)=>{let q=ring(0,16+2*a,0,19+2*a,15.8,64,.37);return q.map(([x,y,z])=>[x,167+a*(23-.21*x),z])};join(black,roof(0),roof(1));cap(steel,roof(1));for(let j=0;j<=10;j++){let a=j/10;join(j===0||j===10?steel:j===3?light:glass,roof(a),roof(a+(j===10?.045:.016)))}
for(let s of [-1,1])for(let j=0;j<13;j++)beam(steel,[11+j*1.84,167,s*15.5],[12+j*1.91,187-j*.39,s*15.5],.075)
for(let s of [-1,1]){g.save();g.rotate(0,s===1?0:Math.PI,0);g.translate(s*9,177,17.2);for(let j=0;j<72;j++){let a=j*pi/36,b=a+pi/36;for(let [z,c,r] of [[0,black,1.22],[.85,edge,.72],[1.46,light,.35]])beam(c,[7.75*Math.cos(a),7.75*Math.sin(a),z],[7.75*Math.cos(b),7.75*Math.sin(b),z],r)}
let A=[[-6,-9],[1.4,10],[3.7,10],[4.3,1],[6.6,-1.4],[4.3,-4],[4.3,-2.4],[-.7,-2.4],[-3.25,-9]];for(let [z,c] of [[1.6,steel],[2.6,blue]]){let F=i=>[...A[i],z];paint(c);g.quad(F(0),F(1),[3.3,10,z],[-3.95,-9,z]);g.quad([1.95,10,z],F(2),F(6),[1.95,-2.4,z]);g.quad([-1,.15,z],[4.3,.15,z],F(6),F(7));g.tri(F(3),F(4),F(5));if(c===steel)join(c,A.map(p=>[...p,z]),A.map(p=>[...p,2.6]))}g.restore()}
})}
