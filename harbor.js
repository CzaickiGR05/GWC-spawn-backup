export const schema='bool'
export const local=true
const docks=[
 [0,0,-17,0,0],
 [-6,0,-15,1.5708,1],
 [10,0,18,3.14159,2],
 [4,0,16,3.14159,3],
 [5,-1.35,-18,0,4],
 [17,0,-2,0,5],
 [1.9,0,-33,0,6],
 [-6,0,-7,1.5708,7],
 [-6,0,-23,1.5708,7],
 [-36,0,19,3.14159,8],
 [-26,0,19,3.14159,9],
 [-16,0,19,3.14159,10],
 [-6,0,19,3.14159,8],
 [22,0,19,3.14159,9],
 [32,0,19,3.14159,10],
 [42,0,19,3.14159,8],
 [-42,0,26,0,9],
 [-32,0,26,0,9],
 [-22,0,26,0,9],
 [-12,0,26,0,9],
 [-2,0,26,0,9],
 [8,0,26,0,9],
 [18,0,26,0,9],
 [28,0,26,0,9],
 [38,0,26,0,9],
]
let active=false
export function setHarbor(enabled){
 if(enabled===active)return
 active=enabled
 if(!enabled){for(let t of having('harbor'))destroy(t);return}
 spawn({harbor:true,passable:false,at:[1,0,-41.35,-300],color:[.43,.061,213],size:[2000,80,750],'water/body':{clear:3,waves:[.25,.2]}})
 for(let [x,y,z,yaw,k] of docks)spawn({harbor:true,passable:false,at:[1,x,y,z],rotation:[0,yaw,0],waterfront:k})
}
