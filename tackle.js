import {sidearm} from './revolver'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material()
export function mesh(m,l,t){build(m,g=>{
let n=t.tackle;if(n===5||n===12)return sidearm(g,n===12)
function oval(x,y,z,w,h,d,c){g.color(...c);let last;for(let i=0;i<=18;i++){let a=Math.PI*i/18,r=[];for(let j=0;j<24;j++){let b=j*Math.PI/12;r.push([x+w*Math.sin(a)*Math.cos(b),y+h*Math.sin(a)*Math.sin(b),z+d*Math.cos(a)])}if(last)for(let j=0;j<24;j++){let k=(j+1)%24;g.quad(last[j],last[k],r[k],r[j])}last=r}}
let blue=[.39,.04,240],white=[.88,.02,90],black=[.19,.01,220],wood=[.53,.09,55],gold=[.82,.17,85]
if(n===1){oval(0,0,0,.89,.96,3.7,blue);oval(0,-.32,.43,.84,.73,3.1,white);oval(0,-.29,3.32,.69,.56,.49,white);oval(0,-.29,3.46,.64,.49,.46,[.2,.07,22]);for(let s of [-1,1]){oval(.51*s,.23,2.77,.12,.12,.13,black);oval(.54*s,.27,2.86,.034,.034,.034,white);for(let i=0;i<11;i++){let x=(i-5)*.096;oval(x,-.29+s*(.38-x*x*.51),3.87-x*x*.49,.046,.095,.053,white)}for(let i=0;i<5;i++)oval(s*(.78-i*.019),0,1+i*.13,.042,.32,.043,black)}g.color(...blue);function fin(x,y,z,a,b){let p=[-.09,0,z],q=[.09,0,z],r=[x,y,a],u=[0,0,b];g.tri(p,q,r);g.tri(p,r,u);g.tri(q,r,u)}fin(0,2,-1,0,1);for(let s of [-1,1]){fin(0,s*1.5,-3,-4.45,-3.8);fin(s*2.5,-.48,1,-1,-.45)}return}
function box(x,y,z,w,h,d,c){g.color(...c);let r=s=>[[-w,-h],[w,-h],[w,h],[-w,h]].map(([a,b])=>[x+a,y+b,z+d*s]);let a=r(-1),b=r(1);g.quad(...a);g.quad(...b);for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(a[i],a[j],b[j],b[i])}}
if(n===2){for(let i=-2;i<=2;i++)box(i*.2,0,0,.098,.48,.48,wood);for(let s of [-1,1]){box(s*.39,0,0,.048,.51,.51,[.68,.08,65]);box(0,s*.41,0,.51,.05,.505,wood)}g.rotate(0,0,.76);box(0,0,0,.055,.52,.525,[.65,.09,65])}
else if(n===3||n===4){oval(0,0,0,.3,.3,.52,n===3?gold:white);for(let s of [-1,1])oval(0,0,s*.18,.308,.308,.06,black)}
else if(n===8){box(0,-.04,0,.038,.125,.044,wood);oval(0,.06,-.27,.045,.045,.33,black);oval(0,.06,-.57,.066,.066,.094,black);oval(0,.06,-.645,.056,.056,.025,white)}
else if(n>=5&&n<=7){box(0,-.07,0,.045,.13,.05,wood);box(0,.05,-.14,.044,.055,n===5?.21:.54,black);if(n!==5)box(0,0,.15,.06,.07,.23,wood);oval(0,.12,-.06,.055,.055,.15,n===6?gold:black);if(n===5){oval(0,.05,-.09,.067,.073,.072,[.36,.015,245]);box(0,.118,-.315,.013,.019,.012,black)}if(n===6){for(let i=-1;i<=1;i+=2)box(.042*i,.09,-.45,.008,.01,.32,gold);oval(0,.09,-.78,.032,.025,.12,white)}if(n===7){oval(0,.18,-.1,.046,.046,.25,black);box(0,.14,-.1,.024,.05,.05,black)}}
else {if(n===9)g.emissive(1,.13,70,6);box(0,0,0,.5,.5,.5,n===9?gold:n===10?white:wood)}
})}
