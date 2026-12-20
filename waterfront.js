import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8'
export const bounds=42
export const surfaces={dockWood:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',siding:'cdn/texture-old-white-painted-horizontal-new-england-clapboard-siding.png.pbr.json',roofSlate:'cdn/texture-charcoal-cedar-shingle-roof.png.pbr.json'}
const labels=['QUINT’S   •   CHARTERS','AMITY   POLICE','MISSION BOARD','POLICE','ORCA','GUARD   01','SHARK BELL','BAIT & ICE','AMITY  MARKET','LOBSTER  POT','HARBOR INN']
const sheet=new OffscreenCanvas(1024,1408),ctx=sheet.getContext('2d')
labels.forEach((s,i)=>{ctx.fillStyle=i%2?'#193045':'#842d21';ctx.fillRect(0,i*128,1024,128);ctx.strokeStyle='#ffedbe';ctx.lineWidth=4;ctx.strokeRect(9,i*128+9,1006,110);ctx.fillStyle='#fff1cd';ctx.textAlign='center';ctx.font='bold 90px serif';ctx.fillText(s,512,i*128+94,944)})
export const textures={portSigns:{source:sheet}}
export const shader=material(surfaces,textures)
export function mesh(m,lod,t){const k=t.waterfront;build(m,g=>{
const W=[.91,.025,85],R=[.49,.16,29],B=[.29,.054,233],G=[.42,.065,215],Y=[.84,.168,86],M=[.59,.08,66],D=[.22,.018,60],S=[.74,.02,230],P=Math.PI
function paint(c){if(typeof c==='string')g.surface(c,2);else g.color(...c)}
function loft(c,rings){g.save();paint(c);for(let j=1;j<rings.length;j++){let a=rings[j-1],b=rings[j];for(let i=0;i<a.length;i++){let n=(i+1)%a.length;g.quad(a[i],a[n],b[n],b[i])}}for(let r of [rings[0],rings[rings.length-1]])for(let i=2;i<r.length;i++)g.tri(r[0],r[i-1],r[i]);g.restore()}
function ring(x,y,z,w,d){return [[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d]]}
function b(c,x,y,z,w,h,d){loft(c,[ring(x,y-h/2,z,w/2,d/2),ring(x,y+h/2,z,w/2,d/2)])}
function turn(x,y,z,a,f,r=0,q=0){g.save();g.translate(x,y,z);g.rotate(r,a,q);f();g.restore()}
function tube(c,x,y,z,r,h,f=1){loft(c,[[0,1],[.95,f],[1,.9*f]].map(([v,s])=>Array.from({length:16},(_,i)=>[x+r*s*Math.cos(i*P/8),y+h*v,z+r*s*Math.sin(i*P/8)])))}
function sign(i,x,y,z,w,h){b(M,x,y,z,w+.04,h+.04,.09);g.save();g.texture('portSigns');g.quad(...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[x+w*(u-.5),y+h*(.5-v),z+.05,u,(i+v)/11]));g.restore()}
function barrel(x,y,z){tube(Y,x,y,z,.34,.96);for(let h of [.09,.76])tube(D,x,y+h,z,.352,.052);tube(D,x+.18,y+.96,z,.049,.04)}
function deck(w,d,y){b('dockWood',0,y-.16,0,w,.28,d);for(let i=0;i<d*3;i++)b('dockWood',0,y-.02,-d/2+(i+.5)/3,w,.04,.325);for(let s of [-1,1])for(let z=-d/2+.3;z<d/2;z+=3){tube('dockWood',s*(w/2-.15),-5,z,.176,y+5.62);tube(D,s*(w/2-.15),y+.42,z,.184,.08)}}
function window(x,y,z){b(W,x,y,z,1.28,1.64,.14);b(G,x,y,z+.08,1.12,1.49,.04);b(W,x,y,z+.12,.048,1.5,.05);for(let j of [-.25,.25])b(W,x,y+j,z+.12,1.12,.04,.05);b(W,x,y-.84,z,1.42,.12,.34)}
if(!k){deck(6,38,.04);for(let s of [-1,1]){tube('dockWood',s*2.76,0,14,.14,3.8);b(D,s*2.76,3.65,14,.51,.12,.5);tube(W,s*2.76,3.2,14,.17,.41);for(let j=0;j<4;j++){let x=s*(3.6+j*.97);tube("dockWood",x,-3,13,.22,3.25+j*.53);b("dockWood",x,.25+j*.53,13,.92,.44,1.65)}}}
else if(k===6){b('dockWood',.5,1.42,0,.2,2.84,.2);b('dockWood',0,2.73,0,1.42,.19,.24);tube(M,0,2.07,0,.37,.62,.48);tube(Y,0,2.04,0,.4,.065);tube(D,0,1.44,0,.032,.69);tube(M,0,1.85,0,.092,.18);sign(6,.48,1,.19,1.24,.29)}
else if(k===5){deck(3,3,2.6);for(let s of [-1,1]){b(W,s*1.41,3.2,0,.13,1.22,3);b(W,s*1.4,4,0,.1,2.8,.12)}b(R,0,5.36,0,3.8,.19,3.6);sign(5,0,3.45,1.49,2.6,.54);for(let i=0;i<6;i++)b('dockWood',0,.2+i*.42,4.3-i*.51,1.6,.24,.54)}
else if(k===3){b(W,0,.81,0,2,.69,4.62);b(B,0,.89,0,2.04,.22,4.64);loft(G,[ring(0,1.15,-.46,.97,1.79),ring(0,1.98,-.64,.88,1.44)]);b(W,0,2,-.64,1.94,.14,3.17);b(D,0,2.12,0,1.5,.11,.32);for(let s of [-1,1]){tube(R,.58*s,2.17,0,.15,.21);b(S,0,.46,s*2.34,2.15,.16,.18);b(W,s*.96,1.53,-.1,.084,.82,.11);turn(s*1.04,1.02,.52,s*P/2,()=>sign(3,0,0,.04,1.24,.32));for(let a of [-1,1])turn(s*.89,.43,a*1.49,0,()=>{tube(D,0,-.17,0,.43,.34);tube(S,0,-.19,0,.23,.38)},0,P/2);tube(W,s*.78,.92,2.33,.1,.08)}for(let j=0;j<6;j++)b(S,0,.72+j*.064,2.34,1.24,.025,.04)}
else if(k===4){function hull(y,w,d){return [[-w,y,-d],[w,y,-d],[w,y,d*.51],[w*.61,y+.22,d*.87],[0,y+.42,d],[-w*.61,y+.22,d*.87],[-w,y,d*.51]]}loft(D,[hull(-.85,.92,4),hull(1,1.64,5.6)]);loft(M,[hull(1,1.65,5.6),hull(1.18,1.67,5.6)]);b(W,0,1.71,.64,2.5,1.12,3.56);b(G,0,2.66,.64,2.36,.86,3.49);b(M,0,3.14,.64,2.77,.18,3.88);for(let s of [-1,1]){for(let z of [-1,.1,1.2,2.34])b(W,s*1.17,2.68,z,.12,.87,.12);turn(s*1.24,1.72,.6,s*P/2,()=>sign(4,0,0,.06,1.65,.43));turn(s,2,-1.4,0,()=>tube(M,0,0,0,.053,6),-.48,s*.15)}tube(M,0,3,0,.105,5,.52);for(let j=0;j<3;j++)barrel(j-.99,1.18,-3.63);b(W,0,6,0,2,.09,.14);tube(D,.6,3,-.6,.23,1.36)}
else {let dock=k===1||k===7,H=k===7?2.55:k>=8?6:4,A=dock?3:4.25;if(dock)deck(8,6,.04);b(k===1?'dockWood':'siding',0,H/2-.13,0,A*2,H+.34,6);loft('siding',[ring(0,H,0,A,3),ring(0,H+1.82,0,.01,3)]);for(let s of [-1,1]){turn(s*A/2,H+.98,0,0,()=>{b('roofSlate',0,0,0,A+.99,.21,6.85);b(W,0,0,3.42,A+1,.22,.13)},0,-s*Math.atan(1.82/A));b(W,s*(A-.09),H/2,3,.17,H,.18);window(s*A*.62,1.43,3);if(H>5)window(s*A*.62,4.76,3);turn(s*A,0,0,s*P/2,()=>{for(let j of [-1.6,1.6])window(j,1.45,0)})}b(W,0,1.21,3,1.63,2.5,.24);b(k===1?R:B,0,1.18,3.13,1.41,2.36,.08);b(G,0,1.68,3.18,1.09,.91,.054);tube(Y,.51,.97,3.26,.056,.12);sign(k===1?0:k===2?1:k,0,k===7?2.97:3.31,3.19,k===7?2.48:4.6,.63);b(R,A*.48,H+.74,-1.47,.66,2.56,.74)
if(k===2){b('dockWood',2.74,1.5,3.29,2,1.53,.19);sign(2,2.74,2,3.44,1.94,.36);for(let j=0;j<4;j++)b(W,2.09+j*.44,1.39,3.41,.36,.58,.08);for(let s of [-1,1])b(W,s*1.52,1.39,4,.19,2.78,.19);b(B,0,2.79,3.83,3.69,.22,1.97)}
if(k===1){for(let j=0;j<3;j++)barrel(-3.3+j*.79,.04,3.49);for(let s of [-1,1])for(let j=-5;j<=5;j++)turn(2.01+j*.18,1.59,3.29,0,()=>b(M,0,0,0,.021,2.4,.021),0,s*.44);for(let i=0;i<32;i++){let a=i*P/16;turn(Math.cos(a)*.91,4.46+Math.sin(a)*.6,3.17,0,()=>{b(W,0,0,0,.21,.095,.11);tube(W,0,0,0,.071,.23,.01)},0,a+P/2)}for(let s of [-1,1])turn(-1.93,1.82,3.44,0,()=>{tube(M,0,-1,0,.038,2.21);tube(S,0,1.18,0,.09,.41,.01)},0,s*.46)}
if(k===7){for(let j=0;j<4;j++)b("dockWood",-3.61,.27+j*.28,3.84-j*1.07,1.22,.54+j*.56,1);b("dockWood",-3.65,2.14,-1.43,1.27,.26,3);for(let z of [-2.7,-.2])tube("dockWood",-3.88,0,z,.14,2.07)}
}
},surfaces,textures)}
