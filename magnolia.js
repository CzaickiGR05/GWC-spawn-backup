export const stops=[["Cassell's Music · OWL",-165,-34],['The Green Man',-77,-19],["Little Toni's",21,-19],["Barker's Pub",99,-19],["Nikki's House",-195,113],["Bear's Apartments",90,82]]
export const roads=[...[-108,0,45,123,165].map(z=>[[-300,z],[300,z]]),...Array.from({length:11},(_,i)=>[[60*i-300,-108],[60*i-300,165]])]
export function coast(x,z){if(Math.abs(x)<295){let c=60*Math.floor(x/60)+30;let north=Math.abs(z+73)<4&& (c< -150||c>30),south=Math.abs(z-91)<4&&c!==-210&&c!==30&&c!==90;if(north||south){let u=Math.abs(x-c);if(Math.min(u,Math.abs(u-15.5))<5.36&&Math.abs(z-(north?-73:91))<2.91)return 1.92}}let d=Math.max(Math.abs(x)-318,z-180,-z-161)+3*Math.sin(.1*x+.05*z)+2*Math.sin(.19*z);return 4+Math.min(1,Math.max(0,(-z-112)/31))*Math.max(0,1-Math.max(0,d)/9)*(22+10*Math.sin(x*.043+z*.034)+5*Math.sin(x*.092-z*.08)+2.6*Math.cos(x*.21+z*.16)+1.25*Math.sin(.48*x+.29*z))-Math.min(28,Math.max(0,d)*.32)}
export const stores=[],homes=[]
for(let j=-5;j<5;j++){
 let x=j*60+30
 for(let k of [-15,-5,5,15]){
 stores.push([x+k,15,-1]);let a=x+k
 if(j===0&&k<10||j===1&&k>=-5||j===-2&&k>=-5||j===-3&&k<0)continue
 stores.push([a,j===-2||j===1?-25:j===-3?-47:-16,1])
 }
 for(let z of [-89,-60,65,104,143]){
 if(z>45&&z<120&&(j===0||j===1)||z===-60&&[-3,-2,-1,0].includes(j))continue
 for(let k of [-15.5,0,15.5]){if(j===-4&&z===104)continue; homes.push([x+k,z,z===65||z===-89?-1:1])}
 }
}
