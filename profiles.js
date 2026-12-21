// World-level scene treatment. Custom styles can replace either function independently.
export const profiles={artisans:{sun:[-.86,.73,0],intensity:4.2},amity:{sun:[-.88,1.04,0],intensity:3.69,fog:.00105,white:[1.025,1,.978],grain:.019,skyTop:[.045,.226,.53],skyHaze:[.32,.599,.854],grade:`fn coastalPrint(c:vec3f)->vec3f {let fogLift=vec3f(.008,.015,.019);return fogLift+max(c-vec3f(.007),vec3f(0.))*vec3f(1.05,1.015,.97);}`}}
export const profile=profiles.amity
export function step(){for(let t of having('light/sun')){if(Math.abs(t.light.sun.angle-.017)>.001)t.light.sun.angle=.017;if(Math.abs(t.light.sun.intensity-profile.intensity)>.001||Math.abs(t.rotation.y-profile.sun[1])>.001){t.light.sun.intensity=profile.intensity;t.rotation=profile.sun}}}
