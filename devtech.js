// Longitudinal stations: z, keel, crown, beam radius
const red='#ba171f',black='#101118',silver='#dadeec',pi=Math.PI,{cos,sin}=Math
export function dev(g,k){
 const paint=(c=red,r=.21,m=.58)=>g.color(c).roughness(r).metalness(m).emissive('#ffffff',0),rod=(a,b,r,R=r)=>g.cylinder(a,b,r,R,28)
 function shell(rows){let prev;for(let [z,b,t,w] of rows){let ring=[];for(let i=0;i<=40;i++){let a=i*pi/20,f=x=>Math.sign(x)*Math.pow(Math.abs(x),.76);ring.push([w*f(sin(a)),(t+b+(t-b)*f(cos(a)))/2,z]);if(prev&&i)g.quad(prev[i-1],prev[i],ring[i],ring[i-1])}prev=ring}}
 function arc(y,z,r,start,end,w,thick){for(let j=0;j<40;j++){let point=(i,s,d)=>[s*w,y+(r+d)*cos(start+(end-start)*i/40),z+(r+d)*sin(start+(end-start)*i/40)];for(let [s,d,S,D] of [[-1,0,1,0],[1,thick,-1,thick],[-1,thick,-1,0],[1,0,1,thick]])g.quad(point(j,s,d),point(j+1,s,d),point(j+1,S,D),point(j,S,D))}}
 if(k===80){for(let i of [81,82,83,84,85,86]){g.save();if(i>=85)g.translate(0,.397,i===85?-.77:.77);dev(g,i);g.restore()}return}
 if(k>=85){let w=k===85?.067:.094;paint('#14151a',.82,0);g.save();g.rotate(0,0,pi/2);g.lathe(Array.from({length:33},(_,i)=>[.34+.057*cos(i*pi/16),w*sin(i*pi/16)]),80);g.restore();paint('#050609',.96,0);for(let i=0;i<42;i++)for(let s of [-1,1]){let a=(i+.25*s)*pi/21;g.tube(Array.from({length:9},(_,j)=>{let b=.17+j*.15,r=.396+.057*(cos(b)-1);return [s*w*sin(b),r*cos(a+.005*j),r*sin(a+.005*j)]}),.0026,6)}paint(black);g.torus([0,0,0],[1,0,0],.304,.025,72);paint('#263343',.12,.64);rod([-.006,0,0],[.006,0,0],.308);paint();rod([-.055,0,0],[.055,0,0],.17);paint('#090e16');rod([-.059,0,0],[.059,0,0],.145);return}
 if(k===83){paint();arc(.397,-.77,.415,-.64,1,.089,.022);for(let s of [-1,1]){let x=s*.103;paint(silver);rod([x,.397,-.77],[x,.93,-.601],.026);paint();rod([x,.68,-.68],[x,.99,-.582],.044);paint(black);rod([x,.397,-.77],[x,.48,-.744],.039);rod([x,.975,-.58],[s*.365,.935,-.429],.021);paint(silver);rod([s*.365,.935,-.429],[s*.381,.93,-.42],.021);g.tube([[s*.21,.96,-.52],[s*.24,.95,-.59],[s*.37,.917,-.49]],.007,10)}return}
 if(k===84){paint();arc(.397,.77,.418,-1.1,.36,.112,.021);for(let s of [-1,1]){let x=s*.122;rod([x,.598,.072],[x,.397,.77],.104,.057);paint(black);rod([x,.397,.77],[x*1.14,.397,.77],.031);paint()}return}
 let front=k===81;paint();shell(front?[[-.94,.827,.828,.001],[-.913,.808,.87,.073],[-.8,.802,.958,.159],[-.64,.79,1.056,.221],[-.46,.766,1.126,.243],[-.35,.728,1.131,.244],[-.23,.676,1.104,.233],[-.1,.624,1.04,.217],[0,.588,.987,.203],[0,.787,.787,.001]]:[[0,.787,.787,.001],[0,.588,.987,.203],[.12,.548,.949,.181],[.21,.525,.935,.16],[.33,.695,.948,.144],[.46,.837,1.008,.137],[.57,.934,1.099,.148],[.63,.961,1.175,.156],[.82,1.01,1.161,.119],[.98,1.06,1.117,.076],[1.055,1.093,1.094,.001]])
 if(front){paint('#233343',.09,.76);shell([[-.946,.832,.838,.01],[-.873,.85,.942,.128],[-.732,.916,1.043,.178],[-.58,1.011,1.088,.148],[-.5,1.09,1.099,.049]]);paint('#ccfaff').emissive('#a6efff',3);g.sphere([0,.887,-.89],[.101,.028,.03],28);paint('#303038',.52,.12);shell([[-.355,1.127,1.135,.03],[-.22,1.02,1.122,.149],[0,.962,1.032,.166]])}
 else{paint(black,.54,.06);shell([[0,.962,1.032,.166],[.114,.922,.982,.153],[.21,.91,.964,.143],[.36,.926,.988,.15],[.5,.983,1.065,.153],[.61,1.094,1.176,.139],[.635,1.157,1.18,.116]]);paint().emissive('#ff0012',3);rod([-.088,1.076,1.012],[.088,1.076,1.012],.009);for(let s of [-1,1]){paint(silver);rod([.13*s,.551,.281],[.247*s,.494,.289],.032,.021);rod([.23*s,.494,.289],[.327*s,.494,.289],.016)}}
 // Wrap the inlay over the same superellipse sections as the fairing.
 for(let side of [-1,1]){
 let rows=[[-.23,.676,1.104,.233],[-.1,.624,1.04,.217],[0,.588,.987,.203],[.12,.548,.949,.181],[.21,.525,.935,.16]]
 function skin(z,y,p){let i=rows.findIndex(r=>r[0]>=z),a=rows[i-1],b=rows[i],u=(z-a[0])/(b[0]-a[0]),at=k=>a[k]+u*(b[k]-a[k]),v=Math.abs((2*y-at(2)-at(1))/(at(2)-at(1)));return [side*(p+at(3)*Math.pow(Math.max(0,1-v**(2/.76)),.38)),y,z]}
 function oval(i,r,p){return skin((front?-1:1)*.166*r*sin(i*pi/40),.762+.1*r*cos(i*pi/40),p)}
 function strip(a,b,p){for(let i=0;i<40;i++)if(!p||front||i<17||i>22)g.quad(oval(i,a,p||.0015),oval(i+1,a,p||.0015),oval(i+1,b,p||.0015),oval(i,b,p||.0015))}
 paint(black);for(let i=0;i<10;i++)strip(i/10,(i+1)/10,0)
 paint('#d6ffff').emissive('#70daff',2);strip(.56,.7,.003);strip(.7,.82,.003)
 for(let i=0;i<12;i++){let z=(front?-1:1)*.011*i,d=z+(front?-1:1)*.011;g.quad(skin(z,.75,.0034),skin(d,.75,.0034),skin(d,.774,.0034),skin(z,.774,.0034))}
 }
}
