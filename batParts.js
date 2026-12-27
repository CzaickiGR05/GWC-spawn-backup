import {build,material} from 'lib/mesh'
import {models} from './batSpec'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=10,pointerEvents='none'
export const surfaces={batLacquer:'cdn/texture-mustard-gold-car-enamel-paint-faint-swirls-and-wear.png.pbr.json',batAlloy:'cdn/texture-steel.png.pbr.json',batSeat:'cdn/texture-leather.png.pbr.json',batTire:'cdn/texture-iron.png.pbr.json'}
export function tire(g,i,rear,side){let q=models[i],R=rear?q.rear:q.front,W=rear?q.back:q.width,dual=i===4&&rear,steel=()=>g.surface('batAlloy',.55).metalness(.86).roughness(.22).color(i===2?'#e9edf6':i===1?'#849bbe':'#575b64'),rubber=()=>g.surface('batTire',.42).color('#1b1c22').metalness(.03).roughness(.88),disc=(a,b,r)=>g.cylinder([side*a,0,0],[side*b,0,0],R*r,R*r,24)
 for(let j of dual?[-1,1]:[0]){let d=dual?W*.47:W;g.save();g.translate(side*j*W*.25,0,0);rubber();g.save();g.rotate(0,0,Math.PI*.5);g.lathe([[R*.584,-d*.5],[R*.88,-d*.5],[R*.974,-d*.38],[R*.99,d*.38],[R*.88,d*.5],[R*.584,d*.5]],32);g.restore();steel();disc(-d*.49,d*.47,.61);rubber();for(let a=0;a<32;a++){g.rotate(Math.PI/16,0,0);if(i===4||i===3)for(let s of [-1,1]){g.save();g.rotate(0,s*.32,0);g.box([-.23*d+s*d*.24,R*.955,-.06*R],[.23*d+s*d*.24,R*1.025,.06*R],.005);g.restore()}}g.restore()}
 let b=W*.5;steel();g.torus([side*b,0,0],[1,0,0],R*.61,R*.038,28);if(i!==1){rubber();disc(b-.04,b,.56);steel();for(let a=0;a<10;a++){g.rotate(Math.PI*.2,0,0);g.box([side*b-.012,R*.18,-.037],[side*b+.012,R*.54,.037],.009)}disc(b,b+.023,.38)}else disc(b-.044,b+.009,.585)
 if(i===4||i===3){rubber();disc(b,b+.032,.52);steel();for(let j=0;j<8;j++){g.rotate(Math.PI/4,0,0);g.sphere([side*(b+.036),R*.435,0],.015,6)}}
 else if(i!==1){g.save();g.translate(side*(b+.03),0,0);g.rotate(0,Math.PI/2,0);g.color(i===2?'#ed1327':'#101115').surface(null);g.extrude([[-.125,.045],[-.047,.02],[-.026,.049],[0,.026],[.026,.049],[.047,.02],[.125,.045],[.092,-.024],[.04,-.018],[0,-.069],[-.04,-.018],[-.092,-.024]],.014,.002);g.restore()}}
export function detailPart(g,s,k){if(k>=4&&k<8)return tire(g,s,k>5,k%2?1:-1)
 if(k===8){g.color('#111622').surface('batSeat',.36);g.torus([0,0,0],[0,0,1],.189,.021,24);g.color('#52586a').metalness(.78);g.box([-.18,-.018,-.01],[.18,.018,.01],.009);g.cylinder([0,0,-.07],[0,0,.025],.062,.062,16);g.color('#e9bd45').cylinder([0,0,.026],[0,0,.029],.033,.033,12)}
 if(k===9){g.color('#131722').surface('batSeat',.62);g.box([-.26,0,-.22],[.26,.274,.226],.057);g.color('#ecd082').box([-.26,.21,-.22],[.26,.224,.23],.006)}
 if(k===10){for(let j=0;j<11;j++){let f=j*.571;g.color('#9484ee').emissive(j%2?'#ff9135':'#358aff',3.4);g.cylinder([.114*Math.cos(f),.114*Math.sin(f),0],[.03*Math.cos(f),.03*Math.sin(f),1.24+.36*Math.sin(12*j)],.064,.001,7)}g.color('#fff6de').emissive('#9cd8ff',6).cylinder([0,0,0],[0,0,1.54],.133,.001,12)}
}
