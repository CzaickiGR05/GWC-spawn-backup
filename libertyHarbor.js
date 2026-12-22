import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=260
export const shader=material().replace('return Painted_(color,',`let f=c.at.xy+c.at.z*vec2f(.62,.35);color*=.71+.38*grained(f*.012).r+.21*grained(f*.102).g;if(c.at.y<47.&&abs(c.normal.y)<.4&&fract(c.at.y/.77)<.05){color*=.59;}return Painted_(color,`)
export function mesh(m){build(m,g=>{
let pat=[.63,.082,167],light=[.71,.078,166],deep=[.42,.058,176],stone=[.68,.043,81],trim=[.8,.032,78],iron=[.26,.025,222],gold=[.87,.16,79],t=Math.PI*2
function shape(c,n,rows,fold=0,star=0){g.color(...c);let last;for(let [y,r,d=r,x=0,z=0] of rows){let row=[];for(let i=0;i<n;i++){let a=i*t/n,f=1+fold*(Math.sin(a*17+y*.29)+.47*Math.sin(a*25-y*.57))+(i%2?star:0);row.push([x+r*f*Math.sin(a),y,z+d*f*Math.cos(a)])}for(let i=0;i<n;i++){let j=(i+1)%n;if(last)g.quad(last[i],last[j],row[j],row[i]);if(!last||y===rows[rows.length-1][0])g.tri(row[i],row[j],[x,y,z])}last=row}}
function box(c,x,y,z,w,h,d){shape(c,4,[[y,w*.707,d*.707,x,z],[y+h,w*.707,d*.707,x,z]])}
function cube(c,x,y,z,w,h,d){g.save();g.translate(x,y,z);g.rotate(0,.785398,0);box(c,0,0,0,w,h,d);g.restore()}
shape(stone,22,[[.15,30],[5,29],[5.5,30]],0,.35);shape(trim,22,[[5.5,30.4],[6,30.4]],0,.35)
for(let [y,h,w,W] of [[6,3,30,30],[9,2,27,27],[11,6,25,22],[17,1,24,24],[18,9,22,19],[27,1,22,22],[28,8,18,17],[36,2,21,21],[38,6,17,15],[44,2,18,18],[46,1,15,15]]){g.save();g.rotate(0,.7854,0);shape(h<=3?trim:stone,4,[[y,w*.707],[y+h,W*.707]]);g.restore()}
for(let j=0;j<4;j++){g.save();g.rotate(0,j*t/4,0);for(let i=-3;i<=3;i++){cube(iron,i*2.3,29,8.98,1.28,5,.31);cube(trim,i*2.3+.97,28,9,.63,8,.93);cube(iron,i*2.25,39,8,.72,1.86,.36)}cube(iron,0,11,12,4,5,1.1);for(let i=-10;i<=10;i++){cube(iron,i,37.9,10.4,.064,1.23,.064)}cube(iron,0,39,10.4,21,.08,.08);g.restore()}
// east-facing patinated copper figure
 g.save();g.rotate(0,1.03,0);shape(pat,120,[[47,5.9,4.97],[48,6.6,5.22],[52,5.8,4.44,.33],[58,5.13,4.1,.53],[63,5.4,4.22,.3],[67,4.55,3.51,-.4],[70,4.88,3.69,-.21],[73,5.22,3.35],[74.6,3.8,2.6],[75.6,1.52]],.054)
for(let i=0;i<8;i++){g.save();g.translate(0,68+i*.83,0);g.rotate(0,0,.39);shape(i%3?pat:light,64,[[0,5.15,3.83],[.24,5.38,3.96],[.7,5.17,3.78]],.018);g.restore()}
shape(pat,32,[[47,1.45,2.21,-2,3.5],[52,1.74,1.92,-2,3.2],[60,1.67,1.1,-2,3.52],[66,.82,.64,-1.4,3]],.07)
shape(pat,48,[[73,1.45],[76,1.23],[76.4,1.55,1.62,0,.5],[78.5,2.31,2.15],[80.8,2.25,2],[82,1.28]])
shape(deep,60,[[75,1.87,1.53,0,-1.17],[78,2.53,1.93,0,-.96],[80.6,2.49,2.2,0,-.55],[81.4,1.5]],.045)
for(let s of [-1,1]){cube(deep,s*.81,78.44,2.07,.72,.16,.12);cube(light,s*.81,78.69,2.06,1.08,.19,.29)}shape(light,10,[[77.69,.34,.32,0,2.2],[78.98,.13,.08,0,2.11]]);cube(deep,0,77.25,2.17,.85,.09,.13)
shape(light,48,[[79.96,2.57],[80.23,2.83],[81.2,2.64],[81.68,2.22],[82.19,1.23]])
for(let i=-10;i<=10;i++){g.save();g.rotate(0,i*.143,0);cube(deep,0,80.38,2.73,.21,.6,.12);g.restore()}
for(let i=-3;i<=3;i++){g.save();g.translate(0,80.53,0);g.rotate(0,0,i*.467);shape(light,8,[[2,.49,.42],[6.15,.035]]);g.restore()}
shape(pat,56,[[67,1.2,1.33,-4],[71,2.38,2.7,-4.68],[75.5,2.91,2.7,-5.11],[78.2,2.1,2.26,-5.87],[79.57,2.43,2.13,-6.21]],.076)
shape(light,32,[[78,1.54,1.48,-6],[82,1.27,1.21,-6.75,.4],[86,.86,.95,-7.25,1],[87.65,1.14,1.1,-7.35,1.25],[88.51,.88,.92,-7.33,1.29]])
shape(pat,52,[[85,.55,.55,-7.35,1.5],[89,.75,.75,-7.35,1.5],[90,2,2,-7.35,1.5],[90.4,2,2,-7.35,1.5],[90.76,1.19,1.19,-7.35,1.5]])
g.emissive(...gold,.64);shape(gold,32,[[90.7,1.08,1,-7.35,1.5],[91.59,1.33,1.23,-7.4,1.46],[92.51,.67,.77,-7.13,1.45],[93.5,.03,.05,-6.63,1.32]],.08);g.emissive(...gold,0)
shape(pat,56,[[60,.71,.96,4],[63,2.14,2.14,4.34],[68,2.36,2.11,4.82,1],[72,2.13,2.35,4.33,.64],[74.8,.56,.86,4]],.073)
g.save();g.translate(4.13,66,3.7);g.rotate(-.34,-.27,-.26);cube(deep,0,0,0,4.85,7.2,.88);cube(pat,0,.24,.42,4.48,6.75,.15);g.restore();shape(light,32,[[66,1,1,5,3],[68,1.26,1.49,5.6,3.51],[69.38,.66,.94,5.8,3.7]])
g.restore()
})}
