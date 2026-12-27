// Common face coordinates in mm. z positive towards viewer until projection.
export function wayne(g,n,k,{skin,ball,both,form}){
 const {abs:A,max:M,min,cos:C,sin:S,PI:P,sqrt,exp}=Math, bare=n===12,fear=n===14,classic=n===11||fear
 const mix=(a,b,t)=>a+(b-a)*t,sat=t=>M(0,min(1,t)),ga=(x,y=0)=>exp(-x*x-y*y),paint=(c,r=.59)=>{skin(c,null);g.roughness(r)},tube=(p,r)=>g.tube(p,r,8)
 const rows=[[-127,0,76,76],[-124,21,48,94],[-118,31,21,101],[-106,44,-14,102],[-94,56,-35,104],[-80,65,-49,107],[-65,68,-61,108],[-41,73,-81,107],[-25,77,-95,104],[-8,76,-102,101],[9,77,-106,105],[31,79,-104,105],[60,76,-99,98],[85,67,-87,83],[106,49,-65,61],[120,25,-36,31],[125,0,-4,-4]]
 function row(y,j){let i=1;while(i<rows.length-1&&rows[i][0]<y)i++;let a=rows[i-1],b=rows[i],p=rows[M(0,i-2)],q=rows[min(rows.length-1,i+1)],t=sat((y-a[0])/(b[0]-a[0])),d=b[0]-a[0];return mix(a[j],b[j],t*t*(3-2*t))+t*(1-t)*d*((1-t)*(b[j]-p[j])/(b[0]-p[0])-t*(q[j]-a[j])/(q[0]-a[0]))}
 function relief(x,y){x=A(x);return 7*ga((x-46)/22,(y+29)/14)-7*ga((x-52)/16,(y+57)/18)+7*ga((x-29)/25,(y-4-x*.13)/9)-9*ga((x-31)/20,(y+8)/10)+5*ga(x/13,(y-2)/18)+18*ga(x/10,(y+33)/25)+14*ga(x/12,(y+49)/12)+11*ga((x-12)/6,(y+54)/6)-3*ga((x-8)/5,(y+59)/3)+2*ga((x-5)/3,(y+68)/8)-2*ga((x-22+(y+65)*.53)/3,(y+68)/14)+4*ga(x/24,(y+80)/12)-3*ga(x/20,(y+95)/6)+9*ga(x/23,(y+110)/10)-1.4*ga(x/4,(y+111)/7)}
 function z(x,y){let c=sqrt(M(0,1-(x/M(.001,row(y,1)))**2));return mix(row(y,2),row(y,3),.5+.5*c**.78)+relief(x,y)*c}
 const pt=(x,y,d=0)=>[x,y,-z(x,y)-d], oval=(a,y)=>{let x=row(y,1)*S(a);return C(a)>0?pt(x,y):[x,y,-mix(row(y,2),row(y,3),.5+.5*C(a))]}
 const face='#996049',rubber=classic?'#22242b':'#1a1e25';g.scale(.001,.001,.001);g.scale(1.04,1,1);g.smooth()
 function eye(t,v,d=0){let h=M(0,1-t*t)**.72;return [31+14*t,1.1*t+h*mix(-3.9,4.1,v),-97+5*t+2*t*t-3*h-d]}
 if(k===3){if(fear)return;both(()=>{paint(bare?'#ac9181':'#776a61');g.parametric((u,v)=>eye(u*2-1,v),32,6)
 for(let [r,c,d] of [[5.9,'#29221f',.4],[5,'#564a31',.7],[3,'#140f0e',1]]){paint(c,.34);g.parametric((u,v)=>{let x=(u*2-1)*r,t=x/14,h=sqrt(M(0,r*r-x*x)),p=eye(t,v,d);p[1]=mix(M(-h+.6,eye(t,0)[1]),min(h+.6,eye(t,1)[1]),v);return p},24,6)}paint('#ebdbc6');ball(29,2,-101.3,.75,.75,.5) });return}
 if(bare){paint('#281c17');both(()=>tube([[74,-32,-27],[77,-8,-37],[75,21,-42],[70,39,-48]],[1.5,6,8,4]))}
 paint(fear?'#292933':face);g.parametric((u,v)=>oval((2*u-1)*(bare?P:1.15),-127+v*(bare?252:100)),bare?164:90,112)
 both(()=>{if(!fear){
 for(let i=1;i<=630;i++){let x=59*((i*.618034)%1),y=-116+58*((i*.343729)%1);if(x<row(y,1)*.92&&y<-59-18*ga((x-26)/11)&&!(x<30&&y<-74&&y>-94)){paint(i%3?'#734538':'#563631');ball(...pt(x,y,.17),.3,.48,.29)}}
 paint('#4d251f');ball(...pt(9,-58,.3),3.4,1.25,1.1)
 for(let j of [-1,1]){paint(bare?j>0?'#a4674e':'#af7159':'#161314');g.parametric((u,v)=>{let t=2*u-1,p=eye(t,j>0?1:0),x=p[0]+t*6*v,y=p[1]-8+j*(.7+6*(1-t*t))*v;return [x,y,mix(p[2]-.4,-z(x,y)+.2,v)-1.25*S(v*P)]},36,10)
 paint(bare?j>0?'#44281e':'#844838':'#0a090d');tube(Array.from({length:25},(_,i)=>{let p=eye(i/12-1,j>0?1:0,.55);p[1]-=8;return p}),j>0?.7:.37)} }
 if(bare){paint('#754331');g.parametric((u,v)=>{let t=2*u-1,x=31+22*t,y=-7+(1-t*t)*(v*18-9);return pt(x,y,.36)},30,9);paint('#39281d');g.parametric((u,v)=>{let x=10+49*u,y=-3.3+4*S(u*2.6)+2*u+v*(11-6*u)*S(P*u)**.35;return pt(x,y,1)},38,6)
 paint('#7b4636');tube([pt(17,-59,.54),pt(23,-68,.65),pt(29,-79,.6),pt(31,-88,.55)],[.34,.66,.54,.2]);paint(face);ball(77,-19,1,10,27,15);paint('#844134');ball(83,-15,-3,5,17,9);paint('#c78668');tube([[81,-37,0],[86,-20,10],[87,1,6],[84,5,-6],[81,-8,-11]],3)
 paint('#92523e');tube([pt(18,-17,.4),pt(26,-20,.5),pt(39,-19,.5),pt(47,-15,.4)],.42)}})
 for(let j of [-1,1,0]){paint(fear?'#19161b':j>0?'#874739':j?'#a65d50':'#48211f');g.parametric((u,v)=>{let t=2*u-1,w=1-t*t,y=-82-2*t*t+1.3*ga((A(t)-.32)/.23)+w*(j?v*j*(j>0?4.6:7):v*1.55-.76);return pt(t*28,y,.45+w*(j?3.3*S(2.4-v*2.35):3))},54,9)}
 if(bare){paint(face);form([[-226,65,65,14],[-95,61,59,14],[-49,59,61,14]])
 function lock(a,v,d=0){let part=.27,b=A(a),w=sat((1.9-b)/.67),base=-65+108*w+14*ga((b-.48)/.42)+8*ga(a/.45)-15*ga((b-1.16)/.16),s=S(v*P/2),t=a-.51*S(v*P)*ga(a/1.7),p=oval(t,mix(base,125,s)),h=ga((a+.25)/.75),l=(6+5*s+11*h*S(P*v)+d)*(1-.82*v**7);return [p[0]+S(t)*l-5*s,p[1]+(5+5*h)*S(P*v)+5*s+d*s,p[2]-C(t)*l+5*s]}
 paint('#281d18');g.parametric((u,v)=>lock((2*u-1)*P,v),128,36)
 for(let i=0;i<180;i++){let a=P*(i/90-1);paint(['#39291f','#251914','#453125','#2c1e17','#31231c'][i%5],.48);tube(Array.from({length:22},(_,j)=>lock(a+.024*S(i*3+j*.3),j/21,1.2*S(i*17))),Array.from({length:22},(_,j)=>.35+1.46*S(P*j/21)**.6))}for(let i=0;i<32;i++){
 let f=i/31;paint(['#31221b','#453126','#201815'][i%3],.4);let path=[];for(let j=0;j<=20;j++){let t=j/20;let a=.32+.25*f-(1.62+.21*f)*t;let p=lock(a,.04+.66*f+.21*S(t*P),1+1*S(t*P));path.push(p)}tube(path,path.map((_,j)=>.35+1.8*S(j*P/20)**.53))}
 paint('#241a15');ball(-5,126,7,26,5,24);return}
 paint(rubber,.49);form([[-220,classic?111:76,91,12],[-155,83,81,10],[-105,73,76,11],[-45,75,82,12]])
 function hood(a,v){let b=A(a),low=-126+sat((1.02-b)*6)*(70-10*ga(a/.19)+1.5*b),y=mix(low,125,v),p=oval(a,y),x=p[0],r=sat((125-y)/30)**.5,c=M(0,C(a)),eye=ga((A(x)-31)/21,(y+8)/10);p[0]+=9*S(a)*r;p[1]+=9*sat(y/95);p[2]-=r*(C(a)*10+c*(8*ga((A(x)-29)/32,(y-5-A(x)*.22)/11)-22*eye+M(0,1-A(x)/22)*sat((18-y)/78)*9));return p}
 g.parametric((u,v)=>hood((2*u-1)*P,v),200,104)
 both(()=>{paint(rubber,.46);g.hull([[49,95,-57],[84,42,-22],[76,64,43],[classic?80:88,classic?187:174,3],[55,105,19]])
 paint('#09090d');ball(31,-8,-87,22,12,9)
 if(fear){paint('#33333a');for(let i=0;i<5;i++)tube([pt(24+i*5,-55,4),pt(26+i*5,-74,5),pt(23+i*4,-98,3)],2)}})
 if(fear){paint('#09090d');ball(0,-82,-111,36,14,6);paint('#aa946c');for(let i=-4;i<=4;i++)for(let s of [-1,1])g.cylinder([7*i,-82+s*10,-117+i*i*.13],[7*i,-82+s,-119+i*i*.13],3.6,2.4,8)}
}
