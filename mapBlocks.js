import {stores,homes} from './magnolia'
import {neighborhoods} from './winterBlocks'
import {stops} from './falls'
import {sites} from './cunningham'
export function skyline(s,b){
 if(s===22){for(let [x,z,w,d,h] of [[-28,222,36,30,10],[-510,-50,46,38,6],[-518,-26,5,5,18],[-502,-26,5,5,18],[-510,-28,12,12,13],[588,356,32,18,9],[366,184,16,15,6],[442,43,8,6,3],[604,-431,29,28,56],[604,-431,15,14,96]])b(x,z,w,d,h,true);for(let i=0;i<16;i++)for(let j=0;j<10;j++){let x=32+18*i+(i%3===1?-2:i%3===2?-6:0),z=153+16*j+(j%3===1?-2:j%3===2?-5:0);if(Math.abs(x-146)<43&&Math.abs(z-222)<41||Math.abs(z-228)<15||Math.abs(x-132)<12||Math.abs(x-240)<9||Math.abs(z-277)<10||x>298&&z<194)continue;b(x,z,12,11,5+(i*3+j)%4,true)}return}
 if(s===13){b(-90,-70,32,12,6);b(-30,-70,28,10,5);b(30,-69,34,14,8);for(let [x,z] of homes)b(x,z,11,10,4,true);for(let [x,z,s] of stores)b(x,z-s*6,10,12,6);b(-221,104,11,10,4,true);b(-195,100,11,10,4,true);b(-206,94,7,9,3);for(let x of [-165,-77,21,99])b(x,x===-165?-54:-32,21,14,5);b(-166.98,-63.75,7.88,5.65,3.5);b(90,60,39,8,7);for(let x of [75,105])b(x,85,9,47,7);return}
 if(s===11){
 neighborhoods((x,y,z,o)=>{if(o.highrise){let [w,h,d]=o.size;b(x,z,w,d,h,false,0,y-h/2)}},(x,y,z,w,h,d,col,k,solid,r)=>{if(w===12&&d===9&&solid)b(x,z,w,d,h,true,r);return {}},()=>{})
 b(-840,-20,12,9,6,true);b(-533,0,21,43,16);b(-533,0,8,8,10,true,0,16);b(-624,-61,19,17,6,true)
 b(-514,-34,30,29,9,false,-2.12);b(-360,-144,30,29,8);b(-600,216,30,29,7);b(-576,213,18,20,9);b(-480,96,48,29,7)
 for(let i=-2;i<=2;i++){if(i>=0)b(-600+i*14,-61,13.8,18,10);b(-600+i*14,61,13.8,18,10)}
 b(600,-172,62,44,12);b(600,-174,47,34,124,false,0,12);b(600,-174,32,25,10,false,0,136)
 for(let i of [9,10]){let [,x,z]=stops[i];z-=i===9?36:26;b(x,z-14,30,29,8);for(let j of [-27,27])b(x+j,z-13,j?21:20,25,24)}
 }else if(s===9){sites.forEach(([,x,z],i)=>{if(![6,9,11,12,13,15].includes(i))b(x,z,i===4?8:16,12,i===4?4:7,true);if(i===0||i===10)for(let j=0;j<10;j++)b(x+(j%2?1:-1)*(20+Math.floor(j/2)*10),z-19+(j%2)*5,8,8,4,true);if([2,5,7].includes(i))b(x+32,z,16,12,7,true)})
 }else if(s===1){for(let x=340;x<=440;x+=10)for(let j of [-1,1])if(x!==390&&x!==410&&(x!==370||j>0))b(x,156+j*10,9,9,6,true);for(let i=0;i<8;i++)b(299+22*(i%2),-99+15*Math.floor(i/2),9,9,6,true);for(let x of [-26,-16,-6,22,32,42])b(x,19,9,8,7,true);for(let x=-22;x<=38;x+=10)b(x,26,9,7,6,true);b(487,148,11,10,8,true)
 }else if(s===4){for(let j of [-1,1]){for(let z of [-55,-82])b(1200+16*j,z,8,8,16,true);b(1200+16*j,-69,3,23,7)}for(let j=0;j<4;j++)b(1128+9*j,-23+Math.abs(j-1.5)*3,6,2,6,true)
 }else if(s===10){b(121,-141,37,31,18,true);b(10,-74,9,9,16);for(let x of [-14,14])for(let z of [84,104,124])b(x,z,8,8,5,true)
 }else if(s===7){for(let u=-4;u<=8;u++)for(let v=-7;v<=5;v++){if(u>=-1&&u<=0&&v>=-4&&v<=-1||u===0&&v===2||u===5&&v===5)continue;let x=-3000+u*80,z=v*80,h=25+Math.abs(Math.sin(x*12+z))* (u<2?155:45);b(x,z,48,46,h);if(h>100)b(x,z,29,28,36,false,0,h)}b(-3894,522,30,30,87);b(-2160,60,165,146,30)}
}
