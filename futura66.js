// Coachwork: continuous pinched waist from grille to rising wing tips.
export function sculpt(g,part){
 const pi=Math.PI,C=Math.cos,S=Math.sin,line=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),
 ink=(c='#121623',r=.18,m=.44,s='batLacquer')=>g.surface(s,.7).color(c).roughness(r).metalness(m).emissive(null),
 chrome=()=>ink('#d1dae3',.17,.88,null),red=()=>ink('#ff251e',.24,.15,null).emissive('#ff170a',.48),
 cyl=(x,y,z,d,r)=>g.cylinder([x,y,z],[x,y,z+d],r,r,20),
 box=(x,y,z,a,b,c,r=.005)=>g.box([x-a,y-b,z-c],[x+a,y+b,z+c],r),
 panel=(p,q)=>{for(let i=1;i<p.length;i++)g.quad(p[i-1],p[i],q[i],q[i-1])}
 if(part===1){ink('#ff1221',.13,.08,null).emissive('#ff0012',6).sphere([0,1.467,.21],[.075,.068,.075],16);return}
 if(part===3){for(let s of [-1,1]){ink('#fff7d0').emissive('#ffe8b3',6);box(s*.79,.796,-2.931,.133,.033,.012,.009);ink('#ffbc53').emissive('#ffab29',4);box(s*.79,.432,-2.948,.073,.018,.009)}return}
 if(part)return
 ink('#090b0f',.66,.12,'batSeat');box(0,.226,0,.681,.049,2.71,.018)
 ink();box(0,.686,-.425,.77,.164,.122,.029);box(0,.57,1.003,.765,.286,.123,.02)
 // atomic jet and polished fluted stack batteries
 chrome();cyl(0,.65,2.696,.238,.209);ink('#08080b');cyl(0,.65,2.93,.012,.187)
 for(let i=0;i<24;i++){let a=i*pi/12;chrome();g.tube([[.188*C(a),.65+.188*S(a),2.945],[.11*C(a+.3),.65+.11*S(a+.3),2.944]],.009,5)}
 red();g.torus([0,.65,2.946],[0,0,1],.102,.009,24)
 for(let x of [-.157,0,.157]){let y=x?1.312:1.397;chrome();g.cylinder([x,.89,1.49],[x,y,1.592],.06,.058,20);g.torus([x,y,1.592],[0,1,.24],.055,.006,20);ink('#070808');g.cylinder([x,y,1.592],[x,y+.002,1.5925],.047,.047,20)}
 // centre bridge & beacon cage
 ink();g.tube([[0,.9,-.556],[0,1.095,-.33],[0,1.284,-.095],[0,1.35,.166],[0,1.318,.49],[0,1.17,.777],[0,.91,1.08]],(t,a)=>[.102*C(a),.038*S(a)],16)
 chrome();g.cylinder([0,1.369,.21],[0,1.43,.21],.09,.075,20);red();g.sphere([0,1.455,.21],[.07,.063,.07],16)
 for(let i=0;i<10;i++){let a=i*pi/5;chrome();g.tube([[.076*S(a),1.405,.21+.076*C(a)],[.064*S(a),1.49,.21+.064*C(a)]],.005,6)}
 for(let s of [-1,1]){
 g.save().scale(s,1,1)
 let last,waist=[],fin=[],crest=[]
 for(let j=0;j<=160;j++){
 let z=-2.88+j*.036,d=Math.abs(Math.abs(z)-1.76),arch=Math.sqrt(Math.max(0,.449**2-d*d)),w=1.009+.041*Math.exp(-d*d*4)-.037*Math.abs(z/2.88)**8,h=.896+.031*C(z*1.48)-.061*Math.abs(z/2.88)**8,f=h+.36*Math.max(0,(z+.24)/3.12),b=.426+arch,l=d<.449?b:.201
 let p=[[w-.112,l,z],[w-.056,Math.max(l,.255),z],[w-.019,b-.006,z],[w+.013,b+.017,z],[w-.01,b+.054,z],[w-.027,Math.max(h-.151,b+.053),z],[w-.016,Math.max(h-.046,b+.042),z],[w-.026,Math.max(h,b+.039),z],[w-.056,Math.max(f,b+.031),z],[w-.085,Math.max(f-.009,b+.028),z],[.785,h,z],[.734,h-.008,z],[.734,.262,z],[.654,.225,z]]
 ink();if(last)panel(last,p);last=p;waist.push(p[3]);if(z>-.31)fin.push(p[8]);crest.push(p[11]);
 }
 red();g.tube(waist,.014,8);g.tube(fin,.014,8);ink('#080810');g.tube(crest,.004,5)
 // crowned bonnet, raised spine, rear deck
 for(let k of [-1,1]){let a=k===1?1.08:.504
 ink();g.parametric((u,v)=>{let z=k*(a+(2.88-a)*v);return [.735*u,.888+.031*C(z*1.48)-.061*(z/2.88)**8+(.034+.053*Math.exp(-u*u*14))*(1-u*u),z]},18,28)
 let z=2.88*k;ink();g.save().translate(0,0,z-.024).extrude([[0,.22],[.83,.22],[.959,.331],[.992,.504],[.986,.762],[.933,.849],[.634,.831],[.25,.865],[0,.902]],.048,.009).restore()
 // inset mesh scoops
 let lip=[[.084,.339,z*1.019],[.199,.508,z*1.019],[.261,.53,z*1.019],[.866,.531,z*1.019],[.941,.506,z*1.019],[.962,.44,z*1.019],[.924,.358,z*1.019],[.837,.329,z*1.019]]
 ink('#060608');panel(lip,lip.map(([x,y])=>[x,y,z]));for(let i=1;i<lip.length-1;i++)g.tri(lip[0],lip[i],lip[i+1]);red();g.tube(lip,.012,8,true)
 ink('#43454c',.31,.73);for(let i=0;i<38;i++){let x=.17+.02*i;g.tube([[x,.35,k*2.938],[x+.038,Math.min(.515,.39+(x-.17)*1.43),k*2.938]],.003,4)}
 ink('#06070a');box(.79,.789,k*2.891,.158,.052,.018,.011);ink(k<0?'#a45321':'#bc0618').emissive(k<0?'#ff7122':'#ff0011',k<0?.16:1.4);box(.79,.793,k*2.915,.137,.029,.009,.007)
 red();g.tube([[.53,.678,k*2.912],[.604,.851,k*2.914],[.93,.856,k*2.914],[.978,.816,k*2.909],[.995,.541,k*2.882]],.011,7)
 }
 // door inlay, hand traced ivory outline
 let half=[[0,-.111],[.028,-.062],[.073,-.041],[.12,-.062],[.135,-.025],[.187,-.008],[.243,-.039],[.201,.103],[.153,.071],[.09,.052],[.051,.052],[.027,.112],[.018,.077],[0,.08]]
 let badge=half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y])).map(([x,y])=>[.993,.662+y,.136+x]);red();for(let j=0;j<badge.length;j++)g.tri([.993,.662,.136],badge[j],badge[(j+1)%badge.length]);chrome();g.tube(badge,.004,6,true)
 ink('#070708');g.tube([[.982,.929,-.412],[.984,.681,-.403],[1.022,.444,-.369],[.962,.27,-.33],[.967,.27,.746],[1.023,.444,.79],[.986,.718,.847],[.983,1.02,.882]],.004,5)
 // bucket seats with scarlet piping
 ink('#191922',.57,.07,'batSeat');box(.37,.32,.32,.275,.057,.278,.044);g.save().translate(.37,.664,.64).rotate(.171,0,0);box(0,0,0,.275,.353,.069,.06)
 for(let i=-3;i<=3;i++)box(i*.058,-.012,-.062,.028,.281,.012,.011)
 red();g.tube([[-.262,-.29,-.047],[-.262,.285,-.047],[-.22,.334,-.047],[.22,.334,-.047],[.262,.285,-.047],[.262,-.29,-.047]],.008,7);g.restore()
 // open acrylic: edge returns at base and mouth plus polished highlight
 for(let k of [-1,1]){let arc=(u,v)=>{let a=pi*u,t=v*pi/2;return [.398+.382*C(a)*C(t),.929+.46*S(a)*C(t),.242+k*(.299+.565*S(t))]}
 chrome();g.tube(line(36,u=>arc(u,0)),.012,8);ink('#a1cfe7',.08,.61,null);g.tube(line(40,v=>arc(v<.5?0:1,1-Math.abs(2*v-1))),.018,8);g.parametric((u,v)=>arc(u,.026*v),30,2);g.parametric((u,v)=>arc(.025*u,v),2,18);g.parametric((u,v)=>arc(1-.025*u,v),2,18);g.tube(line(14,v=>arc(.29,.42+v*.51)),.003,5)}
 chrome();g.tube([[.093,1.33,.206],[.199,1.402,.206],[.25,1.487,.206]],[.034,.018,.008],10);g.sphere([.25,1.487,.206],.017,8)
 for(let i=0;i<4;i++){let x=.19+i*.113;chrome();cyl(x,.749,-.313,.024,.055);ink('#090c12');cyl(x,.749,-.29,.006,.046);red();g.tube([[x,.749,-.281],[x-.028,.776,-.281]],.004,5);chrome();cyl(x,.621,-.319,.052,.016)}
 g.restore()}
 red();g.tube([[0,.315,-2.943],[0,.788,-2.945],[0,.921,-2.858],[0,.967,-2.59],[0,.95,-2.125]],.017,10)
}
