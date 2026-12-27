// Common face coordinates in mm. z positive towards viewer until projection.
export function jason(g,n,k,{skin,ball,both,form}){
 const {abs:A,max:M,min,cos:C,sin:S,PI:P,sqrt,exp}=Math, bare=true,fear=n===14,classic=n===11||fear
 const mix=(a,b,t)=>a+(b-a)*t,sat=t=>M(0,min(1,t)),ga=(x,y=0)=>exp(-x*x-y*y),paint=(c,r=.59)=>{skin(c,null);g.roughness(r)},tube=(p,r)=>g.tube(p,r,8)
 const rows=[[-127,0,72,72],[-124,22,50,95],[-117,36,17,103],[-104,54,-12,105],[-87,67,-39,107],[-66,69,-66,108],[-44,73,-86,106],[-25,77,-98,104],[-8,77,-103,100],[16,78,-108,104],[42,76,-104,99],[65,72,-95,92],[90,60,-81,73],[110,43,-55,50],[121,20,-29,24],[125,0,-3,-3]]
 function row(y,j){let i=1;while(i<rows.length-1&&rows[i][0]<y)i++;let a=rows[i-1],b=rows[i],p=rows[M(0,i-2)],q=rows[min(rows.length-1,i+1)],t=sat((y-a[0])/(b[0]-a[0])),d=b[0]-a[0];return mix(a[j],b[j],t*t*(3-2*t))+t*(1-t)*d*((1-t)*(b[j]-p[j])/(b[0]-p[0])-t*(q[j]-a[j])/(q[0]-a[0]))}
 function relief(x,y){let side=Math.sign(x);x=A(x);let fold=x-19-20*S(sat((-y-49)/52)*2.1);return 10*ga((x-42)/22,(y+34)/20)+4*ga((x-46)/14,(y+60)/16)-3*ga((x-55)/16,(y+78)/15)+9*ga((x-27)/23,(y-1-x*.19)/9)-10*ga((x-31)/19,(y+8)/9)+3*ga((x-31)/16,(y+17)/4)+6*ga(x/16,(y-1)/15)-2*ga((x-6)/2,(y-9)/9)+18*ga(x/11,(y+35)/26)+14*ga(x/14,(y+52)/12)+14*ga((x-13)/7,(y+48)/7)-3*ga((x-10)/5,(y+55)/4)-3*ga(fold/3,(y+68)/19)-5*ga((x-35)/6,(y+66-side*2)/6)+5*ga(x/28,(y+73)/13)-3*ga(x/21,(y+88)/7)+6*ga(x/29,(y+107)/15)-1.5*ga(x/5,(y+103)/8)}
 function z(x,y){let c=sqrt(M(0,1-(x/M(.001,row(y,1)))**2));return mix(row(y,2),row(y,3),.5+.5*c**.78)+relief(x,y)*c}
 const pt=(x,y,d=0)=>[x,y,-z(x,y)-d], oval=(a,y)=>{let x=row(y,1)*S(a);return C(a)>0?pt(x,y):[x,y,-mix(row(y,2),row(y,3),.5+.5*C(a))]}
 const face='#ae725a',rubber=classic?'#22242b':'#1a1e25';g.scale(.001,.001,.001);g.scale(1.025,.959,1);g.smooth()
 function eye(t,v,d=0){let h=M(0,1-t*t)**.72;return [31+15*t,.7*t+h*mix(-2.6,3.55,v),-93+5*t+2*t*t-2*h-d]}
 if(k===3){if(fear)return;both(()=>{paint(bare?'#ac9181':'#776a61');g.parametric((u,v)=>eye(u*2-1,v),32,6)
 for(let [r,c,d] of [[5.9,'#29221f',.4],[5,'#505c60',.7],[3,'#140f0e',1]]){paint(c,.34);g.parametric((u,v)=>{let x=(u*2-1)*r,t=x/14,h=sqrt(M(0,r*r-x*x)),p=eye(t,v,d);p[1]=mix(M(-h+.6,eye(t,0)[1]),min(h+.6,eye(t,1)[1]),v);return p},24,6)}paint('#ebdbc6');ball(29,2,-96.4,.75,.75,.5) });return}
 paint(fear?'#292933':face);g.parametric((u,v)=>oval((2*u-1)*(bare?P:1.15),-127+v*(bare?252:100)),bare?164:90,112)
 both(()=>{if(!fear){
 paint('#633328');ball(...pt(11,-54,.3),4,1.4,1.3)
 for(let j of [-1,1]){paint(bare?j>0?'#a2624a':'#b27860':'#161314');g.parametric((u,v)=>{let t=2*u-1,p=eye(t,j>0?1:0),x=p[0]+t*6*v,y=p[1]-8+j*(.7+6*(1-t*t))*v;return [x,y,mix(p[2]-.4,-z(x,y)+.2,v)-1.25*S(v*P)]},36,10)
 paint(bare?j>0?'#44281e':'#844838':'#0a090d');tube(Array.from({length:25},(_,i)=>{let p=eye(i/12-1,j>0?1:0,.55);p[1]-=8;return p}),j>0?.7:.37)} }
 paint('#654333');g.parametric((u,v)=>{let x=9+49*u,y=-4+4*S(u*2.9)+3*u+v*(9-6*u)*S(P*u)**.6;return pt(x,y,.8)},38,6)
 for(let i=0;i<38;i++){let u=i/39,x=10+48*u,y=-4+4*S(u*2.9)+3*u;paint(i%3?'#432d21':'#694839');tube([pt(x,y,.96),pt(x+3,y+5-3*u,1.1),pt(x+6,y+8-5*u,1)],[.13,.45,.08])}
 function fold(f,r,c='#8f5744'){paint(c);let path=[],rs=[];for(let i=0;i<18;i++){let t=i/17;path.push(pt(...f(t),.22));rs.push(.04+r*S(P*t)**.6)}tube(path,rs)}
 fold(t=>[18+21*S(t*2.1),-49-50*t],.54);fold(t=>[16+32*t,-13-6*S(t*P)],.48);fold(t=>[14+36*t,-17-6*S(t*P)],.32,'#a26650');for(let i=0;i<4;i++)fold(t=>[44+16*t,-10-i+(-10+i*5)*t],.37);fold(t=>[4+t*6,18*t],.43);for(let i=0;i<2;i++)fold(t=>[42*t,23+11*i+2*S(5*t+i)],.31,'#a26851');
 paint(face);ball(76,-23,3,10,26,14);paint('#874236');ball(83,-18,-2,5,17,9);paint('#c18164');tube([[80,-39,0],[85,-20,10],[86,1,6],[84,5,-6],[81,-8,-11]],3)})
 for(let j of [-1,1,0]){paint(fear?'#19161b':j>0?'#874739':j?'#a65d50':'#48211f');g.parametric((u,v)=>{let t=2*u-1,w=1-t*t,y=-74+3.7*t*t+1.25*t+.6*ga((A(t)-.32)/.23)+w*(j?v*j*(j>0?3.6:6):v*1.55-.76);return pt(t*33,y,.45+w*(j?3.3*S(2.4-v*2.35):3))},54,9)}
 if(bare){paint('#a56a54');form([[-196,68,65,20],[-159,65,63,19],[-135,59,58,20],[-108,56,58,19],[-72,64,66,16],[-45,62,62,14]])
 function lock(a,v,d=0){let b=A(a),h=ga((a-.3)/.92),base=68-12*ga((b-.75)/.21)-54*sat((b-.65)/.62)-100*sat((b-1.48)/.71)+3*S(9*a),s=S(v*P/2),p=oval(a,mix(base,125,s)),l=(8+6*s+10*h+6*ga((b-1.4)/.55)+d)*(1-.94*v**8);return [p[0]+S(a)*l,p[1]+13*s+11*h*S(P*v)+d*s,p[2]-C(a)*l+3*s]}
 paint('#201718');g.parametric((u,v)=>lock((2*u-1)*P,v),150,40)
 both(()=>{paint('#241b18');tube([[75,-33,-20],[80,-8,-28],[76,23,-41],[69,44,-56]],[3,10,14,8])})
 for(let side of [-1,1])for(let i=0;i<144;i++){let f=i/145,w=S(i*17.6),path=[],rs=[];paint(['#251b18','#322522','#211717','#382a23','#251b19','#241916'][i%6],.51);for(let j=0;j<=32;j++){let u=j/32,a=-.24+side*(side<0?2.9:3.38)*u,arch=S(P*u),v=sat(f+.084*S(3*P*u)*(.8-f)+.04*S(14*u+f*19)+.013*w),d=3+w+2*S(24*f+7*u)+1.4*S(50*f+11*u);path.push(lock(a,v,d));rs.push(.14+(1.3+.63*w)*arch**.41*(1-.52*f))}tube(path,rs)}
 for(let side of [-1,1])for(let i=0;i<22;i++){let f=i/22;paint(i%4?'#291d19':'#382921');let path=[],rs=[];for(let j=0;j<=24;j++){let u=j/24,a=-.24+side*((side<0?.51:1.09)+.21*f)*u+.085*S(6*u)*side;path.push(lock(a,.04+.23*S(P*u)+.15*f-(.088+.025*S(i*1.7))*u**4,3+6*S(u*P)+1.4*S(28*f)));rs.push(.15+1.55*S(P*u)**.58)}tube(path,rs)}
 }
}
