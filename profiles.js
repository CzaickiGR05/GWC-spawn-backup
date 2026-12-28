import {tier} from './renderChoice'
export const buffers={oaxFilm:new Float32Array(4),spyWeather:new Float32Array(8),gwcBudget:new Float32Array(4),winterUniform:new Float32Array([1,0,0,0])}
// World-level scene treatment. Custom styles can replace either function independently.
export const profiles={nacho_libre_oaxaca:{sun:[-1.03,-.71,0],intensity:2.2,angle:.017,hoverVisualProfileBleed:{ink:[1.,.52,.17],intensity:1.16,grain:.0035}},gotham_city:{sun:[-.63,-.38,.52],intensity:1.1,angle:.011,hoverVisualProfileBleed:{ink:[.25,.19,.15],intensity:1.5,grain:0}},james_bond_007:{sun:[-.53,-.68,0],intensity:2.08,angle:.016,hoverVisualProfileBleed:{ink:[.165,.355,.48],intensity:1.26,grain:.0021}},the_incredibles:{sun:[-.82,-.59,-.31],intensity:2.22,angle:.014,hoverVisualProfileBleed:{ink:[.99,.56,.21],intensity:.83,grain:0}},
 lake:{sun:[-Math.atan2(.166,Math.hypot(.18,1)),Math.atan2(.18,-1),0],intensity:.62,angle:.007,hoverVisualProfileBleed:{ink:[.095,.245,.5],intensity:.42,grain:.006}},
 voxel:{sun:[-.88,.67,0],intensity:2.14,angle:.005,hoverVisualProfileBleed:{ink:[.19,.56,.93],intensity:1.88,grain:0}},
 gremlins:{hoverVisualProfileBleed:{ink:[.056,.168,.54],intensity:.63,grain:.003}},
 obsession_san_fernando_valley:{sun:[-.16,2.1,0],intensity:.37,hoverVisualProfileBleed:{ink:[.067,.31,.335],intensity:.54,grain:.0014}},latveria:{sun:[-.39,-.71,0],intensity:1.1},marvel:{sun:[-.86,.56,0],intensity:2.97,angle:.012,hoverVisualProfileBleed:{ink:[.28,.49,.72],intensity:1.44,grain:.0005}},artisans:{gore:false,sun:[-.67,.73,0],intensity:2.55,angle:.026,hoverVisualProfileBleed:{ink:[.63,.28,.98],intensity:1.46,grain:0}},amity:{hoverVisualProfileBleed:{ink:[.22,.5,.75],intensity:1.55,grain:.004},gore:true,sun:[-.96,1.04,0],intensity:3.44,angle:.008,fog:.00105,white:[1.025,1,.978],grain:.019,skyTop:[.045,.226,.53],skyHaze:[.32,.599,.854],grade:`fn coastalPrint(c:vec3f)->vec3f {let fogLift=vec3f(.008,.015,.019);return fogLift+max(c-vec3f(.007),vec3f(0.))*vec3f(1.05,1.015,.97);}`}}
profiles.marvel_new_york=profiles.marvel
export const profile=profiles.amity
import {hour,light} from './falls'
let sunStart,prevSpace
export function step(){
 const q=tier(mainCamera?.eye?.own?.voyage)
 const b=buffers.gwcBudget
 if(b[0]!==q||!b[3]){b[0]=q;b[1]=q===2?14:42;b[2]=q===2?32:86;b[3]=1;gpu.writeBuffer(b)}
 const s=mainCamera?.at?.space
 if(s===11){buffers.winterUniform[0]=Math.min(1,Math.max(0,(hour()-5.55)*2))*Math.max(0,Math.min(1,(19-hour())*2));gpu.writeBuffer(buffers.winterUniform)}
 let u=Math.min(1,Math.max(0,(-(mainCamera?.at?.x||0)-4980)/3160)),v=u*u*(3-2*u)
 // Non-franchise stages keep the original studio key, not the island's new sun.
 let current=s===68?{sun:[-1.08,.65,0],intensity:2.24,angle:.068}:s===67?{sun:[-.38,.68,0],intensity:1.54,angle:.04}:s===66?{sun:[-1.04,.57,0],intensity:2.73,angle:.019}:s===21?profiles.gotham_city:s===14?profiles.the_incredibles:s===13?profiles.obsession_san_fernando_valley:s===11?light():s===10?profiles.voxel:s===9?profiles.lake:s===4?profiles.artisans:
 s===7?{sun:[-.86+.47*v,.56-1.27*v,0],intensity:2.97-1.87*v,angle:.012}:
 mainCamera?.eye?.own?.voyage?.story===1?{sun:[-.18,3.07,0],intensity:1.8}:s===1?profile:{sun:[-.88,1.04,0],intensity:3.69}
 if(s===15||s===12){
  const w=buffers.spyWeather,spy=profiles.james_bond_007
  let hover=0
  if(s===12)for(const a of having('astral'))if(a.astral.bleed===8)hover=a.astral.power
  const x=mainCamera.at.x/6+512,z=mainCamera.at.z/6+288
  function zone(cx,cz,rx,rz){let t=Math.max(0,Math.min(1,(1.2-Math.hypot((x-cx)/rx,(z-cz)/rz))*2));return t*t*(3-2*t)}
  // Soft overlapping air masses: loch, glacier, jungle, neon river delta.
  const hill=zone(203,135,151,129),ice=zone(454,108,156,119),forest=zone(411,438,149,115),delta=zone(777,365,111,86)
  const gold=Math.max(zone(469,251,151,59),zone(607,269,126,115),zone(795,197,159,112))
  const weather=.5+.5*Math.sin(time.now*.033+x*.011+z*.018)
  if(s===15){w.set([hill,ice,forest,delta,gold,weather,0,0]);current={...spy,intensity:spy.intensity*(1-hill*(.24+.19*weather)-.25*forest-.84*delta)}}
  else {w.set([0,0,0,0,1,0,hover,0]);if(hover>0)current={...current,sun:current.sun.map((a,i)=>a+(spy.sun[i]-a)*hover),angle:spy.angle,intensity:current.intensity+(spy.intensity-current.intensity)*hover}}
  gpu.writeBuffer(w)
 }
 let ox=profiles.nacho_libre_oaxaca,amt=0,dusk=0
 if(s===22){if(prevSpace!==22)sunStart=time.now;dusk=(.5-.5*Math.cos((time.now-sunStart)*.012))**3;amt=1;current={sun:[ox.sun[0]+dusk*.79,-.71-.55*dusk,0],intensity:ox.intensity-.7*dusk,angle:ox.angle}}
 if(s===12)for(let a of having('astral'))if(a.astral.bleed===10){amt=a.astral.power;current={...current,sun:current.sun.map((v,i)=>v+(ox.sun[i]-v)*amt),intensity:current.intensity+(ox.intensity-current.intensity)*amt}}
 prevSpace=s;let film=buffers.oaxFilm;if(Math.abs(film[0]-amt)>.001||Math.abs(film[1]-dusk)>.0001){film.set([amt,dusk,0,0]);gpu.writeBuffer(film)}
 for(let t of having('light/sun')){
  let radius=current.angle??.017
  if(Math.abs(t.light.sun.angle-radius)>.0001)t.light.sun.angle=radius
  if(Math.abs(t.light.sun.intensity-current.intensity)>.001||Math.abs(t.rotation.x-current.sun[0])>.001||Math.abs(t.rotation.y-current.sun[1])>.001){t.light.sun.intensity=current.intensity;t.rotation=current.sun}
 }
}
