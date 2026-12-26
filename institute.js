import {height,clearance} from './atlas007'
// Coordinates relative to the fast travel court
export function institute(g,wall,l=0){
 const stone='ghat:#968675',slab='sultan:#aa9278',terra='ghat:#a56347',w='#ded2b7',m='relaySteel:#89949b',d='#202830',c='#b48144',yellow='#e59c25',p=Math.PI,{sin,cos}=Math
 function paint(k){let a=k.split(':');return g.surface(a.length>1?a[0]:null,4).color(a.pop()).metalness(k===m?.66:.07).roughness(k===m?.25:.83).emissive('#ffe6bc',k==='#fff4dd'?1.45:0)}
 function b(k,x,y,z,W,H,D,r=0){if(g)paint(k).box([x-W/2,y,z-D/2],[x+W/2,y+H,z+D/2],r)}
 function B(k,...a){b(k,...a);if(wall)wall(...a.slice(0,6))}
 function t(k,a,h,r,s=r,n=12){if(g)paint(k).cylinder(a,h,r,s,n)}
 function col(k,x,y,z,r,h,s=r,n=16){t(k,[x,y,z],[x,y+h,z],r,s,n)}
 function ring(k,x,y,z,r,v){if(g)paint(k).torus([x,y,z],[0,1,0],r,v,28)}
 function steps(x,y,z,width,n,rise,run){for(let i=0;i<n;i++)b(stone,x,y+i*rise-.26,z-(i+.5)*run,width,.26+rise,run+.01);if(wall)wall(x,y+n*rise/2-.36,z-n*run/2,width,.46,Math.hypot(run,rise)*n,Math.atan(rise/run))}
 function fir(x,y,z,h,r){if(!g)return;col('relaySteel:#514132',x,y-.38,z,.16,h*.86,.039,8);let N=l<2?91:l===2?46:19;for(let i=0;i<N;i++){let u=i/N,a=i*2.39+x,R=r*(1-u*.87)*(.8+.21*sin(i*17+x)),Y=y+h*(.16+.81*u),X=x+R*cos(a),Z=z+R*sin(a),v=R*.33;let k=['#233c30','#32513a','#19362f','#426044','#274633'][i%5];t(k,[x,Y+.27,z],[X,Y-.19,Z],v*1.5,.046,5);col(k,X,Y-.32,Z,v,.38+v*1.9,.008,5);if(l<2)t(k,[X,Y-.27,Z],[X+v*cos(a),Y+.28,Z+v*sin(a)],v*.71,.02,4)}}
 const sides=[-1,1]
 B('gateTar:#50515a',0,-.35,-15.75,15,.46,63.5)
 for(let s of sides){B(stone,s*9.5,0,9,2.7,8.5,2.7);B(stone,s*20,0,9,19,3.1,1.8);b(slab,s*20,3.1,9,19.2,.22,2);for(let j=0;j<7;j++)b(stone,s*(10.7-j*.13),j*1.2,9,1.7,1.2,2.55)}
 B(terra,0,8,9,22,1.72,2.8,.13);if(g){let q=[[-11,9.56],[11,9.56]];for(let i=10;i>=-10;i--)q.push([i,11.35-i*i*.0136]);g.save().translate(0,0,9);paint(terra).extrude(q,2.64,.06);g.restore()}
 for(let j=-1;j<=1;j++){let x=.75*j;t(d,[x-.32,9.92,10.55],[x,11,10.55],.1);t(d,[x+.32,9.92,10.55],[x,11,10.55],.1)}
 for(let k of [-1,1]){
 B(stone,k*8.4,0,-17,1,1.1,50);b(slab,k*8.4,1.1,-17,1.1,.15,50)
 for(let j=0;j<9;j++){let x=k*(12+2*sin(3*j)),z=3-5*j,h=6+4*sin(7*j);fir(x,0,z,h*1.16,1.94)} }
 if(g){for(let a of sides){for(let j=0;j<9;j++){let z=4-j*5;b(slab,a*7.5,.09,z,.42,.16,4.98,.018);b(d,a*6.96,.12,z,.51,.025,.83);for(let k=-4;k<5;k++)b(m,a*6.96,.148,z+k*.089,.48,.012,.036);if(j%2===0){let x=a*8.4;col(d,x,1.23,z,.14,.45);col('#fff4dd',x,1.68,z,.16,.33,.21,6);col(d,x,2.01,z,.27,.23,.028,6)}}b(w,a*6.4,.113,-13,.087,.012,54)}}
 if(g)g.translate(0,0,-46)
 if(wall){let place=wall;wall=(x,y,z,...rest)=>place(x,y,z-46,...rest)}
 B('gateTar:#50515a',17,-.35,-9,38,.48,12);B('gateTar:#50515a',28,-.4,-28,12,.49,35)
 // terraces, truck portal facing south
 B(stone,0,12,-49,110,1.2,58);B(stone,0,0,-77,110,12,1);B(stone,-19,0,-21,72,12,2);B(stone,20,0,-21,6,12,2);B(stone,44,0,-21,22,12,2);B(stone,28,7,-21,10,5,2)
 for(let s of sides){B(stone,s*54,0,-49,2,12,56);B(stone,s*50,13,-49,8,5,54);B(slab,s*50,18,-49,8.6,.5,55)
 for(let i=0;i<6;i++){let z=-26-i*9;col(slab,s*50,18.5,z,2.72,6.6,.06,10)}
 for(let j=0;j<5;j++){let x=s*(14+8*j);B(stone,x,13.2,-65,8,10,17);col(slab,x,23.2,-60,3.12,7.8,.04,12);b(terra,x,22.8,-56.5,8,.48,.4)}
 for(let j=0;j<7;j++){let x=s*(14+j*5.3);col(terra,x,13.2,-23,.85,6.1,.7,7);if(g)for(let i=0;i<2;i++)paint(terra).tube(Array.from({length:25},(_,k)=>[x+.79*cos(i*p+k*.32),13.3+k*.24,-23+.79*sin(i*p+k*.32)]),.21,6)}
 for(let j=0;j<9;j++){let x=s*(39+j*2),z=-5-12*sin(j*5);fir(x,0,z,13,2.63)}
 b(stone,28+4.75*s,0,-20,.7,7,1);for(let j=0;j<6;j++)b(slab,28+s*(.37+j*.76),6.91-.035*j*j,-19.87,.79,1.4,.53)
 }
 steps(0,0,2,15,55,.24,.401)
 for(let s of sides)for(let i=0;i<11;i++)B(stone,8.3*s,0,.9975-i*2.005,1.6,(i+1)*1.2+.41,2.01)
 B(stone,0,13.2,-52,53,8,17);B(stone,0,21.2,-54,40,6,14);B(slab,0,27.2,-54,43,.8,17);B(stone,0,28,-55,26,3,12);b(d,0,22,-46.87,38,3,.4)
 for(let i=-6;i<=6;i++)b(slab,i*3,21.2,-46.64,.61,6,.6)
 // twin winged stone reliefs
 for(let s of sides){for(let j=0;j<10;j++){let x=s*(3+j*2.28),y=19.82-.034*j*j;b(terra,x,y-1.4,-43.21,2.29,2.33,.62);b(w,x,y,-42.82,2.3,.4,.34);t(c,[x,y-.32,-42.7],[x-s*1.25,y-2.2,-42.7],.34,.14);t(d,[x,y-.25,-42.46],[x,y-.25,-42.3],.19)}t(d,[s*1.13,18,-43],[s*1.13,18,-42],1.2);t(w,[s*1.13,18,-42],[s*1.13,18,-41.8],.79);t(d,[s*1.13,18,-41.8],[s*1.13,18,-41.6],.38)}t(terra,[0,18,-42],[0,14,-41],1.06,.05)
 // hidden works: loading level, transfer bridge and glazed dispatch room
 const iron='relaySteel:#455158',inox='relaySteel:#b2b7b4',cream='#d1d3c6',red='#ac3621',black='#151c21',lit='#fff4dd',blue='#344951'
 B('relaySteel:#43494b',0,-.43,-49,106,.54,54)
 b(iron,0,11.91,-49,106,.08,55)
 for(let j=0;j<6;j++){let z=-27-j*9;b(blue,0,11.28,z,106,.61,.35);b(iron,0,11.23,z,106,.09,.72);for(let x of [-44,-25,-6,13,32,48]){b(black,x,11,z,5,.23,.83);for(let s of sides)b(lit,x,10.98,z+s*.21,4.8,.06,.11)} }
 for(let s of sides){for(let i=0;i<12;i++){let z=-24.3-i*4.51;b(iron,s*52.8,0,z,.25,12,4.48);b(blue,s*52.37,0,z+2,.65,11.9,.36);b(yellow,s*52.37,.2,z+2,.69,1.46,.4)}for(let i=0;i<5;i++)t(i===1?red:m,[s*(48+i*.65),10.66,-76],[s*(48+i*.65),10.66,-22],.24)}
 for(let i=0;i<24;i++){let x=-50.6+i*4.4;for(let z of [-76.26,-22.2]){if(z>-30&&x>20&&x<36)continue;b(iron,x,0,z,4.38,12,.29);b(blue,x-2,.1,z,.28,11.7,.76);b('#283741',x,.12,z,4.39,2,.38)}}
 for(let s of sides){b(iron,28+s*4.85,0,-22.33,.58,7,.68);for(let i=0;i<6;i++)b(i%2?yellow:black,28+s*4.85,.2+i*.43,-22.7,.58,.43,.1)}b(iron,28,7,-22.5,11,1,1);b(lit,28,6.94,-22.8,6,.06,.25)
 function rail(x,z,X,Z,y=5.02){let n=Math.ceil(Math.hypot(X-x,Z-z)/2);for(let j=0;j<=n;j++)col(inox,x+(X-x)*j/n,y,z+(Z-z)*j/n,.041,1.09);for(let h of [.49,1.08])t(inox,[x,y+h,z],[X,y+h,Z],.047)}
 function panel(x,y,z){B(blue,x,y,z,3.5,1.14,.92,.05);b(cream,x,y+1.12,z,3.46,.58,.31);for(let i=-3;i<=3;i++){let X=x+i*.46;t(black,[X,y+1.42,z+.15],[X,y+1.42,z+.19],.19);t(w,[X,y+1.42,z+.19],[X,y+1.42,z+.2],.15);t(red,[X,y+1.42,z+.21],[X+.11*sin(i*4),y+1.53,z+.21],.012);for(let j=0;j<3;j++)col(j===1?red:j?lit:'#22aa92',X+j*.1-.1,y+1.14,z+.31,.042,.066)}}
 for(let x of [-42,-23,-7,8,45])for(let z of [-36,-66]){let R=3.84;col(m,x,.12,z,R,8.55,R,40);if(wall){wall(x,0,z,7.5,8.67,4.8);wall(x,0,z,4.8,8.67,7.5)}for(let i=0;i<5;i++)ring(iron,x,.52+i*2,z,R,.062);ring(m,x,9.7,z,R,.06);for(let j=0;j<18;j++){let a=j*p/9;col(m,x+R*sin(a),8.65,z+R*cos(a),.042,1.09)}t(yellow,[x,7,z],[x,7,z+4.6],.14);col(yellow,x,.16,z+4.6,.14,6.84);for(let h of [1,2,6])col(iron,x,h,z+4.6,.22,.14);if(g)paint(red).torus([x,1.55,z+4.86],[0,0,1],.31,.046,16);for(let a of sides){t(red,[x-.3,1.55+a*.13,z+4.86],[x+.3,1.55-a*.13,z+4.86],.029);col(inox,x-1.5+a*.34,0,z+3.84,.046,9.65)}for(let i=0;i<30;i++)b(m,x-1.5,.38+i*.31,z+3.84,.72,.044,.06);b(black,x+1.24,4,z+3.7,1.5,.89,.18);for(let j=0;j<5;j++)b(yellow,x+.7+j*.26,4.2,z+3.8,.14,.47,.04);panel(x+2,.12,z+5.4)}
 // steel joists, paired stair flights, two landings
 B(iron,0,4.63,-49.1,94,.39,5.8);for(let z of [-51.94,-46.26]){b(blue,0,4,z,94,.68,.24);b(m,0,3.98,z,94,.1,.48);b(yellow,0,4.87,z,94,.1,.3)}
 for(let x of [-46,-35,-23,-10,3,14,34,46])for(let z of [-51.7,-46.5]){B(blue,x,.1,z,.49,4.52,.52);b(yellow,x,.15,z,.53,1,.56);b(iron,x,.11,z,.88,.25,.88);for(let k of sides)t(iron,[x,2.64,z],[x+k*2,4.45,z],.14)}
 for(let s of sides){let x=s*32;for(let j=0;j<25;j++){let z=-33.71-j*.51;b(iron,x,.12+j*.196,z,3.2,.196,.52);b(yellow,x,.27+j*.196,z+.23,3.2,.046,.06)}if(wall)wall(x,2.57-.32,-39.825,3.2,.46,Math.hypot(12.75,4.9),Math.atan(4.9/12.75));for(let a of sides){let X=x+a*1.55;for(let h of [-.08,1.15])t(h<0?iron:inox,[X,.12+h,-33.45],[X,5.02+h,-46.2],h<0?.135:.052);for(let i=0;i<6;i++)col(inox,X,.12+i*.98,-33.45-2.55*i,.05,1.15)}rail(s*33.6,-46.32,s*46.86,-46.32);rail(s*46.86,-46.32,s*46.86,-51.88)}rail(-30.4,-46.32,30.4,-46.32);rail(-46.86,-51.88,17,-51.88);rail(44,-51.88,46.86,-51.88)
 // belt, rollers, feed hopper and packing head
 B(black,-5,5.02,-50.74,43,.72,1.36);for(let s of sides)b(cream,-5,5.24,-50.74+s*.66,43,.69,.1);for(let i=0;i<43;i++){let x=i-26;t(m,[x,5.5,-51.51],[x,5.5,-49.97],.13);b(w,x,5.74,-50.75,.59,.22,.44,.046)}for(let x of [-27,15]){B(blue,x,5.02,-50.74,2.2,2.34,2.17,.08);b(iron,x,6,-49.62,1.8,1,.14);for(let j=0;j<9;j++)b(black,x,6.11+j*.09,-49.53,1.56,.04,.05);col(m,x,7.36,-50.74,.65,1.55,1.46);col(iron,x,8.91,-50.74,.6,2.43)}
 // walk-in dispatch, open window bays with mullions
 B(iron,30.5,4.62,-56.9,27,.4,9.8);B(cream,30.5,5,-61.64,27,5.24,.28);B(cream,30.5,10,-56.9,27,.23,9.8)
 for(let x of [17,44]){B(cream,x,.1,-56.9,.32,6,9.8);B(cream,x,8.7,-56.9,.32,1.4,9.8);for(let i=0;i<=5;i++)B(iron,x,6,-52-i*1.92,.24,2.75,.12)}
 for(let [x,L] of [[20,6],[35,18]]){B(cream,x,5,-52,L,1.04,.23);B(cream,x,8.6,-52,L,1.44,.23);for(let i=0;i<=L;i+=2)B(iron,x-L/2+i,6,-52,.11,2.65,.25);b(m,x,7.29,-52,L,.065,.26)}b(cream,24.5,8.6,-52,3,1.44,.24);b(lit,24.5,8.77,-51.84,2,.27,.1)
 for(let x of [20,29,35,41]){panel(x,5.02,-59.8);B(blue,x,6.72,-60,2,1.32,.69,.08);b('#528c88',x,6.86,-59.63,1.6,1,.06);for(let i=0;i<7;i++)b(lit,x-.63+i*.21,7,-59.58,.048,.2+.43*Math.abs(sin(i+x)),.02);col(black,x,5,-58.43,.12,.59);col(blue,x,5.59,-58.43,.45,.15);b(blue,x,5.68,-58,.76,.71,.13,.06);b(lit,x,9.9,-57,3,.1,.49)}
 for(let x of [20,39]){let z=x===20?-36:-40;B(black,x,.58,z,2.69,.54,13);t(inox,[x,2.47,z-6],[x,2.47,z+3],1.33,1.33,32);B(cream,x,1.08,z+4.94,2.86,2.63,2.9,.15);b(blue,x,2.48,z+5,2.91,.99,3.04,.09);b(cream,x,1,z+7,2.87,1.34,1.77,.1);b(m,x,1.12,z+7.92,1.8,1,.14);if(wall)wall(x,1,z-1.5,2.56,2.73,9);for(let i=-5;i<=2;i++){if(g)paint(iron).torus([x,2.47,z+i],[0,0,1],1.335,.034,26)}for(let s of sides){b(c,x+s*1.32,2.31,z-1.5,.1,.29,9);b(cream,x+s*1.41,2.42,z+4.3,.12,1.1,.13);b(iron,x+s*1.4,1.1,z+1,.39,.12,9);for(let j of [-5,-3.6,2,6.8]){t(black,[x+s*.96,.76,z+j],[x+s*1.56,.76,z+j],.65);t(m,[x+s*1.56,.76,z+j],[x+s*1.6,.76,z+j],.41);t(iron,[x+s*1.6,.76,z+j],[x+s*1.69,.76,z+j],.22)}}}
 for(let s of sides){for(let i=0;i<3;i++){let x=s*(11+i*4);if(g)paint(stone).hull([[x-1,0,-20],[x+1,0,-20],[x-1,0,-15],[x+1,0,-15],[x-.6,12,-20],[x+.6,12,-20],[x-.6,12,-19],[x+.6,12,-19]])}
 for(let x of [20,39]){let z=x===20?-36:-40;b(m,x, .78,z+7.92,3.1,.32,.32);b('#fff4dd',x+s*1.18,1.52,z+7.91,.44,.34,.14);col(m,x+s*1.53,1,z+3,.11,3.42);b(m,x+s*1.72,2.7,z+5,.15,.54,.29);for(let i=-4;i<=4;i++)b(d,x+i*.19,1.13,z+8,.067,.94,.06)}
 for(let i=0;i<4;i++){let x=s*(3+i*3);b(yellow,x,.13,-31,.1,.012,17);b(yellow,x,.13,-61,.1,.012,20)} }

 // Conifer belts above the sanctuary and along the western shoulder
 if(g){let seed=37;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let j=0;j<600;j++){
 let x=rnd()*262-131,z=4-rnd()*169
 if(Math.abs(x)<57&&z> -81||clearance(x-888,z+800)<14)continue
 let y=height(x-888,z+800)-45,h=6+rnd()*10,r=h*(.13+.09*rnd());if(y< -13)continue
 col('#493b2f',x,y-1,z,.21,h*.76,.09,6)
 let shade=['#1e392e','#294432','#324e38','#223e35'][j%4];for(let i=0;i<4;i++)col(shade,x,y+h*(.12+i*.18),z,r*(1-i*.17),h*(.47-i*.035),.035,8)
 }
 }
 for(let j=0;j<3;j++){let z=-2-j*5;B(stone,-32,j*1.55,z,43,1.8,1.2);b(slab,-32,j*1.55+1.8,z,43,.16,1.42)}
 for(let s of sides){for(let i=0;i<6;i++){let x=s*(14+5*i);col('#51412b',x,13.2,-35,.18,4);for(let k=0;k<4;k++)col('#304527',x,14+k*1.15,-35,1.3-.17*k,3,.04,10)}}
}
