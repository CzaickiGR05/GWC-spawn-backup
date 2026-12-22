export const schema='u8',local=true
export function edition(s){let n=s.visualOverride?.shaderProfile||'';return n.startsWith('cel')?n.includes('anime')?3:n.includes('modern')?2:1:0}
