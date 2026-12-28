import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,surfaces={wood:'cdn/texture-oak.png.pbr.json'},shader=material(surfaces,{},0,{recolor:['wood']})
export function mesh(m,l,t){build(m,g=>{let k=t.caseBeach,B=(c,x,y,z,a,b,d)=>g.color(c).box([x-a/2,y-b/2,z-d/2],[x+a/2,y+b/2,z+d/2],.007),R=(c,a,b,r)=>g.color(c).cylinder(a,b,r,r*.85,9),S=(c,x,y,z,a,b,d)=>g.color(c).sphere([x,y,z],[a,b,d],12),black='#211f1e',gold='#ffca39',wood='#956e49',navy='#192637'
if(k===1){S('#41332c',0,0,0,1,.09,.94);for(let i=0;i<18;i++){g.save();g.rotate(0,i*.35,0);S('#756860',.91,.065,0,.16,.15,.19);R('#392619',[0,.12,0],[.78,.14,0],.07);g.emissive('#ff4506',3);S('#ff6622',.4*Math.sin(i),.185,0,.088,.02,.065);g.emissive('#000',0);g.restore()}B('#b8bcc5',1.22,.06,0,.55,.08,.88);for(let j=0;j<6;j++)B('#923f34',1.22,.103,j*.13-.36,.55,.01,.05)}
if(k===2||k===3){for(let i=0;i<28;i++){let x=Math.sin(i*8)*.56;S(k===3?'#7b3028':'#715139',x,.025,Math.cos(i)*.65,.043+i%4*.028,.025,.3+i%3*.16)}}
if(k===4){for(let i=0;i<7;i++)R(wood,[Math.sin(i),0,-.88],[Math.cos(i),.27,.7],.08);for(let i=-7;i<=7;i++){let h=.84-.46*Math.sqrt(1-(i/7)**2);B(i%3?'#b14b32':'#e1d5ab',i*.075,h/2+.15,0,.074,h,.35);R(wood,[i*.075,h+.12,0],[i*.073,h+.26+.07*Math.sin(i),0],.02)}g.color('#342923').torus([0,.28,.2],[0,0,1],.14,.035)}
if(k===5){S('#e1cead',0,.08,0,.16,.11,.31);S('#893831',0,.15,0,.15,.12,.28);S(black,0,.23,.12,.1,.05,.12);for(let i=0;i<4;i++)B('#dbcaaa',0,.26,i*.04-.16,.21,.015,.02)}
if(k===6)for(let i=0;i<30;i++)R(i%2?'#484c22':'#332e1d',[Math.sin(i)*.44,0,Math.cos(i)*.33],[Math.sin(i*7)*.33,.24+.1*Math.cos(i),Math.sin(i)*.25],.057)
if(k===7){B(wood,0,.72,0,.09,1.55,.09);B(gold,0,1.32,0,.66,.26,.05);for(let j=-2;j<=2;j++)B(black,j*.127,1.32,0,.05,.19,.06)}
if(k===8){B(gold,0,0,0,1,.105,.01);for(let j=-5;j<=5;j++)B(black,j*.091,0,0,.026,.08,.013)}
if(k===9){B('#714526',0,0,0,.29,.4,.036);B('#f5e6bf',0,0,-.023,.25,.36,.012);B('#757879',0,.17,-.04,.12,.06,.025)}
if(k===10){S(navy,0,0,-.03,.165,.023,.225);S(navy,0,.065,0,.155,.095,.16);B(gold,0,.06,-.16,.05,.05,.01)}
if(k===11){B(black,0,0,0,.28,.16,.13);R('#494e53',[0,0,0],[0,0,-.17],.08);B('#c3c9ca',0,.09,0,.13,.05,.07)}
if(k===12){g.surface('wood',1);for(let j=-4;j<=4;j++)B('#ad997e',j*.32,.45,0,.13,1+Math.sin(j)*.08,.08);B(wood,0,.55,0,3,.08,.09)}
if(k===13)S('#886c52',0,0,0,.09,.027,.18)
if(k===14){R('#e4dcc8',[0,-5,0],[0,16,0],2);R('#aa3526',[0,14,0],[0,16,0],1.9);g.emissive('#ffe8a2',6);S('#ffeda8',0,17,0,1,1,1)}
if(k===16)for(let j=0;j<75;j++){let x=Math.cos(j*17)*1.2,z=Math.sin(j*2);R(j%2?'#877943':'#a89656',[x,-.29,z],[x+.23,.3+.25*Math.sin(j),z+.07],.014)}
if(k===18){for(let j=-8;j<9;j++){B(wood,0,1.4,j*3,3,.26,3);for(let x of [-1,1])R('#41382f',[x,-5,j*3],[x,2,j*3],.19)}}
if(k===17)S('#cfdee0',0,0,0,1,.05,1)
if(k===15){B('#ddd1b4',0,0,0,.37,.44,.05);B('#994433',0,0,-.03,.36,.07,.01)}
})}
