import {dialogue} from './klineLines'
const chapters=[
        { id: "backrooms_01", title: "1. The Furniture Store Anomaly", summary: "Investigate Clark's vacant furniture store, manipulate basement breaker switches, and vault through the glowing tear in reality.", status: "coming_soon" },
        { id: "backrooms_02", title: "2. Descent into Yellow", summary: "Track Clark through buzzing yellow corridors and malformed furniture using platforming and stealth until a frantic ambush.", status: "coming_soon" },
        { id: "backrooms_03", title: "3. Twisted Therapy", summary: "Outmaneuver an unhinged Clark through dialogue-driven puzzles and timed escapes in a surreal mocked-up dining room.", status: "coming_soon" },
        { id: "backrooms_04", title: "4. Cap'n Clark's Pursuit", summary: "Outrun the towering pirate mascot across rapidly deteriorating, impossible spaces in a high-speed platforming chase.", status: "coming_soon" },
        { id: "backrooms_05", title: "5. Faulty Reality", summary: "Make a final stand against Cap'n Clark with a keepsake chunk of cement until an Async gas trap triggers.", status: "coming_soon" }
]
const melee='Keepsake Cement Stand',primary='Clinical Precision Throw',gimmick='Break the Loop',ultimate='Async Retrieval'
export const mary={id:'mary_kline',index:39,rosterNumber:39,voiceProfile:{rate:1,gain:1},dialogue,melee,primary,primaryMelee:melee,primaryRanged:primary,gimmick,uniqueGimmick:gimmick,ultimate,ultimateMove:ultimate,downAirAttack:'Concrete Anchor Drop',height:1.72,rigArchetype:'standard_humanoid',isSpeaking:true,canDrive:true,isUnlocked:true,
name: "Dr. Mary Kline",
title: "The Psychologist",
realName: "Mary Kline",
universe: "Backrooms",
subcategory: "Backrooms > Backrooms (2026)",
categoryRow: "Heroes",
firstAppearance: "Backrooms, 2026",
quote: "We all have our loops. Our habits. Behaviors that keep us walking in circles. Reaching for the same solutions over and over again. Thinking each time will take you somewhere new, but they don't.",
biography: "A successful author and psychologist whose dedication to helping her patients stems from a traumatic childhood spent locked indoors by her paranoid mother. When her patient, a struggling furniture store owner named Clark, vanishes into a mysterious portal in his basement, Mary ventures in after him, determined to save him. Trapped in seemingly endless liminal spaces and pursued by monstrous entities, she must survive long enough to face both a shadowy research corporation and a deformed simulacrum of herself born from her own repressed memories.",
gannoidsValue: 4420,
activeSkinId: "finale_bloody",
skinCategories: ["Finale", "Standalone"],
owl: { name: "Misremembered Neighborhood", description: "An uncanny, sun-bleached suburban cul-de-sac reconstructed imperfectly from half-buried childhood memories.", isStubbed: true },
vu: { isStubbed: true },
skins:[{slot:1,id:'finale_bloody',skinId:'finale_bloody',name:'Bloody',label:'Bloody',displayName:'Bloody',displayPath:'Finale > Bloody',category:'Finale',categoryId:'Finale',isDefault:true,isUnlocked:true,shaderProfile:'pbr_realistic',source:'Backrooms (2026)',description:'Still standing. Still looking for Clark.'}],lbo:[{title:'Backrooms (2026)',status:'coming_soon',chapters,levels:chapters,franchiseLogoAsset:'cdn/81e9efb1-09d4-47af-aea3-7b71b29cc729-u0i5t1wcr.webp',posterAsset:'cdn/759fdea6-18f5-4892-b386-2947d8928408-u0skc7slg.webp'}]}
mary.bio=mary.biography
