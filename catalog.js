import {coupeLines} from './coupeLines'
import {bob} from './parrProfile'
import {wishes} from './willowWhispers'
import {home} from './home'
import {rideLines} from './rcLines'
import {nikki} from './wishProfile'
import {stripe,alphaVoice} from './alpha'
import {gizmo} from './gizmo'
import {L} from './mogVoice'
import {logan} from './logan'
import {castVoices} from './company'
import {scout} from './summit'
import {builder} from "./builder"
import {jason} from "./friday"
import {venom} from './eddie'
import {norm} from './osborn'
import {ghost} from './ghost'
import {thor} from './odinson'
import {banner} from './banner'
import {stane} from './foundry'
import {pro} from './gridHero'
import {spector} from './spector'
import {wade} from "./wade"
import {steve} from "./rogers"
import {scott} from "./summers"
import {doom} from './doomProfile'
import {iron} from './ironProfile'
import {spider} from './spiderProfile'
import {wardrobe} from './outfits'
import {dragon,levels} from './dragonProfile'
export const ENABLE_GANNOIDS_ECONOMY=false
export const cast=[{humanoid:true,name:'Chief Martin Brody',universe:'Jaws',firstAppearance:'Jaws, 1974',gannoidsValue:9020,isUnlocked:true,quote:"You're gonna need a bigger boat.",bio:`A former big-city police officer who sought a quieter life on a peaceful island, he finds his authority and his deep-seated fear of the water tested when a massive predator begins stalking the local beaches. Battling not only the beast but also the town's profit-driven mayor who refuses to close the shores, he is forced to take matters into his own hands to protect the community he serves. Ultimately, he joins forces with a rugged hunter and a marine biologist, heading out into the open ocean to confront his phobia and destroy the man-eating terror.`,owl:'Amity Police Department',vehicle:"Brody's Blazer",...wardrobe('brody'),original:p=>(p.voyage.cleared&1023)===1023,lbo:['JAWS','JAWS 2'],melee:'Police flashlight & baton',primary:'Amity PD service revolver',gimmick:'Flare & Beach Patrol Scan',ultimate:'Smile, You Son of a…'},
{humanoid:true,name:'Sam Quint',universe:'Jaws',firstAppearance:'Jaws, 1974',gannoidsValue:3740,isUnlocked:true,quote:`Y'know the thing about a shark, he’s got lifeless eyes, black eyes, like a doll’s eyes.`,bio:`A grizzled and eccentric veteran of the sea, he operates a charter vessel with a disdain for modern technology, preferring to rely on brutal, old-fashioned methods to catch his prey. His obsession with eradicating sharks stems from a traumatic wartime survival ordeal following a shipwreck, where he watched hundreds of his crewmates be devoured in the open ocean. Hired to eliminate a massive predator threatening a resort island, his arrogance and refusal to accept help ultimately doom him during the final, chaotic confrontation.`,owl:`Quint's Shack`,vehicle:'The Orca',...wardrobe('quint'),original:p=>p.voyage.hours>=5,lbo:['FREE ROAM'],melee:'Shark-beater',primary:'Greener Light Harpoon Gun',gimmick:'Yellow Barrel Tether',ultimate:'USS Indianapolis'}]
import {bindFinish} from './finishMap'
dragon.skins[0].shaderProfile='pbr_realistic'
scout.downAirAttack='Piton Plunge'
spider.gwcogOriginal.characterId=spider.id
const originalNames=new Set(['Sir Optix the Radiant','Supremacy Protocol','Darth Claw'])
dragon.humanoid=false;dragon.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;spider.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;wade.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;wade.vu.isUnlocked=wade.isUnlocked;for(const s of wade.skins)if(s.isGwcogOriginal)s.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;spector.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;for(const s of spector.skins)if(s.isGwcogOriginal)s.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;pro.isUnlocked=pro.vu.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;for(const s of pro.skins)if(s.isGwcogOriginal){s.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;s.eligible=pro.gwcogUnlock.eligible}stane.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;for(const s of stane.skins)if(s.isGwcogOriginal)s.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;cast.push(dragon,spider,iron,doom,scott,steve,wade,spector,pro,stane,banner,thor,ghost,norm,venom,jason,builder,scout,logan,gizmo,stripe);logan.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;scout.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;builder.vu.isUnlocked=builder.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;jason.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;venom.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;norm.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;ghost.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;thor.isUnlocked=!ENABLE_GANNOIDS_ECONOMY;banner.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
for(const skin of venom.skins)if(skin.isGwcogOriginal)skin.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
for(const skin of norm.skins)if(skin.isGwcogOriginal)skin.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
for(const skin of thor.skins)if(skin.isGwcogOriginal)skin.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
for(const skin of banner.skins)if(skin.isGwcogOriginal)skin.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
castVoices(cast)
import {winterize} from "./solstice"
winterize(cast)
import {duskCast} from "./duskCast"
duskCast(cast)
rideLines(cast);home(cast);alphaVoice();cast.push(nikki,bob)
for(const hero of cast)for(const s of hero.skins){
 if(s.isGwcogOriginal||originalNames.has(s.name)||[s.category,s.categoryId,s.subcategoryLabel].some(c=>String(c).toLowerCase()==='gwcog')){s.original=true;s.isGwcogOriginal=true;s.category='GWCOG'}
 bindFinish(s)
}

for(let [n,[i,line,path]] of coupeLines.entries()){let d=cast[i].dialogue;if(!cast[i].isSpeaking)continue;d.clips[line]=path;let m=d.vuReactions;if(n===2||n===3)m[n===2?'heroMode':'civilianMode']=[line];else m.the_incredibile=m[50]=n===1?[coupeLines[0][1],line]:[line]}
for(const [i,[text,clip]] of wishes.entries())if(clip)cast[i].dialogue.oneWishWillowWish=text
if(gizmo.dialogue){let d=gizmo.dialogue;d.ruleReactions={brightLight:L.slice(27,29),wetSpawn:[L[29]],afterMidnight:[L[30]]};d.worldReactions.jaws=d.worldReactions.amity;d.worldReactions.marvel=d.worldReactions.marvel_new_york;d.vuReactions.spider_mobile=d.vuReactions[8]}
if(logan.dialogue){let d=logan.dialogue;d.worldReactions.jaws=d.worldReactions.amity;d.vuReactions.spider_mobile=d.vuReactions[8]}
export function unlocked(p,i){return !!cast[i]&&(!ENABLE_GANNOIDS_ECONOMY||cast[i].isUnlocked||!!((i<32?p.voyage.owned:p.voyage.extendedOwned[(i>>>5)-1])&(1<<i)))}
export function add(p,n){if(!Number.isSafeInteger(n)||n<=0)return false;p.voyage.gannoidsBalance+=n;return true}
export function spend(p,n){if(!ENABLE_GANNOIDS_ECONOMY||!Number.isSafeInteger(n)||n<=0||p.voyage.gannoidsBalance<n)return false;p.voyage.gannoidsBalance-=n;return true}
export function buy(p,i){if(unlocked(p,i))return true;if(!cast[i]||!spend(p,cast[i].gannoidsValue))return false;if(i<32)p.voyage.owned|=1<<i;else p.voyage.extendedOwned[(i>>>5)-1]|=1<<i;return true}
import {sites as blockSites} from './overworld'
export const worlds=[{logo:'cdn/img-1985-u6o7m0jgz.webp',image:'cdn/value.8f63dbdf4a42bb4356ae5ed2a07216e18f4fd2e02216611ee713326fd52f3cf8.webp',name:'Amity Island',franchise:'Jaws',space:1,profile:'amity',spawn:[1,0,.94,1],vehicles:cast.slice(0,2).map(h=>({name:h.vehicle,drivable:true}))},{name:'Artisans',franchise:'Spyro',logo:'cdn/image-u5056tn1j.webp',space:4,profile:'artisans',spawn:[4,1200,3.2,9],vehicles:[]},{image:'cdn/value.87d2a07de91c6134babdc578325593bc811fc7ad47eac6e4e86c32e825943a06.webp',name:'Earth-1205',franchise:'Marvel',logo:'cdn/image-u2m7ajrm5.webp',space:7,profile:'marvel_new_york',spawn:[7,-3040,1.3,38],vehicles:[]},{logo:'cdn/image-u3nesk5b5.webp',name:'Crystal Lake',franchise:'Friday the 13th',profile:'lake',space:9,spawn:[9,300,3.25,-537],vehicles:[]},{name:'Overworld',franchise:'Minecraft',franchiseName:'Minecraft',logo:'cdn/image-u7a6alyt0.webp',space:10,profile:'voxel',visualStyle:'Pixel voxel',audioProfile:'Overworld',spawn:[10,42,8.5,62],owls:blockSites,vehicles:[cast[18].vu]},{id:'gremlins',name:'Kingston Falls & NYC',franchise:'Gremlins',logo:'cdn/image-u7jv5lf2g.webp',space:11,profile:'gremlins',spawn:[11,-600,5,17],vehicles:[cast[21].vu]},{name:'San Fernando Valley',logo:'cdn/image-u0k237ynq.webp',franchise:'Obsession',franchiseName:'Obsession',space:13,profile:'obsession_san_fernando_valley',spawn:[13,-165,5,-34],vehicles:[]}]
export const LevelManager={obsession:{chapters:[],isImplemented:false,triggers:[0,1,3,4],bedroom:{at:[13,-198,5.4,99],active:false}},gizmo:gizmo.lbo,wolverine:logan.lbo,scout:scout.lbo,steve:builder.lbo,moonKnight:spector.lbo,deadpool:wade.lbo,captainAmerica:steve.lbo,missions:['First Light','The Boy and The Blood','Teeth in the Hull','Break the Radio','One Shot','Burning Wake','The Tower Incident','Outcast','Wreckage Waters','Electric Justice'].map((name,i)=>({name,id:i+1,start:null,character:0,film:cast[0].lbo[i>=5?1:0],locked:i>4,singlePerspective:true,state:i<5?'Playable':'Coming Soon / Locked for Future Build'} )).concat(levels,spider.lbo.flatMap(chapter=>chapter.levels),iron.lbo.flatMap(c=>c.levels)),canChange(p){return !p.voyage.seat&&!p.paddling&&!p.voyage.story&&!p.voyage.singlePerspective},ready(p,m){return !m.locked&&this.missions.every(t=>t.film!==m.film||t.id>=m.id||!!(p.voyage.cleared&(1<<(t.id-1))))},eligible(p,m){return !!m&&!m.locked&&this.ready(p,m)&&p.voyage.hero===m.character&&!p.voyage.story},trigger(p,id){const m=this.missions[id-1];if(!this.eligible(p,m)||!m.start||p.at.space!==m.start[0]||Math.hypot(p.at.x-m.start[1],p.at.z-m.start[2])>4)return false;p.voyage.story=id;p.voyage.singlePerspective=m.singlePerspective;return true},complete(p){let v=p.voyage;if(!v.story)return;v.cleared|=1<<(v.story-1);if(v.story<=10)v.lastAmity=v.story},end(p,win){if(win)this.complete(p);p.voyage.story=0;p.voyage.singlePerspective=false}}
import {valleyLines} from './magnoliaLines'
for(let [i,line,url] of valleyLines){let a=cast[i],d=a.dialogue;if(a.isSpeaking&&d){(d.worldReactions.obsession_san_fernando_valley??=[]).push(line);d.clips[line]=url}}

import {arrivals} from './winterArrivals'
for(const [id,key,line,file] of arrivals){
 const actor=cast.find(a=>a.id===id)
 if(!actor?.isSpeaking)continue
 const d=actor.dialogue
 if(!d.worldReactions[key]?.length)d.worldReactions[key]=[line]
 d.clips[line]??=file
}
import {boarding} from './boarding'
for(const [i,id,line,path] of boarding){
 const d=cast[i].dialogue
 if(!cast[i].isSpeaking||!d||d.vuReactions[id]?.length)continue
 d.clips[line]??=path
 d.vuReactions[id]=[line]
}
const infinity=spider.gwcogOriginal
infinity.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
const cosmicSpeech=["Whoa... okay, 'with great power' just went full cosmic. If the whole multiverse is counting on me, guess I better not drop the ball.","A starfield suit AND a mystic cape? Strange is totally gonna say I stole his look—still, feels like I can shoulder a whole universe in this."]
spider.dialogue.skinReactions[infinity.id]=cosmicSpeech
spider.dialogue.clips[cosmicSpeech[0]]='cdn/value.d94fcdb45eb9e13c3ee594650c91e24836e1ab45124da60dc3ba5aa4c74a7239.mp3'
spider.dialogue.clips[cosmicSpeech[1]]='cdn/value.7369e412a18f4e69501cc9ebcb6f2404fb50ffa93ec556d756a064405d589fe1.mp3'
import {helen} from './helen'
helen.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
cast.push(helen)

import {devLines} from './devLines'
for(let n=0;n<devLines.length;n++){let [i,line,file]=devLines[n];let d=cast[i].dialogue;if(!cast[i].isSpeaking)continue;d.clips[line]=file;let m=d.vuReactions;if(n===2||n===3)m[n===2?'uncouple':'recouple']=[line];else m.the_elasticycle=m[80]=n===1||n===5?[devLines[n-1][1],line]:[line]}
import {stops as civic} from './metro'
worlds.push({id:'the_incredibles',worldId:'the_incredibles',name:'Municiberg & Nomanisan Island',franchise:'The Incredibles',logo:'cdn/image-u0w3qzn3m.webp',space:14,profile:'the_incredibles',visualStyle:'the_incredibles',spawn:[14,-226,6.2,79],owls:civic.slice(0,10),vehicles:[cast[24].vu,cast[25].vu]})
LevelManager.the_incredibles={isImplemented:false,chapters:[],triggers:civic.slice(0,10).map(([name,x,z])=>({name,x,z,active:false}))}
import {metroLines} from './metroLines'
for(let [i,line,file] of metroLines){let h=cast[i];if(h.isSpeaking){h.dialogue.worldReactions.the_incredibles=[line];h.dialogue.clips[line]=file}}
import {jack} from './jackProfile'
jack.isUnlocked=!ENABLE_GANNOIDS_ECONOMY
cast.push(jack)
LevelManager.gamma_jack={isImplemented:false,chapters:jack.lbo,lockedPerspective:true}

import {sites as agentSites,playSpaceId,stage007,profileKey} from './atlas007'
import {wireBond} from './bondLines'
wireBond(cast)
const [,bx,bz,by]=agentSites[2]
worlds.push({id:profileKey,worldId:profileKey,playSpaceId,profileKey,name:'James Bond',franchise:'007 (James Bond)',cluster:'Espionage & Action',ring:'Cinema',logo:'cdn/image-u0zqkarg7.webp',space:stage007,profile:profileKey,visualStyle:profileKey,spawn:[stage007,bx+13,by+1.04,bz+35],owls:agentSites.slice(0,15),fastTravel:agentSites,worldSelectDiorama:{ring:'Cinema',profileKey,hoverVisualProfileBleed:profileKey,playSpaceId}})
LevelManager.james_bond_007={isImplemented:false,chapters:[],triggers:agentSites.slice(0,15).map(([name,x,z])=>({name,x,z,active:false}))}

import {bond} from './commander'
Object.assign(bond,{isUnlocked:!ENABLE_GANNOIDS_ECONOMY,humanoid:true,canDrive:true,vehicle:bond.vu.name,coOpUltimateMove:bond.coOpUltimate,logo:'cdn/image-u0zqkarg7.webp',rosterNumber:25})
for(let arc of bond.lbo)arc.levels.forEach((l,i)=>l.number=i+1)
cast[27]=bond
LevelManager.bond_connery={status:'stubbed',isImplemented:false,chapters:bond.lbo,lockedPerspective:true}

import {birchLines} from './birchLines'
for(let [i,line,clip] of birchLines){let h=cast[i];if(h.isSpeaking){h.dialogue.vuReactions[51]=[line];h.dialogue.clips[line]=clip}}
import {single} from './singleMission'
cast[28]=single
LevelManager.bond_lazenby={status:'stubbed',isImplemented:false,chapters:single.lbo,lockedPerspective:true}

import {xrLines} from './xrLines'
Object.assign(single.vu,{status:'live',id:52,vuId:52,hero:28,ownerCharacter:single.name,universe:'007',dial:'xr7',sea:false,w:.97,l:2.56,isUnlocked:true,physicsBranch:'road',vehicleClass:'1969 Alpine Muscle Convertible'})
for(let [i,line,path] of xrLines){let h=cast[i];if(h.isSpeaking){h.dialogue.vuReactions[52]=[line];h.dialogue.clips[line]=path}}

import {red} from './savoy'
cast[29]=red
LevelManager.bond_moore={status:'stubbed',isImplemented:false,chapters:red.lbo,lockedPerspective:true}
Object.assign(red.vu,{status:'live',id:53,vuId:53,hero:29,ownerCharacter:red.name,universe:'007',dial:'veglia',sea:false,w:.93,l:2.12,isUnlocked:true,physicsBranch:'road',waterBranch:'watercraft',vehicleClass:'Amphibious Q-Branch Sports Car'})
import {wetLines} from './wetLines'
for(let [i,line,path] of wetLines){let h=cast[i];if(h.isSpeaking){h.dialogue.vuReactions[53]=[line];h.dialogue.clips[line]=path}}

import {bruce} from './bruce';cast[32]=bruce
import {nacho} from './ignacio';cast[33]=nacho
import {champion} from './champion';cast[34]=champion
import {steven} from './steven';cast[35]=steven
import {giant} from './reverchon';cast[36]=giant
import {clark} from './still';cast[37]=clark
import {bacteria} from './spores';cast[38]=bacteria
import {mary} from './mary';cast[39]=mary
import {hal} from './hal';cast[40]=hal
import {chell} from "./subject99";cast[41]=chell
import {doug} from './denData';cast[42]=doug
import {bendy} from './warningData';cast[43]=bendy
import {bellHero} from "./bellData";cast[44]=bellHero
import {leader} from "./corpsLeader";cast[45]=leader
import {smith} from "./smith46";cast[46]=smith
import {kal} from './kal';cast[31]=kal
import {erik} from './erik';cast[30]=erik
erik.vu={vuId:81,name:"Magna-Car",description:"A retro purple domed craft emblazoned with Magneto's crimson 'M', propelled smoothly by electromagnetic fields.",status:"implemented"}
import {bindStories} from './arcs'
bindStories(LevelManager,cast,worlds)
import {rows as magneticLines} from './poleTalk'
for(let [i,line,file] of magneticLines){let h=cast[i];if(h.isSpeaking){h.dialogue.vuReactions[81]=[line];h.dialogue.clips[line]=file}}

import {rows as jetLines} from './skyTalk'
for(let [i,h] of cast.entries())if(h?.isSpeaking&&![17,18,19].includes(i)){let row=jetLines.find(a=>a[0]===i);if(row){h.dialogue.vuReactions[82]=[row[1]];h.dialogue.clips[row[1]]=row[2]}}
import {sites as earthSites} from './dcAtlas'
worlds.push({id:'gotham_city',worldId:'gotham_city',name:'Gotham City',profile:'gotham_city',profileKey:'gotham_city',space:21,playSpaceId:21,visualStyle:'gotham_city',franchise:'DC',franchiseName:'DC',cluster:'DC Multiverse',ring:'Comics',logo:'cdn/image-u95asc4hc.webp',spawn:[21,-180,7.3,-16],owls:earthSites.filter(o=>o.category==='OWL'),fastTravel:earthSites,worldSelectDiorama:{ring:'Comics',profileKey:'gotham_city',hoverVisualProfileBleed:'gotham_city',playSpaceId:21}})
cast[31].owl={ name:'Fortress of Solitude',description:"Superman's crystalline Arctic sanctuary on DC Earth's northern ice shelf housing Kryptonian archives and solar technology.",status:'reserved',worldProfileKey:'gotham_city',playSpaceId:21,landmarkId:'fortress_of_solitude'}
import {lines as dcVoices} from './earthLines'
for(let [i,c] of cast.entries()){if(!c.isSpeaking||[17,18,19].includes(i))continue;let a=dcVoices.find(q=>q[0]===i);if(a&&c.dialogue){c.dialogue.worldReactions.gotham_city=[a[1]];c.dialogue.clips[a[1]]=a[2]}}

import {bindBat} from './motorVoice'
import {models as batStyles} from './batSpec'
Object.assign(bruce.vu,{name:'Batmobile',id:83,vuId:83,ownerCharacter:'Batman',universe:'DC',status:'implemented',isUnlocked:true,physicsBranch:'road',styles:batStyles,activeStyleId:0})
bruce.vehicle='Batmobile';bindBat(cast)
import {rides as chariotLines} from './chipVoices'
for(let [i,line,path] of chariotLines){let h=cast[i];if(h?.isSpeaking){let d=h.dialogue;d.vuReactions[84]=[line];d.clips[line]=path}}

import {lux} from './luxLines'
Object.assign(cast[34].vu,{id:85,vuId:85,hero:34,ownerCharacter:'Ramses',universe:'Nacho Libre',category:'land',vehicleClass:'Land',physicsBranch:'road',isImplemented:true,status:'implemented',isUnlocked:true});cast[34].vehicle=cast[34].vu.name
for(let [i,line,path] of lux){let h=cast[i];if(h?.isSpeaking){h.dialogue.vuReactions[85]=[line];h.dialogue.clips[line]=path}}

import {sites as oxSites,key as oxKey} from './sierra'
import {greetings} from './oaxVoices'
const oxRef={profileKey:oxKey,playSpaceId:22}
worlds.push({...oxRef,id:oxKey,worldId:oxKey,profile:oxKey,space:22,visualStyle:oxKey,name:'Oaxaca',franchise:'Nacho Libre',ring:'Cinema',cluster:'Comedy & Lucha',logo:'cdn/image-u3hzazmcn.webp',spawn:oxSites[3].at,owls:oxSites.slice(0,3),fastTravel:oxSites,vehicles:[cast[33].vu,cast[34].vu],worldSelectDiorama:{...oxRef,ring:'Cinema',hoverVisualProfileBleed:oxKey,orreryHoverAudioPreview:true}})
for(let i of [33,34]){Object.assign(cast[i].owl,oxRef,{worldProfileKey:oxKey,status:'implemented',isImplemented:true,arrival:oxSites[i-33].at});Object.assign(cast[i].vu,{worldProfileKey:oxKey})}
for(let [i,c] of cast.entries()){if(!c.isSpeaking)continue;let q=greetings.find(([h])=>i===h);if(!q?.[2])continue;c.dialogue.worldReactions[oxKey]=[q[1]];c.dialogue.clips[q[1]]=q[2]}

import {rotorLines} from './rotorLines'
for(let [i,line,path] of rotorLines){let h=cast[i];if(h?.isSpeaking){h.dialogue.vuReactions[86]=[line];h.dialogue.clips[line]=path}}

import {cometLines} from './cometLines'
cast[46].vu={id:86,vuId:86,name:'PSS-MKR',hero:46,ownerCharacter:'Peacemaker',universe:'DC',category:'land',status:'live',implemented:true,isUnlocked:true,vehicleClass:'1973 Muscle Coupe',physicsBranch:'road',description:'1973 Mercury Comet GT • RWD V8'}
for(let [i,line,file] of cometLines){let h=cast[i];if(!h?.isSpeaking)continue;let d=h.dialogue;d.vuReactions[87]=[line];d.clips[line]=file}
export function missingComet(){return cast.filter(h=>h.isSpeaking&&!h.dialogue.clips[h.dialogue.vuReactions[87]?.[0]]).map(h=>h.name)}
