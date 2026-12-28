// Four receding corner pavilions leave the centre piers unbroken up to the crest.
export function wayneTower(g,l,{box:b,C,side,rad,rod,S,M}){
 const close=l<=3, limestone=()=>C('#a39a8c',S,.042),trim=()=>C('#bdb4a2',S,.052),shadow=()=>C('#665f57',S,.026),bronze=()=>C('#574536',M),glass=()=>C('#12212c',M),silver=()=>C('#d6d6cb',M,.42)
 function belt(x,y,z,w,d){shadow();b(x,y-.85,z,w+.16,.36,d+.18);limestone();b(x,y-.49,z,w+.38,.36,d+.42);trim();b(x,y-.13,z,w+.55,.17,d+.57)}
 function mark(y,z,s){g.save();g.translate(0,y,z);g.scale(s,s,s);silver()
 // broad cast channel letters with bevelled faces
 function stroke(x,y,u,v,w=.41){let h=Math.hypot(x-u,y-v);g.save();g.translate((x+u)/2,(y+v)/2,0);g.rotate(0,0,Math.atan2(v-y,u-x));b(0,-w/2,0,h+.12,w,.34,.045);g.restore()}
 function line(...a){for(let j=2;j<a.length;j+=2)stroke(...a.slice(j-2,j+2))}
 line(-9,1,-8.2,-1,-7.37,.55,-6.5,-1,-5.72,1);line(-5.12,-1,-3.67,1,-2.23,-1);line(-4.64,-.4,-2.73,-.4);line(-1.58,1,-.17,0,1.19,1);line(-.17,0,-.17,-1);line(2,-1,2,1,4.76,-1,4.76,1);line(8.77,1,6,1,6,-1,8.77,-1);line(6,0,8.25,0)
 g.translate(0,-4.25,0);side(s=>{stroke(2.48*s,1.76,2.48*s,-1.91,.74);stroke(2.48*s,-1.91,0,-2.8,.72);stroke(2.48*s,1.76,1.67*s,1.76,.64);stroke(2.88*s,0,8.8*s,0,.23)});stroke(0,2.1,0,-2.64,.86);stroke(-.98,2.1,.98,2.1,.64);g.restore()}
 // Each shaft is backed by a deeply recessed dark window plane.
 function bay(x,z,w,y,top,n,face,fluted=false){
 let dx=w/n,rows=Math.round((top-y-1)/2.88),dy=(top-y-1)/rows
 shadow();b(x,y,z-.36,w,top-y,.69);glass();b(x,y,z,w-.21,top-y-1,.11)
 for(let i=0;i<=n;i++){let u=x-w*.5+dx*i;limestone();let thick=i===0||i===n?.54:fluted?.75:.68;b(u,y,z+.14,thick,top-y-.6,fluted?1:.6);if(fluted){trim();b(u,y,z+.62,.24,top-y-1,.22)}}
 for(let j=0;j<rows;j++){
 let h=y+j*dy;let high=j>=rows-2||fluted&&x===0&&j%4!==0
 if(high)shadow();else limestone();b(x,h,z+.13,w-.16,high?.82:1.25,.19)
 if(close&&high){bronze();b(x,h+dy*.68,z+.15,w-.35,.1,.11)}
 for(let i=0;i<n;i++){
 let r=Math.sin(92.73*(i+1)+7.57*x+face*14.43+3.31*h+i*j*.37)*43758;let f=r-Math.floor(r);if(f>.147)continue
 let u=x+dx*(i+.5-n/2);C(f<.035?'#fff1cf':f<.087?'#b6d2e1':'#f9c282',null,.26+f*3);b(u,h+(high?.86:1.31),z+.077,dx-.72,dy-(high?.97:1.43),.036)
 if(close){bronze();b(u,h+.6,z+.12,.068,dy-.6,.06)}
 }}belt(x,top,z-.06,w,1.23)
 }
 limestone();b(0,12,0,48,5,48,.18);b(0,0,0,48,12,2);belt(0,17,0,48,48)
 for(let [y,h,r] of [[17,144,23],[144,173,21],[173,202,18],[202,205,16.7]]){limestone();b(0,y,0,2*r,h-y,2*r,.18);belt(0,h,0,2*r,2*r)}
 rad(4,f=>{
 side(s=>{bay(s*17.3,23.12,10.7,17,144,6,f);bay(s*16.28,21.12,9,144,173,5,f);bay(s*14.55,18.12,6.64,173,202,4,f)})
 limestone();b(0,17,21,23.2,156,4.88);b(0,173,18,22.5,29,1.48)
 bay(0,23.59,22.72,17,163,12,f,true);bay(0,18.86,22,173,202,12,f,true)
 shadow();b(0,163,23.57,22.72,9.54,.58);limestone();b(0,163.25,23.86,22.39,9.13,.26);belt(0,173,23.59,22.8,1.1);mark(170.15,24.22,1)
 // dark bronze street doors and stepped stone reveals
 for(let i=-4;i<=4;i++){let x=5*i;if(i===0){bronze();b(0,4.45,24.22,4.6,9.65,.55);continue}bronze();b(x,0,24.12,4.54,14,.44);glass();b(x,.1,24.38,3.97,13.5,.16);for(let m=-1;m<=1;m++){C(Math.abs(i)<=1?'#efc582':'#cbb496',null,.44);b(x+m*1.23,6,24.48,1.12,7.1,.08);bronze();b(x+m*1.23,6,24.57,.092,7.2,.1)}
 for(let j=6;j<14;j+=1.75)b(x,j,24.56,3.94,.09,.11)
 if(Math.abs(i)<=1){side(s=>{bronze();b(x+s*.97,0,24.54,1.91,4.25,.22);glass();b(x+s*.97,.55,24.68,1.64,3.43,.12);C('#ceaa65',M,.12);b(x+s*.24,1,24.81,.065,1.11,.09)});C('#ffe1a3',null,1);b(x,4.32,24.54,3.9,.12,.12)}
 side(s=>{limestone();b(x+s*2.24,0,24.41,.42,14.32,1);trim();b(x+s*2.44,0,24.8,.12,14.6,.55);shadow();b(x+s*2.23,0,24.74,.46,1.15,.76)})}
 bronze();b(0,4.58,26,15,.43,4);b(0,5,24.78,8.2,3.37,.74);mark(7.56,25.36,.35);C('#ffd491',null,.94);b(0,4.68,28.04,14.9,.083,.12);for(let i=-3;i<=3;i++){bronze();rod([i*2.34,5,27.86],[i*2.34,6.7,25.22],.05)}
 for(let i=-13;i<=13;i++){shadow();b(i*1.19,202,16.76,.64,2,.26)}
 // standing seam copper, folded hip caps
 for(let i=-20;i<20;i++){let x=i*.8;C(['#467968','#518677','#45776a','#447466'][(i+20)%4],M,.24);g.quad([x,205,16],[x+.8,205,16],[(x+.8)*.27,216,4.32],[x*.27,216,4.32]);C('#274f46',M,.077);rod([x,205,16.04],[x*.27,216,4.36],i===-20?.22:.064)}
 });C('#385e53',M,.1);b(0,215.94,0,8.82,.34,8.82,.08);b(0,216.26,0,7.5,.45,7.5);bronze();b(0,216.71,0,5,.23,5);C('#ff3923',null,2);side(s=>b(s*3.46,216.7,0,.16,.32,.16))
}
