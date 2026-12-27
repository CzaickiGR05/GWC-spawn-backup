import {looseDC} from './asphaltDC'
import {yielding} from "./sandbank"
// One dry contact per sound. Ground, raised floors and submerged steps use the same bank.
export const strikes={
 rubber:"cdn/sfx-single-short-dull-thump-on-inflatable-rubber.mp3",
 water:'cdn/value.6c64bcba324645aacc50ca89dfd330b4cec49cd9ea8b0b56267e4aee55700ef2.mp3',
 wood:'cdn/value.995fabe1b38240fb65b9d74ed529eb2c047fab03cc1d28d50faa5e5877935923.mp3',
 road:'cdn/value.6880481ea0ceaf46d9d2bcd7b2ca2a299f23a9ea0b44858606b781d206c5001f.mp3',
 grass:'cdn/value.fcadbf3c3a2e77406c41c5810402f99256b5dd4080d43f7b3c9059a6350b9d57.mp3',
 sand:'cdn/value.e9a4d1ae9f973538a71e97cc9b260d8236d97da074b36021e561685d209d9bef.mp3',
 marble:'cdn/value.2bd52751a0e365e390711ba1a0aa39fb934d1505c5402d5b3a44ecbf21436bfc.mp3',
 stone:'cdn/value.74d926841cd114807da23baf2833e33d8b6f2cfcf00470397266d873ecf80e90.mp3',
 rock:'cdn/value.550c1eb7358fa9f64cd4d35278b57c212d28f318c29429b499240bccc928a314.mp3',
 turf:'cdn/value.235e62d0f8565d43da3a657ca23ca3e713be1f85fa161487cb518564241ec80c.mp3',
 dirt:'cdn/value.e9a10fd4415ddd2e9bf2302db5c9bf79060f620ba6b6755540591e695b3d235c.mp3',
 concrete:'cdn/value.f9a71a5be66fb582f16d33dad664890999cf3cfa485c46f2568e26cd75c7e2ea.mp3',
 metal:'cdn/value.a23509b77a615dc5afcbf7e4aaeb4d09e3463bdb1f03bf9cd8cfe00e81204f65.mp3',
 wetSand:'cdn/value.3046b03295dc10ad14fcd8fba9dbdd1f888d92ac0fae0bccb831376f362b02cd.mp3',
 tile:'cdn/value.8df66816722529408a3c2ad54defc70d63be32f572be5ebcaba5b2eca4eb2404.mp3',
 leaves:'cdn/value.a6c96557d89e68a0c92a511fac11f1e8d5f0d23c0f04c954579de6c6600cb554.mp3',
 claw:'cdn/value.11c5658ec21f03b84ac99cb9d74f864f031155f4d514a8a96ee92ca77499531e.mp3'
}
import {lies,pathsD} from './land/ground'
import {raycast} from 'lib/ray'
// Actual floor first. The plaza inlays and balloon pad are deliberately non-solid overlays.
export function contact(p){
 const a=p.at,vale=a.space===4,x=a.x-(vale?1200:0),z=a.z,sole=a.y-p.size.y*.5
 const hit=raycast([a.space,a.x,sole+.44,z],[0,-1,0],.75,p)
 const y=hit?.y??sole,o=hit?.thing,k=o?.jewel,c=o?.cape,w=o?.waterfront
 if(a.space===21){if(o?.motorArt!==undefined)return 'metal';if(y<0)return 'stone';if(y>36&&Math.abs(x+780)<32&&Math.abs(z+660)<20)return 'wood';if(looseDC(x,z,y)<.2)return 'road';if(o?.dcForm!==undefined||z> -360)return 'concrete';return 'dirt'}
 if(y<(vale?.115:-1.32))return 'water'
 if(o?.motorArt!==undefined)return o.motorArt===1?'wood':'metal'
 if(a.space===9){if(o?.lakePart!==undefined)return o.lakePart===2?"road":o.lakePart===3?"stone":"wood";if(yielding(x,z,sole))return sole<-.42?"wetSand":"sand";return "grass"}
 if(vale){
  if(k===6||k===13)return 'leaves'
  if(k===7||k===9||k===15||k===16||k===17)return 'wood'
  if(k===12||k===25)return 'rock'
  if(k===5&&y>3.7)return 'metal'
  if(k===10||Math.abs(x)<2.96&&Math.abs(z+24)<10.29&&y>.44)return 'stone'
  if(k!==undefined&&k<=8)return 'stone'
  if(Math.hypot(x,z)<=13.15||Math.hypot(x-68,z-60)<6.37)return 'marble'
  // Same two winding bands and plaza transition as the limestone in land/ground.
  const path=Math.min(Math.abs(x-2*Math.sin(z*.12)),Math.abs(z-.15*x+2*Math.sin(x*.14)))
  if(path<2.05||Math.hypot(x,z)<13.5)return 'stone'
  return hit&&hit.ny<.65?'dirt':'turf'
 }
 if(w===2)return y>2.48&&z<148.55?'tile':'concrete'
 if(w===3||w===6)return 'metal'
 if(w!==undefined)return 'wood'
 if(c===9||c===0||c===12)return 'concrete'
 if(c===11)return 'road'
 if(c===14||c>=30&&c<=32)return 'metal'
 if(c===15)return 'rubber'
 if(c!==undefined)return 'wood'
 if(o?.strand!==undefined)return o.strand>=6?'wood':o.strand>=3?'rock':'leaves'
 if(Math.abs(x)<3&&z>=-36&&z<=2&&Math.abs(y)<.25)return 'wood'
 const [sand,grass,road]=lies(x,y,z)
 if(road>.48)return 'road'
 if(grass>sand)return 'grass'
 if(y<-.7)return 'wetSand'
 return pathsD(x,z)<1.52&&y>-.2&&z<244?'dirt':'sand'
}
