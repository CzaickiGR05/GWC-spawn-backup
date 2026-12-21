// World-level scene treatment. Custom styles can replace either function independently.
export const profiles={amity:{sun:[-.6,-2.52,0],intensity:3.36,fog:.00245,white:[1.025,1,.978],grain:.019,skyTop:[.085,.239,.46],skyHaze:[.56,.685,.79],grade:`fn coastalPrint(c:vec3f)->vec3f {let fogLift=vec3f(.008,.015,.019);return fogLift+max(c-vec3f(.007),vec3f(0.))*vec3f(1.05,1.015,.97);}`}}
export const profile=profiles.amity
export function step(){for(let t of changed('light/sun')){if(Math.abs(t.light.sun.angle-.011)>.001)t.light.sun.angle=.011;if(t.light.sun.intensity!==profile.intensity){t.light.sun.intensity=profile.intensity;t.rotation=profile.sun}}}
