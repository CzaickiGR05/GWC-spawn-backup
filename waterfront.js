import {chalkBoard} from './chalk'
import {dept,precinct} from './precinct'
import {shack} from "./shack"
import {lookout} from './lookout'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8'
export const bounds=42
export const surfaces={dockWood:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',siding:'cdn/texture-old-white-painted-horizontal-new-england-clapboard-siding.png.pbr.json',roofSlate:'cdn/texture-charcoal-cedar-shingle-roof.png.pbr.json'}
const labels=['QUINT’S   •   CHARTERS','AMITY   POLICE','MISSION BOARD','POLICE','ORCA','GUARD   01','SHARK BELL','BAIT & ICE','AMITY  MARKET','LOBSTER  POT','HARBOR INN']
const sheet=new OffscreenCanvas(1024,1408),ctx=sheet.getContext('2d')
labels.forEach((s,i)=>{ctx.fillStyle=i%2?'#193045':'#842d21';ctx.fillRect(0,i*128,1024,128);ctx.strokeStyle='#ffedbe';ctx.lineWidth=4;ctx.strokeRect(9,i*128+9,1006,110);ctx.fillStyle='#fff1cd';ctx.textAlign='center';ctx.font='bold 90px serif';ctx.fillText(s,512,i*128+94,944)})
export const textures={chalkBoard,dept,portSigns:{source:sheet}}
export const shader=material(surfaces,textures)
export function mesh(m,lod,t){const k=t.waterfront;build(m,g=>{
const W=[.79,.021,85],R=[.49,.16,29],B=[.29,.054,233],G=[.255,.029,232],Y=[.84,.168,86],M=[.59,.08,66],D=[.22,.018,60],S=[.74,.02,230],P=Math.PI
function paint(c){if(typeof c==='string')g.surface(c,2);else g.color(...c)}
function loft(c,rings){g.save();paint(c);for(let j=1;j<rings.length;j++){let a=rings[j-1],b=rings[j];for(let i=0;i<a.length;i++){let n=(i+1)%a.length;g.quad(a[i],a[n],b[n],b[i])}}for(let r of [rings[0],rings[rings.length-1]])for(let i=2;i<r.length;i++)g.tri(r[0],r[i-1],r[i]);g.restore()}
function ring(x,y,z,w,d){return [[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d]]}
function b(c,x,y,z,w,h,d){let e=Math.min(.034,w*.13,h*.16,d*.13);loft(c,[[-h/2,e],[-h/2+e,0],[h/2-e,0],[h/2,e]].map(([v,r])=>{let a=w/2-r,f=d/2-r,j=e*.66;return [[-a+j,-f],[a-j,-f],[a,-f+j],[a,f-j],[a-j,f],[-a+j,f],[-a,f-j],[-a,-f+j]].map(([u,t])=>[x+u,y+v,z+t])}))}
function coil(x,y,z,r,c){let prev;for(let i=0;i<=48;i++){let a=i*P/24,row=Array.from({length:10},(_,j)=>{let v=j*P/5,h=r*(1+.22*Math.cos(v));return [x+h*Math.cos(a),y+h*Math.sin(a),z+r*.22*Math.sin(v)]});paint(i%12<3?W:c);if(prev)for(let j=0;j<10;j++){let n=(j+1)%10;g.quad(prev[j],prev[n],row[n],row[j])}prev=row}}
function wire(x,y,z,X,Y,Z,r){let a,b;for(let j=0;j<=8;j++){let u=r*Math.cos(j*P/4),v=r*Math.sin(j*P/4),p=[x+u,y+v,z+v*.48],q=[X+u,Y+v,Z+v*.48];g.color(...D);if(j)g.quad(a,b,q,p);a=p;b=q}}

function turn(x,y,z,a,f,r=0,q=0){g.save();g.translate(x,y,z);g.rotate(r,a,q);f();g.restore()}
function tube(c,x,y,z,r,h,f=1){loft(c,[[0,1],[.95,f],[1,.9*f]].map(([v,s])=>Array.from({length:16},(_,i)=>[x+r*s*Math.cos(i*P/8),y+h*v,z+r*s*Math.sin(i*P/8)])))}
function sign(i,x,y,z,w,h){b(M,x,y,z,w+.04,h+.04,.09);g.save();g.texture('portSigns');g.quad(...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[x+w*(u-.5),y+h*(.5-v),z+.065,u,(i+v)/11]));g.restore()}
function barrel(x,y,z){tube(Y,x,y,z,.32,.075,1.06);tube(Y,x,y+.06,z,.34,.84);tube(Y,x,y+.89,z,.34,.07,.93);for(let i of [.02,.33,.58,.93])tube([.69,.13,75],x,y+i,z,.346,.017);for(let h of [.09,.76])tube(D,x,y+h,z,.352,.052);tube(D,x+.18,y+.96,z,.049,.04)}
function cord(x,y,z,end,sag){let last;for(let i=0;i<=16;i++){let a=i/16,r=[];for(let j=0;j<8;j++)r.push([x+.023*Math.sin(j*P/4),y-sag*4*a*(1-a)+.023*Math.cos(j*P/4),z+(end-z)*a]);if(last)for(let j=0;j<8;j++){g.color(.53+.07*(i%2),.06,75);g.quad(last[j],last[(j+1)%8],r[(j+1)%8],r[j])}last=r}}
function deck(w,d,y){for(let i=0;i<d*3;i+=2)for(let s of [-1,1])tube(D,s*(w/2-.4),y-.003,-d/2+(i+.5)/3,.013,.007);b('dockWood',0,y-.16,0,w,.28,d);for(let i=0;i<d*3;i++)b('dockWood',0,y-.02,-d/2+(i+.5)/3,w,.04,.325);for(let s of [-1,1])for(let z=-d/2+.3;z<d/2;z+=3){tube('dockWood',s*(w/2-.15),-5,z,.176,y+5.62);let X=s*(w/2-.15);tube(D,X,y+.42,z,.184,.08);for(let i=0;i<4;i++)tube(M,X,y+.21+i*.043,z,.195,.041);if(z+3<d/2&&(!k?z< -5||z>4:true))cord(X,y+.31,z,z+3,.19+.045*Math.cos(z))}}
function window(x,y,z){b(W,x,y,z,1.28,1.64,.14);b(G,x,y,z+.08,1.12,1.49,.04);b(W,x,y+.85,z,1.43,.12,.31);for(let s of [-1,1]){let c=k===9?R:k===8?B:[.33,.043,154];b(c,x+s*.89,y,z,.46,1.65,.13);for(let j=0;j<11;j++)b(c,x+s*.89,y-.67+j*.132,z+.08,.4,.069,.07)}b(W,x,y,z+.12,.048,1.5,.05);for(let j of [-.25,.25])b(W,x,y+j,z+.12,1.12,.04,.05);b(W,x,y-.84,z,1.42,.12,.34)}
if(k===2)return precinct(g,b,tube,turn);if(k===1)return shack(g,b,tube,turn,wire,barrel,coil,deck,loft,ring);if(!k){deck(6,38,.04);for(let s of [-1,1]){tube('dockWood',s*2.76,0,14,.14,3.8);b(D,s*2.76,3.65,14,.51,.12,.5);tube(W,s*2.76,3.2,14,.17,.41);for(let j=0;j<4;j++){let x=s*(3.6+j*.97);tube("dockWood",x,-3,13,.22,3.25+j*.53);b("dockWood",x,.25+j*.53,13,.92,.44,1.65)}}}
else if(k===6){b('dockWood',.5,1.42,0,.2,2.84,.2);b('dockWood',0,2.73,0,1.42,.19,.24);tube(M,0,2.07,0,.37,.62,.48);tube(Y,0,2.04,0,.4,.065);tube(D,0,1.44,0,.032,.69);tube(M,0,1.85,0,.092,.18);sign(6,.48,1,.19,1.24,.29)}
else if(k===5){lookout(g,b,tube,'dockWood',true);turn(0,3.22,-1.26,P,()=>sign(5,0,0,0,2.25,.42))}
else if(k===3){b(W,0,.81,0,2,.69,4.62);b(B,0,.89,0,2.04,.22,4.64);loft(G,[ring(0,1.15,-.46,.97,1.79),ring(0,1.98,-.64,.88,1.44)]);b(W,0,2,-.64,1.94,.14,3.17);b(D,0,2.12,0,1.5,.11,.32);for(let s of [-1,1]){tube(R,.58*s,2.17,0,.15,.21);b(S,0,.46,s*2.34,2.15,.16,.18);b(W,s*.96,1.53,-.1,.084,.82,.11);turn(s*1.04,1.02,.52,s*P/2,()=>sign(3,0,0,.04,1.24,.32));for(let a of [-1,1])turn(s*.89,.43,a*1.49,0,()=>{tube(D,0,-.17,0,.43,.34);tube(S,0,-.19,0,.23,.38)},0,P/2);tube(W,s*.78,.92,2.33,.1,.08)}for(let j=0;j<6;j++)b(S,0,.72+j*.064,2.34,1.24,.025,.04)}
else if(k===4){for(let s of [-1,1]){
 turn(s*1.31,1.74,1.8,s*P/2,()=>coil(0,0,0,.34,R));
 for(let j=0;j<8;j++){let z=-5.25+j*.92;tube(S,s*1.55,1.15,z,.025,.65);if(j)wire(s*1.55,1.77,z,s*1.55,1.77,z-.92,.024)}
 for(let j=0;j<4;j++){let z=-4.48+j*1.82;turn(s*1.67,.79,z,s*P/2,()=>coil(0,0,0,.265,D));wire(s*1.56,1.78,z,s*1.67,.95,z,.017)}
 wire(0,7.96,0,s*1.53,1.75,-5.28,.016);wire(0,7.91,0,s*1.26,1.78,3.74,.017);wire(0,5.96,0,s*1.55,1.8,-2.44,.012)
 b(W,.56*s,2.64,2.4,.076,.91,.12);tube(s>0?R:B,s*1.15,3.22,.43,.086,.15)
 }
 for(let j=0;j<8;j++)b(M,0,3.5+j*.31,.15,.53,.04,.056);
 for(let j=0;j<5;j++)tube(D,.6,3.68+j*.15,-.6,.245,.045)
 function hull(y,w,d){let row=[];for(let i=-24;i<=24;i++){let a=i*P/48;row.push([w*Math.sin(a)*(1),y+.45*Math.cos(a)**6,d*(1-.52*Math.abs(Math.sin(a))**1.5)])}return [[-w,y,-d],...row,[w,y,-d]]}function oldHull(y,w,d){return [[-w,y,-d],[w,y,-d],[w,y,d*.51],[w*.61,y+.22,d*.87],[0,y+.42,d],[-w*.61,y+.22,d*.87],[-w,y,d*.51]]}loft('dockWood',[hull(-.85,.92,4),hull(.31,1.51,5.23),hull(1,1.64,5.6)]);for(let i=0;i<6;i++){let u=i*.16;loft(i===5?W:D,[hull(.31+.69*u,1.52+u*.13,5.24+.37*u),hull(.324+.69*u,1.525+u*.13,5.25+.37*u)])}loft(M,[hull(1,1.65,5.6),hull(1.18,1.67,5.6)]);b(W,0,1.71,.64,2.5,1.12,3.56);b(G,0,2.66,.64,2.36,.86,3.49);b(M,0,3.14,.64,2.77,.18,3.88);for(let s of [-1,1]){for(let z of [-1,.1,1.2,2.34])b(W,s*1.17,2.68,z,.12,.87,.12);turn(s*1.24,1.72,.6,s*P/2,()=>sign(4,0,0,.06,1.65,.43));turn(s,2,-1.4,0,()=>tube(M,0,0,0,.053,6),-.48,s*.15)}tube(M,0,3,0,.105,5,.52);for(let j=0;j<3;j++)barrel(j-.99,1.18,-3.63);b(W,0,6,0,2,.09,.14);tube(D,.6,3,-.6,.23,1.36)}
else {let dock=k===1||k===7,H=k===12?5:k===13?4:k===7?2.55:k>=8?5.62+(k-8)*.63:4,A=dock?3:4.25;if(dock)deck(8,6,.04);b(k===1?'dockWood':k===11?'roofSlate':'siding',0,H/2-.13,0,A*2,H+.34,6);loft('siding',[ring(0,H,0,A,3),ring(0,H+1.82,0,.01,3)]);for(let s of [-1,1]){turn(s*A/2,H+.98,0,0,()=>{b('roofSlate',0,0,0,A+.99,.21,6.85);b(W,0,0,3.42,A+1,.22,.13)},0,-s*Math.atan(1.82/A));b(W,s*(A-.09),H/2,3,.17,H,.18);window(s*A*.62,1.43,3);if(H>5)window(s*A*.62,4.76,3);turn(s*A,0,0,s*P/2,()=>{for(let j of [-1.6,1.6])window(j,1.45,0)})}for(let s of [-1,1]){turn(s*A,0,0,s*P/2,()=>{for(let j=0;j<6;j++)b(W,0,.22+j*.16,.024,5.94,.023,.045);b(W,0,H-.21,.12,6.4,.12,.29);for(let j=-3;j<=3;j++)b('dockWood',j,H-.43,.21,.096,.39,.37) });tube(D,s*1.04,1.87,3.35,.106,.32);tube(Y,s*1.04,1.93,3.35,.111,.19);tube(D,s*1.04,2.18,3.35,.17,.14,.24)}
 if(dock)coil(-1.28,1.18,3.24,.32,R);for(let j=0;j<3;j++)b('dockWood',0,.063+j*.08,3.58-j*.16,2.04,.12,.89-j*.17);
 b(W,0,1.21,3,1.63,2.5,.24);b(k===1?R:B,0,1.18,3.13,1.41,2.36,.08);b(G,0,1.68,3.18,1.09,.91,.054);tube(Y,.51,.97,3.26,.056,.12);if(k<12)sign(k===1?0:k===2?1:k===11?10:k,0,k===7?2.97:3.31,3.29,k===7?2.48:4.6,.63);b([.44,.075,40],A*.48,H+.74,-1.47,.66,2.56,.74);b(D,A*.48,H+2,-1.47,.78,.13,.86);tube(D,A*.48,H+2,-1.47,.19,.26)
if(k>=8&&k<12){turn(3.72,3.57,3.12,1.57,()=>{b("dockWood",-.92,.46,0,2.14,.12,.1);for(let s of [-1,1])b(D,-1+s*.67,.23,0,.038,.52,.04);sign(k,-1,0,0,1.85,.4);turn(-1,0,0,P,()=>sign(k,0,0,0,1.85,.4))});let C=k===8?B:k===9?R:[.4,.065,151];for(let i=-11;i<=11;i++){let c=i%2?C:W;turn(i*.35,2.65,3.8,0,()=>b(c,0,0,0,.351,.056,1.65),.29);b(c,i*.35,2.31,4.57,.35,.19,.05)}for(let s of [-1,1]){tube(C,s*3.82,0,4.5,.045,2.37);b('dockWood',s*2.54,.29,3.53,2.24,.56,.83);for(let j=0;j<230;j++){let x=s*2.54+Math.sin(j*37)*.94,z=3.53+.26*Math.cos(j*4),h=.68+.22*(.5+.5*Math.cos(j*13)),u=.135*Math.sin(7*j),v=.13*Math.cos(7*j);g.color(.36+.09*Math.sin(j),.079,124+j%24);g.tri([x-u*.37,.48,z-v*.37],[x+u*.37,.48,z+v*.37],[x+v,h,z-u]);if(j%5===0)tube(j%3?W:R,x+v,h-.02,z-u,.035,.035)}}}
if(k===2){b('dockWood',2.74,1.5,3.29,2,1.53,.19);sign(2,2.74,2,3.44,1.94,.36);for(let j=0;j<4;j++)b(W,2.09+j*.44,1.39,3.41,.36,.58,.08);for(let s of [-1,1])b(W,s*1.52,1.39,4,.19,2.78,.19);b(B,0,2.79,3.83,3.69,.22,1.97)}
if(k===7){for(let j=0;j<4;j++)b("dockWood",-3.61,.27+j*.28,3.84-j*1.07,1.22,.54+j*.56,1);b("dockWood",-3.65,2.14,-1.43,1.27,.26,3);for(let z of [-2.7,-.2])tube("dockWood",-3.88,0,z,.14,2.07)}
}
},surfaces,textures)}
