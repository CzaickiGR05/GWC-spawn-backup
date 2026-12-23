// Stable slot order; only Slot 1 lives with the original profile.
const suits=[
 ['comics_brown_suit','Brown Suit','cel_comic_80s','Marvel Comics','The old brown and tan. A silver buckle and a deep chestnut cowl frame a leaner silhouette without the blue shoulder guards.'],
 ['standalone_dp3','DP3','pbr_realistic','Deadpool & Wolverine','A mask worth waiting for. Navy armor and a red X buckle break up the sleeveless, battle-worn yellow field suit.'],
 ['standalone_marville','Marville','cel_comic_modern','Marville','Red eyes, a logo shirt and canvas sneakers. The joke ends at the broad, flared tips of those claws.'],
 ['standalone_xmen_films','X-Men Films','pbr_realistic','X-Men','Black leather from the Xavier school. Thin gold piping follows the ribbed panels down to a circular X buckle.'],
 ['standalone_logan','Logan','pbr_realistic','Logan','Years on the road show through a worn ribbed tank, scarred knuckles and a beard shot through with silver.'],
 ['standalone_weapon_x','Weapon X','cel_comic_90s_bold','Marvel Comics • Weapon X','Fresh out of containment. A crimson neural visor, sensor leads and telemetry packs remain strapped to the test subject.'],
 ['standalone_patch','Patch','cel_comic_modern','Marvel Comics • Madripoor','Madripoor’s sharpest undercover act. A white dinner jacket, red pocket square and a black patch over the left eye.'],
 ['standalone_pre_digital','Pre-Digital','cel_comic_cosmic_painterly','Pre-Digital','A frontier take on Logan, in rolled linen sleeves and a worn leather waistcoat. Brass aviator goggles catch the light.'],
 ['standalone_mangaverse','Mangaverse','cel_anime_tokon','Marvel Mangaverse','Silver hair, crimson markings and a studded mantle over a white martial tunic. Six pink energy blades replace steel.'],
 ['standalone_dormammuverse','Dormammuverse','cel_comic_mcfarlane','Dark Dimension','Ash-grey skin, bared fangs and a spiked harness. Jagged steel barbs mark this hunter from the Dark Dimension.']
]
export const batchOne=suits.map(([id,name,shaderProfile,source,description],i)=>{
 const category=i?'Standalone':'Comics'
 return {slot:i+2,id,name,category,categoryId:category,displayPath:category+' > '+name,shaderProfile,source,firstAppearance:source,description,isDefault:false,isUnlocked:true,visualOverride:{shaderProfile,howlettCut:i+1}}
})
