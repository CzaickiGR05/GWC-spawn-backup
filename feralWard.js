const designs=[
 ['Zombie','mcfarlane','Marvel Zombies','The hunger survives the healing factor. Torn cobalt, a lipless grin and necrotic flesh return even after the chrome disappears.'],
 ['Werewolf','90s_bold','Full moon','A second curse beneath the mutant blood. Black hackles and a lupine muzzle rise above the last scraps of yellow.'],
 ['Ruins','cosmic_painterly','Ruins','A sickly survivor of a broken world. Split knuckles give way to crooked bone blades under a threadbare field coat.'],
 ['Death','modern','Horsemen of Apocalypse','Apocalypse’s executioner. An ochre crown above a sealed black mask, with ink-black ribs across ivory armor.'],
 ['X-Topia','modern','X-Topia','A soldier stripped down to his tags. Twin steel plates swing over bare muscle and a khaki field belt.'],
 ['Valley of Doom','modern','Secret Wars • 1872','A frontier bruiser dressed for the saloon. Rolled linen, dusty boots and a battered hat worth fighting over.'],
 ['House of M','modern','House of M','Commander of the Red Guard in a rewritten reality. Gold insignia and scarlet trim over a battered white undershirt.'],
 ['Lost Inferno','80s','Inferno','A demonic shadow over Manhattan. Scarlet eyes stare out above the tatters of the brown and tan.'],
 ['Timestorm 2099','cosmic_painterly','Timestorm 2009–2099','An old fighter in asymmetric black leather. One folded sleeve, three left blades and every ounce of the original fury.'],
 ['Fantastic Four','90s_bold','New Fantastic Four','Called in alongside Spider-Man, Hulk and Ghost Rider. Blue panels frame the borrowed white Four.']]
export const secondWard=designs.map(([name,style,source,description],i)=>{const shaderProfile='cel_comic_'+style;return {slot:i+12,id:'standalone_'+name.toLowerCase().replace(/[ -]/g,'_'),name,category:'Standalone',categoryId:'Standalone',displayPath:'Standalone > '+name,shaderProfile,source,firstAppearance:source,description,isDefault:false,isUnlocked:true,visualOverride:{shaderProfile,howlettCut:i+11}}})
