import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=14
export function mesh(m){build(m,g=>{
const tau=Math.PI*2,P=(a,r,y)=>[r*Math.sin(a),y,r*Math.cos(a)]
for(let j=0;j<128;j++){let a=j*tau/128,b=(j+1)*tau/128;g.quad(P(a,2.51,.65),P(a,3.78,.65),P(b,3.78,.65),P(b,2.51,.65))}
for(let i=0;i<16;i++){let a=i*tau/16,h=1.22-.52*Math.cos(a)+.23*(i%2);function row(t,k){let u=k*tau/8;return P(a+t*.51+.012*Math.cos(u),3.58-.81*t+.041*Math.sin(u),.69+4*t*(1-t)*h+.043*Math.sin(u)*t)}for(let j=0;j<36;j++)for(let k=0;k<8;k++)g.quad(row(j/36,k),row(j/36,k+1),row((j+1)/36,k+1),row((j+1)/36,k));for(let j=0;j<35;j++){let r=.012+.019*(j%5)/4,p=P(a+.51+.064*Math.sin(j*32),2.77+.24*Math.cos(j*73),.72+.26*Math.sin(j*14)**2);let [x,y,z]=p;g.quad([x-r,y,z],[x,y+r,z],[x+r,y,z],[x,y-r,z])}}
})}
export const shader=`struct VertexOutput{at:vec3f,uvP:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{var p=v.at;if(p.y>.665){let t=camera.time;let r=length(p.xz);if(r<3.05&&p.y<1.04){p.y+=.09*sin(t*13.+p.x*52.+p.z*37.);}else{p.x+=.012*sin(88.*r+t*22.);}}return VertexOutput(toWorld(p,k),p);}
fn fragment(c:VertexOutput)->Lit{let p=c.uvP;let t=camera.time;let r=length(p.xz);let a=atan2(p.x,p.z)-.51;let d=length(vec2f(r-2.77,sin(a*8.)*.35));let n=grained(p.xz*.035+vec2f(t*.011,0.));let ring=sin(d*46.-t*8.);let v=normalize(camera.at-c.at);let pool=abs(p.y-.65)<.004;let N=select(c.normal,normalize(vec3f((n.x-.5)*.31+.044*ring,1.,(n.y-.5)*.36)),pool);let foam=select(.47+.36*sin(t*23.+r*108.+n.g*4.),exp(-d*7.)*(1.+ring*.47),pool);let col=mix(vec3f(.015,.212,.261),vec3f(.71,.93,1.),clamp(foam+pow(1.-abs(dot(v,N)),3.),0.,1.));return Lit(col,c.at,N,.103,.16,col*.42);}`
