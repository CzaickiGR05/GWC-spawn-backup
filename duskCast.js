const lines=[
[13,'thor_mcu_doomsday','MCU',{thorCut:1},'Black Asgardian cuirass, six bronze bosses and Stormbreaker.',
['Stormbreaker is sharp, the armor is black, and the storm is coming. Let them try.','cdn/value.60cca734010efd5e39edc4294edaaaa86aa50a608281b4626bca4d5d2b3c10d6.mp3'],
['I have worn many mantles, but this one... this one is built for the end of days.','cdn/value.9dd86eeee413a456498bd3727698d099853667b8dc44355f4a7c8d6e71080ba2.mp3']],
[7,'cap_mcu_doomsday','MCU',{service:6,shield:0},'Black cotton crew neck, field cargos and vibranium shield.',
['No stars, no stripes—just the job that needs doing.','cdn/value.2c92fe651464b74f2e83d97b62fb230601bbc31608e81b2715ee76ef2721a5d8.mp3'],
['Thought I was done with all this. Guess the fight had other plans.','cdn/value.5df0085e6cc88987e0abc7b33e3147e998f026cc56784f8c44b9af059de9b485.mp3']],
[20,'wolverine_standalone_doomsday','Standalone',{howlettCut:61},'Winged tactical cowl, crossed load straps and armored back detonator.',
['Strap the bomb to my back, put on the mask, and point me at the problem. Same old Tuesday.','cdn/value.8c3481b62810299914fdf8dbfeb494f13f5b7e33738a8e6e69dcc5bb961fc396.mp3'],
["Yeah, I'm wearin' the yellow again. Touch the detonator on my back and you're losin' a hand.",'cdn/value.383244fe8835da09340a71f93b799a0d4564da9d8789080148c1ff5f45e3670f.mp3']]]
export function duskCast(cast){for(let [i,id,category,v,description,...takes] of lines){let h=cast[i],categoryId=h.skins.find(s=>(s.subcategoryLabel||s.category||s.categoryId)?.toLowerCase()===category.toLowerCase()).categoryId
if(!h.skins.some(s=>s.id===id))h.skins.push({id,skinId:id,slot:h.skins.length+1,name:'Doomsday',displayName:'Doomsday',category,categoryId,subcategoryLabel:category,firstAppearance:'Avengers: Doomsday (2026)',description,dusk:true,isDefault:false,isGwcogOriginal:false,gannoidsValue:0,isUnlocked:true,shaderProfile:'pbr_realistic',visualOverride:{...v,shaderProfile:'pbr_realistic'},...(i===13?{weaponLoadout:'stormbreaker',propOrWeaponSwap:'Stormbreaker'}:{})})
h.dialogue.skinReactions[id]=takes.map(([line,path])=>{h.dialogue.clips[line]=path;return line})}}
