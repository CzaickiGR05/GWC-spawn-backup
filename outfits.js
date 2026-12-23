import {service} from "./service"
import {lookOf} from './opticWear'
import {chiefWardrobe,tailor} from './amityKit'
import {orcaWardrobe,orcaCut} from './orcaKit'
// Character defaults. Model keys refer to the same rigs as the cast, not display doubles.
export function wardrobe(id,firstAppearance,description){
 if(id==='brody')return chiefWardrobe
 if(id==='quint')return orcaWardrobe
 const activeSkinId=id+'_default'
 return {id,activeSkinId,skinCategories:[{id:'default',label:'Default',sortOrder:0}],skins:[{
 id:activeSkinId,name:'Default',categoryId:'default',subcategoryLabel:null,isDefault:true,isGwcogOriginal:false,
 firstAppearance,description,visualOverride:{modelRef:id,materialOverrides:null,accessoryToggles:null},
 thumbnailAsset:null,gannoidsValue:0,isUnlocked:true,unlockCondition:null
 }]}
}
// The catalog is shared. Player choices are keyed by stable ids, never by grid index.
export function choices(p){
 const raw=p.voyage.activeSkinIds||'{}'
 if(p.closetRaw!==raw){try{p.closet=JSON.parse(raw)}catch{p.closet={}}p.closetRaw=raw}
 return p.closet
}
export function equipped(p,hero){let id=choices(p)[hero.id]?.activeSkinId||hero.activeSkinId;return hero.skins.find(s=>s.id===id)||hero.skins.find(s=>s.isDefault)}
export function equip(p,hero,skin){p.voyage.activeSkinIds=JSON.stringify({...choices(p),[hero.id]:{activeSkinId:skin.id}})}
// Never reuse a pre-refit performer just because the catalog entry survived an edit.
const fittedLooks=new WeakMap()
// JSON rig file, serialized person or an existing cast key. Per-layer overrides by garment name/kind.
import {carrier} from "./castSculpt"
export function costume(rigs,i,skin,seated=false){return carrier(i,rawLook(rigs,i,skin,seated))}
export function rawLook(rigs,i,skin,seated){if(i===7&&skin.visualOverride.service)return service(skin.visualOverride.service);if(i===6&&skin.visualOverride.opticCut)return lookOf(skin.visualOverride.opticCut,seated);
 const v=skin.visualOverride||{},ref=v.modelRef,base=ref==='quint'?rigs[1]:ref==='brody'?rigs[0]:rigs[i]
 let raw=ref&&(ref.endsWith('.json')||ref[0]==='{')?ref:base.person
 if(!v.cut&&!v.materialOverrides&&!v.accessoryToggles||raw[0]!=='{')return raw
 const matchChief=base===rigs[0],previous=fittedLooks.get(skin),pattern=base===rigs[1]?orcaCut:tailor
 if(previous && previous.source===raw && previous.override===v && previous.pattern===pattern && previous.chief===matchChief)return previous.person
 const source=raw
 let a=JSON.parse(raw),toggles=v.accessoryToggles||{},colors=v.materialOverrides||{}
 const originalHair=matchChief?JSON.parse(rigs[0].person).hair:null
 if(v.cut)pattern(a,v.cut)
 for(let key of ['wear','also'])if(a[key])a[key]=a[key].filter(t=>toggles[t.name??t.kind]!==false&&toggles[t.kind??t.like]!==false).map(t=>{let change=colors[t.name]??colors[t.kind]??colors[t.like];return {...t,...(typeof change==='string'?{tone:change}:change)}})
 for(let key of ['hair','skin','face'])if(colors[key])a[key]={...a[key],...colors[key]}
 if(matchChief)a.hair=originalHair
 const person=JSON.stringify(a)
 fittedLooks.set(skin,{source,override:v,pattern,chief:matchChief,person});return person
}
