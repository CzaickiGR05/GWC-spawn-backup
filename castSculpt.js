// A fitted articulated sculpt over the same joint centres. Keep the skin's own
// belt, harness, insignia, hair, helmet and glove patterns and all IK targets.
const cuts={
 0:[1.02,.99,.33,.52,.96,.34,1.03],
 1:[1.115,1.094,.46,.32,1.015,.42,1.14],
 6:[1.155,1.083,.87,.71,.94,.41,1.06],
 7:[1.218,1.144,1,.66,.945,.51,1.095],
 13:[1.255,1.19,1,.59,.96,.58,1.14]
}
const library=new Map()
export function sculpt(i,src){
 if(!cuts[i]||!src||src[0]!=='{')return src
 let key=i+':2:'+src,prior=library.get(key);if(prior)return prior
 let a=JSON.parse(src),b=a.body||{},[wide,bulk,muscle,waist,head,thighs,hands]=cuts[i],hero=i>=6
 let dx=wide/(b.wide||1),dz=bulk/(b.bulk||1)
 a.body={...b,wide,bulk,muscle,waist,head,hands,thighs,feet:i===1?1.09:1.035,hips:hero?.32:.38}
 a.move={...a.move,style:'masculine',jiggle:0}
 if(a.face?.eyes)a.face.eyes.size=Math.min(.83,a.face.eyes.size??.83)
 a.head={...a.head,cheeks:i===1?.31:.16,brow:i===0?.74:.91,jaw:[.78,.88][i]??(i===6?.9:.98)}
 // Fit rigid hardware outward with the new sternum. Head fixtures stay put.
 for(let part of a.also||[])if(part.on==='chest'||part.on==='hips')for(let item of part.shapes||[]){for(let k of ['at','to'])if(Array.isArray(item[k])){item[k][0]*=1+(dx-1)*.63;item[k][2]*=1+(dz-1)*.89}}
 let wear=a.wear||[],last=k=>wear.filter(o=>o.kind===k).pop(),leg=last('legs'),top=wear.filter(o=>o.kind==='top'&&o.sleeve!==0).pop(),boot=last('shoes'),s=bulk
 const baseParts=a.also?.length||0
 function pair(on,name,garment,shapes){if(!garment?.tone||typeof garment.tone!=='string')return;(a.also??=[]).push({name,on:'left'+on,mirror:true,tone:garment.tone,matter:garment.matter||'cloth',blend:0,shapes})}
 function oval(x,y,z,w,h,d,r=0){return {shape:'ball',at:[x*s,y,z*s],r:[w*s,h,d*s],turn:[r,0,0]}}
 function fold(y,w,d,r){return oval(0,y,0,w,.014,d,r)}
 if(top){let long=top.sleeve>.42
 pair('Arm','Deltoid and sleeve cap',top,[oval(0,-.045,0,.085,.106,.095),oval(0,-.138,.018,.073,.091,.067,-9),oval(0,-.133,-.029,.071,.106,.061,9),...(!hero?[fold(-.16,.08,.082,-8),fold(-.184,.078,.079,10)]:[])])
 if(long)pair('Forearm','Tapered sleeve',top,[oval(0,-.084,-.007,.064,.113,.068,6),...(!hero?[fold(-.078,.068,.074,17),fold(-.115,.067,.069,-12)]:[])])}
 if(leg){pair('Leg','Thigh panels',leg,[oval(0,-.176,.017,.088,.164,.091,-5),oval(0,-.139,-.029,.087,.138,.078,7),...(!hero?[fold(-.26,.085,.098,-9),fold(-.29,.082,.093,12)]:[])])
 pair('Shin','Calf',boot?.top==='calf'?boot:leg,[oval(0,-.124,-.021,.068,.131,.067,7)])}
 const compact=()=>JSON.stringify(a,(k,v)=>typeof v==='number'?Math.round(v*10000)/10000:v)
 let result=compact();const bytes=s=>s.length+(s.match(/[^\x00-\x7f]/g)||[]).length*3
 while(bytes(result)>8100&&a.also?.length>baseParts){a.also.pop();result=compact()}
 if(bytes(result)>8100){let plain=JSON.parse(src);plain.body=a.body;result=JSON.stringify(plain);if(bytes(result)>8100){plain.body={...b,bulk,wide,waist};result=JSON.stringify(plain);if(bytes(result)>8150)result=src}}
 library.set(key,result);return result
}
// Motion only: no stock face, garments or silhouette under the custom meshes.
export function carrier(i,src){if(!cuts[i])return src;let key='carrier'+i+src,old=library.get(key);if(old)return old;let {body,move}=JSON.parse(sculpt(i,src));let out=JSON.stringify({name:'Motion '+i,body,move,hide:['head','neck','trunk','arms','legs','hands','feet'],wear:[],hair:null,also:[]});library.set(key,out);return out}
