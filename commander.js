import {takes} from './commanderTakes'
import {submit} from './principal'

const L=takes.map(pair=>pair[0]),one=i=>[L[i]]
export const bondWish=takes[23]
const wardrobe='bond_connery_goldfinger_white_tux'
const collections=['Goldfinger','Dr. No','From Russia with Love','Thunderball']
const cuts=[["Resort Relaxer", "bond_connery_goldfinger_resort_relaxer", 0, "A bit breezy for fieldwork, but when in Miami...", "cdn/value.1da606f862b8cb88449922ba62af0e58a20e15a4fa1495497702f479873b94e3.mp3"],
 ["Golf-Finger", "bond_connery_goldfinger_golf_finger", 0, "Strict rules of golf, mind you. No cheating.", "cdn/value.4704695f4eff18b5fa2d2929e4e29bb0896ec7285895145e2ce7951945f05eb5.mp3"],
 ["Brown Suit", "bond_connery_goldfinger_brown_suit", 0, "Tweed for the Alps—practical, understated, and still impeccably cut.", "cdn/value.45886a18c35482cf9df9769f551b4b3e213f492c9977e244840571a9c721c2d8.mp3"],
 ["Casino Tux", "bond_connery_dr_no_casino_tux", 1, "I admire your courage, Miss... Trench? Now, where's the baccarat table?", "cdn/value.9a9b8a7d041e54e44d9f28966cebcacd4b8371a91a5458b6a2b0df194798ae05.mp3"],
 ["Beach Day", "bond_connery_dr_no_beach_day", 1, "Sun, sand, and a hidden nuclear fortress. Typical Caribbean holiday.", "cdn/value.9d8c4938fbc3a5a586e7d571bece78310365087bdd5c62cff4d9bc1805d4e04b.mp3"],
 ["Island Guest", "bond_connery_dr_no_island_guest", 1, "Dr. No's hospitality leaves much to be desired, though the tailoring isn't half bad.", "cdn/value.4d3d8ca7e5d7299acb98d65228dd9da30d3a2c51c9bfe9cc6a454f9053b0d4f6.mp3"],
 ["Safety First", "bond_connery_dr_no_safety_first", 1, "Hardly Savile Row, but it keeps the radiation off the skin.", "cdn/value.593c971218007eaf3638ddcac53ae0c53bf902aad547ee889212b2c10546f73d.mp3"],
 ["Black Suit", "bond_connery_frwl_black_suit", 2, "Standard MI6 issue—ready for Istanbul and the Orient Express.", "cdn/value.e7b67599917d4ebefc36d9e8af38c02de7c2516e9e6147023aa914ac05537e36.mp3"],
 ["Speedboat Captain", "bond_connery_frwl_speedboat_captain", 2, "All aboard. Let's see how fast we can outrun SPECTRE.", "cdn/value.99e46171512eb767076632bad5c64d9ec234afc431884a2ed92365f88674c2ea.mp3"],
 ["Sunglasses", "bond_connery_thunderball_sunglasses", 3, "Shades on, trouble ahead. Nassau never stays quiet for long.", "cdn/value.fbb3bea01a3a1461d242bb8c1e5f4dc48d42c3d5f7a8dfce416b8248572c6f8e.mp3"]]
const alternates=cuts.map(([name,id,j,description],n)=>{
 const category=collections[j],source=category+' ('+[1964,1962,1963,1965][j]+')'
 return {name,id,skinId:id,slot:n+2,isUnlocked:true,isDefault:false,category,categoryId:category,source,firstAppearance:source,description,displayPath:category+' > '+name,shaderProfile:'pbr_realistic',visualOverride:{},voiceOverride:n===6?'hood':null}
})
const dialogue={
 clips:Object.fromEntries([...takes,...cuts.map(r=>r.slice(3))]),
 skinReactions:{...Object.fromEntries(cuts.map(r=>[r[1],[r[3]]])), [wardrobe]:L.slice(0,2)},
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
 activeSkinId:wardrobe,skinCategories:collections,skins:[{
  id:wardrobe,skinId:wardrobe,name:'White Tux',slot:1,category:'Goldfinger',categoryId:'Goldfinger',displayPath:'Goldfinger > White Tux',isDefault:true,isUnlocked:true,
  shaderProfile:'pbr_realistic',visualOverride:{},source:'Goldfinger (1964)',firstAppearance:'Goldfinger (1964)',description:L[0]
 },...alternates],
 owl:{id:'istanbul',name:'Istanbul',status:'stubbed',implemented:false,description:'Sun-baked crossroads of domes, Grand Bazaar rooftops, and covert Bosphorus intelligence hubs.'},
 vu:{name:'Aston Martin DB5',status:'stubbed_future_vu',implemented:false,description:'Q-Branch silver grand tourer outfitted with espionage gadgets.'},
 lbo:films.map(([name,chapters])=>({name,mediaTitle:name,status:'stubbed',implemented:false,levels:chapters.map(title=>({title,name:title,status:'stubbed',implemented:false}))})),
 melee:'MI6 Close-Quarters Combat',downAirAttack:'Licence to Drop',primary:'Suppressed Walther PPK',gimmick:'Q-Branch Field Kit',ultimate:'Positively Shocking',
 coOpUltimate:{name:'Bond Eras',partner:'James Bond (Craig)',status:'stubbed_pending_partner'},
 isSpeaking:true,voiceProfile:{speaker:'Mark',rate:1,direction:'Warm Scottish baritone, unhurried and dry, understated menace'},dialogue
}
