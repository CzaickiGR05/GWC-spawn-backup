import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material(),bounds=5
export function mesh(m,l,t){build(m,g=>{let k=t.exhibit,red=[.45,.164,26],navy=[.27,.05,241],ivory=[.91,.04,83],gold=[.74,.13,68]
function strip(c,x,y,z,w,h,d){g.color(c);let last;for(let j=0;j<=12;j++){let a=j*Math.PI/6,r=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.48,b=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.48,p=[x+w*r,y,z+d*b],q=[p[0],y+h,p[2]];if(last){g.quad(last[0],p,q,last[1]);g.tri([x,y+h,z],last[1],q)}last=[p,q]}}
if(k===1){strip(navy,0,0,0,.46,.115,.36);for(let i=-2;i<=2;i++)strip(ivory,i*.16,.114,0,.033,.009,.34);for(let i of [-1,1]){strip([.45,.09,46],i*.16,.015,.64,.09,.044,.19);strip(gold,i*.16,.06,.63,.09,.04,.044)}}
if(k===2)for(let i=0;i<75;i++){let x=Math.sin(i*1.63)*.038+Math.sin(i*.22)*.068+Math.sin(i*.082)*.15,z=i*.029-1;strip(red,x,.003,z,.018+.054*Math.sin(i)**4,.009,.04+.116*Math.cos(i)**4)}
if(k===3){for(let i=-10;i<=10;i++){let z=i*.052,r=.98-(Math.abs(i)<8?Math.sqrt(64-i*i)*.05:0)+.052*Math.sin(i*14);strip(Math.abs(i)<2?red:ivory,(r-.9)*.5,0,z,(r+.9)*.5,.136,.029)}strip(red,-.57,.135,0,.04,.014,.48);g.color(ivory);for(let i=0;i<16;i++){let a=i*.393,b=a+.393;g.tri([.48+.11*Math.cos(a),.13,.05*Math.sin(a)],[.48+.11*Math.cos(b),.13,.05*Math.sin(b)],[.56,.44,0])}}
if(k===4){for(let s of [-1,1])strip(navy,s*.49,-.12,0,.048,1.14,.06);strip(red,0,.58,0,.65,.38,.06);strip(ivory,0,.66,.06,.46,.036,.01);strip(ivory,0,.82,.06,.46,.036,.01);strip(navy,0,.96,0,.23,.31,.13);for(let i=0;i<6;i++)strip(ivory,0,1+i*.032,.13,.146,.012,.007);strip(navy,.16,1,0,.012,.77,.012)}
if(k===5){for(let a of [-1,1]){for(let b of [-1,1])strip(ivory,a*.68,-.45,b*.54,.067,2.45,.067);strip(red,a*.68,1.5,0,.07,.16,.65)}for(let j=0;j<6;j++)strip(ivory,0,j*.24,.64,.71,.058,.06);strip(navy,0,1.32,0,.85,.15,.71);strip(red,0,1.48,-.54,.69,.68,.1);strip(ivory,0,1.75,-.41,.25,.12,.05);strip(ivory,0,1.57,-.4,.06,.49,.06);strip(navy,-.68,1.8,0,.035,2.8,.035);strip(red,-.23,3.95,0,.46,.62,.03)}
if(k===6){for(let i=-3;i<=3;i++)strip([.88,.17,89],i*.147,0,0,.079,.16,.85-.019*i*i);strip(red,0,.14,.47,.49,.04,.085)}
if(k===7){strip(red,0,-.22,0,.38,.61,.38);strip(ivory,0,.13,0,.39,.13,.39);strip(gold,0,.39,0,.05,1,.05);strip(red,.23,1,0,.24,.36,.02)}
if(k===8){for(let i=-8;i<=8;i++)strip(ivory,0,0,i*.093,.32-.0019*i*i,.22+.055*Math.cos(i*.6),.055);strip(navy,0,.24,.31,.31,.045,.04)}
})}
