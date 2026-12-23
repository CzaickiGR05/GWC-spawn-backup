import {charEdit} from "./charWood"
import {build,material} from 'lib/mesh'
export {attributes,lods} from 'lib/mesh'
export const schema='bool',local=true
export const surfaces={pine:'cdn/texture-oak.png.pbr.json',tile:'cdn/texture-slate.png.pbr.json',oak:'cdn/texture-walnut.png.pbr.json'}
export const shader=material(surfaces,{},0,{fragment:charEdit})
const green=[.48,.085,152],ivory=[.91,.022,90],dark=[.235,.019,220],cedar=[.48,.081,54],rust=[.49,.132,31],ash=[.48,.019,232],bronze=[.69,.128,75]
export function mesh(m,lod){build(m,g=>{
 const paint=c=>g.color(...c),b=(x,y,z,w,h,d,c,r=0)=>{paint(c);g.save();g.translate(x,y,z);if(r)g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2]);g.restore()},rod=(a,z,r,c)=>{paint(c);g.cylinder(a,z,r,r,7)}
 g.surface('pine',2);g.roughness(.78)
 // Staggered clapboards cut to the unequal roof pitches
 for(let i=0;i<48;i++){
 let y=1.09+i*.18,L=Math.max(-6,(y-9.4)/.78),R=Math.min(6,(9.4-y)/.32);if(L>=R)break
 for(let s of [-1,1]){
 const strip=(l,r)=>{if(r>l)b((l+r)/2,y,9*s,r-l,.174,.27,green,-0.0)}
 if(y<4.5){if(y>1.92&&y<3.55){strip(-6,-4.76);strip(-3.64,-1.16);strip(-.04,2.3)}else strip(-6,2.3)}else if(y>6.3&&y<7.4){strip(L,-.91);strip(.21,2.94);strip(4.06,R)}else strip(L,R)
 }
 if(y<4.71)b(-6,y,0,.24,.175,18,green)
 if(y<7.46&&y>=4.5)b(6,y,0,.24,.175,18,green)
 if(y<4.5){b(2.3,y,-3.75,.24,.175,10.5,green);b(2.3,y,6.25,.24,.175,5.5,green);if(y>3.36)b(2.3,y,2.5,.24,.175,2,green)}
 }
 for(let s of [-1,1]){
 for(let [x,y,h] of [[-4.2,2.71,1.64],[-.6,2.71,1.64],[-.35,6.85,1.12],[3.5,6.85,1.12]]){
 for(let t of [-1,1]){b(x+.61*t,y,s*9.13,.14,h+.18,.16,ivory);b(x,y+t*(h/2+.04),s*9.13,1.42,.12,.23,ivory)}
 if(y>5)b(x,y,s*9,1.15,h,.09,dark)
 b(x,y,s*9.14,.035,h,.06,ivory);b(x,y,s*9.14,1.13,.06,.06,ivory)
 }
 b(2.5,2.24,s*9.04,.2,2.6,.21,ivory);b(4.15,4.4,s*9,3.8,.23,.32,ivory)
 for(let i=0;i<16;i++)b(2.53+i*.22,4.19,s*9,.09,.26,.17,ivory)
 for(let t of [-1,1]){let slope=t<0?.78:-.32;b(t*3.17,9.4-Math.abs(slope)*3.17,9.57*s,6.5*Math.hypot(1,slope),.23,.18,ivory,Math.atan(slope))}
 }
 g.surface('tile',2);for(let t of [-1,1]){let slope=t<0?.78:-.32;b(t*3.2,9.42-Math.abs(slope)*3.2,0,6.5*Math.hypot(1,slope),.19,19.1,ash,Math.atan(slope));for(let i=0;i<25;i++){let x=t*i*.26;b(x,9.54+slope*x,0,.095,.068,19.1,dark)}}
 b(-3.4,5.27,-6,1,6.5,1,ash);b(-3.4,8.54,-6,1.22,.22,1.22,dark)
 g.surface('pine',2)
 for(let z=-9;z<=9;z+=3){b(5.88,2.68,z,.18,3.42,.18,ivory);b(5.88,3.99,z,.26,.6,.26,ivory)}
 for(let i=0;i<64;i++)for(let s of [-1,1])rod([6.03,.02,-9+i*.275],[6.03,.98,-9+i*.275+s*.55],.018,green)
 for(let z of [-6,-1,5]){b(6.15,6.04,z,.1,1.18,1.34,ivory);b(6.21,6.04,z,.04,.97,1.14,dark);b(6.25,6.04,z,.05,1,.05,ivory)}
 b(5.9,1.47,0,.19,.94,18,green);b(5.9,1.99,0,.32,.1,18,ivory);b(5.9,4.32,0,.33,.33,18,ivory)
 for(let z of [-7,-3,1,5]){
 b(2.44,2.8,z,.07,1.52,1.32,ivory);b(2.5,2.8,z,.07,1.31,1.12,dark);b(2.55,2.8,z,.05,.06,1.12,ivory);b(2.55,2.8,z,.05,1.31,.05,ivory)
 b(4,4.1,z,.06,.7,.06,dark);g.surface(null);g.emissive(.95,.08,80,4);paint(ivory);g.sphere([4,3.76,z],[.19,.125,.19],10);g.emissive(0,0,0,0);g.surface('pine',2)
 let X=3.67;b(X,1.5,z,.77,.09,.69,cedar);for(let k=-2;k<=2;k++)b(X-.36,1.97,z+k*.13,.08,1,.085,cedar,.14);for(let t of [-1,1]){b(X,1.79,z+t*.34,.85,.065,.085,cedar);for(let u of [-1,1])b(X+.29*u,1.41,z+t*.3,.065,.73,.065,cedar);b(X,1.06,z+t*.3,1.1,.09,.08,cedar)}
 }
 for(let x of [2.65,4.85]){b(x,1.42,9,.14,1.14,.14,ivory);b(x,.56,10.94,.14,1.12,.14,ivory);rod([x,2,9],[x,1.08,11],.075,ivory)}
 b(5.4,1.46,9,.97,.9,.16,green);b(5.4,1.94,9,1,.1,.31,ivory);paint(bronze);g.metalness(.6);g.cylinder([5.47,2,9],[5.47,2.29,9],.16,.08,10);g.metalness(0)
 for(let z of [6,0,-6]){b(6.17,1.68,z,.45,.3,1.8,ivory);for(let i=0;i<16;i++){paint(i%5?[.52,.14,134]:rust);g.sphere([6.37,1.88-.48*Math.pow(Math.sin(i*13),8),z-.8+.106*i],.125,6)}}
 // picnic clearing and dining hall
 for(let [x,y,z,a] of [[-3,0,15,.21],[2,0,17,-.38],[5,0,13,.62],[-1,1,-2,0],[-1,1,3,0]]){
 g.save();g.translate(x,y,z);g.rotate(0,a,0);for(let i=-2;i<=2;i++)b(0,.84,i*.185,2.77,.1,.174,rust);for(let t of [-1,1]){b(0,.46,t*.8,2.8,.11,.33,cedar);b(t, .36,0,.13,.13,1.95,cedar);for(let u of [-1,1])rod([t,0,u*.68],[t,.84,u*.23],.089,cedar)}g.restore()}
 g.surface('tile',1);b(-2,2.65,-8.3,3,3.3,1.4,ash);b(-2,1.77,-7.55,1.9,1.4,.21,dark);b(-2,2.73,-7.49,3.4,.18,.55,cedar)
 for(let i=0;i<14;i++){let a=i*.449;paint(ash);g.sphere([.89*Math.sin(a),.16,13+.89*Math.cos(a)],[.26,.2,.24],7)}
 for(let t of [-1,1])rod([-.6,.22,13+t*.35],[.6,.22,13-t*.35],.14,cedar)
},surfaces,{},lod)}
