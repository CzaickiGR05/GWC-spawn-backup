import {build,material} from 'lib/mesh'
import {tree,leaves} from 'lib/mesh/trees'
export {attributes} from 'lib/mesh'
export const textures=leaves,shader=material({},textures,.48),schema='u8',local=true
export function mesh(m,l,t){build(m,g=>{
let n=t.arroyo,metal='#233338',rust='#945539',paint=['#356459','#37526a','#4b6343'][n%3]
function b(x,y,z,w,h,d,c,r=0){g.color(c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
if(n>=20){g.roughness(.47);b(0,.18,0,2.13,1.18,1.49,paint,.048);b(0,1.32,0,2.24,.09,1.56,metal);for(let s of [-1,1]){b(s*.54,1.42,0,1.05,.09,1.57,'#191f24',.025);for(let k=0;k<6;k++)b(s*(.12+k*.16),1.5,0,.055,.045,1.42,metal);b(s*1.13,.72,0,.17,.24,1.59,paint);b(s*1.13,.765,.799,.113,.15,.01,metal);for(let a of [-1,1]){g.color('#191d20');g.cylinder([s*.8,.122,a*.55],[s*.93,.122,a*.55],.121,.121,10);b(s*.86,.17,a*.55,.18,.13,.18,rust);b(s*.91,.26,a*.75,.07,1.04,.046,metal);b(s*.83,1.09,a*.774,.15,.095,.023,'#f6a733');b(0,.72,a*.751,.66,.39,.021,'#ded8bc');for(let k=0;k<3;k++)b(0,.79+k*.088,a*.769,.47,.037,.012,k===2?rust:metal)}}return}
if(n<5){g.color('#675045');tree(g,{trunk:.155,crown:n===0?[[.3,.6],[1.14,2.8],[.6,6],[.08,7.6]]:[[.45,1.7],[2.48,3],[2.32,4.4],[.63,5.45]],leaf:n===0?[.41,.076,143]:[.52,.117,119+n*5],seed:39+n});if(n===2)for(let j=0;j<33;j++){g.color('#e88726');g.sphere([2.33*Math.sin(j*2.4),2.8+.88*Math.cos(j),2.33*Math.cos(j*2.4)],.088,6)}return}
// blue agave, trailing lantana, golden grass
for(let j=0;j<5;j++){g.save();g.translate(j*.66-1.32,0,.39*Math.cos(j*2.4+n));let flower=(j+n)%3===0;for(let k=0;k<17;k++){g.save();g.rotate(0,k*2.4,0);let h=.45+.46*Math.sin(2.7*k+n)**2,r=.14+.48*Math.cos(k*1.3)**2;g.color(flower?'#485e2b':n%2?'#638873':'#ad934e');g.tube([[0,0,0],[r*.45,h*.55,0],[r,h*.81,0]],[.024,n%2?.086:.039,.005],4);if(flower&&k%2===0){g.color(n%2?'#cf506d':'#ec9433');g.sphere([r,h*.81,0],.114,5)}g.restore()}g.restore()}
})}
