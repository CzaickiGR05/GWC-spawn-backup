const biography="Sometimes student, sometimes scientist and sometimes photographer, Peter Parker is a full-time super hero better known as the web-slinging and wall-crawling Spider-Man. As an orphaned child, Peter was raised by his Uncle Ben and Aunt May. At a science expo, Peter was bitten by an errant radioactive spider which granted him an array of arachnid-based powers. He initially became Spider-Man to use his powers as an entertainer, growing so conceited he did not bother stopping a passerby burglar. In a twist of fate, the same burglar wound up killing Peter's Uncle Ben, leading him to realize that he needed to use his powers responsibly. From then on, Spider-Man became a crime-fighting vigilante."
const status='unbuilt_metadata_only'
const lbo=[
 ['Spider-Man (2002)',"The Wrestler and the Thief|Neighborhood Watch|Panic at the Festival|The Goblin's Ultimatum|Final Choice on the Bridge"],
 ['Spider-Man 2 (2004)','The Daily Grind|Catastrophe at the Lab|Vault Assault|End of the Line|Drowning the Sun'],
 ['Spider-Man 3','Ambush in the Alleyways|Rogue Crane Rescue|Sands of the City|Subway Showdown|Venomous Alliance'],
 ['The Spectacular Spider-Man (2008 Series)',"Skyline Sweep|Surge Protocol|The Subway Mutation|Dominoes and Demolishers|Symbiote Sundown|Smoke and Screens|Savage Safari|Venomous Exposure|Underworld Uprising|Goblin's Gambit"],
 ['The Amazing Spider-Man (2012)','Shadows of the City|Chaos on the Williamsburg Bridge|Panic at Midtown High|Descent into the Sewers|The Oscorp Apex'],
 ['The Amazing Spider-Man 2','Plutonium Pursuit|Sparks in the Square|Gridlock|Clockwork Tragedy|The Rhino Charges'],
 ['Spider-Man: Homecoming','A Weaponized Neighborhood|Monumental Crisis|Fractured Ferry|Buried Resolve|Coney Island Crash'],
 ['Spider-Man: Far From Home',"Canals of Chaos|Night of the Hellfire|Shattered Reality|Tower Bridge Takedown|The Illusionist's Last Stand"],
 ['Spider-Man: No Way Home',"Bridge of Chaos|Currents and Sands|The Goblin's Betrayal|Statue of Liberty Siege|The Forgotten Hero"],
 ['Spider-Man: Brand New Day',"Collateral Damage Control|The Scorpion's Sting|Nowhere to Hide|Mind Over Gamma|V-Max"]
].map(([mediaTitle,list],chapter)=>({mediaTitle,status,levels:list.split('|').map((name,n)=>({id:16+chapter*5+(chapter>3?5:0)+n,name,number:n+1,film:mediaTitle,status,state:'Coming Soon',start:null,locked:true,singlePerspective:true,character:3}))}))
const activeSkinId='spiderman_raimi_friendly_neighbor'
export const spider={id:'spider_man',name:'Spider-Man',title:'The Friendly Neighborhood Web-Slinger',realName:'Peter Parker',universe:'Marvel',logo:'cdn/image-u2m7ajrm5.webp',subcategory:'Spider-Verse',categoryRow:'Heroes',firstAppearance:'Amazing Fantasy #15, 1962',quote:"This is my gift, my curse. Who am I? I'm Spider-Man.",biography,bio:biography,humanoid:true,gannoidsValue:61580,isUnlocked:true,
 owl:{id:'aunt_mays_apartment',name:"Aunt May's Apartment Building",status:'stubbed_world_pending'},vu:{id:'spider_mobile',name:'Spider-Mobile',status:'stubbed_world_pending'},vehicle:'Spider-Mobile',lbo,original:()=>false,
 primary:'Web-Shooter',melee:'Acrobatic Strikes',gimmick:'Spider-Sense & Perfect Dodge',ultimate:'Web Blossom',
 activeSkinId,skinCategories:[{id:'raimi',label:'Raimi',sortOrder:1}],skins:[{id:activeSkinId,name:'Friendly Neighbor',categoryId:'raimi',subcategoryLabel:'Raimi',isDefault:true,isUnlocked:true,gannoidsValue:0,firstAppearance:'Spider-Man (2002)',description:'Iconic raised silver webbing and sharp angular lenses—the classic friendly neighborhood suit forged in early-2000s New York.',isGwcogOriginal:false,visualOverride:{modelRef:activeSkinId,materialOverrides:null,accessoryToggles:null},thumbnailAsset:null,unlockCondition:null}]}
