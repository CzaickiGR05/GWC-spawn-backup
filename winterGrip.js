import {gap} from './lanes'
import {hubs} from './crossings'
import {parking} from './curbs'
export function winterLoose(x,z){
 if(parking(x,z))return 0
 let edge=gap(x,z)-8
 if(edge<=0)return 0
 for(let h of hubs)edge=Math.min(edge,Math.hypot(x-h.x,z-h.z)-11.65)
 return Math.min(1,Math.max(0,edge/1.55))
}
