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
 skin(A,B,[-40,20,17],J,'#374253');skin(B,K,[-40,20,17]);skin(K,B,H);skin(B,E,H);skin(E,F,H,null,'#394456');skin(K,H,[11,20,-20]);skin(H,[17,20,17],[11,20,-20]);skin(H,F,[17,20,17]);skin(D,B,E,F,'#485367');skin(D,F,[17,2,21],null);skin(A,J,[-40,2,18]);
 function porch(x,z,w,apex,left,right){let a=[x-w,2,z],d=[x+w,2,z],u=[x-2.6,7,z],v=[x+2.6,7,z],m=[x+4,x>0?10:14,z+1],n=[x-5,x>0?8:11,z+.4];skin(left,apex,n,a);skin(n,apex,m);skin(apex,right,d,m);skin(a,n,m,u,'#29374a');skin(u,m,v,null,'#202838');skin(m,d,v,null,'#364861');let path=[a,u,v,d];for(let i=0;i<3;i++){let r=path[i],s=path[i+1];skin(r,s,[s[0],s[1],17.9],[r[0],r[1],17.9],'#253951');blue();rod(r,s,.061)}for(let j=19;j<z;j+=3){iron();side(t=>{rod([x+t*w,2,j],[x+t*2.6,7,j],.16);blue();b(x+t*3,2.03,j,.24,.06,.42);iron()});blue();b(x,6.86,j,4.8,.08,.1)}}
 porch(-24,32,5.5,B,A,D);porch(30,27,5,[25,12,23],[18,2,23],[41,2,22]);
 // Glazed triangular screen lies just above the slant
 function pt(i,j){let t=j/8,s=i/4;let a=[-23+10*s,26-4*s,31.9-3.6*s],b=[-14+10*s,8+4*s,32.5-4*s];return a.map((v,k)=>v+(b[k]-v)*t)}
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){let a=pt(i,j),q=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);C('#109ee3',M,.34+((i+2*j)%5)*.19);g.tri(a,q,c);C('#12c8ef',M,.3+((i*7+j)%6)*.17);g.tri(a,c,d);iron();for(let [u,v] of [[a,q],[q,c],[a,c],[a,d],[d,c]])rod(u,v,.13)}
 const red=()=>C('#ff3824',null,4),steel=()=>C('#292329',M)
 steel();b(0,2,-2,79.9,.04,38.9);b(0,2,0,4,1,1)
 side(s=>{
 let z=s*10;steel();b(0,7.51,z+s*3,50,.49,6.7);side(t=>b(t*38.4,7.51,z+s*3,2.9,.49,6.7));rails(-39,39,8,z);b(0,7.43,z,79,.19,.4);red();b(0,7.72,z-.17*s,79,.045,.05)
 for(let x=-36;x<=36;x+=6){steel();b(x,2,z,.46,16.97,.51);b(x,13.16,z,.82,.42,7);rod([x,6,z],[x+1.5,7.55,z],.13);b(x,2,s*16.8,.51,16.96,.5);C('#29161b',M);b(x,9,s*16.86,5.8,7,.3);for(let i=-2;i<3;i++){iron();b(x+i,9,s*16.58,.09,7,.19)}red();b(x,14,s*16.5,5,.055,.12)}
 for(let x of [-18,-6,6,18]){C('#461d27');b(x,2,s*14,8,.5,2,.12);b(x,2.5,s*14.8,8,.8,.4,.1);iron();p(x,2,s*12.5,.12,.8);p(x,2.8,s*12.5,.93,.09);red();p(x,2.9,s*12.5,.08,.3)}
 for(let t of [-1,1]){for(let j=0;j<30;j++){steel();b(t*(36.8-j*.4),2,z+s*3, .4,.2*(j+1),3.3);if(j%4===0){red();b(t*(36.8-j*.4),2.2+j*.2,z+s*3,.05,.02,3)}}}
 })
 // Access through the ends of each gallery
 for(let x=-30;x<=30;x+=10){let y=13+Math.cos(x);for(let z of [-6,0,6]){iron();for(let s of [-1,1]){for(let h of [0,.84])rod([x-3,y+h,z+s],[x+3,y+h,z+s],.075);rod([x+2*s,y,z-1],[x+2*s,y,z+1],.09);rod([x+2*s,y,z+s],[x+s,y+5,z+s],.05);if(fine)for(let i=-3;i<3;i++)rod([x+i,y+(i%2?0:.84),z+s],[x+i+1,y+(i%2?.84:0),z+s],.045)}for(let j of [-2,0,2]){iron();b(x+j,y-.3,z,.62,.52,1.1,.05);p(x+j,y-.82,z,.36,.57,.43);red();p(x+j,y-.85,z,.31,.04)}}}
 steel();b(36,2,0,7,1.1,18);b(35,3,-.2,2,1.4,9);for(let z=-9;z<=9;z++){red();b(39,3,z,.22,8+4*Math.sin(z*4),.25);if(Math.abs(z)>6){iron();b(33,3,z,1.27,6,.98);for(let h of [4,6,8])g.cylinder([32.3,h,z],[32.42,h,z],.41,.44,10)}}
}
