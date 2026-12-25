// Preserve source labels. Resolve only at material dispatch, not in world grading.
const aliases={cel_spiderverse:'cel_spider_verse',spiderverse_cel:'cel_spider_verse',comic_cel_shaded:'cel_comic',pbr_monochrome_noir:'noir_monochrome'}
const known=new Set('pbr_realistic retro_ps1_lowpoly cel_concept_sketch cel_what_if cel_comic_yfn cel_retro_1967 cel_animated_spectacular cel_90s_unlimited cel_tnas_2003 cel_spider_verse cel_rivals_stylized cel_comic_ditko cel_comic_mcfarlane cel_comic_90s_bold cel_comic_80s cel_comic_modern cel_comic_cosmic_painterly cel_anime_tokon noir_monochrome cel_comic cel_animated pixel_matte pixel_matte_glowing_eyes stylized_matte'.split(' '))
export function resolveFinish(n){let f=aliases[n]||n;if(!known.has(f))throw Error('Unregistered wardrobe finish: '+n);return f}
export function bindFinish(s){let n=s.shaderProfile||s.visualOverride?.shaderProfile;s.shaderProfile=n;s.resolvedFinish=resolveFinish(n);if(s.visualOverride)s.visualOverride.shaderProfile=n}
export function inkIndex(table,n){if(!n)return 0;let f=resolveFinish(n);let i=table.indexOf(f==='cel_comic'?'cel_comic_modern':f);if(i<0)throw Error('Missing ink pass: '+f);return i}
