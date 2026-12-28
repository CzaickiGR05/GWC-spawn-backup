import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={cloth:'cdn/texture-fabric.png.pbr.json',tweed:'cdn/texture-canvas.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['cloth','tweed']})
const {sin:S,cos:C}=Math
export function mesh(m,l,t){build(m,g=>{let i=t.festivalRig,n=9,R=()=>((n=n*16807%2147483647)/2147483647)
g.surface('cloth',.3).roughness(.92)
if(i===1){for(let h=0;h<4;h++){let start=h===0?0:h===1?-1.46:h===2?1.7:3.36,length=h===0?6.284:h===1?2.92:1.21;g.color(h?'#141318':'#efece3').parametric((u,v)=>{let a=start+u*length,w=.334+.34*v+.02*S(a*18+v)-(h?0:.05),d=.318+.087*v+.018*C(23*a+v)-(h?0:.055);return [w*S(a),.48+2.09*v+.045*C(a*5)*(1-v),d*C(a)]},84,20)}g.color('#121116').sphere([0,2.55,0],[.68,.158,.405],32);g.color('#302e34').cylinder([0,.057,0],[0,.68,0],.338,.29,26)}
if(i===2){g.surface('tweed',.3).color('#563d2d').save().translate(-.055,.31,0).rotate(.18,.25,.3);g.parametric((u,v)=>{let a=6.284*u,r=(.25+.1*S(v*4.2)+.014*S(a*9+v))*(1-v**5);return [r*S(a),.158*v+.016*S(a*5),.91*r*C(a)]},56,18);g.color('#38241d').torus([0,.008,0],[0,1,0],.26,.021,44);g.restore()}
if(i===3){g.surface(null).roughness(.22).metalness(.25);for(let k=0;k<355;k++){let a=2.4*k,side=k<200,h=side?.37:-.36;if(side&&C(a)<-.61)continue;let len=(side?.89:.58)+R()*.29;g.color(['#09090e','#111117','#191920'][k%3]).parametric((u,v)=>{let d=.31+.085*v+.013*S(18*v+a)+.009*S(7*u+v*12);return [S(a)*d*(side?Math.min(1,.61+2*v):1-.23*v)+.056*(u-.5),h-len*v+.022*u,C(a)*d*(side?1:1.11)]},4,14)}}
if(i===9){g.surface(null).color('#50692a').roughness(.45).cylinder([0,0,0],[0,-1,0],.018,.014,10);for(let j=1;j<8;j++)g.color('#859147').cylinder([0,-j/8,0],[0,-j/8-.009,0],.021,.02,10)}
if(i===6||i===7){let s=i===6?-1:1;g.surface(null).roughness(.49);for(let f=-2;f<=2;f++){let x=s*(.87-.09*f*f),y=f*.229;for(let k=0;k<77;k++){let v=R(),p=[x*v+.14*(R()-.5),v*y+.14*(R()-.5),.16*(R()-.5)];g.save().translate(...p).rotate(R()*2,R()*3,R()*6).color('#477026').sphere([0,0,0],[.026,.071,.016],7);if(k%3===0){g.color(['#f34d21','#ffc832','#ff76a4','#4057eb','#faf3db'][k%5]);for(let j=0;j<6;j++)g.rotate(0,0,1.047).sphere([0,.03,0],[.018,.03,.013],7);g.color('#dda124').sphere([0,0,0],.024,7)}g.restore()}}
g.color('#7c984b').metalness(.6);for(let face of [-1,1])for(let k=0;k<12;k++)for(let j=-6;j<=6;j++){if(Math.abs(j)>1.5+k*.5||k+Math.abs(j)*.6>12)continue;g.tube(Array.from({length:7},(_,a)=>[s*(.053*k+.035*C(1.047*a)),.061*(j+(k%2)*.5)+.035*S(1.047*a),face*.113]),.0024,4)}}
})}
