import {strokes} from './dcLetters'
// South elevation. The robbery forecourt stays clear beyond z=86.
export function bank(g,l,{box:b,C,p,side,S,M}){
 const stone=(c='#827769')=>C(c,S),bronze=()=>C('#49392d',M),gold=()=>C('#b89355',M),lit=()=>C('#ffbd68',null,2),dark=()=>C('#181a1c',M),near=l<=3
 stone('#554f49');b(0,0,-2,48,30,32,.1)
 // Courses, leaded glazing and the recessed bronze entrance bays
 for(let face=0;face<4;face++){
 g.save();g.translate(0,0,-2);g.rotate(0,face*Math.PI/2,0);let w=face%2?32:48,z=face%2?24:16
 for(let j=0;j<30;j++){stone(['#6b6055','#625b55','#706559'][j%3]);b(0,j,z,w,.975,.3,.027)}
 for(let j=0;j<(face%2?6:8);j++){
 let x=(j-(face%2?2.5:3.5))*(face%2?4.9:5)
 for(let y of (face?[2,10,22]:[3,22])){
 let door=face===0&&y===3,h=door?12:5
 stone('#958575');b(x,y-.19,z+.19,3.93,h+.52,.45,.07);dark();b(x,y,z+.45,3.5,h,.19,.06)
 C((j+face+y)%4?'#1c2426':'#ac7840',null,(j+face+y)%4?0:.39);b(x,y+.22,z+.56,3.09,h-.44,.06)
 bronze();for(let u of [-1,0,1])b(x+u,y,z+.64,.084,h,.11);for(let a=1;a<h;a+=1.45)b(x,y+a,z+.65,3.3,.085,.09)
 if(door){for(let u of [-.8,.8]){bronze();b(x+u,y,z+.76,1.53,4,.18,.05);for(let a of [.25,1.52,2.8]){gold();b(x+u,y+a,z+.859,1.29,1.06,.05,.025);dark();b(x+u,y+a+.06,z+.89,1.16,.94,.035)}gold();b(x+u*.27,4.23,z+.96,.07,.77,.16,.03)}lit();b(x,7.22,z+.79,3.24,.08,.13)}
 }
 }
 g.restore()}
 for(let [y,h,d] of [[19,1,1],[20.25,.28,1.5],[28,.45,.6],[29,.34,1],[29.34,.83,1.38],[30.17,.33,1.76],[30.5,1,.3]]){stone();b(0,y,-2,48+d,h,32+d,.06)}
 stone('#75685a');b(0,0,17,48,3,6,.04)
 for(let j=0;j<15;j++){stone(j%3?'#71675e':'#796e62');b(0,0,25.8-j*.4,46,.2*(j+1),.4,.018);stone('#a29888');b(0,.2*(j+1)-.045,25.995-j*.4,45.95,.042,.038,.006)}
 for(let x of [-23,-13,13,23]){
 for(let j=0;j<3;j++){let h=1.1+j;stone('#443f3b');b(x,0,25-2*j,1.65,h,2.01,.06);stone();b(x,h,25-2*j,1.8,.15,2,.035)}
 g.save();g.translate(x,.71,26.06)
 stone('#292827');b(0,-.71,0,1.9,1.45,.47,.04);b(0,.72,0,1.99,.095,.57,.025)
 bronze();b(0,-.42,.24,1.74,.91,.065,.02)
 C('#392f23',M,.11);b(0,-.38,.274,1.65,.83,.021)
 for(let j=0;j<12;j++){C('#392d22',null);g.emissive('#ffc575',.17*Math.exp(-j*.51));b(0,.387-j*.066,.286,1.64,.067,.003)}
 dark();b(0,.46,.3,1.76,.09,.16,.014);C('#ffe4a1',null,2.4);b(0,.43,.36,1.64,.025,.04)
 C('#bd9c68',M,.29);b(.24,-.194,.3,1.03,.011,.019);b(.24,-.233,.3,1.03,.004,.012)
 g.torus([-.536,.075,.305],[0,0,1],.213,.012,32)
 if(near){g.torus([-.536,.075,.305],[0,0,1],.18,.005,32)
 for(let q=-2;q<=2;q++)b(-.536+q*.046,-.01,.31,.025,.134,.02)
 b(-.536,-.035,.31,.25,.019,.02);b(-.536,.134,.31,.25,.013,.02);g.tri([-.67,.15,.31],[-.536,.227,.31],[-.403,.15,.31])
 for(let [word,X,Y] of [['BANK OF',-.25,.34],['GOTHAM',-.09,.075]])for(let ch of word){for(let path of (strokes[ch]||'').split(' ')){let prev;for(let j=0;j<path.length;j+=2){let t=[X+.025*path[j],Y-.032*path[j+1],.31];if(prev)g.cylinder(prev,t,.011,.011,6);prev=t}}X+=.145}}
 g.restore()
 if(Math.abs(x)===13){dark();p(x,1.23,25,.105,2.3);for(let u of [-.39,0,.39]){let y=u?3.3:3.75;g.cylinder([x,2.8,25],[x+u,y,25],.06,.07,8);lit();g.sphere([x+u,y,25],.19,12);dark()}}
 }
 for(let [y,h,d] of [[17.7,.45,7],[18.15,1.32,6.6],[19.47,.35,7.2],[19.82,.4,7.8],[20.22,.22,8.3]]){stone();b(0,y,17.35,48,h,d,.05)}
 stone('#a89a83');for(let j=-35;j<=35;j++)b(j*.66,19.26,20.8,.37,.38,.43,.03)
 for(let j=-4;j<=4;j++){
 g.save();g.translate(j*5,0,18.45);stone('#908375');b(0,3,0,3.34,.48,3.34,.075)
 g.lathe([[1.63,3.48],[1.62,3.61],[1.36,3.78],[1.51,3.89],[1.46,4],[1.22,4.17],[1.21,4.37],[1.19,4.45]],36)
 const pt=(a,y,d=0)=>{let r=1.24-.012*(y-4.4)+.049*Math.cos(24*a)+d;return [r*Math.sin(a),y,r*Math.cos(a)]}
 stone('#7d6d55');g.parametric((u,v)=>pt(u*6.283185,4.4+12*v),near?144:72,2)
 g.lathe([[1.2,16.25],[1.34,16.38],[1.28,16.5],[1.62,17.1],[1.68,17.22]],32);b(0,17.2,0,3.55,.5,3.55,.05)
 if(near)for(let q=0;q<12;q++){let a=q*Math.PI/6;g.sphere([1.44*Math.sin(a),16.94,1.44*Math.cos(a)],[.22,.29,.22],8)}
 lit();b(0,3.03,1.85,1.05,.05,.12)
 if(Math.abs(j)<=2)paint(g,pt,j+2)
 g.restore()}
}
// Broken edges, runs and overspray on the flutes, not a floating decal.
function paint(g,pt,i){
 const letters=['0009 007091935505 055596977909','0910 007091945515 5599','20010719398997927020','0019 1590 3599','90000989 1584']
 let seed=71+i,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const mark=(x,y)=>pt((x-4.5)*.205+.05*Math.sin(y),8.57-.348*y+.043*x+.14*Math.sin(i*7),.035)
 g.surface(null).color('#d9bd93').roughness(.92).metalness(0).emissive('#ffc77b',.09)
 for(let str of letters[i].split(' '))for(let n=2;n<str.length;n+=2){let x=+str[n-2],y=+str[n-1],dx=str[n]-x,dy=str[n+1]-y,N=Math.ceil(Math.hypot(dx,dy)*6),angle=Math.atan2(dy,dx),a,b
 for(let k=0;k<=N;k++){let X=x+dx*k/N,Y=y+dy*k/N,t=.63+.33*rand(),u=-Math.sin(angle)*t,v=.66*Math.cos(angle)*t,c=mark(X+u,Y+v),d=mark(X-u,Y-v);if(k)g.quad(a,b,d,c);a=c;b=d
 if(rand()<.08)g.tri(mark(X-.1,Y),mark(X+.15,Y),mark(X+.03,Y+.6+rand()*1.7))
 let q=X+rand()*2.6-1.3,r=Y+rand()*1.6-.8;g.tri(mark(q,r),mark(q+.14,r),mark(q,r+.12))}}
}
