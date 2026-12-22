import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',shader=material(),bounds=5,local=true
export function mesh(m,l,t){if(t.dragonCut)return;build(m,g=>{
let n=t.drake,P=t.dyeScales?[t.dyeScales.tone.x,t.dyeScales.tone.y,t.dyeScales.tone.z]:[.54,.235,301],G=[.83,.17,79],O=[.68,.21,42],B=[.18,.06,295],W=[1,0,0],T=null
function ball(c,x,y,z,a,b=a,d=a,r=0,h=0,k=0){g.save();g.translate(x,y,z);g.rotate(r,h,k);g.color(c);let last;for(let i=0;i<=16;i++){let u=i*Math.PI/16,row=[];for(let j=0;j<=24;j++){let v=j*Math.PI/12;row.push([a*Math.sin(u)*Math.cos(v),b*Math.cos(u),d*Math.sin(u)*Math.sin(v)]);if(i&&j)g.quad(last[j-1],last[j],row[j],row[j-1])}last=row}g.restore()}
if(n===0){ball(P,0,0,0,.23,.226,.44);ball(P,0,.14,-.28,.17,.31,.17,-.28);for(let i=0;i<8;i++)ball(G,0,-.13+i*.074,-.28-.14*Math.sin(i*.31),.181-i*.007,.083,.095);for(let i=0;i<9;i++)ball([.62,.21,301],0,.212-i*.004,i*.047-.15,.05,.071,.062);for(let s of [-1,1])for(let i=0;i<15;i++)ball([.48,.21,299],s*(.221-.009*(i%5-2)**2),.079-.043*Math.floor(i/5),.084*(i%5-2),.014,.025,.03)}
if(n===1){ball(P,0,0,0,.265,.26,.24);ball(P,0,-.103,-.194,.23,.113,.212);ball(B,0,-.162,-.207,.204,.061,.188);for(let s of [-1,1]){ball(W,s*.106,.03,-.206,.084,.115,.052);ball([.39,.17,283],s*.095,.026,-.249,.057,.069,.019);ball(B,s*.095,.03,-.26,.043,.054,.013);ball(W,s*.078,.06,-.273,.016);ball(P,s*.115,.143,-.193,.124,.041,.066,0,0,s*.23);ball(B,s*.083,-.068,-.382,.018,.012,.016);for(let j=0;j<12;j++){let f=j/12;ball(G,s*(.151+.177*f),.183+.304*f,.072+.16*f,.086*(1-f)+.009,.068-.038*f,.082*(1-f)+.009,.45,0,-s*.49)}}for(let i=0;i<4;i++)ball(i?O:G,0,.28-i*.073,.015+i*.081,.045,.13,.07,.6+i*.29)}
if(n===2)ball(P,0,0,-.09,.204,.067,.182)
if(n===14){ball(P,0,-.14,0,.107,.212,.116);ball(P,0,-.31,0,.087,.126,.084)}
if(n===3){ball(P,0,-.086,.015,.102,.18,.12);ball(P,0,-.235,0,.065,.15,.063,.22);ball(P,0,-.342,-.041,.104,.064,.131);for(let j=-1;j<=1;j++)ball([.92,.06,76],j*.064,-.35,-.145+.024*Math.abs(j),.023,.024,.058,.3)}
if(n===4){for(let i=0;i<17;i++)ball(P,0,.04*Math.sin(i*.34),i*.052,.109-i*.005,.105-i*.005,.094);for(let i=0;i<5;i++)ball(i?O:G,0,-.03,.88+.044*i,.091-i*.017,.09-i*.016,.054)}
if(n===13){g.color([.91,.02,277]);for(let i=0;i<22;i++){let a=i*.2856;ball([.92,.027,276],.105*Math.cos(a),.105*Math.sin(a),0,.023)}}
if([5,6,15,16].includes(n)){
 if(n>=15)g.scale(-1,1,1)
 if(n%10===6)g.emissive(1,.15,77,2)
 function wing(u,v){let edge=Math.sin(Math.PI*u),fold=.055*Math.sin(3*Math.PI*u)**2;return [.92*u,.035+.195*edge-.12*u-.14*v*edge+.022*Math.sin(6*Math.PI*u)*v,-.17*edge+.17*u+(.19+.38*edge-fold*2)*(1-u**4)*v]}
 g.color(O);for(let i=0;i<48;i++)for(let j=0;j<8;j++)g.quad(wing(i/48,j/8),wing((i+1)/48,j/8),wing((i+1)/48,(j+1)/8),wing(i/48,(j+1)/8))
 for(let i=0;i<40;i++)ball(G,...wing(i/40,0),.035,.031,.032)
 for(let i=1;i<=3;i++)for(let j=0;j<15;j++)ball(G,...wing(.32+(i/3-.32)*j/15,j/15),.018,.017,.029)
}
if(n===7){g.emissive(.82,.14,80,.32);ball(T,0,0,0,.071);ball(T,0,-.026,.134,.036,.038,.156,.22);for(let s of [-1,1]){ball(W,s*.041,.02,-.048,.035);ball(B,s*.04,.02,-.078,.015);ball(T,s*.033,-.063,.014,.013,.046,.013)}}
if(n===8)ball([.85,.11,341],0,0,0,.237,.009,.05)
if(n===9){for(let i=0;i<8;i++){let a=i*Math.PI/4;ball(G,1.68*Math.sin(a),1.68*Math.cos(a),.18,.168,.36,.12,0,0,-a);ball([.8,.17,181],1.68*Math.sin(a),1.68*Math.cos(a),.26,.114,.19,.095,0,0,-a)}for(let j=0;j<26;j++){let u=j*.242;ball([.46,.08,292],1.65*Math.sin(u),1.65*Math.cos(u),0,.262,.224,.24,0,0,-u)}g.emissive(1,.17,80,4);for(let j=0;j<36;j++){let u=j*.17453;ball(G,1.45*Math.sin(u),1.45*Math.cos(u),0,.16,.065,.26,0,0,-u)}}
if(n===11){g.emissive(.95,.16,160,2);ball([.91,.18,160],0,0,0,.085,.175,.085)}
if(n===12){g.emissive(1,.2,65,4);for(let i=0;i<40;i++){let u=i*Math.PI/20;ball(G,3*Math.cos(u),0,3*Math.sin(u),.095,.06,.29,0,-u)}}
if(n===10){g.emissive(.94,.19,65,5);ball(O,0,0,0,.145)}
})}
