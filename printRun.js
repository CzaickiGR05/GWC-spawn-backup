export const schema='u8',local=true
export function edition(s){let n=s.visualOverride?.shaderProfile||'';return n==='pbr_monochrome_noir'?6:n==='cel_comic_cosmic_painterly'?7:(n==='cel_what_if'||n==='cel_animated'&&s.visualOverride.thorCut)?4:n==='cel_rivals_stylized'?5:n.startsWith('cel')?n.includes('anime')?3:n.includes('modern')?2:1:0}
