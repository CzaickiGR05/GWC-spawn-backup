import {lake,sites,lines,road,radius} from './cunningham'
import {weather} from './lakeAudio'
import {sound} from 'lib/sound'
export const schema='bool',local=true
let active=-1,items=[],trees=new Map,uses=[],rooms=[],prompt,power=true,boat,hidden
const wood=[.48,.087,57],black=[.26,.02,242],red=[.49,.155,30],gray=[.59,.018,236],white=[.83,.036,86],gold=[.81,.161,74]
function make(x,y,z,data){let o=spawn({lakeWorld:true,passable:true,at:[9,x,y,z],...data});items.push(o);return o}
function box(x,y,z,w,h,d,color=wood,k=1,solid=false,a=0,r=0){return make(x,y,z,{size:[w,h,d],color,lakePart:k,rotation:[0,a,r],passable:!solid})}
function sign(x,y,z,text,w=300){make(x,y,z,{style:`width:${w}px;background:#242720;color:#ffe4ac;border:4px solid #cdc096;padding:8px;text-align:center;font:900 21px Georgia;letter-spacing:2px`,text})}
function lamp(x,y,z,intensity=55){return make(x,y,z,{color:gold,'light/lamp':{intensity,range:12,castShadow:false}})}
function use(o,type){uses.push([o,type]);return o}
function house(x,z,label,floors=1,c=wood,large=false){let y=lake(x,z),w=large?8:4,d=large?6:4,h=floors*3.4;rooms.push([x,z,w,d]);let B=(a,b,e,W,H,D,col=c,k=1,s=true)=>box(x+a,y+b,z+e,W,H,D,col,k,s)
 B(0,.09,0,w*2,.18,d*2+4);B(0,h/2,-d,w*2,h,.2);for(let s of [-1,1]){B(s*w,h/2,0,.2,h,d*2);B(s*(w+1)/2,.56,d,w-1,1.12,.2);B(s*(w+1)/2,2.95+(h-3.4)/2,d,w-1,h-2.5,.2);for(let i of [-1,1])B(s*((w+1)/2+i*((w-1)/4+.47)),1.81,d,(w-1)/2-.94,1.4,.22);use(B(s*(w+1)/2,1.81,d,1.85,1.38,.09,black),'window');B(s*(w-.2),1.7,d+1.8,.2,3.4,.2);box(x+s*w*.52,y+h+.94,z,w*1.13,.24,d*2+2,black,3,true,0,-s*.34);B(s*(w-1),.65,-d+1.4,1.35,.92,2.25,black);B(s*(w-1),1.17,-d+1.4,1.32,.18,2.25,white);if(label.includes('CABIN')){B(s*(w-1),2,-d+1.4,1.34,.22,2.25,white);B(s*(w-1),.46,.4,1,.57,.7,wood)}}
 B(0,3.37,d+1,w*2+.6,.19,2.5,black);B(0,2.94,d,2,.92,.23);use(B(0,1.35,d,1.96,2.36,.14,wood),'door');sign(x,y+2.89,z+d+.17,label,large?480:290);lamp(x,y+2.75,z+d+1);lamp(x,y+2.86,z,85);use(B(-w+.86,1.29,1.9,1.35,2.2,1.17,black),'hide');B(0,.7,-d+1,2.6,.94,1,wood);B(0,1.23,-d+1,2.76,.14,1.16,white);use(B(w-.25,1.55,2,.27,.55,.34,red),'phone');use(B(w+.22,1.47,2,.4,.82,.53,gray,3),'breaker');B(w-1,h*.6,-d,1.4,h*1.3,1.6,gray,3)
 if(floors>1){B(1.25,3.4,0,w*2-2.5,.2,d*2);for(let i=0;i<16;i++)B(-w+1,.28+.208*i,3-i*.37,1.7,.21,.41);B(1,4,-2,2,.8,2,white);B(0,h,0,2*w,.2,2*d)}else B(0,h,0,2*w,.17,2*d)
 if(label.includes('SHACK')||label.includes('Jarvis'))for(let i=-2;i<=2;i++){box(x+i*.44,y+1.53,z-d+1,.32,.44,.34,i?gold:white,6);for(let s of [-1,1])box(x+i*.44+s*.07,y+1.58,z-d+1.16,.06,.08,.04,black,6)}
}
function build(i){for(let o of items)destroy(o);items=[];uses=[];rooms=[];active=i;if(i<0)return;let [name,x,z]=sites[i],y=lake(x,z),B=(a,b,c,...args)=>box(x+a,y+b,z+c,...args)
 if(![9,11,12,13,15].includes(i))house(x,z,i===4?'JASON’S SHACK':name.toUpperCase(),[1,2,3,5,6,7].includes(i)?2:1,i===3?gray:i===5?white:wood,i!==4)
 if([0,6,10].includes(i)){for(let j=0;j<10;j++)house(x+(j%2?1:-1)*(20+Math.floor(j/2)*10),z-19+(j%2)*5,'CABIN  '+(j+1));house(x-30,z+9,'MESS HALL   /   KITCHEN',1,wood,true);house(x+27,z+7,'FIRST AID');for(let s of [-1,1])B(s*4,2.6,16,.44,5.2,.44,wood,1,true);B(0,5,16,9,1.24,.46);sign(x,y+5,z+16.26,i===0?'CAMP CRYSTAL LAKE  •  EST. 1935':name,810);for(let j=0;j<10;j++)B(8+Math.sin(j*.628),.2,14+Math.cos(j*.628),.6,.45,.6,gray,7);make(x+8,y+.28,z+14,{color:gold,'fx/emit':{fire:1,smoke:.24,glow:2}});lamp(x+8,y+1,z+14,120);for(let s of [-1,1])B(8+s*2,.35,14,.5,.55,3);for(let s of [-2,2])for(let t of [-2,2])B(-15+s,6,-4+t,.34,12,.34);B(-15,13,-4,6,6,6,gray,6)}
 if([2,5,7].includes(i))house(x+32,z,'HAYLOFT',2,red,true)
 if(i===8)['CRYSTAL LAKE DINER','HOCKETT’S GENERAL STORE','SHERIFF','GAS   •   87','CHURCH'].forEach((a,j)=>house(x+(j<2?j-2:j-1)*16,z+10,a,1,j===0?red:white))
 if(i===9||i===3){for(let j=0;j<42;j++){let a=(j%7-3)*3+(i===3?27:0),b=9-Math.floor(j/7)*4;B(a,.64,b,1,1.28,.32,gray,3,true);B(a,.04,b+1.2,1.2,.09,2,j===38?black:wood)}sign(x,y+1,z+9.2,'JASON VOORHEES',190);for(let s of [-1,1])B(s*3,2,16,.47,4,.5,black);sign(x,y+4,z+16,'ETERNAL PEACE',620)}
 if(i===12||i===0){let a=i?0:45;for(let s of [-2,2])for(let t of [-2,2])B(a+s,10,t,.38,20,.38);B(a,20,0,6,.25,6,wood,1,true);for(let j=0;j<50;j++)B(a,.4*j,2,1,.1,.13);use(B(a,1,2,.1,.1,.1),'climb');use(B(a,21,2,.8,1,.6,gray),'radio');B(a,24,0,.16,8,.16);lamp(x+a,y+24,z)}
 if(i===11){B(0,6,-11,97,15,7,gray,3,true);for(let j=-1;j<=1;j++){B(j*9,7,-7,6,14,2,[.68,.065,221],3);make(x+j*9,y+.4,z-6,{'fx/emit':{mist:3,push:[0,5,2]}})}house(x+27,z+8,'TURBINE  /  03')}
 if(i===13){for(let s of [-1,1])B(0,.15,s,118,.25,.15,black);for(let j=-5;j<=5;j++){B(j*10,2,0,9,3.6,3,j===0?black:red,1,true);for(let a of [-3,3])B(j*10+a,.6,0,1.4,1.4,3.2,black,6)}house(x+22,z+14,'DEPOT')}
 if(i===15){for(let j=0;j<30;j++){for(let s of [-1,1])B(s*3,2,12-j*2,3,6,4,gray,7,true);B(0,4,12-j*2,7,2.5,4,gray,7,true);B(0,.06,12-j*2,2,.11,2)}}
 if([0,1,4,5,6,8,14].includes(i)){let a=i===14?1:i===1||i===4?1:i===5?-1:0,b=a?0:i===6?-1:1,X=x+(b?14:0),Z=z+(a?16:0);for(let j=10;j<425;j+=2){let h=lake(X+a*j,Z+b*j);if(h< -4){use(box(X+a*j+2.6*b,-1,Z+b*j+2.6*a,1,.65,4,red,6),'canoe');break}let H=Math.max(-.55,2.25-Math.max(0,j-62)*.065);box(X+j*a,H,Z+j*b,3,.19,3,wood,1,true);if(j%6===0)box(X+j*a,H-2,Z+j*b,.34,5,.34)}}
}
