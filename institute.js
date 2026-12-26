import {height,clearance} from './atlas007'
// Coordinates relative to the fast travel court
export function institute(g,wall){
 const stone='ghat:#968675',slab='sultan:#aa9278',terra='ghat:#a56347',w='#ded2b7',m='relaySteel:#89949b',d='#202830',c='#b48144',yellow='#e59c25',p=Math.PI,{sin,cos}=Math
 function paint(k){let a=k.split(':');return g.surface(a.length>1?a[0]:null,4).color(a.pop()).metalness(k===m?.66:.07).roughness(k===m?.25:.83).emissive('#ffe6bc',k==='#fff4dd'?1.45:0)}
 function b(k,x,y,z,W,H,D,r=0){if(g)paint(k).box([x-W/2,y,z-D/2],[x+W/2,y+H,z+D/2],r)}
 function B(k,...a){b(k,...a);if(wall)wall(...a.slice(0,6))}
 function t(k,a,h,r,s=r,n=12){if(g)paint(k).cylinder(a,h,r,s,n)}
 function col(k,x,y,z,r,h,s=r,n=16){t(k,[x,y,z],[x,y+h,z],r,s,n)}
 function ring(k,x,y,z,r,v){if(g)paint(k).torus([x,y,z],[0,1,0],r,v,28)}
 function steps(x,y,z,width,n,rise,run){for(let i=0;i<n;i++)b(stone,x,y+i*rise-.26,z-(i+.5)*run,width,.26+rise,run+.01);if(wall)wall(x,y+n*rise/2-.36,z-n*run/2,width,.46,Math.hypot(run,rise)*n,Math.atan(rise/run))}
 const sides=[-1,1]
 B('#414144',0,-.35,-14,15,.41,67);B('#454444',17,-.37,-9,38,.45,12);B('#434444',28,-.4,-28,12,.47,35)
 for(let s of sides){B(stone,s*9.5,0,9,2.7,8.5,2.7);B(stone,s*20,0,9,19,3.1,1.8);b(slab,s*20,3.1,9,19.2,.22,2);for(let j=0;j<7;j++)b(stone,s*(10.7-j*.13),j*1.2,9,1.7,1.2,2.55)}
 B(terra,0,8,9,22,1.72,2.8,.13);if(g){let q=[[-11,9.56],[11,9.56]];for(let i=10;i>=-10;i--)q.push([i,11.35-i*i*.0136]);g.save().translate(0,0,9);paint(terra).extrude(q,2.64,.06);g.restore()}
 for(let j=-1;j<=1;j++){let x=.75*j;t(d,[x-.32,9.92,10.55],[x,11,10.55],.1);t(d,[x+.32,9.92,10.55],[x,11,10.55],.1)}
 for(let k of [-1,1]){
 B(stone,k*8.4,0,-17,1,1.1,50);b(slab,k*8.4,1.1,-17,1.1,.15,50)
 for(let j=0;j<9;j++){let x=k*(12+2*sin(3*j)),z=3-5*j,h=6+4*sin(7*j);col('#493529',x,0,z,.18,3);for(let a=0;a<4;a++)col('#223b29',x,1+h*.16*a,z,1.74-a*.27,h*.53,.014,10)} }
 if(g)g.translate(0,0,-46)
 if(wall){let place=wall;wall=(x,y,z,...rest)=>place(x,y,z-46,...rest)}
 B('#414144',17,-.35,-9,38,.48,12);B('#414144',28,-.4,-28,12,.49,35)
 // terraces, truck portal facing south
 B(stone,0,12,-49,110,1.2,58);B(stone,0,0,-77,110,12,1);B(stone,-19,0,-21,72,12,2);B(stone,20,0,-21,6,12,2);B(stone,44,0,-21,22,12,2);B(stone,28,7,-21,10,5,2)
 for(let s of sides){B(stone,s*54,0,-49,2,12,56);B(stone,s*50,13,-49,8,5,54);B(slab,s*50,18,-49,8.6,.5,55)
 for(let i=0;i<6;i++){let z=-26-i*9;col(slab,s*50,18.5,z,2.72,6.6,.06,10)}
 for(let j=0;j<5;j++){let x=s*(14+8*j);B(stone,x,13.2,-65,8,10,17);col(slab,x,23.2,-60,3.12,7.8,.04,12);b(terra,x,22.8,-56.5,8,.48,.4)}
 for(let j=0;j<7;j++){let x=s*(14+j*5.3);col(terra,x,13.2,-23,.85,6.1,.7,7);if(g)for(let i=0;i<2;i++)paint(terra).tube(Array.from({length:25},(_,k)=>[x+.79*cos(i*p+k*.32),13.3+k*.24,-23+.79*sin(i*p+k*.32)]),.21,6)}
 for(let j=0;j<9;j++){let x=s*(39+j*2),z=-5-12*sin(j*5);col('#493629',x,0,z,.29,6);for(let k=0;k<4;k++)col('#274032',x,2+k*2,z,2.46-.36*k,5,0,9)}
 b(stone,28+4.75*s,0,-20,.7,7,1);for(let j=0;j<6;j++)b(slab,28+s*(.37+j*.76),6.91-.035*j*j,-19.87,.79,1.4,.53)
 }
 steps(0,0,2,15,55,.24,.401)
 for(let s of sides)for(let i=0;i<11;i++)B(stone,8.3*s,0,.9975-i*2.005,1.6,(i+1)*1.2+.41,2.01)
 B(stone,0,13.2,-52,53,8,17);B(stone,0,21.2,-54,40,6,14);B(slab,0,27.2,-54,43,.8,17);B(stone,0,28,-55,26,3,12);b(d,0,22,-46.87,38,3,.4)
 for(let i=-6;i<=6;i++)b(slab,i*3,21.2,-46.64,.61,6,.6)
 // twin winged stone reliefs
 for(let s of sides){for(let j=0;j<10;j++){let x=s*(3+j*2.28),y=19.82-.034*j*j;b(terra,x,y-1.4,-43.21,2.29,2.33,.62);b(w,x,y,-42.82,2.3,.4,.34);t(c,[x,y-.32,-42.7],[x-s*1.25,y-2.2,-42.7],.34,.14);t(d,[x,y-.25,-42.46],[x,y-.25,-42.3],.19)}t(d,[s*1.13,18,-43],[s*1.13,18,-42],1.2);t(w,[s*1.13,18,-42],[s*1.13,18,-41.8],.79);t(d,[s*1.13,18,-41.8],[s*1.13,18,-41.6],.38)}t(terra,[0,18,-42],[0,14,-41],1.06,.05)
 // hidden works
 B('relaySteel:#555b5e',0,-.43,-49,106,.54,54)
 for(let i=0;i<6;i++){let z=-27-i*9;b(d,0,11.32,z,106,.63,.5);for(let x of [-35,-12,12,28,43])b('#fff4dd',x,11.23,z,6,.12,.43)}
 for(let x of [-37,-23,-9,9,43])for(let z of [-37,-65]){col(m,x,0,z,4.34,9,4.34,40);if(wall)wall(x,0,z,7.8,9,7.8);for(let i=0;i<5;i++)ring(d,x,.43+i*2,z,4.34,.063);ring(m,x,10,z,4.3,.07);for(let j=0;j<18;j++){let a=j*p/9;col(m,x+4.3*sin(a),9,z+4.3*cos(a),.049,1)}t(yellow,[x,8,z],[x,8,z+5],.18);t(yellow,[x,8,z+5],[x,.3,z+5],.18);b(d,x,3,z+4.33,3,2,.09);b(c,x,3.75,z+4.4,2,.39,.09)}
 B(m,4,4.6,-49,71,.42,4);steps(16,.12,-30,3,22,.222,.78)
 for(let s of sides){let z=-49+1.87*s;for(let j=-31;j<40;j+=2){if(s===1&&j>=14&&j<=17)continue;col(m,j,5,z,.052,1.13);if(j!==13||s!==1)t(m,[j,6.13,z],[j+2,6.13,z],.066)}}
 B(d,2,5,-50,63,.43,1);for(let j=-28;j<32;j+=2)b(w,j,5.43,-50,.77,.3,.56,.05)
 for(let j=0;j<3;j++){let x=-22+j*12;B(m,x,5,-55,11,3.6,5);b('#253842',x,6,-52.4,10,2,.23);for(let k=-2;k<=2;k++)b(w,x+k*2,6,-52.21,.11,2,.16)}
 for(let x of [19,37]){let z=x===19?-37:-56;B(d,x,.58,z,2.8,.6,13);t(m,[x,2.46,z-6],[x,2.46,z+3],1.31,1.31,32);B(w,x,1.18,z+5,2.94,2.58,3,.19);b(d,x,2.52,z+5,3,1.01,3.06);b(w,x,1,z+7,2.87,1.34,1.77,.1);b(m,x,1.12,z+7.92,1.8,1,.14);for(let s of sides){b(c,x+s*1.32,2.21,z-1.5,.11,.34,9);for(let j of [-5,-3,2,6]){t(d,[x+s, .76,z+j],[x+s*1.65,.76,z+j],.65);t(m,[x+s*1.65,.76,z+j],[x+s*1.69,.76,z+j],.34)}}}
 for(let s of sides){for(let i=0;i<3;i++){let x=s*(11+i*4);if(g)paint(stone).hull([[x-1,0,-20],[x+1,0,-20],[x-1,0,-15],[x+1,0,-15],[x-.6,12,-20],[x+.6,12,-20],[x-.6,12,-19],[x+.6,12,-19]])}
 for(let x of [19,37]){let z=x===19?-37:-56;b(m,x, .78,z+7.92,3.1,.32,.32);b('#fff4dd',x+s*1.18,1.52,z+7.91,.44,.34,.14);col(m,x+s*1.53,1,z+3,.11,3.42);b(m,x+s*1.72,2.7,z+5,.15,.54,.29);for(let i=-4;i<=4;i++)b(d,x+i*.19,1.13,z+8,.067,.94,.06)}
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
