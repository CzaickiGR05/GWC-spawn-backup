import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const shader=`struct VertexOutput{at:vec3f, grain:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.at*vec3f(size_x(k),size_y(k),size_z(k)) );}
fn fragment(c:VertexOutput)->Lit{let p=floor(c.grain*39.);let n=fract(sin(dot(p,vec3f(12.3,78.54,39.1)))*421.);return Lit(vec3f(.81,.84,1.)*(.0016+.0023*floor(n*4.)/4.),c.at,c.normal,1.,0.,vec3f(0.));}`
export function mesh(m,l,t){build(m,g=>{let i=t.wireCube
function bar(a,b,w=.068){let [x,y,z]=a.map((v,k)=>b[k]-v),h=Math.hypot(x,y,z);g.save().translate(...a).rotate(0,Math.atan2(x,z),0).rotate(Math.atan2(Math.hypot(x,z),y),0,0).box([-w/2,-.009,-w/2],[w/2,h+.009,w/2]).restore()}
function path(w,...p){for(let j=1;j<p.length;j++)bar(p[j-1],p[j],w)}
function thread(x,y,z,h,w){let a=x;for(let j=0;j<h;j++){let b=x+.018*Math.round(w*Math.sin(j*.29)*Math.sin(j*3.14/h));g.box([Math.min(a,b)-.008,y-.019,z-.008],[Math.max(a,b)+.008,y,z+.008]);y-=.018;a=b}}
if(i===1){g.box([-.266,-.245,-.257],[.266,.255,.257]);let v=j=>[.468*Math.cos(j*.785398),-.141,.414*Math.sin(j*.785398)];for(let j=0;j<8;j++)bar(v(j),v(j+1),.045)}
if(i===2){path(.077,[0,-.02,0],[.046,.24,0],[0,.34,0],[0,.79,-.08]);for(let s of [-1,1])path(.076,[0,.52,0],[s*.38,.52,0],[s*.254,.628,0],[0,.628,0]);thread(-.022,.52,.05,27,7);thread(.028,.51,-.04,21,-10)}
if(i===3){for(let s of [-1,1])bar([0,.08,0],[s*.19,-.085,0],.084);path(.074,[0,.06,0],[-.038,.295,0],[0,.54,.03]);thread(.02,.39,0,25,6)}
if(i===4||i===5)bar([0,.014,0],[0,-.553,0],i===4?.069:.045)
if(i===6)bar([0,0,0],[0,-.19,0],.024)
if(i===7)thread(0,0,0,17,6)
if(i===8){bar([0,0,0],[0,-.052,-.092],.037);thread(0,.52,0,28,8)}
})}
