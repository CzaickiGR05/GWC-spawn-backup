import {wayne} from './wayneProfile'
// Shared Nolan facial landmarks in millimeters. The rubber follows the same relief.
export function narrows(g,n,k,{skin,ball,both,form}){
 if(n!==30)return wayne(g,n,k,{skin,ball,both,form})
 const {sin,cos,PI,exp,abs,min,max,sqrt,asin,pow}=Math,jason=n===30,bare=n===12||jason,fear=n===14,heavy=n===11||fear
 const paint=(c,r=.58)=>skin(c,null)||g.roughness(r),flesh=bare?jason?'#bd8065':'#ac7057':'#b57960',metal=heavy?'#202128':'#191c22'
 if(bare&&!jason)g.scale(1.015,1,.97);if(jason)g.scale(1.055,.95,1)
 const ga=(a,b=0)=>exp(-a*a-b*b),cl=x=>max(0,min(1,x)),blend=(a,b,t)=>a+(b-a)*t
 const sections=[[-135,1,78,78],[-131,25,51,106],[-122,38,13,115],[-104,58,-30,116],[-86,69,-61,115],[-61,74,-81,114],[-32,85,-96,112],[0,85,-102,109],[32,86,-102,109],[66,84,-92,101],[96,70,-72,81],[119,39,-39,48],[127,0,7,7]]
 if(jason){sections[2][1]=51;sections[3][1]=65;sections[4][1]=71;sections[5][1]=82;sections[6][1]=84}
 function row(y,j){let i=1;while(i<sections.length-1&&sections[i][0]<y)i++;let a=sections[i-1],b=sections[i],t=cl((y-a[0])/(b[0]-a[0])),p=sections[max(0,i-2)],q=sections[min(i+1,sections.length-1)];return blend(a[j],b[j],t*t*(3-2*t))+t*(1-t)*((1-t)*(b[j]-p[j])-t*(q[j]-a[j]))*.5}
 function relief(x,y){x=abs(x);return (jason?5*ga((x-39)/24,(y+49)/26)-3*ga((x-29)/4,(y+66)/21)+7*ga(x/17,(y+46)/10):0)+6*ga((x-46)/23,(y+32)/19)-3*ga((x-59)/19,(y+66)/21)+13*ga((x-31)/28,(y-13-x*.1)/12)-9*ga((x-32)/19,(y+7)/12)+17*ga(x/10,(y+26)/33)+14*ga(x/12,(y+47)/10)+11*ga((x-12)/7,(y+51)/6)+4*ga((x-5)/4,(y+65)/9)+6*ga(x/29,(y+79)/14)-3*ga(x/20,(y+96)/6)+7*ga(x/23,(y+112)/13)-2*ga(x/4,(y+110)/10)}
 function front(x,y){let c=sqrt(max(0,1-(x/max(.001,row(y,1)))**2));return blend(row(y,2),row(y,3),.5+.5*c**.69)+relief(x,y)*c}
 function pt(x,y,d=0){return [x,y,-front(x,y)-d]}
 g.scale(.001,.001,.001);g.smooth()
 const dot=(x,y,z,a,b,c)=>ball(x,y,z,a,b,c),strand=(p,r)=>g.tube(p,r,9)
 if(k===3){if(fear)return;both(()=>{
 function eye(u,v,d=0){let t=2*u-1,h=max(0,1-t*t)**.69,x=32+15*t,y=1.6*t+h*blend(-4.2,4.8,v);return [x,y,-108.5+5*t+3*t*t-2*h-d]}
 paint(bare?'#968071':'#94867b');g.parametric(eye,28,6)
 for(let [r,c,d] of [[6,'#29201c',.5],[5,'#655340',.85],[3,'#171316',1.2]]){paint(c,.32);g.parametric((u,v)=>{let x=(u*2-1)*r,a=.5+x/30,h=sqrt(max(0,r*r-x*x)),l=eye(a,0)[1],b=eye(a,1)[1],p=eye(a,v,d);p[1]=blend(max(l,-h),min(b,h),v);return p},24,5)}
 paint('#eee1cc');dot(30,2,-112.5,.83,.86,.45)
 });return}
 paint(fear?'#22242a':flesh)
 g.parametric((u,v)=>{let a=bare?2*PI*u:2.1*(u-.5),y=-135+(bare?262:110)*v,c=cos(a),x=row(y,1)*sin(a);return [x,y,c>0?-front(x,y):-blend(row(y,2),row(y,3),.5+.5*c)]},128,108)
 both(()=>{
 paint(fear?'#060607':'#562d26');let p=pt(10,-54,1);dot(...p,4,1.6,1.6)
 paint(bare?'#815042':'#0d0d11');dot(32,-8,-97,21,10,8)
 if(!fear)for(let j of [-1,1]){paint(bare?j>0?'#ad7057':'#b77861':'#211b1b');g.parametric((u,v)=>{let t=u*2-1,h=max(0,1-t*t)**.69,x=32+t*(15+v*5),y=-8+1.6*t+j*h*((j>0?5:4)+7*v);return [x,y,-blend(109+5*-t-3*t*t+2*h,front(x,y),v)+-1.8*sin(PI*v)]},28,7)}
 if(bare){paint('#55372a');g.parametric((u,v)=>{let x=10+50*u,y=5+6*sin(u*2.53)+u*3+v*(9-6*u)*max(0,sin(PI*u))**.32;return pt(x,y,1.6)},32,5)
 paint(flesh);dot(85,-17,-2,12,28,16);paint('#914e3c');dot(93,-15,-5,5,18,10);paint('#c88a6e');strand([[88,-37,-6],[96,-17,-14],[95,4,-9],[89,8,2]],3)}
 })
 for(let j of [-1,1,0]){paint(fear?'#101015':j===1?'#905046':j?'#a76056':'#452220');g.parametric((u,v)=>{let t=2*u-1,w=1-t*t,x=t*30,y=-80+(jason?4*t*t*t: -2.5*t*t)+1.4*ga((abs(t)-.3)/.26)+w*(j?v*j*(j===1?4.3:7):v*1.7-.85);return pt(x,y,.6+w*(j?3.5*sin(2.45-v*2.4):4))},48,7)}
 if(bare){
 paint('#231a18');function hair(a,v){let y=(jason?-64+6*sin(a*11)-16*ga((a+.14)/.12):-51)+max(0,cos(a))**.67*(121+4*sin(4*a)-6*ga((a+.32)/.26)),t=blend(Math.asin(max(-1,y/144)),PI/2,v),r=max(0,cos(t))**.65;return [(101+2*sin(a*6))*r*sin(a),145*sin(t)+11*sin(v*PI)*cos(a)-7*sin(a)*cos(t),-(122+10*max(0,cos(a)))*r*cos(a)+3]}
 g.parametric((u,v)=>hair(PI*(2*u-1),v),100,32)
 for(let i=0;i<124;i++){let a=PI*(2*i/124-1),s=a<.32?-1:1;paint(['#291d18','#352620','#211817','#402e23'][i%4],.44);let path=[];for(let j=0;j<=15;j++){let v=j/15;path.push(hair(a+(jason?.22*sin(i*5):-.38+.07*sin(i*.31))*sin(v*PI),v))}strand(path,path.map((_,j)=>.28+2.35*sin(j*PI/15)**.6))}
 if(jason){paint('#854c39');both(()=>{for(let j=0;j<2;j++)strand([pt(18,-56-j,1),pt(28,-66-j,1),pt(34,-84-j,.7)],.58);strand([pt(20,-15,.8),pt(36,-19,.6),pt(49,-13,.8)],.75)});paint('#25222a')}else paint(flesh);form([[-226,70,70,14],[-106,68,69,12],[-63,67,65,13]]);return}
 paint(metal,fear?.32:.5);dot(0,8,12,90,125,106);dot(0,-61,10,83,79,82);form([[-211,heavy?100:74,85,12],[-127,80,80,11],[-46,83,86,10]])
 // Pointed bridge and cheek opening cut directly into the shell's lower edge.
 function hood(a,v){let c=cos(a),b=abs(a),low=-127+cl((1-b)*5)*70-12*ga(a/.16),y=blend(low,133,v),x=(row(y-6,1)+6*cl((133-y)/18))*sin(a),z=front(x*.923,y-6)+8+8*ga((abs(x)-28)/26,(y-13)/12)-15*ga((abs(x)-33)/19,(y+7)/10)+max(0,1-abs(x)/18)*cl((22-y)/70)*14;return [x,y,c>0?-z:blend(-row(y-6,2)+13,-z,1+c)]}
 g.parametric((u,v)=>hood((u*2-1)*PI,v),144,72)
 both(()=>{paint(metal,.46);g.hull([[53,95,-62],[87,43,-24],[79,70,45],[heavy?81:89,heavy?184:174,3],[58,106,23]])
 strand([[6,6,-128],[23,17,-129],[53,26,-110],[71,56,-80]],[2,5,4,.5]);paint('#09090e');dot(33,-8,-100,22,11,8)
 if(fear){paint('#303138',.29);for(let i=0;i<6;i++){let y=21+i*8;strand([[0,y,-118+i*1.3],[22,y+5,-123+i*2],[52,y+7,-103+i*2]],[1,3,1]);strand([pt(22+i*5,-53,4),pt(27+i*5,-72,5),pt(26+i*4,-101,3)],2.4)}}})
 if(fear){paint('#09090c');dot(0,-82,-121,38,14,6);paint('#ab977a');for(let i=-4;i<=4;i++)for(let s of [-1,1])g.cylinder([7*i,-82+s*10,-126+i*i*.13],[7*i,-82+s,-128+i*i*.13],3.6,2.4,8)}
}
