import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material(),bounds=12
export function mesh(m,l,t){build(m,g=>{let k=t.cabana,c=['#ed4937','#16b9bb','#ffaf20','#386db6'][k%4],w='#fff3d4',r='#cc251c',b='#213747',B=(c,x,y,z,u,v,d)=>g.color(c).box([x-u/2,y-v/2,z-d/2],[x+u/2,y+v/2,z+d/2],.009),L=(c,a,b,d)=>g.color(c).cylinder(a,b,d,d,10),S=Math.sin,C=Math.cos
if(k<4){L(w,[0,-.23,0],[0,2.49,0],.036);for(let j=0;j<16;j++){let a=j*Math.PI/8;g.color(j%2?w:c).parametric((u,v)=>[1.65*v*S(a+u*.393),2.46-.6*v*v+.12*S(u*3.14)*v,1.65*v*C(a+u*.393)],5,5)}B(c,1,.07,0,.94,.03,1.9);for(let i of [-1,1])B(w,1,.09,i*.76,.94,.01,.09);B(c,-.68,.18,0,.67,.4,.45);B(w,-.68,.405,0,.7,.07,.47);g.color(c).torus([-.6,.15,1],[0,1,0],.44,.13)}
if(k===4){for(let j=0;j<17;j++)B(j%2?'#c39260':'#b98652',0,.075*j,-j*.39,4,.16,.42);for(let d of [-2,2]){L(w,[d,1,0],[d,2.3,-6],.05);for(let i=0;i<4;i++)L(w,[d,.4*i,-2*i],[d,1+.43*i,-2*i],.055)}}
if(k===5)for(let j=0;j<16;j++)g.color(j%2?'#635d54':'#47464a').sphere([S(j*4),-.3,j*1.4],[2,1.5+.6*S(j),1.65],7)
if(k===6){g.color('#293844').parametric((u,v)=>[(.14-.135*v)*S(u*6.284),1.46*v,.83*v+(.92-.9*v)*C(u*6.284)],32,14);g.color('#253340').sphere([0,-.31,0],[.65,.43,2.9],24);for(let d of [-1,1])for(let i=0;i<32;i++)g.color('#c2e9e5').sphere([d*(.26+i*.063+.15*S(i)),.04,i*.16-1],[.18,.05,.35],6)}
if(k===7){g.color('#ffdd26').roughness(.29);for(let j=-4;j<=4;j++)g.sphere([j*.157,0,0],[.103,.14,1.12-.31*(j%3)**2*.4],16);B(r,0,.115,-.6,1.36,.024,.13)}
if(k===8)for(let i=0;i<47;i++)g.color(i%3?'#761d22':'#a82c2d').sphere([3*S(i*7),0,2*C(i*3)],[1,.027,.54],8)
if(k===9){B(w,0,.43,0,.67,.07,.6);for(let j=-3;j<=3;j++)B(j%2?w:c,j*.09,.82,-.29,.09,.8,.05);for(let d of [-1,1])L(b,[d*.29,0,.24],[d*.29,.6,-.23],.027)}
if(k===10){g.color(w).cylinder([0,0,0],[0,0,-.42],.06,.19,22);L(r,[0,0,-.42],[0,0,-.45],.2)}if(k===11){B(b,0,-.06,0,.07,.21,.09);L('#ff5829',[0,.05,.09],[0,.05,-.27],.055)}if(k===12){g.emissive('#ff3411',9).color(w).sphere([0,0,0],.19,12);for(let i=0;i<21;i++)L('#ff6512',[0,0,0],[S(i)*.6,.7*S(i*6),C(i)*.6],.012)}if(k===13){L(w,[0,0,0],[0,2,0],.036);B(r,.65,1.6,0,1.3,.78,.04)}
}, {},{},l)}
