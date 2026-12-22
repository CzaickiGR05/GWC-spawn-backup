export const schema='bool',local=true,bounds=18,pointerEvents='none'
const cloth=new OffscreenCanvas(1330,700),c=cloth.getContext('2d')
for(let i=0;i<13;i++){c.fillStyle=i%2?'#fff5dc':'#af2032';c.fillRect(0,i*700/13,1330,55)}
c.fillStyle='#20305d';c.fillRect(0,0,532,377);c.fillStyle='#fff7df'
for(let i=0;i<9;i++)for(let j=0;j<6-i%2;j++){c.beginPath();for(let k=0;k<10;k++){let a=Math.PI*k/5,r=k%2?8:21;c.lineTo(44.33*(1+i%2+2*j)+Math.sin(a)*r,37.7*(i+1)-Math.cos(a)*r)}c.fill()}
for(let i=0;i<700;i+=3){c.fillStyle='#35260b13';c.fillRect(0,i,1330,1)}
export const textures={bunting:{source:cloth}}
export function mesh(m){function v(i,j){m.vertex(i/54-.5,.5-j/28,0)}for(let i=0;i<54;i++)for(let j=0;j<28;j++){v(i,j);v(i+1,j);v(i,j+1);v(i+1,j);v(i+1,j+1);v(i,j+1)}}
export const shader=`struct VertexOutput {at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let u=v.at.x+.5;let d=.5-v.at.y;let large=size_y(k)>5.;let t=camera.time*select(1.,.48,large);
 let gust=.58+.26*sin(t*1.64-u)+.16*sin(t*3.07-u*1.7);
 let phase=8.1*u-7.8*t+1.1*d+sin(2.2*t)+.47*sin(4.*d+2.*u-t);
 let wave=.14*sin(phase)+.045*sin(phase*1.68+2.1*d)+.028*u*sin(phase*2.83-d*4.);
 let billow=u*(wave*(.59+.41*gust)+.17*sin(t*1.24-u*1.6));
 let drop=u*(.49-.34*gust+.057*sin(phase+.6)+.06*d);
 let x=u*(1.19+.095*gust-.041*cos(phase)-.06*d);
 let p=vec3f(x,-.54*d-drop-.57*billow,-.455*d+billow);
 let parade=vec3f(x,-.69*d-drop,billow);return VertexOutput(toWorld(select(p,parade,large),k),vec2f(u,d));
}
fn fragment(c:VertexOutput)->vec4f{let dye=bunting(c.uv).rgb;let n=c.normal;let light=.52+.6*abs(dot(n,normalize(vec3f(.67,.7,.38))));return vec4f(fogged(dye*light,c.at),1.);}`
