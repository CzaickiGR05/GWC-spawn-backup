import {build,material} from 'lib/mesh'
import {crossings} from './linksNY'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=690
export const surfaces={spanTar:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=material(surfaces).replace('return Painted_(color,',`if(normal.y>.85&&color.r<.035){let p=c.at.xz+vec2f(3000.,0.);var flat=c;flat.normal=vec3f(0.,1.,0.);let t=surface(spanTar,flat,4.);let D=min(abs(p.x-294.),min(abs(p.x-1110.),abs(p.x-960.)));let E=min(min(min(abs(p.y+200.),abs(p.y-880.)),abs(p.y+1050.)),min(abs(p.y+120.),min(abs(p.y-40.),abs(p.y-200.))));let tar=metroStreet(c.at,p,vec2f(min(D,E),80.),t.color,normalize(normal+.34*(t.normal-flat.normal)),9.);return Painted_(tar.color,c.at,tar.normal,.84,0.,tar.emissive,1.,false);}return Painted_(color,`)
export function mesh(m,l,t){build(m,g=>{
let [a,b,c,d,h]=crossings[t.flyover],L=Math.hypot(c-a,d-b),n=Math.ceil(L/3),iron=[.36,.039,216],trim=[.54,.041,210],stone=[.65,.018,84],black=[.26,.01,230]
function pt(x,y,z){return [x-L/2,.35+h*Math.sin(x*Math.PI/L)**2+y,z]}
function beam(i,j,z,w,y,H,col){g.color(...col);function end(x){return [pt(x,y,z-w/2),pt(x,y+H,z-w/2),pt(x,y+H,z+w/2),pt(x,y,z+w/2)]}let A=end(i),B=end(j);for(let k=0;k<4;k++){let r=(k+1)%4;g.quad(A[k],A[r],B[r],B[k])}g.quad(...A);g.quad(...B)}
for(let i=0;i<n;i++){let x=i*L/n,u=(i+1)*L/n;beam(x,u,0,21.4,-.57,.57,black);for(let s of [-1,1]){beam(x,u,s*10.25,.67,0,.4,stone);beam(x,u,s*10.25,.17,1.24,.14,trim);beam(x,u,s*10.25,.11,.83,.08,iron);beam(x,x+.15,s*10.25,.16,.39,.88,iron);beam(x,u,s*9.6,.36,-1.64,1.08,iron);beam(x,u,s*9.6,.69,-1.75,.15,trim);beam(x,x+.17,s*9.8,.15,-1.6,1.05,trim)}if(i%2===0)beam(x,x+.44,0,19,-1.43,.86,iron)}
if(h!==25&&h!==20&&h!==7.6){let k=Math.ceil(L/70);for(let i=1;i<k;i++){let x=L*i/k,y=pt(x,0,0)[1];beam(x-1.5,x+1.5,0,20,-2.45,.86,stone);for(let s of [-1,1])beam(x-1,x+1,s*7,2.3,-y-10,y+8,stone)}}
},surfaces)}
