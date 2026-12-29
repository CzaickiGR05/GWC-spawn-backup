import {tags,comet} from './comet'
import {rod86} from './willRod'
import {bullion} from './bullion'
import {cart} from './chipCart'
import {jet} from './blueJet'
import {egg} from './egg'
import {esprit,plate} from "./nellie"
import {xr} from './cougar'
import {db} from './birch'
import {dev} from './devtech'
import {coach} from './coachwork'
import {toyCar} from './toyCar'
import {airline,plane} from './commuter'
import {rail} from "./vehicles/rail"
import {broadcast,news} from './vehicles/broadcast'
import {scooter,scooterBar,scooterWheel} from './vehicles/primavera'
import {wla} from './vehicles/wla'
import {ford} from './vehicles/ford_flathead_roadster_1932'
import {buggy} from './vehicles/spider_mobile'
import {cabin} from './wheelhouse'
import {mounts} from './fittings'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u16',bounds=26
let stamp=new OffscreenCanvas(768,512),c=stamp.getContext('2d');c.fillStyle='#f1f0e9';c.fillRect(0,0,768,256);c.fillStyle='#302e28';c.textAlign='center';for(let [t,h,y] of [['AMITY',62,66],['POLICE',102,165],['DEPT.',64,231]]){c.font='bold '+h+'px sans-serif';c.fillText(t,384,y)}c.fillStyle='#87462b';c.fillRect(0,256,768,256);c.fillStyle='#fff1bf';c.font='bold 154px serif';c.fillText('O R C A',384,442)
export const surfaces={vuGold:'cdn/texture-mustard-gold-car-enamel-paint-faint-swirls-and-wear.png.pbr.json',vuOak:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',vuLeather:'cdn/texture-caramel-brown-grained-worn-leather-vinyl-upholstery.png.pbr.json',vuRubber:'cdn/texture-black-rubber-dusty-fine-grain.png.pbr.json',vuCream:'cdn/texture-warm-off-white-marine-enamel-painted-metal-faint-weathering.png.pbr.json'}
export const textures={cometTag:{source:tags},nelliePlate:{source:plate},bingLogo:{source:airline},broadcastMark:{source:news},stampVU:{source:stamp}},shader=material(surfaces,textures,.5,{vertex:`
 let id=motorArt(k);let boat=id==1.;let bike=id==24.||id==26.;let p=v.at;
 let l=select(select(2.36,1.03,bike),5.6,boat);let dz=p.z/l;
 let crush=select(damage_left(k),damage_right(k),p.x>0.)*(1.-smoothstep(.32,.64,abs(dz)));
 let buckle=select(damage_nose(k),damage_tail(k),dz>0.)*smoothstep(.4,.92,abs(dz));
 let roof=damage_glass(k)*smoothstep(select(select(1.16,.92,bike),3.,boat),select(1.67,4.,boat),p.y);
 let wrinkle=.8+.2*sin(13.*p.x+21.*p.y+8.*p.z);
 c.at+=rotate(vec3f(-p.x*crush*.22,-roof*.32-buckle*.09,-p.z*buckle*.134)*wrinkle*select(1.,1.-smoothstep(.72,.82,p.y),id==52.&&p.z>0.),k);
 `}).replace('return Painted_(color,',`let scorch=damage_burn(c.thing);let scars=damage_wear(c.thing)*clamp(.48+shoreWear(c.at*5.),0.,1.);color=mix(color,vec3f(.019,.016,.014),max(scorch*.96,scars));return Painted_(color,`)
export function mesh(m,l,t){if(t.motorArt===83)return;if(t.motorArt===40&&t.coaster?.wheel)return;sculpt(m,t.motorArt===51?150:t.motorArt,true,-1,t.traffic)}
export function sculpt(m,k,body=false,part=-1,civil=0){build(m,g=>{
if(k===87&&body||k>=246&&k<=249)return comet(g,k)
if(k===86&&body||k>=240&&k<=245)return rod86(g,k)
if(k===85&&body||k>=235&&k<=239)return bullion(g,k)
if(k===84&&body||k>=230&&k<=234)return cart(g,k)
if(k===82&&body||k>=221&&k<=229)return jet(g,k)
if(k===220)return
if(k===81&&body||k>=211&&k<=219)return egg(g,k)
if(k===53||k>=181&&k<=194)return esprit(g,k,body)
if(k===52||k>=171&&k<=179)return xr(g,k,body)
if(k===150||k>=151&&k<=165)return db(g,k,body)
if(k>=80&&k<=86)return k===80&&body?undefined:dev(g,k)
if(k>=50&&k<=74)return coach(g,k,body)
if(k>=44&&k<=46)return toyCar(g,k,body);if(k===42){g.scale(2,2,2);return plane(g)}
if(k===40||k===41)return rail(g,k,body)
let Y=[.736,.147,76],W=[.943,.01,90],D=[.18,.008,255],A=[.81,.013,245],R=[.53,.21,24],B=[.38,.066,225],M=[.48,.089,48],L=[.62,.135,34],P=Math.PI,C=Math.cos,S=Math.sin
if(k===31||k===32){let side=k===31?-1:1;g.save();rubberVan(g,side);g.restore();return}
if(k===30){broadcast(g);if(!body)for(let s of [-1,1])for(let z of [-1.53,1.53]){g.save();g.translate(s*.89,.416,z);g.color(.17,.012,249);g.cylinder([-.14,0,0],[.14,0,0],.416,.416,24);g.restore()}return}
if(k===27)return scooterWheel(g)
if(k===28){g.translate(0,0,.50);return scooterBar(g)}
if(k===26){
 g.save();scooter(g);g.restore()
 if(!body){
  g.save();scooterBar(g);g.restore()
  for(let z of [-.66,.66]){g.save();g.translate(0,.235,z);scooterWheel(g);g.restore()}
 }
 return
}
if(k===24||k===25)return wla(g,k,body)
if(civil>=10){
 if(part<0)return
 let a=mounts[part],k=civil-10,paint=[[.81,.17,79],[.32,.042,254],[.89,.014,220],[.5,.15,25],[.56,.02,228],[.81,.17,79]][k]
 g.translate(-a[0]-a[3],-a[1]-a[4],-a[2]-a[5]);let s=part===0?-1:1
 if(part<2){box(paint,.977*s,.681,-.07,.066,.558,1.22);box(A,1.015*s,.84,.36,.034,.04,.178);box(A,.969*s,.957,-.07,.058,.028,1.21);box(paint,1.06*s,1.051,-.59,.24,.115,.164);if(k%5===0){box(D,s*1.019,.668,-.28,.036,.31,.33);box(W,s*1.041,.71,-.28,.02,.036,.21);box(W,s*1.041,.644,-.28,.02,.164,.038)}}
 else if(part===2)box(paint,0,.989,-1.54,1.62,.066,1.12)
 else if(part===3)box(paint,0,.802,2.276,1.15,.37,.099)
 else{let sign=part===4?-1:1;box(paint,0,.454,sign*2.29,1.67,.204,.16);box(A,0,.432,sign*2.374,1.49,.042,.022)}
 return
}
if(civil)Y=[[0],[.47,.092,198],[.48,.155,28],[.56,.08,146]][civil]
function coat(q){if(k>=16){g.color(...q);g.roughness(q[0]===.8?.142:q[0]===.207?.34:q[0]<.2||q[0]===.446?.78:.29);g.metalness(q[0]===.8?.91:q[0]===.207?.42:.12);return}if(k>=8){g.color(...q);g.roughness(q[0]<.3?.8:.285);g.metalness(q[0]===.8?.9:.18);return}if(civil&&q===Y){g.color(...Y);g.metalness(.38);g.roughness(.26);return}let f=q===D?'vuRubber':q===Y?'vuGold':q===W?'vuCream':q===M?k===1?'vuOak':'vuLeather':'';if(f){g.surface(f,q===M?1.6:1);return}g.color(...q);g.metalness(q===A?.86:.09);g.roughness(q===A?.18:q===Y||q===W?.31:.58)}
function join(q,rows){coat(q);for(let j=1;j<rows.length;j++){let a=rows[j-1],b=rows[j];for(let i=0;i<a.length;i++){let n=(i+1)%a.length;g.quad(a[i],a[n],b[n],b[i])}}for(let a of [rows[0],rows.at(-1)])for(let i=2;i<a.length;i++)g.tri(a[0],a[i-1],a[i])}
function at(x,y,z,fn,a=0,b=0,d=0){g.save();g.translate(x,y,z);g.rotate(a,b,d);fn();g.restore()}
function box(q,x,y,z,w,h,d){let e=Math.min(.047,w*.12,h*.18,d*.14);join(q,[[-h/2,e*.5],[-h/2+e,0],[h/2-e,0],[h/2,e*.5]].map(([j,f])=>{let u=w/2-f,v=d/2-f;return [[-u+e,-v],[u-e,-v],[u,-v+e],[u,v-e],[u-e,v],[-u+e,v],[-u,v-e],[-u,-v+e]].map(([a,b])=>[x+a,y+j,z+b])}))}
function rod(q,x,y,z,X,H,Z,r,f=r,n=12){let u=X-x,v=H-y,w=Z-z,d=Math.hypot(u,w),l=Math.hypot(d,v),a=d?w/d:1,b=d?-u/d:0;join(q,[[x,y,z,r],[X,H,Z,f]].map(([x,y,z,r])=>Array.from({length:n},(_,i)=>{let t=i*2*P/n,p=r*C(t),h=r*S(t)/l;return [x+a*p+b*v*h,y+d*h,z+b*p-a*v*h]})))}
function tag(x,y,z,w,h,i,yaw){at(x,y,z,()=>{g.save();g.color(1,0,0);g.texture('stampVU');g.quad(...[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>[(a-.5)*w,(.5-b)*h,0,a,(i+b*.99)/2]));g.restore()},0,yaw)}
function wheel(x,y,z,r){for(let i=0;i<32;i++){let a=i*P/16,b=a+P/16;rod(D,x+r*C(a),y+r*S(a),z,x+r*C(b),y+r*S(b),z,.016);if(i%8===0)rod(A,x,y,z,x+r*C(a),y+r*S(a),z,.011)}}
function rubber(s){let tire=(q,x,X,r,f=r)=>rod(q,(x-.89)*s,0,0,(X-.89)*s,0,0,r,f,40);if(k>=6){tire(D,.69,1.025,.249);tire(A,.715,.756,.27);tire(A,1.011,1.057,.272,.269)}else{tire(D,.73,.99,.416);tire(D,.99,1.046,.416,.363)}tire(A,1.047,1.062,.26);tire(D,1.063,1.068,.231);tire(A,1.069,1.115,.205,.161);tire(A,1.115,1.14,.092);for(let j=0;j<8;j++){let y=.14*S(j*P/4),a=.14*C(j*P/4);rod(D,s*.225,y,a,s*.24,y,a,.014)}if(k<6)for(let i=0;i<44;i++){let a=i*P/22;at(0,.411*C(a),.411*S(a),()=>box([.225,.005,240],0,0,0,.249,.012,.027),a)}rod(A,0,0,0,-s*.24,0,0,.075)}
function panel(i){let a=mounts[i],s=i===0?-1:1
 if(i<2){box(Y,s*.93,1,-.065,.15,.72,1.218);box(W,s*.97,.99,-.065,.075,.44,1.205);box(M,s*.85,1,-.065,.032,.58,1.155);box(A,s*.82,1.06,-.09,.045,.044,.34);for(let y of [.77,1.21])box(A,s*1.012,y,-.065,.023,.021,1.21);if(!civil)tag(s*1.025,.985,-.06,1.12,.397,0,s*P/2);box(A,s*1.04,1.29,.35,.063,.046,.21);rod(A,s*.92,1.32,-.6,s*1.15,1.56,-.59,.016);box(A,s*1.15,1.57,-.59,.17,.13,.05);}
 else if(i===2){box(Y,0,1.337,-1.545,1.696,.082,1.516);for(let side of [-1,1]){rod(A,side*.15,1.39,-2.22,side*.15,1.39,-.89,.009);box(D,side*.56,1.29,-1.58,.046,.048,1.25)}}
 else if(i===3){box(Y,0,1,2.27,1.97,.71,.13);box(W,0,1,2.34,1.88,.42,.02);box(D,0,.94,2.36,.47,.223,.024);box(W,0,.94,2.379,.434,.188,.013);}else if(i<6){box(A,0,.59,a[2]+a[5],2.06,.15,.18)}
 else if(i===6){box(M,0,2.56,2.38,1.08,1.77,.083);box(D,0,3.12,2.427,.9,.48,.02);box(B,0,3.12,2.44,.82,.41,.018);box(A,.39,2.52,2.46,.17,.038,.056)}else{let x=a[0];rod(Y,x,2,-3.17,x,3,-3.17,.32);for(let y of [2.06,2.73,2.94])rod(M,x,y,-3.17,x,y+.055,-3.17,.331)} }
if(k>=16)return ford(g,k,body,box,rod,join,at)
if(k>=8)return buggy(g,k,body,box,rod,join,at)
if(part>=0){let [x,y,z,u,h,w]=mounts[part];g.translate(-x-u,-y-h,-z-w);panel(part);return}
if(!body&&k<=1)for(let i=k?6:0;i<(k?11:6);i++)panel(i)
if(k===3||k===4||k===6||k===7){rubber(k===3||k===6?-1:1);return}
if(k===5){wheel(0,0,0,.2);rod(D,0,0,-.02,0,0,.03,.058);return}
if(!k||k===2){if(!k){box(D,0,.49,0,1.52,.26,4.38);box(Y,0,.69,0,1.49,.27,4.65);box(D,0,1.015,-1.54,1.77,.14,1.5);box([.33,.016,210],0,1.14,-1.61,.89,.21,1);rod(A,0,1.23,-1.65,0,1.285,-1.65,.296);for(let s of [-1,1])for(let j=0;j<7;j++)box(A,s*.46,1.18,-2+j*.13,.12,.08,.049);box(D,0,1.29,-.79,1.8,.22,.27);box(M,0,.99,1.45,1.82,.09,1.56);box(D,0,.98,-2.34,1.86,.51,.09);for(let i=0;i<9;i++)box(A,0,.79+i*.048,-2.39,1.38,.022,.04);box(Y,0,1,-2.42,.23,.07,.028);for(let s of [-1,1]){for(let [z,d] of [[-1.51,1.64],[1.44,1.77]]){box(Y,s*.93,1.24,z,.15,.25,d);box(W,s*.967,1.078,z,.07,.26,d);box(A,s*1.012,1.21,z,.023,.021,d)}for(let [z,d] of [[-2.185,.24],[-.86,.34],[.78,.44],[2.15,.29]]){box(Y,s*.93,.79,z,.15,.47,d);box(W,s*.97,.882,z,.075,.23,d)}box(Y,s*.9,.627,0,.19,.14,1.97);for(let j of [-1,1]){let z=1.53*j;for(let i=0;i<25;i++){let a=i*P/25,b=(i+1)*P/25;rod(A,s*1.01,.57+.44*S(a),z+.52*C(a),s*1.01,.57+.44*S(b),z+.52*C(b),.021)}}box(R,s*.91,.96,2.365,.122,.22,.046);rod(A,s*.81,1,-2.37,s*.81,1,-2.43,.164);rod(W,s*.81,1,-2.43,s*.81,1,-2.45,.129);rod(Y,s*.94,1.33,-.81,s*.85,1.99,-.38,.049);rod(D,s*.82,1.31,.7,s*.82,2.05,.7,.043);rod(D,s*.82,1.32,.98,s*.82,2.03,.7,.036);box(M,s*.45,.94,0,.74,.19,.74);at(s*.45,1.23,.34,()=>box(M,0,0,0,.74,.68,.176),.1);for(let j=0;j<7;j++)box([.53,.06,62],s*.45+(j-3)*.088,1.22,.22,.068,.5,.035)}box(Y,0,2,-.38,1.82,.077,.09);box(D,0,2.05,.7,1.73,.07,.075);if(civil){let back=civil===1?2.21:civil===2?.74:1.39;
 box(W,0,2.062,(back-.44)/2,1.86,.105,back+.52);box(A,0,2.01,(back-.44)/2,1.89,.036,back+.55)
 for(let s of [-1,1]){rod(Y,.91*s,1.32,back+.06,.84*s,2.03,back-.04,.069);box(A,.94*s,1.366,1.38,.04,.045,1.8);if(civil===1){box(M,s*1.01,1.087,1.39,.021,.19,1.66);rod(A,s*.68,2.21,.15,s*.68,2.21,1.95,.023);for(let z of [.15,1.95])rod(A,s*.68,2.1,z,s*.68,2.21,z,.026)}}
 if(civil!==2){box(M,0,1.08,1.31,1.61,.21,.63);box(M,0,1.34,1.58,1.62,.53,.15)}
 if(civil===3)box(Y,0,1.344,1.88,1.86,.083,.91)
 }else for(let x of [-.68,.68]){rod(A,x,2.05,.7,x,2.12,.7,.142);rod(R,x,2.12,.7,x,2.28,.7,.121,.101,32)}for(let x of [-.73,-.56,-.38,-.21]){let r=x<-.6||x>-.3?.045:.068;rod(A,x,1.29,-.64,x,1.29,-.614,r);rod(D,x,1.29,-.614,x,1.29,-.61,r*.89);rod(R,x,1.29,-.608,x+.015,1.29+r*.69,-.608,.004)}
for(let side of [-1,1]){for(let n=0;n<6;n++)box(A,side*.91,.625+n*.017,2.355,.128,.005,.02);box(A,side*.91,.96,2.354,.15,.255,.026);box(R,side*.91,.96,2.377,.114,.206,.027);rod(D,side*.74,1.39,-.76,side*.34,1.45,-.722,.014);rod(A,side*.9,.6,2.02,side*.9,.6,2.34,.054);for(let i=0;i<11;i++)box(A,side*(.11+i*.052),.975,-2.398,.01,.4,.019)}
for(let s of [-1,1]){
 const lens=[.64,.144,57]
 box(A,.8*s,.762,-2.396,.223,.103,.053);box(lens,.8*s,.762,-2.426,.198,.077,.019)
 box(A,1.01*s,1.146,-2.163,.017,.082,.179);box(lens,1.02*s,1.146,-2.163,.011,.062,.155)
}
// flared tailpipe, recessed throat and reversing lenses
rod(D,.61,.4,1.6,.61,.4,2.32,.042);rod(A,.61,.4,2.29,.61,.39,2.55,.049,.055,24);rod(D,.61,.39,2.551,.61,.39,2.554,.045,.045,24)
for(let x of [-.91,.91]){box(A,x,.802,2.37,.126,.069,.042);box(W,x,.802,2.394,.103,.046,.016)}
box(A,0,1.89,-.418,.32,.094,.047);for(let i=0;i<14;i++)box(A,-.78+i*.12,1.05,1.61,.018,.016,1.14);rod(A,.086,1.0,-.26,.086,1.29,-.17,.014);rod(D,.086,1.28,-.17,.086,1.33,-.17,.043)
if(!body)wheel(-.45,1.39,-.37,.2);rod(D,-.45,1.39,-.37,-.45,1.12,-.8,.044)}
if(!body)for(let s of [-1,1])for(let z of [-1.53,1.53])at(.89*s,.416,z,()=>rubber(s));return}
function hull(y,w,l){let r=[];for(let s of [-1,1])for(let i=0;i<=32;i++){let t=s<0?i/32:1-i/32;r.push([s*w*(.012+.988*(1-(1-t)**4)-.088*t**5),y+.93*(1-t)**2,l*(2*t-1)])}return r}
join(D,[hull(-1.2,1.1,4.4),hull(.16,1.68,5),hull(1,1.84,5.4)]);join([.41,.112,29],[hull(.99,1.84,5.4),hull(1.43,1.86,5.5)]);join(M,[hull(1.44,1.88,5.54),hull(1.54,1.88,5.54)]);join(D,[hull(1.44,1.91,5.56),hull(1.51,1.91,5.56)]);tag(0,.88,5.56,3.03,1.1,1,0)
for(let z of [3.76,4.44]){
 rod(A,2.06,-.66,z,2.06,2.05,z,.034)
 for(let y of [.44,1.36])rod(A,1.46,y,z,2.06,y,z,.031)
 for(let i=0;i<12;i++){let t=P*i/12,u=t+P/12;rod(A,1.86+.2*C(t),2.05+.2*S(t),z,1.86+.2*C(u),2.05+.2*S(u),z,.034)}
 rod(A,1.66,2.05,z,1.66,1.46,z,.034);rod(Y,2.06,1.68,z,2.06,1.98,z,.038)
}
for(let i=0;i<8;i++){let y=-.56+i*.30;box(M,2.06,y,4.1,.144,.051,.69);box(D,2.06,y+.027,4.1,.109,.011,.59);for(let z of [3.79,4.41])rod(A,2.06,y,z-.044,2.06,y,z+.044,.041)}
// bronze transom outlet and caged navigation lamps
rod(A,-.9,.35,5,-.9,.35,5.53,.115,.11,28);rod(D,-.9,.35,5.531,-.9,.35,5.535,.089,.089,28)
for(let [x,y,z,q] of [[-1.2,5.24,-1.4,R],[1.2,5.24,-1.4,[.53,.14,150]],[0,9.37,2.6,W],[0,1.78,5.47,W]]){
 rod(D,x,y-.17,z,x,y-.065,z,.109,.106,24);rod(q,x,y-.066,z,x,y+.067,z,.082,.082,24);rod(A,x,y+.07,z,x,y+.106,z,.103,.071,24)
 for(let j of [-1,1])rod(A,x+j*.09,y-.08,z,x+j*.09,y+.08,z,.007)
}
rod(A,0,5.11,-1.39,0,5.29,-1.39,.053);rod(D,0,5.29,-1.25,0,5.29,-1.58,.119,.159,28);rod(W,0,5.29,-1.581,0,5.29,-1.59,.134,.134,28)
cabin(box,rod,wheel,at,M,W,A,D,R,Y);box(W,0,3.83,.33,3.2,.14,4.25);box(L,0,3.91,.33,3.22,.074,4.26);box(W,0,4.48,-.32,2.56,1.15,2.48);box(L,0,5.06,-.32,2.65,.11,2.56);wheel(0,4.47,1.2,.32);box(M,0,4.12,1.13,1,.48,.49);box(M,0,4.27,2.03,1,.23,.55)
for(let s of [-1,1]){for(let j=0;j<5;j++)box(W,s*1.42,3.31,-1.54+j*.958,.13,.99,.088);for(let z of [-1,.55,-.45]){let h=z===-.45?4.54:2.33,x=h>4?1.29:1.5;rod(A,s*x,h,z,s*(x+.06),h,z,.26);rod(D,s*(x+.06),h,z,s*(x+.08),h,z,.205)}for(let z of [-1.57])box(W,s*.53,3.3,z,.085,1,.14);for(let j=0;j<8;j++){let z=j-3,y=1.6+.94*((5.5-z)/11)**2;rod(A,s*1.58,y,z,s*1.58,y+.58,z,.023);if(j<7)rod(A,s*1.58,y+.58,z,s*1.58,y+.58-(5-z)*.015,z+1,.022)}rod(D,0,9.1,2.6,s*1.65,2,-3,.014);rod(D,0,9,2.6,s*1.72,1.8,5,.017);rod(D,s,1.76,3,s*1.39,6.3,4,.077);for(let j=0;j<10;j++)rod(A,s*.82,1.81+j*.244,2.55,s*1.25,1.81+j*.244,2.55,.028);for(let x of [.82,1.25])rod(A,s*x,1.78,2.55,s*x,4.19,2.55,.031)}
for(let i=0;i<15;i++)box(M,-1.54+i*.22,1.605,3.87,.211,.048,2.91)
for(let side of [-1,1]){for(let j=0;j<15;j++){let z=-1.55+j*.27;box(A,side*1.494,2.65,z,.029,.035,.036)}for(let i=0;i<4;i++){let z=-1.5+i*.96;box(D,side*1.448,3.76,z+.45,.036,.05,.87);box(A,side*1.448,2.846,z+.45,.039,.053,.87)}for(let i=0;i<8;i++)rod(A,side*.19,6+i*.32,2.6,0,6+i*.32,2.6,.019);rod(A,side*.99,1.6,4.86,side*.99,1.81,4.86,.062);rod(A,side*.84,1.81,4.86,side*1.14,1.81,4.86,.04);rod(D,side*1.51,1.63,4.5,side*1.81,4.83,5.97,.027,.009);rod(A,side*1.31,5.15,.2,side*1.31,6.44,.2,.014)}
rod(M,-.5,1.69,2.6,0,9.24,2.6,.109,.066);rod(M,-1.2,7.76,2.6,1.2,7.76,2.6,.049);
},surfaces,textures)}
function rubberVan(g,s){g.color(.192,.006,245);g.roughness(.94);g.cylinder([-.145,0,0],[.145,0,0],.416,.416,40);g.color(.778,.02,245);g.metalness(.55);g.cylinder([s*.144,0,0],[s*.165,0,0],.266,.247,32);g.torus([s*.168,0,0],[1,0,0],.219,.014,32);g.cylinder([s*.162,0,0],[s*.19,0,0],.094,.078,18);for(let i=0;i<10;i++){g.color(.25,.015,240);g.sphere([s*.166,.159*Math.sin(i*.6283),.159*Math.cos(i*.6283)],[.009,.03,.03],10)}}
