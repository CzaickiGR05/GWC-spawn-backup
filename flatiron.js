import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=190
export const shader=material().replace('return Painted_(color,',`if(color.r>.12&&color.g>.07){let f=c.at.xz+vec2f(.6,-.43)*c.at.y;let joint=fract(c.at.y/.61);color*=(.66+.44*grained(f*.027).r+.19*grained(f*.32).g)*select(1.,.68,joint<.032&&abs(normal.y)<.2);}return Painted_(color,`)
export function mesh(m){build(m,g=>{
const stone=[.625,.025,61],buff=[.68,.027,69],pale=[.81,.035,71],shade=[.48,.028,54],iron=[.245,.018,240],glass=[.362,.042,234],gold=[.71,.096,77],red=[.64,.23,17],wine=[.32,.11,18]
function box(c,x,y,z,w,h,d){g.color(...c);let r=Y=>[[x-w/2,Y,z-d/2],[x+w/2,Y,z-d/2],[x+w/2,Y,z+d/2],[x-w/2,Y,z+d/2]],A=r(y),B=r(y+h);for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(A[i],A[j],B[j],B[i])}g.quad(...A);g.quad(...B)}
const angle=1.34,R=3.64,Z=22.1,W=R*Math.sin(angle)+(49.1+R*Math.cos(angle))/Math.tan(angle)
function ring(e,y){let q=[[-W-e*1.25,y,-27-e],[W+e*1.25,y,-27-e]];for(let i=0;i<=30;i++){let a=angle*(1-i/15);q.push([(R+e)*Math.sin(a),y,Z+(R+e)*Math.cos(a)])}return q}
function belt(c,y,h,e,E=e){let A=ring(e,y),B=ring(E,y+h);g.color(...c);for(let i=0;i<A.length;i++){let j=(i+1)%A.length;g.quad(A[i],B[i],B[j],A[j]);g.tri(A[i],A[j],[0,y,0]);g.tri(B[j],B[i],[0,y+h,0])}}
belt(stone,.12,80.38,0);belt(stone,84.65,1.77,0);belt(shade,.28,.61,.22);belt(buff,.89,.24,.28);for(let y of [5.1,8.89,12.68,16.47,69.53,73.32,77.11,84.69]){let w=y===16.47||y===77.11||y>84?.81:.43;belt(shade,y-.38,.16,.14,w*.7);belt(buff,y-.22,.23,w*.7,w);belt(pale,y+.01,.13,w+.09);belt(stone,y+.14,.13,w*.8,.12)}
for(let j=0;j<4;j++)belt(j%2?buff:stone,85.61+.32*j,.32,.3+j*.29,.56+j*.29);belt(pale,86.89,.23,1.64);belt(shade,87.12,.04,.26)
function window(y,k,seed,prow){let w=prow?1.17:1.38,h=k===0?3.42:2.49;
box(iron,0,y,.017,w+.27,h+.22,.085);box(seed%17===0?[.59,.048,73]:seed%5===0?[.43,.036,226]:glass,0,y+.06,.07,w,h-.1,.04);box(iron,0,y+h*.56,.12,w,.105,.12);box(iron,0,y,.107,.069,h,.08);box(buff,0,y-.16,.14,w+.54,.18,.38);box(k%3?buff:pale,0,y+h+.19,.11,w+.45,.16,.32)
if(k<4||k>17){for(let s of [-1,1])box(buff,s*(w*.5+.18),y,.14,.19,h+.18,.25);box(pale,0,y+h+.16,.24,.41,.32,.35)}
if(k===0){box(gold,0,y+2.74,.18,w,.074,.15);box(gold,.14,y+1,.2,.07,.61,.12)}}
function bay(k){return k===0?1.13:5.77+(k-1)*3.79}
function row(n,L){let dx=L/n;for(let i=0;i<n;i++){g.save();g.translate((i+.5)*dx-L/2,0,0);for(let k=0;k<=20;k++)window(bay(k),k,31*i+17*k+i*k,false);for(let s of [-1,1]){box(buff,s*dx*.39,77.42,.23,.39,3,.41);box(pale,s*dx*.39,84.03,.28,.61,.33,.57)}for(let j=-1;j<=1;j++)box(buff,j*dx*.333,85.08,.72,.36,.62,.65);for(let j=0;j<21;j++)box(stone,dx*.49,.44+j*.755,.12,.64,.676,.32);if(i%3===0)box(buff,dx*.5,16.71,.047,.36,52.36,.21);g.restore()}}
for(let s of [-1,1]){g.save();g.translate(s*(W+R*Math.sin(angle))/2,0,(Z+R*Math.cos(angle)-27)/2);g.rotate(0,s*angle,0);row(16,(W-R*Math.sin(angle))/Math.cos(angle));g.restore()}
g.save();g.translate(0,0,-27);g.rotate(0,Math.PI,0);row(10,2*W);g.restore()
for(let j=-1;j<=1;j++){g.save();g.translate(0,0,Z);g.rotate(0,.83*j,0);g.translate(0,0,R);for(let k=0;k<21;k++)window(bay(k),k,35+k+j,true);for(let i=0;i<3;i++)box(pale,(i-1)*.86,85.06,.64,.41,.68,.83);for(let s of [-1,1])box(buff,s*1.24,77.39,.09,.36,3,.41);g.restore()}
for(let s of [-1,1]){box(iron,s*.65,.31,25.99,1.29,3.9,.23);box(glass,s*.65,.61,26.13,1.13,2.57,.066);box(gold,s*.16,1.28,26.21,.057,.79,.1);box(gold,s*1.31,.32,26.11,.068,3.87,.16);box(gold,s*.65,3.25,26.13,1.28,.063,.1)}box(iron,0,4.48,26.28,4.65,.54,3);box(gold,0,4.76,26.3,4.74,.09,3.1);for(let s of [-1,1]){box(gold,1.93*s,.33,27.41,.09,4.22,.09);box(iron,s*.93,23.43,26.49,.14,43.4,.16);for(let k=0;k<12;k++)box(iron,s*.93,23.59+3.79*k,25.74,.12,.15,1.86)}
// Deep, individually mounted ruby channel letters, drawn in the sign plane.
let paths={D:[[[-1,-1],[-1,1],[.34,1],[.84,.64],[.96,.25],[.96,-.39],[.58,-.94],[.3,-1],[-1,-1]]],A:[[[-1,-1],[-.21,1],[.21,1],[1,-1]],[[-.69,-.29],[.69,-.29]]],I:[[[0,-1],[0,1]]],L:[[[-.8,1],[-.8,-1],[.91,-1]]],Y:[[[-.96,1],[0,0],[.96,1]],[[0,0],[0,-1]]],B:[[[-.9,-1],[-.9,1],[.49,1],[.84,.69],[.84,.32],[.48,0],[-.89,0]],[[.48,0],[.95,-.3],[.95,-.7],[.56,-1],[-.9,-1]]],U:[[[-.91,1],[-.91,-.52],[-.59,-.94],[0,-1],[.59,-.94],[.91,-.52],[.91,1]]],G:[[[.93,.66],[.49,1],[-.45,1],[-.96,.56],[-.96,-.56],[-.45,-1],[.56,-1],[.91,-.68],[.91,0],[.15,0]]],E:[[[.91,1],[-.88,1],[-.88,-1],[.91,-1]],[[-.87,0],[.64,0]]],'*':[[[-1.46,.12],[.96,.12],[1.55,.5],[1.55,-.25],[.95,.12]],[[.69,.11],[.47,-.55],[-.59,-.55],[-.88,-.31],[-.88,.1]]]}
for(let [i,ch] of [...'DAILY*BUGLE'].entries()){let y=64.34-i*3.79;box(iron,0,y-.09,26.67,2.4,.17,.27);for(let path of paths[ch])for(let j=1;j<path.length;j++){let [a,b]=path[j-1],[u,v]=path[j],D=Math.hypot(u-a,v-b),w=ch==='*'?.22:.52;g.save();g.translate(.52*(a+u),y+.52*(b+v),27.09);g.rotate(0,0,Math.atan2(v-b,u-a));box(wine,0,-w*.61,0,D*1.04+w*.78,w*1.22,.73);g.emissive(.64,.23,22,.34);box(red,0,-w/2,.395,D*1.04+w*.63,w,.092);g.restore()}}
for(let [x,z] of [[-7,-17],[4,-11],[0,10]]){box(shade,x,87.15,z,4,1.47,4);for(let j=0;j<6;j++)box(iron,x,87.57+.14*j,z+2.02,3,.074,.11)}
})}
