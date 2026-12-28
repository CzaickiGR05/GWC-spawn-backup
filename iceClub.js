import {strokes} from './dcLetters'
export function iceClub(g,l,{C,box:b,p,rod,side,S,M}){
 const iron=()=>C('#152231',M),wall=()=>C('#394454',S),trim=()=>C('#647384',S),blue=()=>C('#59ddff',null,1.8),fine=l<=3
 function name(x,y,z,u){for(let word of ['ICEBERG','LOUNGE']){let a=x-(word.length*7-3)*u/2;for(let ch of word){for(let path of strokes[ch].split(' ')){let prev;for(let i=0;i<path.length;i+=2){let t=[a+path[i]*u,y-path[i+1]*u*1.28,z];if(prev)rod(prev,t,.52*u);prev=t}}a+=7*u}y-=11*u}}
 function rails(x1,x2,y,z){iron();for(let h of [.12,1.15])b((x1+x2)/2,y+h,z,x2-x1,.12,.15);for(let x=x1;x<=x2;x+=fine?.36:1.08)b(x,y,z,.085,1.19,.085);for(let x=x1;x<=x2;x+=4)b(x,y,z,.3,1.3,.3)}
 wall();b(0,0,5,88,2,66,.07);for(let [a,d] of [[-44,-29],[-19,25],[35,44]]){rails(a,d,2,37.85);for(let x=a;x<d;x+=3){iron();b(x,0,38,.18,2,.16)}}
 for(let x of [-24,30]){for(let j=0;j<10;j++){trim();b(x,0,38.25+j*.5,10,2-j*.2,.5);iron();b(x,1.94-j*.2,38.51+j*.5,10,.04,.035)}side(s=>{for(let j=0;j<5;j++){wall();b(x+s*5.25,0,38.5+j,.5,2.4-j*.4,1);blue();b(x+s*5.25,2.4-j*.4,38.5+j,.18,.04,.27)}})}
 iron();b(-15.8,.02,38.32,6.1,2.55,.48,.09);blue();name(-15.8,2.35,38.63,.116)
 // Continuous hall behind the portals
 wall();b(0,2,-22,82,17,1);b(0,18.99,-2,82,.8,41);side(s=>b(s*40.5,2,-2,1,17,41));for(let [a,d] of [[-41,-27],[-21,27],[33,41]])b((a+d)/2,2,18,d-a,17,1);for(let x of [-24,30])b(x,7,18,6,12,1)
 for(let [a,d,z] of [[-4,14,18.5],[14,43,21]]){
 let x=(a+d)/2,w=d-a;wall();if(a===14){b(x,10,19.6,w,10,2.8);b(20,2,19.6,12,8,2.8);b(38.5,2,19.6,9,8,2.8);b(42,2,0,2,18,42)}
 for(let [y,t,r] of [[10,.5,.5],[10.7,.18,.8],[18.9,.4,.6],[19.45,.66,1],[20.2,.18,1.38]]){trim();b(x,y,z,w,t,r)}rails(a,d,20.4,z)
 for(let j=0;j<18;j++){wall();if(a===14){b(20,2+j*.44,z,12,.4,.18);b(38.5,2+j*.44,z,9,.4,.18)}else b(x,2+j*.44,z,w,.4,.18)}
 for(let j=a+2;j<d-1;j+=3.55){if(Math.abs(j-30)<4)continue;trim();b(j-1.6,11,z,.57,7.9,.56);for(let y of [11.35,15.5]){iron();b(j,y,z+.02,2.15,3,.32);C(j%3>1?'#1d99df':'#19304c',M,.76);b(j,y+.16,z+.195,1.82,2.68,.07);iron();b(j,y,z+.25,.1,3,.1);trim();b(j,y+3,z+.26,2.57,.23,.68);b(j,y,z+.26,2.31,.2,.55)}if(fine)rails(j-1,j+1,15.53,z+.61)}
 }
 iron();b(30,10,21.3,7.4,9,.55);blue();name(30,15.05,21.68,.12);g.tri([27.9,15.56,21.7],[29.9,18.6,21.7],[31.4,15.56,21.7]);C('#8aaaff',null,1.3);g.tri([29,15.5,21.73],[31,17.6,21.73],[32.3,15.5,21.73])
 // Folded planes. Tapered openings cut through to the floor.
 function skin(a,b,c,d,t='#576274'){C(t,S);if(d)g.quad(a,b,c,d);else g.tri(a,b,c);iron();rod(a,b,.062);rod(b,c,.062)}
 const A=[-43,2,31],B=[-27,29,32],D=[-13,2,32],E=[-14,24,27],F=[18,3,21],H=[-5,34,5],J=[-40,2,-20],K=[-21,25,-21]
 skin(A,B,K,J,'#374253');skin(K,B,H);skin(B,E,H);skin(E,F,H,null,'#394456');skin(K,H,[11,20,-20]);skin(H,F,[11,20,-20]);skin(D,B,E,F,'#485367');skin(D,F,[17,2,21],null);skin(A,J,[-40,2,18]);
 function porch(x,z,w,apex,left,right){let a=[x-w,2,z],d=[x+w,2,z],u=[x-2.6,7,z],v=[x+2.6,7,z],m=[x+4,x>0?10:14,z+1],n=[x-5,x>0?8:11,z+.4];skin(left,apex,n,a);skin(n,apex,m);skin(apex,right,d,m);skin(a,n,m,u,'#29374a');skin(u,m,v,null,'#202838');skin(m,d,v,null,'#364861');let path=[a,u,v,d];for(let i=0;i<3;i++){let r=path[i],s=path[i+1];skin(r,s,[s[0],s[1],17.9],[r[0],r[1],17.9],'#253951');blue();rod(r,s,.061)}for(let j=19;j<z;j+=3){iron();side(t=>{rod([x+t*w,2,j],[x+t*2.6,7,j],.16);blue();b(x+t*3,2.03,j,.24,.06,.42);iron()});blue();b(x,6.86,j,4.8,.08,.1)}}
 porch(-24,32,5.5,B,A,D);porch(30,27,5,[25,12,23],[18,2,23],[41,2,22]);
 // Glazed triangular screen lies just above the slant
 function pt(i,j){let t=j/8,s=i/4;let a=[-23+10*s,26-4*s,31.9-3.6*s],b=[-14+10*s,8+4*s,32.5-4*s];return a.map((v,k)=>v+(b[k]-v)*t)}
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){let a=pt(i,j),q=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);C('#109ee3',M,.34+((i+2*j)%5)*.19);g.tri(a,q,c);C('#12c8ef',M,.3+((i*7+j)%6)*.17);g.tri(a,c,d);iron();for(let [u,v] of [[a,q],[q,c],[a,c],[a,d],[d,c]])rod(u,v,.13)}
 for(let x of [-32,-24,-16,-8,0,8,16,24,32]){
 iron();b(x,2,-21,7.8,11,.72);for(let k=-3;k<=3;k++){C(k%2?'#274674':'#294464',M,.32);b(x+k,3,-20.54,.75,9,.18);blue();b(x+k,3,-20.38,.043,6+2*Math.cos(k*x),.07)}
 p(x,2,-15,.16,1);p(x,3,-15,1.22,.13,1.22,20);C('#254667',M);b(x,2,-18,6,.56,1.48,.14);b(x,2.45,-18.6,6,1.1,.5,.15);side(t=>b(x+t*2.92,2,-16.8,1.1,.61,3,.13));blue();p(x,3.14,-15,.13,.36)
 }
 for(let x of [-34,-17,17,34])for(let z of [-9,6]){iron();p(x,2,z,.69,17);for(let y of [2.2,5.6,11.5]){blue();p(x,y,z,.75,.1)}}
 for(let x of [-24,30]){blue();for(let z=0;z<16;z+=2)b(x,2.015,z,1.36,.02,.052);b(x/2,2.015,0,Math.abs(x),.012,.04)}
 for(let j=0;j<6;j++){blue();g.torus([0,11-j*.32,0],[0,1,0],6-j*.7,.1,24)}for(let a=-5;a<=5;a++)for(let d=-4;d<=4;d++){C((a+d)%2?'#64ecff':'#ff3056',null,.44);b(a*1.4,2.01,d*1.4,1.34,.04,1.34)}iron();b(0,2,0,4,1,1);for(let x of [-24,30]){blue();name(x,8.9,17.43,.09);side(s=>{iron();p(x+s*3,2,15,.34,15);blue();p(x+s*3,2,15,.38,.21)})}
}
