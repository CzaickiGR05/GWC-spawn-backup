export const stops=[["Cassell's Music · OWL",-165,-34],['The Green Man',-69,-19],["Little Toni's",21,-19],["Barker's Pub",99,-19],["Nikki's House",-190,103],["Bear's Apartments",111,82]]
export const roads=[...[-108,0,45,123,165].map(z=>[[-300,z],[300,z]]),...Array.from({length:11},(_,i)=>[[60*i-300,-108],[60*i-300,165]])]
export function coast(x,z){let d=Math.max(Math.abs(x)-318,z-180,-z-161)+3*Math.sin(.1*x+.05*z)+2*Math.sin(.19*z);return 4+Math.min(1,Math.max(0,(-z-112)/31))*Math.max(0,1-Math.max(0,d)/9)*(17+7*Math.sin(x*.075)+4*Math.cos(x*.18+z*.11))-Math.min(28,Math.max(0,d)*.32)}
