const biography=`A wisecracking mercenary who subjected himself to a rogue experiment to cure his terminal cancer, gaining an accelerated healing factor and severe full-body disfigurement. Known as the Merc with a Mouth, he possesses a unique awareness of his fictional existence and frequently breaks the fourth wall while dispatching enemies with chaotic violence and maximum effort. After traveling through time to save his fiancée Vanessa and forming X-Force, he crashed into the multiverse alongside a reluctant Wolverine to save his timeline from the Time Variance Authority.`
export const wade={id:'deadpool',humanoid:true,name:'Deadpool',title:'The Merc with a Mouth',realName:'Wade Wilson',universe:'Marvel',subcategory:'Marvel > X-Force',categoryRow:'Heroes',firstAppearance:'New Mutants #98, 1990',quote:'I made an educated wish!',bio:biography,biography,gannoidsValue:23850,isUnlocked:true,activeSkinId:'dp_e10005_2016',skinCategories:['Earth-10005','Earth-41578','Void Deadpool Corps','Comics','Standalone','GWCOG'],skins:[{id:'dp_e10005_2016',name:'2016',category:'Earth-10005',categoryId:'Earth-10005',firstAppearance:'Deadpool (2016)',description:'Wade’s first crimson field suit. Reinforced black panels, a leather harness and two crossed scabbards. The white lenses do all the talking.',isDefault:true,slot:1,thumbnailAsset:'cdn/value.8fd328ce4935a9784a4c9aaaa8187c4c1cbdaacb08b3b86969baaff37e75d798.webp',isUnlocked:true,shaderProfile:'pbr_realistic',visualOverride:{shaderProfile:'pbr_realistic'}}],owl:{name:'X-Force Recruitment Center',status:'stubbed'},vehicle:'Red Scooter',vu:{id:'vu_deadpool_red_scooter',name:'Red Scooter',ownerCharacter:'Deadpool',universe:'Marvel',unlockRule:'Unlocked automatically with ownerCharacter (no separate Gannoids cost)',isUnlocked:true,status:'active'},coOpUltimateMove:{name:'Like a Prayer',partner:'Wolverine',status:'stubbed'},primary:'Dual Desert Eagles',melee:'Twin Katanas',gimmick:'Maximum Effort • Bodyslide & Healing Factor',ultimate:'Galactipool',lbo:[['Deadpool (2016)','Highway to Hell','Cancer, Chaos, and a Lot of Curses',"The Merc's Love and Loss",'The Showdown on the Helicarrier','The Final Farewell'],['Deadpool 2','Anniversary Annihilation','Orphanage Uprising','Ice Box Mayhem','X-Force Fiasco',"Time's Up"],['Deadpool & Wolverine','Multiverse Meltdown','Graveyard Gambit','Void Voyage','Resistance Rally','Temporal Takedown']].map(([mediaTitle,...names],i)=>({mediaTitle,status:'stubbed',levels:names.map((name,j)=>({name,number:i*5+j+1,status:'stubbed'}))}))}

// The cut number travels with the costume, never the tab or filtered grid index.
const film='Deadpool & Wolverine (2024)',sequel='Deadpool 2 (2018)',origin='X-Men Origins: Wolverine (2009)'
// 448 x 392 photographs of the fitted game meshes, cached for the grid and HUD.
const portraits=['cdn/value.4045cfe8555760ab28e08e3812d54a4eb38387e4aefeb686531f97397cc67223.webp', 'cdn/value.2448257535213c13741d8465865cc4024981796c4f804688ce66313200e7ff71.webp', 'cdn/value.4e8d773e39118474d38f304bcc61332789f09669aea5a8eab6c44a86954fe384.webp', 'cdn/value.f617100268d446d7ac75061cde66ded5beba9dff47941648ce670726ecab6b80.webp', 'cdn/value.c05e4bd40de25d4c76a25e9bc5bd5851edb15ba8553aba9ba1d9bedc7395d295.webp', 'cdn/value.50140e7935299f4c2d038a5b64d2869fec04897a4351fcb4ff4d1167d2a64742.webp', 'cdn/value.238e1d28cdda66180f8d2c6a9a023183ebf32b6324c719cf0d41407dc6392bab.webp', 'cdn/value.24dc7951fd70a9fd603728599f7c3527587660e154971f5d5e726295db4fe5fb.webp', 'cdn/value.3ea81baaa4ec06766da62e84e7af969fec6b1980f9fbe67f87745a99fb2790a1.webp', 'cdn/value.776a20457490d701c5a78a1eb1a371cbd52295316ad220bfb2890823bc3eed87.webp',
 'cdn/value.c43d9b1915aad8b75cbf1d24be237076f15547461194c229b3d055f395b318c0.webp',
 'cdn/value.2426e1e57d42eca2fead85aabd8763ad021c5745af1d5dc17fbf97622f8871f6.webp',
 'cdn/value.812fe40a1948aad2ece03a094b628fb43ba1aed99901a8b4b9663c1fb54d8a6b.webp',
 'cdn/value.916227d2807a41ec848a36ae8c2b873312fc36d82c2d37aaf1860ab9cc7bc3ea.webp',
 'cdn/value.56d7fc01e9df7294b480b34c1231e3e6eca05507e303589c029c75edc358efc8.webp',
 'cdn/value.ca314872ea905eac351f68beed412f997a73359147ea8e1a3b70eb5f14ce0117.webp',
 'cdn/value.f8001eca694a0d43021b5e9a0e665ad0610f4ff313d4feb5b9a7d0c266739d51.webp',
 'cdn/value.b7627a96f9a08b2e4c57eb453cf81186e03771c4e588f046c73c95647c3e5703.webp',
 'cdn/value.3a5b24c9ad87efc68beaa1d9b7eac029de3787e70a9014042bb22c5d358784ef.webp',
 'cdn/value.2430f385729189f68432cb275c91891a5bb405e3947957a6b454ea2d2aa24117.webp',
 'cdn/value.942d970b92b04e49b9be699b7564bed54a553d2b88e0328b01013d17ebb2f627.webp',
 'cdn/value.6b0b14b93b4ce990921417b5546b3cacc1c3222bf5b00e509a8b2b64c9b3af5f.webp',
 'cdn/value.af7bf84cec6e2bc9f570d659afbbb8295b4bd023dbb87ba9d10b87bfd1551807.webp',
 'cdn/value.4c36f8897787fe018ef4abacd0cab15f27f899963b8261236790330c150fceaf.webp',
 'cdn/value.d5f74a18bed891e30b7d6fddb2b175a8e4bf423a068f89936c33f4674f909bb8.webp',
 'cdn/value.414a9363c7619560af6c920992cb269f9f2ca33c369340bd17dea117d0f2ff8e.webp',
 'cdn/value.e4a75ef6ed3abf743a1829c6034cb5022e1150216f2307ded43a874f160aa76c.webp',
 'cdn/value.6eaa6a017f768213ba98f85139bc510d8f0cccc8d9a98dd1164f7fdba014d44f.webp',
 'cdn/value.e6bcf20567eab266f58f212bd1c961422291c903e2a697e2511720651548ec96.webp']
const batch=[
 ['dp_e10005_dusty','Dusty',0,sequel,'Ash in the weave, soot in every seam. The red light on that restraint means the power dampener is armed.'],
 ['dp_e10005_tva_fresh','TVA Fresh',0,film,'Straight from the TVA tailor. Bright crimson panels, sharper seams and not a scratch on the new hardware.'],
 ['dp_e10005_homemade','Homemade',0,'Deadpool (2016)','Before the white lenses. A red tracksuit, a zip all the way to the chin and two holes cut into a balaclava.'],
 ['dp_e10005_canadian_tuxedo','Canadian Tuxedo',0,'Deadpool & Wolverine • Canadian premiere (2024)','Washed blue denim from hood to gloves, with indigo reinforcements and brass across the knuckles.'],
 ['dp_e10005_xman_training','X-Man in Training',0,sequel,'A yellow mesh jersey over the field suit. The X is full size. The membership is provisional.'],
 ['dp_e41578_weapon_xi','Weapon XI',1,origin,'Surgical markings, scarred eyes and a sealed mouth. Emotes are physical only. All Wade dialogue is silenced.'],
 ['dp_e41578_vietnam','Vietnam',1,origin,'Before the experiment. Wade wears a maroon sleeveless tee and olive fatigues, with two gold-guard swords on his back.'],
 ['dp_void_nicepool','Nicepool',2,film,'A half-up bun, polished red armor, gold trim and two matching gold-plated pistols. No mask necessary.'],
 ['dp_void_cowboypool','Cowboypool',2,film,'A curled leather brim, a folded kerchief and a bandolier full of brass over a weather-beaten vest.'],
 ['dp_void_canadapool','Canadapool',2,film,'A faded maple leaf stands out against charcoal field gear with oxblood piping and a red belt emblem.'],
 ['dp_void_golden_age','Golden Age',2,film,'Brass gauze goggles, a canister respirator and a double row of polished buttons on crimson wool.'],
 ['dp_void_welshpool','Welshpool',2,film,'A red dragon on white and green, repeated on both pauldrons. The Corps has a Welsh contingent.'],
 ['dp_comics_iconic','Iconic',3,'Deadpool • Modern comics','Deep crimson and ink-black insets cut around the ribs. Twin blades, a leather rig and a silver-rimmed grin.'],
 ['dp_comics_classic','Classic',3,'The New Mutants #98 (1991)','Slate-blue shoulder plates and a metal neck ring, with the oversized red pouches of the first appearance.'],
 ['dp_comics_xforce','X-Force',3,'Uncanny X-Force (2010)','Silver and matte black for covert operations. Just two red X marks give the game away.'],
 ['dp_comics_venomized','Venomized',3,'Venomized • Marvel Comics','The suit is alive. Watch the tendrils coil between the blades, just behind the rows of fangs.'],
 ['dp_comics_xman','X-Man',3,'Deadpool • X-Men','Black gloves, gold bracers and a pair of red X badges. This time the team colors go all the way down.'],
 ['dp_comics_secret_wars','Secret Wars',3,'Deadpool’s Secret Secret Wars (2015)','White eye patches and crescent inlays interrupt a slick black silhouette. Even the belt goes monochrome.'],
 ['dp_standalone_major','Major',4,'Major Wilson • S.H.I.E.L.D.','Field goggles strapped to the helmet. Silver tags over a red combat vest stuffed with ammunition.'],
 ['dp_standalone_skulldozer','Skulldozer',4,'Skulldozer • Marvel Comics','Fur, beads, feathers and a crown of bone. A shredded mask leaves half of Wade exposed.'],
 ['dp_standalone_dark_ages','Dark Ages',4,'Dark Ages (2021)','A torn hood, a scarred grin and mismatched scrap iron. The bandolier holds a row of daggers.'],
 ['dp_standalone_kabukimono','Kabukimono',4,'5 Ronin (2011)','A pointed hood, lacquered shoulder guards and swirling black clouds on crimson armor.'],
 ['dp_standalone_tronpool','TRONpool',4,'Marvel • TRON variants (2010)','Cyan and red circuitry traces the mask and runs the length of a midnight-black Grid suit.'],
 ['dp_standalone_galactipool','Galactipool',4,'Deadpool • Cosmic comics','The Devourer in red plate and violet mail. The helmet stays on even at human scale.'],
 ['dp_standalone_silver_surfer','Silver Surfer',4,'Deadpool • Herald of Galactus','A mercury finish catches the horizon. Black patches and white lenses survive the transformation.'],
 ['dp_standalone_futurepool','Futurepool',4,'Deadpool • Future timelines','Cybernetic blue steel around the neck, shoulders and shins. Grenades ride on the belt.'],
 ['dp_standalone_usm_series','Ultimate Spider-Man Series',4,'Ultimate Spider-Man (2013)','Clean two-tone shadows, geometric silver striping and dark red sword wraps from the animated series.'],
 ['dp_standalone_video_game','Video Game',4,'Deadpool (2013)','Bright woven fabric, ribbed black sleeves and an oversized silver-rimmed buckle from the 2013 game.'],
 ['dp_gwcog_poolpool','PoolPool',5,'Gannon’s World Collider','Pineapple shirt, two water blasters and one inflatable swan. Wade came prepared for the deep end.']
]
for(const [n,[id,name,group,firstAppearance,description]] of batch.entries()){
 const category=wade.skinCategories[group],shaderProfile=group<3||n>=27?'pbr_realistic':n===26?'cel_animated':'cel_comic'
 wade.skins.push({id,name,category,categoryId:category,firstAppearance,description,slot:n+2,isDefault:false,isUnlocked:true,gannoidsValue:0,thumbnailAsset:portraits[n],shaderProfile,disableVoiceLines:id==='dp_e41578_weapon_xi',visualOverride:{shaderProfile,poolCut:n+1}})
}

const summerLook=wade.skins.find(s=>s.id==='dp_gwcog_poolpool')
summerLook.isGwcogOriginal=true
summerLook.unlockCondition={type:'GWCOG',label:'GWCOG Original',id:summerLook.id}
wade.gwcogOriginal={id:summerLook.id,name:summerLook.name,status:'active',unlockCondition:summerLook.unlockCondition}

wade.skins.push({id:'dp_standalone_family_pool',name:'Family-Pool',category:wade.skinCategories[4],categoryId:wade.skinCategories[4],slot:wade.skins.length+1,firstAppearance:'Family Guy',description:'A rounder merc in flat crimson, charcoal pads and the usual twin blades.',isDefault:false,isUnlocked:true,gannoidsValue:0,thumbnailAsset:'cdn/value.36ec398d2bab25fd0fbf9cae07e2b17671d5d2c6266de3e7de6a9ebbfb0f6889.webp',shaderProfile:'comic_cel_shaded',visualOverride:{shaderProfile:'comic_cel_shaded',poolCut:30}})
