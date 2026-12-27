import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={marineIron:'cdn/texture-iron.png.pbr.json',raftWood:'cdn/texture-oak.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['marineIron','raftWood'],wear:.21})
export function mesh(m,l,t){build(m,g=>{
 const k=t.buoy66,S=Math.sin,C=Math.cos,p=Math.PI,red='#ee391b',y='#ffca29',iron='#28343c',rim='#cedce1',aqua='#16ecfc'
 if(k===0){g.surface('marineIron',.64).color(iron).roughness(.35).metalness(.6).sphere([0,0,0],.89,26);for(let j of [-.44,.44,0])g.color(j?iron:y).torus([0,j,0],[0,1,0],j?.77:.88,.046,28);for(let i=0;i<14;i++){let r=i*2.4,h=i*.138-.86,u=Math.sqrt(1-h*h);g.save().rotate(0,r,0).rotate(-Math.asin(h),0,0).color('#425063').cylinder([0,0,.8],[0,0,1.22],.136,.078,8).color('#171a23').sphere([0,0,1.22],.109,8).restore()}
 g.surface(null).color(red).emissive(red,4).sphere([0,1,0],.195,12);return}
 if(k===1){g.surface('marineIron',2).color(red).roughness(.39).lathe([[0,-1.3],[.54,-1.3],[1.15,-.2],[1.15,.37],[.94,.56],[0,.56]],28);g.color(rim).torus([0,.36,0],[0,1,0],1.1,.07,28);for(let i=0;i<4;i++)g.save().rotate(0,i*p/2,0).color(red).cylinder([0,.47,.72],[0,2.66,.31],.074,.062,8).cylinder([0,.84,.66],[.41,2.22,0],.03,.03,6).restore();g.color(y).cylinder([0,2.53,0],[0,2.7,0],.49,.49,20);g.surface(null).color(aqua).emissive(aqua,2.5).cylinder([0,2.7,0],[0,3.3,0],.2,.2,16);g.color(red).emissive(red,0).cylinder([0,3.3,0],[0,3.4,0],.29,.24,16);return}
 if(k===2){g.surface('raftWood',1.5);for(let i=-5;i<=5;i++)g.color(i%2?'#b07a46':'#c18b57').box([i*.414-.196,.33,-1.73-.09*S(i)],[i*.414+.196,.53,1.78+.093*C(i)],.018);for(let i of [-1,1]){g.color('#975538').box([-2.3,.15,i*1.26-.1],[2.3,.33,i*1.26+.1]);for(let j of [-1,1]){g.surface('marineIron',.7).color(i===j?'#e54d1c':'#248594').cylinder([i*1.6,-.17,j*1.67],[i*1.6,-.17,j*.37],.44,.44,16);for(let z of [.54,1.51])g.color('#344155').torus([i*1.6,-.17,j*z],[0,0,1],.44,.036,16)}}return}
 if(k===3){g.color('#1b2938').box([-.53,-.36,-.42],[.53,.39,.42],.06);for(let i of [-1,1])g.color(y).box([i*.35-.052,-.37,-.43],[i*.35+.052,.4,.43],.01);g.color(red).emissive(red,3).sphere([0,.41,0],[.19,.12,.19],16);return}
 if(k===4){for(let i=0;i<42;i++){let a=i*.15,r=1.36+.49*S(i*4);g.color(i%3?'#458385':'#477964').tube([[r*S(a),0,r*C(a)],[r*S(a),.6,r*C(a)],[r*S(a+.32),1.1+C(i)*.61,r*C(a+.32)]],[.18,.09,.026],5)}return}
 // A Pacific coast of scalloped bluffs and post-war apartment towers.
 for(let i=0;i<38;i++){let a=i*.165,r=1100+154*S(i*6.43),h=49+35*C(i*3.81);g.save().rotate(0,a,0).translate(0,-16,r).color('#628b8f').sphere([0,0,0],[189,h,94],12).color('#65916f').sphere([0,h*.35,0],[156,h*.69,86],10);for(let j=-3;j<=3;j++){let x=j*29,l=33+28*C(j*i*4.7);g.color(j%2?'#e7d9b9':'#cfb49c').box([x-9,1,-77],[x+9,l,-59]);for(let f=12;f<l;f+=6)g.color('#546d7d').box([x-8,f-2.4,-77.3],[x+8,f,-76])}g.restore()}
})}
