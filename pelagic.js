import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={oceanSteel:'cdn/texture-steel.png.pbr.json',oceanRock:'cdn/texture-weathered-golden-desert-limestone.png.pbr.json',oceanWood:'cdn/texture-oak.png.pbr.json',oceanCast:'cdn/texture-cracked-weathered-mossy-concrete.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['oceanSteel','oceanRock','oceanWood','oceanCast']})
export function mesh(m,l,t){build(m,g=>{
 const i=t.pelagic,F=l<3,{sin,cos,PI}=Math,D='#122031',S='#79909b',W='#faf3de',A='#0e495d',Y='#ffc64e',R='#c73324',L='#5ffaff',G='#47702f',sign=[-1,1]
 function ink(c){g.surface(null).roughness(.48).metalness(0).emissive('#000',0);if(c[0]==='+'){c=c.slice(1);g.emissive(c,2)}else if(c[0]!=='#'){let [a,b]=c.split(':');g.surface(a,a==='oceanRock'?8:a==='oceanCast'?5:2);c=b}if(c===S||c===Y||c===A)g.roughness(.22).metalness(.58);return g.color(c)}
 const B=(c,x,y,z,w,h,d,b=0)=>ink(c).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],F?b:0),T=(c,a,b,r,s=r,n=8)=>ink(c).cylinder(a,b,r,s,n),C=(c,x,y,z,r,h,s=r,n=24)=>T(c,[x,y,z],[x,y+h,z],r,s,n),O=(c,x,y,z,r,h=r,d=r,n=12)=>ink(c).sphere([x,y,z],[r,h,d],n),ring=(c,x,y,z,r,h)=>ink(c).torus([x,y,z],[0,1,0],r,h,40)
 function turn(x,y,z,a,f){g.save().translate(x,y,z).rotate(0,a,0);f();g.restore()}
 function rail(x,z,d,y=0){if(!F)return;for(let u=0;u<=d;u+=2)B(S,x,y,z+u,.07,1.1,.07);for(let j of [.42,1.05])B(j>1?W:S,x,y+j,z,.1,.08,.1),T(j>1?W:S,[x,y+j,z],[x,y+j,z+d],.055)}
 // shared stern landing, inclined gangway and flight deck
 if(i===0||i===13){let w=i?12:18
 B(i?'oceanWood:#dbaa71':'oceanSteel:#617985',0,-.44,-15,w*2,.44,50,.08);B(S,0,-1,18,19,.99,16,.15);C(D,0,0,17,8.8,.018,8.8,48);ring(Y,0,.02,17,6.8,.13);for(let s of sign){B(W,s*1.6,.024,17,.65,.02,5.8);rail(w*s,-39,48);for(let j=0;j<8;j++)O('+'+L,s*8.6*cos(j*.39),.06,17+8.6*sin(j*.39),.12)}B(W,0,.03,17,3,.02,.66)
 B('oceanWood:#98603c',0,-5.2,47,21,1,10,.14);g.save().translate(0,-2.1,34).rotate(.257,0,0);B(S,0,-.6,0,7,.6,16.7);for(let s of sign)rail(s*3.35,-8,16);g.restore()
 for(let s of sign)for(let x of [5,9]){C(D,s*x,-6,47,.28,2.4);C(W,s*x,-3.7,47,.33,.14)}
 }
 if(i===0||i===11){let gold=i?Y:L,c=i?'oceanWood:#6a3723':'oceanSteel:#334856'
 B(c,0,10,-19,27,1,27);B(c,0,0,-32,26,10,.7);B(c,0,5,-6,6,5,.7)
 for(let s of sign){B(c,s*8,0,-6,10,10,.7);B(c,s*13,0,-19,.7,10,26);B(D,s*3.28,0,-5.6,.84,5,.75,.14);B('+'+gold,s*3.08,.16,-5.18,.12,4.7,.08);B(S,s*8,.3,-5.56,8.5,.21,.5);for(let j=0;j<7;j++)B(i?Y:S,s*(4.2+j*1.3),1,-5.6,.19,6,.38)}
 B(D,0,4.92,-5.45,7.4,.67,1.1,.14);B('+'+gold,0,5.08,-4.87,5.8,.18,.07)
 }
 if(i===0){
 C(D,0,-9,-20,17,8.55,26,40);C(S,0,-2,-20,27,1,26,40)
 // vaulted shell and eight bent outriggers
 C('oceanSteel:#73838e',0,9,-20,22,3,26,48);C(A,0,12,-20,25,3,24,48);ring('+'+L,0,12.4,-20,24.99,.15);g.save().translate(0,15,-20);ink('oceanSteel:'+S).lathe(Array.from({length:13},(_,k)=>[24*cos(k*PI/24),16*sin(k*PI/24)]),F?48:18);g.restore()
 for(let j=0;j<24;j++)turn(0,0,-20,j*PI/12,()=>{B(D,0,12,24.35,.5,3,1);if(F){let pts=[];for(let k=0;k<8;k++)pts.push([0,15+16*sin(k*.2),24*cos(k*.2)]);ink(D).tube(pts,.21,5)}
 if(j%3!==1)return;T(D,[0,13,21],[0,20,36],3,2.4);T(S,[0,21,36],[0,-11,50],2.9,1.5);O(A,0,20,36,3.45);ring('+'+L,0,20,36,3.45,.22);for(let s of sign)T(W,[s*1.8,16,36],[s*1.3,-5,45],.42,.28)})
 C(D,0,29,-20,10,3,7);C(L,0,32,-20,6,.4);C(S,0,32.4,-20,7,2,3);C(S,0,34,-20,.42,9,.1);O('+'+R,0,43,-20,.31)
 }
 if(i===13){
 // knife prow with boot stripe
 for(let s of sign){let p=(z,r,y)=>[s*r,y,z],rows=[[25,9],[9,12],[-45,12],[-58,10],[-67,6.8],[-76,.12]]
 for(let j=1;j<rows.length;j++){let [z,r]=rows[j-1],[v,b]=rows[j];for(let [h,k,c] of [[-8,-4.8,D],[-4.8,-4.35,R],[-4.35,-3.5,W],[-3.5,-2.8,A],[-2.8,-.03,W]]){let u=(z,r,y)=>p(z,r+y*.19,y);ink(c).quad(u(z,r,h),u(v,b,h),u(v,b,k),u(z,r,k))}if(j>=4)ink('oceanWood:#dbaa71').quad(p(z,0,0),p(v,0,0),p(v,b,0),p(z,r,0))}
 if(F)for(let j=0;j<18;j++)O(A,s*11.8,-1.55,6-j*2.8,.16,.36,.36,8)}
 B(W,0,-5,24.96,17,4,.3);B('oceanWood:#dbaa71',0,-.4,-49,24,.4,18)
 for(let j=0;j<4;j++){let w=18-j*1.35,d=42-j*8,z=-28-j*1.3,y=j*3.6;B(W,0,y,z,w,3.6,d,.48);B(A,0,y+.92,z,w+.12,2,d+.16,.45);B(W,0,y+3.06,z,w+2,.54,d+3,.23)
 for(let s of sign){rail(s*(w/2+.9),z-d/2,d,y+3.6);if(F)for(let k=1;k<d;k+=3)B(W,s*w/2,y+.82,z-d/2+k,.27,2.3,.32)}for(let x=-6;x<=6;x+=3)B(Y,x,y+.9,z+d/2,.14,2.2,.34)}
 for(let s of sign){O(W,s*4,15,-34,2);C(D,s*3,14,-28,1.77,4,1.47);C(Y,s*3,16,-28,1.7,.5);for(let j=0;j<4;j++){let x=s*8,z=-3+j*3;B('oceanWood:#74462c',x,0,z,3,.44,1.5,.19);B(W,x,.44,z,3,.21,1.49,.1);B(R,x+s,.64,z,.85,.28,1.31,.12)}}C(S,0,14,-32,.86,12,.12);for(let j=0;j<3;j++)B(W,0,19+2*j,-32,10-j*2,.25,.62);O('+'+R,0,26,-32,.2)
 B(D,0,0,-6.84,6,3,.25);for(let x of [-2,0,2]){B(Y,x,.1,-6.68,1.86,2.78,.16);B(A,x,.18,-6.57,1.65,2.54,.09)}
 // open air gaming tables
 for(let x of [-4,4]){C(D,x,0,4,.36,1);C(Y,x,.94,4,1.65,.12);C('#14755b',x,1.06,4,1.54,.04);ring(W,x,1.1,4,1,.014);for(let j=0;j<6;j++){let a=x+2*cos(j*PI/3),b=4+2*sin(j*PI/3);C(S,a,0,b,.1,.54);C(R,a,.54,b,.37,.16);C(j%2?R:W,(x+a)*.5,1.1,(4+b)*.5,.084,.14)}}
 }
 if(i===3||i===11){let karst=i===11
 function cliff(x,z,h,r){let a=karst?'oceanRock:#a29574':'oceanCast:#474747';C(a,x,-4,z,r*.75,h*.61,r,9);C(a,x,h*.61-4,z,r,h*.4,r*.65,9);O(G,x,h-4,z,r*.66,r*.33,r*.67,9);if(F)for(let k=0;k<9;k++){let u=x+r*.72*sin(k*.7),v=z+r*.72*cos(k*.7);C(a,u,1,v,r*.24,h*(.7+.23*sin(k*13)),r*.14,6);O('#324f25',u,h*.41,v,r*.31,r*.19,r*.32,7)}}
 for(let j=-3;j<=3;j++)cliff(j*13,-55+6*cos(j),karst?58+21*cos(2*j):42+13*sin(j),15)
 if(karst){cliff(-27,-19,66,14);cliff(25,-22,19,11);cliff(-8,-46,28,13);cliff(6,-44,19,10);B('oceanRock:#998267',0,9,-13,41,4,16,1);for(let s of sign){cliff(s*20,-9,18,7);for(let j=0;j<6;j++)B('oceanWood:#985538',s*8,1+j*.78,-5.2,8.4,.27,.4,.08)}}
 else{let P='oceanCast:#c4b99f';B(P,0,0,-23,46,14,28,.4);C(P,19,0,-39,13,22);O(W,19,22,-39,13,12,13,24);for(let j=0;j<3;j++){let x=-30+j*8;C(P,x,0,-36,4,43-j*4,2);for(let k=0;k<3;k++)C(R,x,41-j*4-k*4,-36,2.3,2.15)}
 B(A,0,8,-9,46,4,.34);B(W,0,12,-9,48,.48,4);for(let x=-22;x<=22;x+=2)B(S,x,8,-8.74,.13,4,.18);B(D,0,0,-8.6,12,7,.94);for(let j=0;j<15;j++)B(S,0,.4*j,-8.08,10,.36,.17);for(let s of sign){for(let j=0;j<4;j++)C(R,s*(9+j*3),0,-8,.58,8);B(Y,s*6,0,-8,.34,7,.52);O('+'+R,s*6,7,-8,.26)}
 C(Y,0,14,-22,3,.5);T(Y,[-5,5,-7.8],[-5,6,-7.8],.4)
 }
 for(let j=0;j<16;j++){let x=(j%2?1:-1)*(31+14*Math.abs(sin(j))),z=-2-j*2,h=6+3*sin(j*64);T('#755434',[x,0,z],[x+2,h,z],.36,.19);for(let k=0;k<9;k++){let a=k*.7;ink(k%2?G:'#779030').tube([[x+2,h,z],[x+2+2*sin(a),h+1,z+2*cos(a)],[x+2+4*sin(a),h-.5+sin(k*43),z+4*cos(a)]],[.05,.45,.04],4)}}
 }
 if(i===20||i===31){let fun=i===31,H=fun?Y:L
 B(fun?'oceanWood:#301e22':'oceanSteel:#1b3345',0,.005,-19,25,.02,26)
 for(let s of sign){B('+'+H,s*3,.026,-19,.06,.02,26);for(let j=0;j<6;j++){let z=-8-j*4,neon=fun?(j%2?'#ff418d':'#51c8fe'):L
 B(D,s*12.42,0,z,.42,10,4);B('+'+neon,s*12,1,z,.15,6,3.8);B(S,s*11.84,1.1,z,.22,5.78,3.52);B(H,s*11.74,0,z+1.92,.36,10,.32);B('+'+neon,s*6,9.65,z,12,.1,.12)
 if(fun){for(let k=0;k<11;k++)O('+'+Y,s*11.5,.34+k*.74,z+1.92,.107);for(let k=0;k<4;k++)B(k%2?D:W,s*(4+k*2),.026,z,1.99,.008,2)}
 else{B(D,s*10.9,0,z,1.4,1.31,3,.14);for(let k=0;k<10;k++)B('+'+(k%3?H:R),s*10.7,1.31,z-1.1+k*.24,.34,.035,.13);B(A,s*11.6,1.5,z,.22,2,3.38);for(let k=0;k<14;k++)B('+'+H,s*11.46,1.79,z-1.4+k*.2,.1,.82+.48*sin(k),.1)}
 }}
 B(D,0,0,-31.4,25,10,.45);turn(0,4.8,-31,0,()=>{g.save().rotate(PI/2,0,0);for(let j=0;j<9;j++)ring('+'+(fun&&j%2?'#f32472':H),0,-j*.06,0,.4+j*.48,.05);g.restore()});for(let j=0;j<3;j++){let z=-10-j*9;ring(H,0,8,z,3.7,.19);ring('+'+H,0,7.9,z,3.6,.1);C(D,0,8,z,.26,2)}
 }
})}
