import {dialogue} from './oathLines'
const id='hal_jordan_prime_earth_iconic',levels=['Chosen by the Ring','The Power of Fear','Parallax Unleashed','Darkest Fear','The Final Confrontation'].map(title=>({title,status:'coming_soon'}))
export const hal={id:'hal_jordan',index:40,rosterNumber:40,dialogue,isSpeaking:true,voiceProfile:{gain:1,rate:1},height:1.83,rigArchetype:'standard_humanoid',canDrive:true,isUnlocked:true,gannoidsValue:13895,
name: "Hal Jordan",
title: "Green Lantern",
realName: "Harold 'Hal' Jordan",
universe: "DC",
subcategory: "DC > Lantern",
categoryRow: "Heroes",
firstAppearance: "Showcase #22, 1959",
quote: "In brightest day, in blackest night, No evil shall escape my sight! Let those who worship evil's might, Beware my power, Green Lantern's light!",
biography: "A fearless test pilot for Ferris Aircraft who was chosen by the dying alien Abin Sur to inherit his Power Ring, becoming the first human member of the intergalactic Green Lantern Corps. Though his legacy was once tarnished by his possession by the fear entity Parallax and his destruction of the Corps, he was eventually resurrected and redeemed, reclaiming his status as arguably the greatest Green Lantern to ever wield the light. Fueled by indomitable willpower, he serves as a founding member of the Justice League and the primary protector of Space Sector 2814.",
melee:'Emerald Arsenal',primary:'Ring Beam & Construct Munitions',gimmick:'Willpower Construct Wheel & Ring Flight',ultimate:'Green Lantern Robo!',downAirAttack:'Emerald Anvil Drop',activeSkinId:id,skinCategories:['Prime Earth'],skins:[{slot:1,id,skinId:id,name:'Iconic',label:'Iconic',category:'Prime Earth',categoryId:'Prime Earth',displayPath:'Prime Earth > Iconic',displayName:'Iconic',isDefault:true,isUnlocked:true,shaderProfile:'cel_comic_modern',source:'Prime Earth',description:'Sector 2814 • Green Lantern Corps'}],owl:{name:'Mogo',description:'The sentient living planet and spiritual heart of the Green Lantern Corps that guides Power Rings to worthy successors.',implemented:false},vu:{name:'Drag Racing Helicopter',description:'A custom high-octane emerald-infused drag-racing chopper built for reckless test-pilot stunts.',implemented:false},lbo:[{title:'Green Lantern (2011)',posterAsset:'cdn/35492b70-5632-4e17-a4dd-7b0411d6fa40-u2ur4ksqv.webp',status:'coming_soon',isGwcogOriginal:false,levels,chapters:levels}]}
Object.assign(hal,{bio:hal.biography,primaryMelee:hal.melee,primaryRanged:hal.primary,uniqueGimmick:hal.gimmick,ultimateMove:hal.ultimate})
