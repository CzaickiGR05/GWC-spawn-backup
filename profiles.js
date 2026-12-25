import {tier} from './renderChoice'
export const buffers={gwcBudget:new Float32Array(4),winterUniform:new Float32Array([1,0,0,0])}
// World-level scene treatment. Custom styles can replace either function independently.
export const profiles={the_incredibles:{sun:[-.82,-.59,-.31],intensity:2.22,angle:.014,hoverVisualProfileBleed:{ink:[.99,.56,.21],intensity:.83,grain:0}},
 lake:{sun:[-Math.atan2(.166,Math.hypot(.18,1)),Math.atan2(.18,-1),0],intensity:.62,angle:.007,hoverVisualProfileBleed:{ink:[.095,.245,.5],intensity:.42,grain:.006}},
 voxel:{sun:[-.88,.67,0],intensity:2.14,angle:.005,hoverVisualProfileBleed:{ink:[.19,.56,.93],intensity:1.88,grain:0}},
 gremlins:{hoverVisualProfileBleed:{ink:[.056,.168,.54],intensity:.63,grain:.003}},
 obsession_san_fernando_valley:{sun:[-.16,2.1,0],intensity:.37,hoverVisualProfileBleed:{ink:[.067,.31,.335],intensity:.54,grain:.0014}},latveria:{sun:[-.39,-.71,0],intensity:1.1},marvel:{sun:[-.86,.56,0],intensity:2.97,angle:.012,hoverVisualProfileBleed:{ink:[.28,.49,.72],intensity:1.44,grain:.0005}},artisans:{gore:false,sun:[-.67,.73,0],intensity:2.55,angle:.026,hoverVisualProfileBleed:{ink:[.63,.28,.98],intensity:1.46,grain:0}},amity:{hoverVisualProfileBleed:{ink:[.22,.5,.75],intensity:1.55,grain:.004},gore:true,sun:[-.96,1.04,0],intensity:3.44,angle:.008,fog:.00105,white:[1.025,1,.978],grain:.019,skyTop:[.045,.226,.53],skyHaze:[.32,.599,.854],grade:`fn coastalPrint(c:vec3f)->vec3f {let fogLift=vec3f(.008,.015,.019);return fogLift+max(c-vec3f(.007),vec3f(0.))*vec3f(1.05,1.015,.97);}`}}
profiles.marvel_new_york=profiles.marvel
export const profile=profiles.amity
import {hour,light} from './falls'
export function step(){
 const q=tier(mainCamera?.eye?.own?.voyage)
 const b=buffers.gwcBudget
 if(b[0]!==q||!b[3]){b[0]=q;b[1]=q===2?14:42;b[2]=q===2?32:86;b[3]=1;gpu.writeBuffer(b)}
 const s=mainCamera?.at?.space
 if(s===11){buffers.winterUniform[0]=Math.min(1,Math.max(0,(hour()-5.55)*2))*Math.max(0,Math.min(1,(19-hour())*2));gpu.writeBuffer(buffers.winterUniform)}
 let u=Math.min(1,Math.max(0,(-(mainCamera?.at?.x||0)-4980)/3160)),v=u*u*(3-2*u)
 // Non-franchise stages keep the original studio key, not the island's new sun.
 let current=s===14?profiles.the_incredibles:s===13?profiles.obsession_san_fernando_valley:s===11?light():s===10?profiles.voxel:s===9?profiles.lake:s===4?profiles.artisans:
 s===7?{sun:[-.86+.47*v,.56-1.27*v,0],intensity:2.97-1.87*v,angle:.012}:
 mainCamera?.eye?.own?.voyage?.story===1?{sun:[-.18,3.07,0],intensity:1.8}:s===1?profile:{sun:[-.88,1.04,0],intensity:3.69}
 for(let t of having('light/sun')){
  let radius=current.angle??.017
  if(Math.abs(t.light.sun.angle-radius)>.0001)t.light.sun.angle=radius
  if(Math.abs(t.light.sun.intensity-current.intensity)>.001||Math.abs(t.rotation.x-current.sun[0])>.001||Math.abs(t.rotation.y-current.sun[1])>.001){t.light.sun.intensity=current.intensity;t.rotation=current.sun}
 }
}
