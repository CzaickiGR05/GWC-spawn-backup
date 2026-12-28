import {wind} from './breeze'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const lods=[380,154,54]
export const schema='u8',local=true,bounds=23
export const surfaces={granite:'cdn/texture-salt-weathered-new-england-dark-gray-granite-with-pale-lichen.png.pbr.json'}
export const shader=wind(material(surfaces),'strand')
export function mesh(m,l,t){build(m,g=>{
 l=Math.min(3,Math.max(0,l|0));let k=t.strand,seed=k+33,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 let sin=Math.sin,cos=Math.cos
 function limb(x,y,z,X,Y,Z,w){let a,b;for(let i=0;i<=[14,10,7,5][l];i++){let u=6.283*i/[14,10,7,5][l],p=[x+w*cos(u),y,z+w*sin(u)],q=[X+w*.4*cos(u),Y,Z+w*.4*sin(u)];if(i)g.quad(a,b,q,p);a=p;b=q}}
 if(k<3){for(let i=0;i<(l===0?157:l===1?119:86);i++){let x=r()-.5,z=r()-.5,a=r()*6.28,h=.13+r()*.53,w=.008+r()*.016,u=cos(a)*w,v=sin(a)*w,d=r()*.36,X=x+.12+sin(a)*d,Z=z-cos(a)*d;g.color(.38+r()*.29,.063+r()*.05,83+r()*42);let p=[x*.68+X*.32-u,h*.68,z*.68+Z*.32-v],q=[p[0]+2*u,p[1],p[2]+2*v];g.quad([x-u,0,z-v],[x+u,0,z+v],q,p);if(l<2){let e=[X*.7+x*.3+.019*cos(i),h*.88,Z*.7+z*.3],tip=[X,h,Z],b=[e[0]-u*.36,e[1],e[2]-v*.36],c=[e[0]+u*.36,e[1],e[2]+v*.36];g.quad(p,q,c,b);g.color(.57+.13*sin(i),.092,94);g.tri(b,c,tip);if(i%10===0)for(let j=0;j<9;j++){let y=h+.012*j,A=X+.005*j;g.tri([A,y,Z],[A+.01,y,Z+.009],[A+.029*cos(j*3),y+.034,Z+.022*sin(j)])}}else g.tri(p,q,[X,h,Z]);if(i%10===0){g.color(.74,.09,87);limb(X,h,Z,X+.05,h+.12,Z,.013)}}}
 else if(k<6){g.surface('granite',1.6);let last,N=[40,24,16,10][l]||10;for(let j=0;j<=N/2;j++){let row=[],a=j*6.283185/N;for(let i=0;i<N;i++){let b=i*6.283185/N,u=sin(a)*cos(b),v=sin(a)*sin(b),y=cos(a),d=.904+.07*sin(5*u+k+2*v)*cos(4*y)+.031*sin(9*v+5*y+u)+.009*cos(21*v-15*u);row.push([d*u+.15*y,.64*y+.036*v+.09*y*(d-.9),d*v*.74])}if(last)for(let i=0;i<N;i++){let n=(i+1)%N;g.quad(last[i],last[n],row[n],row[i])}last=row}}
 else {g.color(.32,.037,62);limb(0,-.5,0,.49,6,0,.25);for(let j=0;j<26;j++){let a=j*2.4,h=2+j*.16,d=(1-j/31)*(2+r()),x=.48+cos(a)*d,z=sin(a)*d;g.color(.32,.03,62);limb(h*.08,h-.75,0,x,h+.54,z,.081);for(let i=0;i<98;i++){let u=r()*6.28,v=r(),w=.16+r()*.36,X=x+v*cos(u),Y=h+.43+r()*.76-v*.34,Z=z+v*sin(u);g.color(.24+.17*(Y-h)+r()*.11,.05+r()*.05,105+r()*43);g.tri([X-w,Y,Z],[X+w,Y+.12,Z+.21],[X,Y+.34,Z-w]);g.tri([X,Y-.18,Z-w],[X,Y,Z+w],[X+w,Y+.32,Z])}}}
},surfaces)}
