import {interiorPBR} from './materialPool'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true
export const surfaces={pubOak:interiorPBR.oak,pubBrick:interiorPBR.old_new_england_red_brick_white_mortar}
export const shader=material(surfaces,{},0)
export function tavern(add,box,lamp,detail){
 const X=-621,Z=-52
 add(X,0,Z,{snug:true});function hit(x,y,z,w,h,d){box(X+x,y,Z+z,w,h,d,[.3,.04,50],24)}
 hit(0,3.49,-6,10,.42,12);hit(0,0,-11.9,10,3.5,.18);for(let s of [-1,1])hit(4.9*s,0,-6,.18,3.5,12)
 hit(-4.43,0,0,1.1,3.5,.23);hit(1.46,0,0,7.06,3.5,.23);hit(-3,2.6,0,2,1,.24)
 add(X+.12,1.77,Z+.04,{frostPane:true,size:[3.32,1.65,.01]});add(X+3.39,1.77,Z+.04,{frostPane:true,size:[2.16,1.65,.01]})
 for(let [x,y,z,t,f,c] of [[-3,2.92,.23,'DORRY’S',27,'#ffe3a4'],[.12,2.06,.11,'D O R R Y ’ S',14,'#ff5434'],[.12,1.43,.11,'T A V E R N',12,'#ff5434']])add(X+x,y,Z+z,{rotation:[0,0,0],text:t,style:`font:900 ${f}px Georgia;white-space:nowrap;color:${c};text-shadow:0 0 6px #ff5316`})
 function glow(x,y,z,intensity){add(X+x,y,Z+z,{color:[.935,.09,75],'light/lamp':{range:5,intensity,castShadow:false}})}
 for(let x of [-4.18,-1.8,4.7])glow(x,2.18,.7,1.45);for(let z of [-3,-8.9])glow(0,2.46,z,5);glow(-3.5,2.15,-7,1.3)
 hit(-2.78,0,-7,1,1.13,6);hit(-4.55,0,-7,.66,2.55,6);hit(.65,0,-9.15,2.5,.85,1.42);hit(3.7,0,-10.91,1.62,2,.7)
 for(let z of [-2.6,-5.6])hit(3.82,0,z,1.88,1,2.39)
 // Adjacent tenements frame the pub and a narrow service passage
 for(let [x,w] of [[-630.6,7.15],[-610,6]]){box(x,0,-60.5,w,8,17,[.57,.079,40],1);box(x,8,-60.5,w+.2,.27,17.5,[.94,.02,240]);for(let y of [1,4.8])for(let s of [-1,1]){box(x+s*1.43,y,-51.97,1.52,2.13,.15,[.25,.04,230]);box(x+s*1.43,y+2.12,-51.88,1.94,.19,.48,[.94,.02,240]);box(x+s*1.43,y,-51.84,.08,2.12,.09,[.68,.04,54])}}
}
export function mesh(m){build(m,g=>{
 const pine=[.34,.054,153],butter=[.83,.059,84],oak=[.45,.078,46],dark=[.22,.026,38],gold=[.76,.128,77],red=[.44,.134,23],snow=[.96,.015,238],lit=[.95,.112,72],jade=[.8,.22,149],fire=[.7,.24,30]
 function paint(c){g.color(...c);g.emissive(...c,[lit,jade,fire].includes(c)?3:0);g.roughness(c===gold?.26:.65)}
 function b(c,x,y,z,w,h,d,r=0){paint(c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}function rod(c,x,y,z,h,r,R=r){paint(c);g.cylinder([x,y,z],[x,y+h,z],r,R,16)}
 g.surface('pubBrick',2.7);for(let s of [-1,1])b(butter,s*4.9,0,-6,.23,3.5,12);b(butter,0,0,-11.9,10,3.5,.21);b(butter,0,3.5,-6,10,.72,12);g.surface(null,1)
 g.surface('pubOak',2);b(oak,0,.01,-6,10,.064,12);b(dark,0,3.46,-6,10,.1,12);for(let z=-1;z>-12;z-=2)b(oak,0,3.22,z,9.8,.26,.21);g.surface(null,1)
 for(let [x,w,h] of [[-4.44,1.12,3.5],[1.46,7.08,.94]])for(let i=0;i<h/.142;i++)b([.69,.054,89],x,i*.142,0,w,.14,.32,.009)
 for(let [x,w] of [[-1.85,.49],[2.04,.45],[4.75,.5]])b([.69,.054,89],x,0,0,w,3.5,.34)
 b(pine,0,2.6,0,10,.97,.37);b(dark,-3,2.59,.18,1.92,.65,.06);for(let y of [2.59,3.22])b(gold,-3,y,.223,1.95,.036,.04)
 for(let x of [-3.93,-2.05]){b(dark,x,0,.14,.16,2.64,.36);for(let y of [.1,2.35,2.51])b(oak,x,y,.15,.26,.12,.45)}
 b(oak,-3.86,.08,-.95,.11,2.48,1.76);b(gold,-3.79,1,-1.63,.09,.31,.06)
 for(let [x,w] of [[.12,3.39],[3.39,2.27]]){for(let j=-3;j<=3;j++)b(pine,x+j*w/6,.91,.085,.047,1.77,.13);for(let y of [.92,1.34,1.8,2.26,2.62])b(pine,x,y,.099,w,.046,.115);b(pine,x,.78,.21,w+.27,.15,.41);b(snow,x,.94,.28,w+.23,.061,.27,.025);g.save();g.translate(x,.64,.34);g.rotate(.44,0,0);b(pine,0,0,0,w+.28,.09,.65);b(snow,0,.08,0,w+.27,.11,.64,.036);g.restore()}
 for(let y of [3.24,3.44,4.12])b(pine,0,y,.17,10.13,.13,.59);b(snow,0,4.22,-5.8,10.21,.21,12.6,.068);b(snow,0,3.56,.34,10.1,.09,.29,.032)
 for(let x of [-4.18,-1.8,4.7]){b(dark,x,1.98,.27,.08,.07,.31);rod(dark,x,2,.38,.1,.05,.13);rod(lit,x,2.1,.38,.24,.099,.141);rod(dark,x,2.34,.38,.105,.17,.026);for(let s of [-1,1])b(dark,x+s*.09,2.09,.466,.017,.26,.026)}
 for(let s of [-1,1]){let path=[];for(let j=0;j<=16;j++){let a=j*.164;path.push([.12+s*.59*Math.cos(a*.51- .69),1.79+.52*Math.sin(a*.51-.69)*1.23,.193])}paint(fire);g.tube(path,.018,7);b(jade,.12+s*.174,1.67,.2,.026,.19,.025)}paint(jade);g.tube(Array.from({length:17},(_,i)=>[.12+.174*Math.cos(i*.19635),1.86+.12*Math.sin(i*.19635),.2]),.017,8);b(jade,.12,1.64,.2,.42,.03,.03)
 // bar rail, back bar and bottle ranks
 for(let z of [-3,-8.9]){rod(gold,0,2.91,z,.54,.022);rod(pine,0,2.67,z,.28,.49,.11);rod(lit,0,2.63,z,.04,.43)}
 b(oak,-2.78,0,-7,.83,1.04,6);b(dark,-2.78,1.04,-7,1.1,.13,6.17,.042);b(gold,-2.22,1,-7,.028,.042,6);b(oak,-4.57,0,-7,.5,2.77,6)
 for(let j=0;j<3;j++){let y=1+j*.51;b(dark,-4.47,y,-7,.84,.075,6);b(lit,-4.25,y+.08,-7,.03,.068,5.88);for(let i=0;i<29;i++){let z=-9.8+i*.2,c=[pine,gold,red,dark][(i+j*3)%4];rod(c,-4.16,y+.08,z,.23,.065,.046);rod(c,-4.16,y+.31,z,.1,.023);rod(butter,-4.16,y+.13,z,.088,.064)}}
 for(let i=0;i<6;i++){let z=-4.77-i*.93;rod(dark,-1.72,.07,z,.69,.12,.056);rod(red,-1.72,.76,z,.11,.29);rod(gold,-1.72,.74,z,.03,.29);rod(butter,-2.77,1.17,z,.034,.16);rod(gold,-2.77,1.2,z,.052,.107)}
 for(let z of [-2.6,-5.6]){for(let s of [-1,1]){b(red,3.8,.08,z+s*.92,1.87,.48,.58,.07);b(red,3.8,.4,z+s*1.11,1.87,.89,.22,.09)}b(dark,3.8,.08,z,.3,.7,.3);b(oak,3.8,.77,z,1.86,.11,.92,.05)}
 b(oak,.65,.08,-9.15,2.56,.79,1.46);b([.48,.109,168],.65,.87,-9.15,2.34,.02,1.28);for(let s of [-1,1]){for(let t of [-1,1])b(dark,.65+t*.58,.87,-9.15+s*.679,1.01,.082,.11,.017);b(dark,.65+s*1.21,.87,-9.15,.1,.082,1.08,.016);for(let t of [-1,0,1])rod([.09,0,0],.65+t*1.16,.89,-9.15+s*.625,.016,.093)}
 b(red,3.7,.08,-10.91,1.6,2,.72,.27);b(dark,3.7,.27,-10.54,1.31,1.62,.11,.05);for(let i=-5;i<=5;i++)b(i%2?lit:fire,3.7+i*.123,.42,-10.47,.041,.68,.04);b(jade,3.7,1.37,-10.47,1.1,.26,.04)
})}
