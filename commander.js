import {takes} from './commanderTakes'
import {submit} from './principal'

const L=takes.map(pair=>pair[0]),one=i=>[L[i]]
export const bondWish=takes[23]
const wardrobe='bond_connery_goldfinger_white_tux'
const dialogue={
 clips:Object.fromEntries(takes),
 skinReactions:{[wardrobe]:L.slice(0,2)},
 worldReactions:{amity:one(2),artisans:one(3),marvel_new_york:one(4),lake:one(5),voxel:one(6),gremlins:one(7),obsession_san_fernando_valley:one(8),james_bond_007:one(9),the_incredibles:one(48),futureWorld:one(10)},
 vuReactions:{0:one(11),1:one(12),8:one(13),16:one(14),24:one(15),26:one(16),30:one(17),40:one(18),42:one(19),44:one(20),50:one(21),80:one(49),futureVehicle:one(22)},
 futureWorld:one(10),futureVehicle:one(22),oneWishWillowWish:L[23],
 combatQuips:L.slice(24,32),respawnLines:L.slice(32,36),ambientFreeRoam:L.slice(36,44),
 emotes:{greeting:one(44),cheer:one(45),disapproval:one(46),laugh:one(47)}
}
// The same interrupt lane as recovery: cut a lower-priority take, keep captions
// and voice volume, and hold off random quips triggered by the area hits.
export function shocking(p){
 if(p.player!==me||p.voyage.hero!==27)return
 submit(p,27,'back','shocking',one(24))
 if(p.lineDesk)p.lineDesk.combatAt=time.now+12
}
const bio="Commander James Bond is a highly decorated British naval intelligence officer who operates as a \"00\" agent for MI6, granting him a license to kill in the defense of Queen and country. Renowned for his effortless sophistication, dry wit, and ruthless efficiency, he travels the globe to dismantle megalomaniacal organizations like SPECTRE while indulging in the finer things in life, from high-stakes gambling to vodka martinis. Despite his cavalier exterior and charming demeanor, he possesses a sharp, tactical mind and lethal combat skills that make him the world's most formidable secret agent."
const films=[
 ["Dr. No", ["Kingston Confidential", "The Mountain Road", "The Dragon of Crab Key", "The Metal Veins", "Reactor Critical"]],
 ["From Russia with Love", ["Bosphorus Shadows", "The Lektor Extraction", "Duel on the Express", "Terror from the Sky", "Venetian Checkmate"]],
 ["Goldfinger", ["Alpine Pursuit", "Bluegrass Conspiracy", "The Golden Gate", "Heavier Than Gold", "Explosive Decompression"]],
 ["Thunderball", ["The Shrublands Connection", "Shark Infested Waters", "Panic at the Junkanoo", "The Silent War", "Hydrofoil Velocity"]],
 ["You Only Live Twice", ["Osato Chemicals", "The Ning-Po Connection", "Little Nellie", "Way of the Ninja", "Inside the Crater"]],
 ["Diamonds are Forever", ["Doppelgänger", "The Crematorium", "Lunar Rover", "High Roller", "Operation Laser"]],
 ["Never Say Never Again", ["Prescription for Danger", "Bahamian Trap", "Widow's Vengeance", "The Fortress of Palmyra", "The Tears of Allah"]],
]
export const bond={
 id:'bond_connery',name:'James Bond (Connery)',title:'The Spy Who Lived Twice',realName:'Commander James Bond',
 universe:'007',subcategory:'007',categoryRow:'Heroes',firstAppearance:'Dr. No, 1962',quote:'Shaken, not stirred.',bio,biography:bio,
 rigArchetype:'standard_humanoid',height:1.88,gannoidsValue:26280,isUnlocked:true,
 activeSkinId:wardrobe,skinCategories:['Goldfinger'],skins:[{
  id:wardrobe,skinId:wardrobe,name:'White Tux',slot:1,category:'Goldfinger',categoryId:'Goldfinger',displayPath:'Goldfinger > White Tux',isDefault:true,isUnlocked:true,
  shaderProfile:'pbr_realistic',visualOverride:{},source:'Goldfinger (1964)',firstAppearance:'Goldfinger (1964)',description:L[0]
 }],
 owl:{id:'istanbul',name:'Istanbul',status:'stubbed',implemented:false,description:'Sun-baked crossroads of domes, Grand Bazaar rooftops, and covert Bosphorus intelligence hubs.'},
 vu:{name:'Aston Martin DB5',status:'stubbed_future_vu',implemented:false,description:'Q-Branch silver grand tourer outfitted with espionage gadgets.'},
 lbo:films.map(([name,chapters])=>({name,mediaTitle:name,status:'stubbed',implemented:false,levels:chapters.map(title=>({title,name:title,status:'stubbed',implemented:false}))})),
 melee:'MI6 Close-Quarters Combat',downAirAttack:'Licence to Drop',primary:'Suppressed Walther PPK',gimmick:'Q-Branch Field Kit',ultimate:'Positively Shocking',
 coOpUltimate:{name:'Bond Eras',partner:'James Bond (Craig)',status:'stubbed_pending_partner'},
 isSpeaking:true,voiceProfile:{speaker:'Mark',rate:.96,direction:'Warm Scottish baritone, unhurried and dry, understated menace'},dialogue
}
