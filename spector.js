const biography=`Marc Spector is a mercenary with Dissociative Identity Disorder who shares a body with the mild-mannered gift shop employee Steven Grant. Resurrected by the Egyptian moon god Khonshu to serve as his Fist of Vengeance, he summons ceremonial armor to brutally punish those who harm the travelers of the night. Forced to cooperate to stop Arthur Harrow from releasing the goddess Ammit, they negotiated their apparent freedom—unaware that a third, ruthless personality, Jake Lockley, remains secretly bound to Khonshu's service.`
export const spector={id:'moon_knight',humanoid:true,name:'Moon Knight',title:'The Fist of Khonshu',realName:'Marc Spector',universe:'Marvel',subcategory:'Marvel > Midnight Sons',categoryRow:'Heroes',firstAppearance:'Werewolf by Night #32, 1975',quote:"We protect the vulnerable and deliver Khonshu's justice to those who hurt them.",biography,bio:biography,gannoidsValue:17545,isUnlocked:true,activeSkinId:'mk_mcu_iconic',skinCategories:['MCU'],skins:[{id:'mk_mcu_iconic',name:'Iconic',category:'MCU',categoryId:'MCU',isDefault:true,slot:1,thumbnailAsset:'cdn/value.1e38a0280b7bf5e7b703cd3c3e6b9d937c36dc0ff509d888479bf3065f62a769.webp',firstAppearance:'Moon Knight (2022)',description:'Ceremonial armor of the Fist of Khonshu. A weathered moon of gold sits over the heart. The wraps unfold into a crescent above the rooftops.',isUnlocked:true,shaderProfile:'pbr_realistic',visualOverride:{shaderProfile:'pbr_realistic'}}],owl:{name:'Great Pyramid of Giza',pinId:53,status:'active'},vu:null,primary:'Crescent Darts',melee:'Ceremonial Brawler & Crescent Blades',gimmick:'Fist of Vengeance • Moonlit Cape Glide',ultimate:'Khonshu Embodied',lbo:[{mediaTitle:'Moon Knight (Series)',status:'stubbed',levels:['Moonlit Awakening','Chasing Shadows','Through the Mirror','The Tomb of Secrets','Judgment Day'].map((name,i)=>({name,number:i+1,status:'stubbed'}))}]}
spector.skinCategories=['MCU','Standalone','GWCOG']
const album=['cdn/value.e898973e0f741088904f3a8eda596df8db48ea9f60eb780865c830747056dc79.webp', 'cdn/value.0f4632cd50c80b55fd25bb176d1d4528102de9f0b4605db3e0ba392edf1faa67.webp', 'cdn/value.37fe35cf4cc074bc1210a4824ef32872c6f47978b2b867f19d5694cb529aeba2.webp', 'cdn/value.6de424e2d9f85f31f99833a5cd2394afbab1f7dfe56dcc79f4f0c17ed5100889.webp', 'cdn/value.3c6eab074d5f38c269af086eed925779c7aea8d1edc92edd3267db7978c3769c.webp', 'cdn/value.c6cfa0e97a99eebc4c9ad4addad82df4931bbb4cd569fa7dd90322c3fb692836.webp', 'cdn/value.85e0250ac3fb88bf352d7f4520cd80c55db5cb1dc9bb17ce89d79298d59bbb76.webp', 'cdn/value.731e175de481aa17aac163e257f4835e3e31a2c16e24f3757d48978aa8dc6154.webp', 'cdn/value.d0f799ae31cc3057a2aafea5797bcbabd421365eab98f67a853973a6b1e769b1.webp', 'cdn/value.a027ec3b8fdc1f7e4819ba1cdc7c8c30e539e87a2daa6116cdba6d4520c18d5a.webp']
;[
 ['mcu_mister_knight','Mister Knight','Moon Knight (2022)','Rolled sleeves, silver waistcoat and a stitched mask. A sliver of light replaces the cape in flight.'],
 ['mcu_no_mask_hood','No Mask/Hood','Moon Knight (2022)','The hood falls back. Beneath the armor, Marc’s eyes still burn white.'],
 ['standalone_comics','Comics','Werewolf by Night #32','A white silhouette cut from solid ink.'],
 ['standalone_monk_knight','Monk Knight','Marvel Apes','Ivory wraps, massive fists and a snarl under the hood.'],
 ['standalone_cab_driver','Cab Driver','Moon Knight • Jake Lockley','Green cap, red knit and a night shift on the streets of Manhattan.'],
 ['standalone_future_rev','Future Revolution','Marvel Future Revolution','Interlocking silver plates ride on a dark tactical harness.'],
 ['standalone_2099','2099','Marvel 2099','Twin gold moons burn against a seamless pearl shell.'],
 ['standalone_1mil_bc','1Mil BC','Avengers • Prehistoric era','A white pelt and a crescent branded in moonlight.'],
 ['standalone_2620bc','2620 BC','Ancient Egypt • 2620 BC','A priest of Khonshu in striped gold and embroidered linen.'],
 ['standalone_2500bc','2500 BC','Ancient Egypt • 2500 BC','A white shield bears the crescent of the moon god.']
].forEach(([key,name,firstAppearance,description],i)=>{let category=spector.skinCategories[+(i>1)],shaderProfile=i<2||i===5?'pbr_realistic':'cel_comic';spector.skins.push({id:'mk_'+key,name,category,categoryId:category,firstAppearance,description,slot:i+2,isDefault:false,isUnlocked:true,shaderProfile,thumbnailAsset:album[i],visualOverride:{moonCut:i+1,shaderProfile}})})
const secondPrint=['cdn/value.2ca00f47f00b6ef776ba3908213bcc96dea72973d0d6150c598400816a4ac772.webp', 'cdn/value.fdbafa4c5d37b06542dbaf3499f51d1751fd7dd6a0412a91ae0868c1e8e7bf7b.webp', 'cdn/value.e9576c3ea9756d4dae65e3220a76faa8fd176c6000f9f08a0bad369a560780e1.webp', 'cdn/value.310ee25a750b001b57f2854658592456e48c9cbea0883d71a58914cc20ee5e20.webp', 'cdn/value.007200ca5d417b19e0855b89285670f8008c9f78aa6c8ef1607a780fb1ae1fcc.webp', 'cdn/value.92348b7389f2af674c09f6b1cca4b5f9dc59aeffb65a6c312b49195f6b9e12d8.webp', 'cdn/value.b5cc9150ab1dc28540378f09dc9c7b1fa862212cff68bdad1c1d69d942242056.webp', 'cdn/value.b7b0777bcd78910020a488dd56c4f009c31c38c0c88d13893d85f29f0e6da5f2.webp', 'cdn/value.a689098ecfa5bcff1d2aa24be040086827c9d5f62720979df6aa6757a9c6bf4a.webp', 'cdn/value.4ad7cd4fef3b2dc82c9eb2ce813ff986934cc8d32aaa6edffd822870068cc3a4.webp']
;[
 ['medievil','Medievil','Medieval Europe','Ivory plate, a carved crescent and a long white surcoat.'],
 ['mesopotamian','Mesopotamian','Ancient Mesopotamia','An incised bone mask and twin sets of strapped claws.'],
 ['viking','Viking','Viking Age','Steel spectacles, a curtain of mail and winter pelts.'],
 ['western','Western','American frontier','A silver moon on a wide brim. Twin holsters beneath the duster.'],
 ['victorian','Victorian','London • 1896','White tie and a frock coat under the gas lamps of London.'],
 ['roman','Roman','Ancient Rome','A single articulated manica protects the sword arm.'],
 ['ww2','WW2','World War II','Field gray with matching moons on steel helmet and breastplate.'],
 ['moon_shade','Moon Shade','Infinity War','A nightmare in torn violet cloth, with twin green lights behind its teeth.'],
 ['ravonna','Ravonna','Ravonna Renslayer','A bird skull veils the avatar beneath the hood. Bronze scales guard her hips.'],
 ['3167ad','3167 AD','Earth • 3167 AD','A circuit of living blue light. Twin fins curve above the pauldrons.']
].forEach(([key,name,firstAppearance,description],i)=>{let shaderProfile='cel_comic';spector.skins.push({id:'mk_standalone_'+key,name,category:'Standalone',categoryId:'Standalone',firstAppearance,description,slot:i+12,isDefault:false,isUnlocked:true,shaderProfile,thumbnailAsset:secondPrint[i],visualOverride:{moonCut:i+11,shaderProfile}})})
const lastPrint=['cdn/value.60601994611fed709d99632e34f7e27a74ec0f324189acc6ea13fccfee32a337.webp', 'cdn/value.ddfdd81b81504b5366eefd9629d835c7f521f076d4c1b1d2b95710c82a264677.webp', 'cdn/value.70e6bf804bb1955ce7e4a133577170a1faaa95fa2be243487d73f71684dacdb9.webp', 'cdn/value.80da301f6d9527957fc2b530da84ca7e2a9ab2968ff2f5cd102a3de1e2c0724e.webp', 'cdn/value.e0ef0208e4b5f3cc4e670bae1d7fa0f91122892bd9a5ac2d4ca9303e8890f1e7.webp', 'cdn/value.815a86424ebb83ab8eb56747388ea1733e9bb8d226a57f6654939d0329aaf504.webp', 'cdn/value.a2bf27973d9a45d8b647121b34f4bac5026b9fad881e03c98a3721f1c8060986.webp']
;[
 ['moonwing','MoonWing','Amalgam Comics','A gold crescent stitched into midnight quilting.'],
 ['hunters_moon',"Hunter's Moon",'Dr. Badr','Gold and black beneath the full moon.'],
 ['shadow_knight','Shadow Knight','Randall Spector','An emerald glints beneath the jaws of Anubis.'],
 ['dark_moon','Dark Moon','Marvel Comics','A white crescent and a jagged silhouette.'],
 ['moon_man','Moon Man','Marvel Comics','A domino mask and a billowing two-tone cape.'],
 ['rivals','Rivals','Marvel Rivals','Cold cyan light cuts through layers of ceramic armor.'],
 ['knightfall_crescent','Knightfall Crescent','Gannon’s World Collider','Obsidian beneath weathered linen. Spread the mantle to reveal its midnight lining.']
].forEach(([key,name,firstAppearance,description],i)=>{
 let original=i===6,category=original?'GWCOG':'Standalone',id=(original?'mk_gwcog_':'mk_standalone_')+key,shaderProfile=original?'pbr_realistic':'cel_comic',unlockCondition=original?{type:'GWCOG',label:'GWCOG Original',id}:null
 spector.skins.push({id,name,category,categoryId:category,firstAppearance,description,thumbnailAsset:lastPrint[i],slot:i+22,isDefault:false,isUnlocked:true,isGwcogOriginal:original,unlockCondition,shaderProfile,visualOverride:{moonCut:i+21,shaderProfile}})
 if(original)spector.gwcogOriginal={id,name,status:'active',unlockCondition}
})
