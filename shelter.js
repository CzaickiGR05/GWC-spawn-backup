import {stops} from './falls'
// Envelopes include the glass garden roof and covered porches even when passable.
export function sheltered(x,y,z){
 if(y<12.2&&x>=-850.4&&x<=-833.5&&z>=-19.6&&z<=-7.23)return true
 if(y<20&&x>=-650&&x<=-550&&z>=-71&&z<=-50)return true
 if(y<28&&Math.abs(x+533)<16&&Math.abs(z)<22)return true
 if(y<21&&Math.abs(x+804)<12&&Math.abs(z-30)<11)return true
 for(let i of [2,3,4,5,6,8,9,10]){if(i===3){let u=x+526,v=z+42,t=-.853*u-.522*v;if(y<12&&Math.abs(-.522*u+.853*v)<16&&t>=-30&&t<=5)return true;continue}let [,X,Z]=stops[i],dz=z-(Z-(i===8?38:i===9?36:i===10?26:18));if(Math.abs(x-X)<(i===8?32:i===6?25:16)&&dz>=-(i===8?45:30)&&dz<=(i===3||i===8?5:1)&&y<(i===8?221:12))return true}
 return false
}
