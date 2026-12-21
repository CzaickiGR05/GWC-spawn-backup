// Amity: bind fabric and skin directly, without extra elbow/knee smoothing.
export * from 'lib/avatar/art'
import {coated as bodyMesh} from 'lib/avatar/art'
export function coated(m,lod,text,home,l0,l1,l2,head,whole,part=0){
 return bodyMesh(m,lod,text,home,l0,l1,l2,head,whole,part,false)
}
export function mesh(m,lod,t){
 const a=t.avatar
 if(!a||t['avatar/turning']?.all||a.lies%16>=4||(a.lies%16&&t['avatar/coat']!==undefined)){m.none?.();return 0}
 return coated(m,lod,a.bodied||a.drawn,a.home,a.l0,a.l1,a.l2,a.home?a.lost:a.head,a.lies>15,t['avatar/turning']?1:0)
}
