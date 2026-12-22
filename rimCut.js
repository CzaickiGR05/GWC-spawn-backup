import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',shader=material()
export function mesh(m,l,t){build(m,g=>{
 let glass=t.rimCut===1,wood=t.rimCut===2,seed=t.rimCut*71
 function line(x,y,X,Y,w,z){let a=Math.atan2(Y-y,X-x),u=Math.sin(a)*w,v=-Math.cos(a)*w;g.quad([x-u,y-v,z],[X-u,Y-v,z],[X+u,Y+v,z],[x+u,y+v,z])}
 function mark(x,y,X,Y,w){g.color(glass?.87:wood?.62:.55,.024,wood?69:210);line(x,y,X,Y,w,0);g.color(glass?.24:.17,.016,240);line(x+w*.52,y,X+w*.52,Y,w*.7,.007)}
 for(let i=0;i<(wood?9:glass?18:12);i++){
 let a=i*2.4,x=0,y=0
 for(let n=0;n<5;n++){let b=a+.38*Math.sin(seed+i*32+n*45),r=.061+.024*Math.cos(i*14+n),X=x+r*Math.cos(b),Y=y+r*Math.sin(b),w=(glass?.0022:.004)*(6-n)*.43
 if(wood){x=(i-4)*.022;X=x+.006;y=(n-2.5)*.11;Y=y+.11}
 mark(x,y,X,Y,w);if(!wood&&n===2)mark(X,Y,X+.088*Math.cos(b+.82),Y+.088*Math.sin(b+.82),w*.56);x=X;y=Y}
 }
 for(let i=0;i<26;i++){let a=i*.24,b=a+.25;mark(.055*Math.cos(a),.14*Math.sin(a),.055*Math.cos(b),.14*Math.sin(b),.019+.006*Math.sin(i*78))}
})}
