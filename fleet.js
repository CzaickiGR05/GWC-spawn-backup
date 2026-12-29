import {unlocked,cast} from './catalog'
export const wlaVU={id:'vu_cap_1942_harley_wla',name:'1942 Harley-Davidson WLA',ownerCharacter:'Captain America',universe:'Marvel',isUnlocked:true,gannoidsValue:1942}
export const fleet=[{id:0,dial:'pursuit',name:"Brody's Blazer",hero:0,sea:false,w:1.06,l:2.47},{id:1,dial:'pilot',name:'Orca',hero:1,sea:true,w:1.91,l:5.6},{...cast[3].vu,id:8,vuId:'spider_mobile',hero:3,dial:'web',sea:false,w:1.21,l:2.42},{...cast[4].vu,id:16,hero:4,vuId:cast[4].vu.id,dial:'deuce',w:1.15,l:2.23,sea:false},{...wlaVU,id:24,vuId:wlaVU.id,hero:7,dial:'wla',w:.46,l:1.13,sea:false},{...cast[8].vu,id:26,vuId:cast[8].vu.id,hero:8,dial:'primavera',w:.395,l:.95,sea:false},{...cast[10].vu,id:30,vuId:cast[10].vu.id,hero:10,dial:'broadcast',sea:false,w:1.09,l:2.6},{...cast[18].vu,id:40,vuId:cast[18].vu.id,hero:18,dial:'rail',sea:false,w:.84,l:1.05},{...cast[19].vu,id:42,vuId:cast[19].vu.id,hero:19,dial:"airliner",sea:false,w:11.36,l:11.28}]
fleet.push({...cast[21].vu,id:44,vuId:'corvette_rc',hero:21,dial:'pink',w:.262,l:.54,sea:false})
export function tiny(p){let h=cast[p.voyage.hero];return h.isTinyCharacter||h.characterHeightMeters<=.95||p.size.y<=.95}
fleet.push({...cast[24].vu,id:50,vuId:'the_incredibile',ownerCharacter:'Mr. Incredible',universe:'The Incredibles',hero:24,dial:'hero',w:1.23,l:2.92,sea:false,isUnlocked:true,physicsProfile:'gta_iv_locked',defaultForm:'civilian'})
fleet.push({...cast[25].vu,id:80,vuId:'the_elasticycle',hero:25,ownerCharacter:'Elastigirl',universe:'The Incredibles',vehicleClass:'motorcycle',physicsProfile:'gta_iv_motorcycle_locked',isUnlocked:true,sea:false,dial:'devtech',w:.39,l:1.167})
fleet.push({id:51,vuId:51,name:'Aston Martin DB5',hero:27,universe:'007',ownerCharacter:'James Bond (Connery)',dial:'smiths',sea:false,w:.84,l:2.285,isUnlocked:true,physicsBranch:'road',vehicleClass:'Q-Branch Grand Tourer'})
fleet.push(cast[28].vu)
fleet.push(cast[29].vu)
fleet.push({...cast[31].vu,id:82,hero:31,owner:'Superman',ownerCharacter:'Superman',universe:'DC',subcategory:'DC > Kryptonian',category:'air',physicsBranch:'aircraft',vehicleClass:'VTOL Aircraft / Action Craft',sea:false,w:3.4,l:3.6,dial:'krypton',isUnlocked:true})
fleet.push({...cast[30].vu,id:81,hero:30,owner:"Magneto",ownerCharacter:"Magneto",universe:"Marvel",subcategory:"Marvel > X-Men",category:"land",physicsBranch:"road",vehicleClass:"Road / Magnetic Drive",sea:false,w:1.46,l:1.82,dial:"polarity",isUnlocked:true})
fleet.push({...cast[32].vu,hero:32,dial:'batcomputer',w:1.26,l:3.37,sea:false})
fleet.push({...cast[33].vu,hero:33,dial:"monastery",sea:false,w:.7,l:1.34})
fleet.push({...cast[34].vu,dial:'ribbon',sea:false,w:1.055,l:2.87})
fleet.push({...cast[40].vu,id:86,hero:40,universe:'DC',ownerCharacter:'Hal Jordan',physicsBranch:'road',vehicleClass:'Hybrid Dragster / VTOL Chopper',dial:'emerald',sea:false,w:1.29,l:3.46})
fleet.push({...cast[46].vu,id:87,dial:"comet",sea:false,w:.895,l:2.31})
export const byId=new Map(fleet.map(v=>[v.id,v]))
let list=[],index=0
export function browse(p,sea){list=fleet.filter(v=>(v.id===24||unlocked(p,v.hero))).sort((a,b)=>Number(b.sea===sea)-Number(a.sea===sea)||a.name.localeCompare(b.name));index=0;return list[0]?.id??0}
export function pick(delta){index=(index+delta+list.length)%list.length;return list[index]?.id??0}
export function label(){return `${index+1}/${list.length} · ${list[index]?.name||'Locked'}`}
export function many(){return list.length>6}
export function allowed(p,id){let v=byId.get(id);return v&&(v.id===24||unlocked(p,v.hero))}
export function purge(id,keep){for(let o of having('motorArt'))if(o.summon?.owner===me&&!o.summon.visitor&&!o.visit&&o.motorArt===id&&o!==keep){let used=false;for(let p of having('voyage'))if(p.voyage.seat===o)used=true;if(!used){for(let r of having('rolling'))if(r.at.parent===o)destroy(r);destroy(o)}}}
