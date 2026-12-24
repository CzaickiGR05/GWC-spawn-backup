// Back surface in shoulder space. Ease out past the collar before the first deep pleat.
export function royalFold(u,v,wave){
 const fall=1-Math.exp(-v*21),hem=v*v
 return .142+.115*fall+.11*v+.075*hem+(.008+.019*fall+.031*v)*wave-u*u*(.066*(1-fall)+.045*hem)
}
