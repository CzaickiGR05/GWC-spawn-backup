// Steven. Local millimetres, positive depth towards the lens.
const {sin:S,cos:C,abs:A,PI,exp,sqrt}=Math, tau=2*PI, sides=[-1,1]
const seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i)), sat=x=>Math.min(1,Math.max(0,x)), G=x=>exp(-x*x), mix=(a,b,t)=>a+(b-a)*t
function spline(rows,t){let h=sat(t)*(rows.length-1),i=Math.min(Math.floor(h),rows.length-2),v=h-i,b=rows[i+1];return rows[i].map((x,k)=>x+(b[k]-x)*v*v*(3-2*v)+.5*v*(1-v)*((b[k]-(rows[i-1]||rows[i])[k])*(1-v)-((rows[i+2]||b)[k]-x)*v))}
// height, width, front, rear. The mouth bed sweeps back under the moving jaw.
const skull=[[-63,12,48,-11],[-54,37,66,-28],[-39,55,76,-46],[-27,60,82,-55],[-15,62,89,-64],[-5,63,91,-70],[7,65,88,-77],[19,68,85,-84],[31,70,83,-91],[43,70,81,-97],[55,69,85,-101],[67,70,86,-103],[80,71,84,-103],[100,71,80,-100],[120,65,70,-93],[140,49,50,-73],[152,24,19,-46],[155,0,-15,-15]]
function relief(x,y){let a=A(x),b=(a-31)/16, m=a-20+.72*(y-10), w=8+4*G((y-15)/8)+3*G((y-53)/14)
 return 5*G((a-44)/22)*G((y-24)/16) -4.7*G(b)*G((y-45)/11)+4.7*G((a-28)/23)*G((y-62)/8)
  -3.7*G((a-49)/10)*G((y+7)/17)+2.8*G((m-6)/7)*G((y-2)/15)-2*G(m/3.1)*G((y-1)/14)
  +G((x+1.2*G((y-28)/12))/w)*(19*G((y-21)/20)+4*G((y-44)/18)+12*G((y-14)/9))
  +16*G((a-15)/7)*G((y-12)/6)+5*G((a-7)/5)*G((y-11)/6)
  +1.4*G((a-5)/2.8)*G((y-2)/6)-1.5*G((a-6)/2)*G((y-62)/9)
  +2*G((a-20)/18)*G((y+6)/11)-4*G(x/29)*G((y+21)/8)}
function skinZ(x,y){let i=1;while(i<skull.length-1&&skull[i][0]<y)i++;let r=skull[i-1],s=skull[i],t=sat((y-r[0])/(s[0]-r[0])),w=mix(r[1],s[1],t),d=mix(r[2],s[2],t),h=mix(r[3],s[3],t),c=sqrt(sat(1-(x/w)**2));return d-(d-h)*.5*(1-c)**1.24+relief(x,y)*sat(c*3)}
export function face(g,id){
 g.save().scale(.001,.001,-.001).smooth().metalness(0)
 const mat=(color,r=.58,h=false)=>g.surface(h?'hide':null,.086).color(color).roughness(r).smooth(), skin=(c='#b67450')=>mat(c,.64,true), patch=(fn,n,m)=>g.parametric(fn,n,m), tube=(p,r,n=7)=>g.tube(p,r,n), line=(p,r,n=16)=>{let path=seq(n,t=>spline(p,t));tube(path.map(a=>a.slice(0,3)),path.map(a=>a[3]*r))}
 if(id===20){
 skin();let rows=seq(106,t=>spline(skull,t));
 for(let back of [false,true])patch((u,v)=>{let [y,w,d,h]=rows[Math.round(v*106)],a=PI*(u-.5),x=w*S(a),c=C(a);return [x,y,back?(d+h)*.5-(d-h)*.5*c:d-(d-h)*.5*(1-c)**1.24+relief(x,y)*sat(c*3)]},back?28:124,106)
 for(let s of sides){
 // Ear shell, helix, concha
 skin('#a05a41');patch((u,v)=>{let a=tau*u,r=v*(1+.15*S(a)),x=r*C(a);return [s*(69+11*x+4*G((v-.79)/.17)),19+25*r*S(a),-9-14*x+4*G((v-.8)/.18)]},30,10)
 skin();line([[s*71,1,-6,1],[s*80,15,-17,2],[s*83,35,-17,2.6],[s*77,42,-10,2],[s*70,36,-1,1]],1)
 // underside of each nostril with a recessed umber core
 for(let j=0;j<2;j++){mat(j?'#30171a':'#713729',.8);patch((u,v)=>{let x=12+v*C(tau*u)*(5-j),y=8.15+.14*(x-12)+v*S(tau*u)*(1.95-.6*j);return [s*x,y,skinZ(s*x,y)+.65+.23*j]},24,5)}
 // orbital folds and lid shelf
 const arc=(c,path)=>{mat(c,.71);let points=seq(26,t=>spline(path,t));tube(points.map(([x,y,r])=>[s*x,y,skinZ(s*x,y)+.34]),points.map(p=>p[2]))}
 arc('#884932',[[13,46,.1],[19,52,.65],[29,55,.75],[39,54,.8],[48,48,.12]])
 arc('#bd7956',[[15,44,.1],[25,39,2],[34,38,2],[42,40,1.6],[48,45,.2]])
 arc('#98543c',[[17,39,.05],[26,34,.53],[38,34,.53],[46,39,.08]])
 arc('#97533b',[[21,10,.1],[27,1,.38],[35,-11,.38],[38,-23,.1]])
 arc('#854732',[[4,56,.08],[6,62,.56],[6,70,.08]])
 }
 }
 if(id===21){skin();let jaw=[[-71,0,56,56],[-69,17,76,33],[-64,29,83,14],[-54,39,85,-4],[-45,45,84,-15],[-36,44,86,1],[-30,40,87,9],[-24,37,84,31],[-19,29,78,42],[-16,0,65,65]]
 patch((u,v)=>{let [y,w,d,h]=spline(jaw,v),a=tau*u,c=C(a);return [w*S(a),y+6*(1-c)*G((y+48)/16),d-(d-h)*.5*(1-c)**1.26/1.198]},64,35)
 }
 if(id===20||id===21){
 const low=id===21, bed=x=>94-18*(x/34)**2, curve=x=>-19-.6*(x/33)**2+1.6*S(x/17)
 if(!low){mat('#351018',.8);patch((u,v)=>{let x=(u*2-1)*34,k=sqrt(sat(1-(x/34)**2));return [x,curve(x)+(11-27*v)*k,bed(x)-2-11*v*v]},48,9)}
 // Small rotations and deliberately uneven enamel and spacing.
 for(let s of sides){let off=low?.29:.57
 for(let i=0;i<(low?5:4);i++){
 let w=(low?[5.5,5.9,6,5.3,4.9]:[8.9,7,6.5,5.8])[i],x=s*(off+w*.5),j=S(i*9+s*5),y=curve(x)+(low?-4:4)+j*.89,ht=(low?4.55:4.9)-i*.42
 mat(i>2?'#b69b7e':i===2?'#d2b99b':s===1?'#d8bb99':'#e4c89f',.31)
 patch((u,v)=>{let a=u*tau,b=v*2-1,q=(1-b**6)**.27,dx=w*.492*Math.sign(S(a))*A(S(a))**.52*q+.62*b*j,X=x+dx;return [X,y+b*ht+.16*dx*j,bed(X)+Math.sign(C(a))*A(C(a))**.51*q*2.35+(low?-.7:.8)+.4*j]},18,10)
 off+=w+.12}
 }
 // Rounded perioral tissue meets vermilion and wraps in to the gums.
 skin();patch((u,v)=>{let x=36*(u*2-1),k=sat(1-(x/36)**2)**.6,y=curve(x)+(low?-1:1)*(10+15*v)*k;return [x,y,bed(x)-4+5*k-13*v*v]},52,9)
 // Sculpt both lip rolls from commissure to commissure.
 mat(low?'#a65142':'#883d34',.44);patch((u,v)=>{let t=u*2-1,x=34*t,k=(sat(1-t*t))**.62,a=tau*v,c=C(a),p=G((A(x)-7)/5);return [x,curve(x)+(low?-1:1)*k*((low?11.4:10.7)+(low?4.85:3.7)*S(a)+p*.83),bed(x)+k*((low?-.3:1.1)+5.1*c)]},68,18)
 }
 if(id===22)for(let s of sides){
 const z=(x,y)=>skinZ(s*x,y)+1.35+5.1*G((x-31)/11)*G((y-45)/11),lid=(t,v)=>{let x=31+t*14.6,k=(sat(1-t*t))**.82,y=45+t*.86+(v*11.4-5.2)*k;return [s*x,y,z(x,y)]}
 mat('#b6a497',.27);patch((u,v)=>lid(2*u-1,v),40,9)
 for(let i of [0,1]){mat(i?'#351b1a':'#944735');tube(seq(32,u=>lid(2*u-1,i)),seq(32,u=>(i?1.08:.71)*(.14+S(u*PI)**.47)))}
 for(let [r,c,d] of [[5.9,'#231315',.29],[5.2,'#503121',.42],[3.25,'#120d0d',.67],[1.14,'#fff4de',.93]]){mat(c,.19);patch((u,v)=>{let x=30.3+r*v*C(tau*u)+(r<2?s*1.6:0),y=45.4+r*v*S(tau*u)+(r<2?2:0);return [s*x,y,z(x,y)+d]},26,7)}
 }
 if(id===23||id===24){let s=id===23?-1:1
 for(let i=-1;i<18;i++){mat(i<0?'#38201c':i%3?'#241719':'#443029',.64);let f=i<0?0:S(i*21)*3.1
 patch((u,v)=>{let t=i<0?u:(i%7)*.09+.46*u,x=9+46*t+v*.6,y=60+5*S(t*3.5)-1.8*t+(f+(v-.5)*(i<0?8.6:1.15)+1.1*S(5*u+i))*(1-.88*t**3);return [s*x,y,skinZ(s*x,y)+2.1+(i<0?0:.7)+.41*S(PI*v)]},22,4)}
 }
 if(id===25||id===26)hair(g,id,mat,patch)
 g.restore()
}
function hair(g,id,mat,patch){
 let seed=631,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const palette=['#181415','#1f1919','#211a1b','#181619','#292021','#151316']
 // Swept lancet cross sections with fluted longitudinal ridges, broken tips.
 function lock(path,angle,i,fine=3){let a=C(angle),b=S(angle),n=3*(path.length-1),p=seq(n,v=>spline(path,v));
 function pt(j,t,r){let [x,y,z,w]=p[j],h=w*(.46+.07*C(6*t+.72*j/n)+.033*S(11*t))*C(t)+r,l=w*S(t);return [x+a*l+b*h,y,z-b*l+a*h]}
 mat(palette[i%6],.49);patch((u,v)=>pt(Math.round(v*n),u*tau,0),16,n)
 for(let k=0;k<fine;k++){let phase=1.9*rnd()-.95;mat(k===0?'#322729':palette[(i+3)%6],.38);patch((u,v)=>pt(Math.round(v*n),phase+.1*S(v*5+i)+.084*(u-.5),.43),2,n)}
 }
 if(id===25){
 mat('#141215');patch((u,v)=>{let a=u*tau,m=107-9*C(a),t=v*(PI*.318+.76*(1-C(a))),q=S(t)*(1+.022*C(17*a+t*4));return [88*q*S(a),75+m*C(t),-7+105*C(a)*q]},72,30)
 // dense wavy undercut extending behind ears
 patch((u,v)=>{let a=1.03+u*(tau-2.06),r=1+.055*S(14*a+8*v)+.059*S(11*v+4*a);return [91*r*S(a),112-191*v+12*S(a*13)*v,-15+100*r*C(a)-21*v]},68,30)
 for(let i=0;i<32;i++){let a=.84+(tau-1.68)*i/31,phase=rnd()*tau,end=-84-rnd()*18+58*G((A(a-PI)-2.3)/.37)
 lock(seq(8,(t,j)=>{let y=mix(147,end,t),l=a+.065*S(phase+9*t)+.09*(t-.5),r=(.68+.36*S(t*2.37)+.07*S(13*t+phase));return [100*r*S(l),y,-14+112*r*C(l)-18*t,(j===8?.12:j===0?.4:15+5*S(phase+6*t))]}),a,i)}
 for(let s of sides)for(let i=0;i<10;i++){let a=s*(.77+i*.14),p=rnd()*tau
 lock(seq(7,(t,j)=>{let l=a+.09*S(t*7+p),q=.64+.48*S(t*2)+.05*S(13*t+p);return [94*q*S(l),139-t*(128+54*rnd()*.1+i*6+9*S(p)),-8+103*q*C(l)-12*t,j===7?.1:j===0?.35:12+5*S(8*t+p)]}),a,i+1)}
 }
 // Flyaway waves following the back silhouette
 if(id===25)for(let i=0;i<28;i++){let a=.99+i*.158,p=i*1.79
 lock(seq(8,(t,j)=>{let l=a+.08*S(8*t+p),r=.64+.52*S(2.2*t)+.055*S(16*t+p);return [101*r*S(l),142-t*(219+21*S(p)),-12+114*r*C(l)-17*t,j===0||j===8?.08:4+2*S(t*9+p)]}),a,i,1)}
 // Crown broken into uneven sections sweeping forward, part just left of centre.
 for(let i=0;i<21;i++){let u=i/20,t=2*u-1,x=75*t,p=rnd(),end=85-26*t**4+10*p-23*G((x-6)/8)-13*G((x+41)/10),d=96-35*t*t
 if((id===26)!==(i%2===1))continue
 lock([[-15+x*.3,169-14*t*t,-42,9],[-15+x*.57,184-23*t*t,9,14],[-8+x*.84,164-27*t*t,62-19*t*t,16],[x+8*S(i),133-19*t*t,d-6,12],[x+7*p,end+17,d+3,8],[x-10+7*S(i),end,d-12,.14]],.58*t,i,4)
 }
}
// TEMP
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={hide:'cdn/texture-leather.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['hide'],normalScale:.3})
export function mesh(m,l,o){build(m,g=>{for(let i=20;i<27;i++){g.save();if(i===21)g.translate(0,-.011*o.steveFace,0);face(g,i);g.restore()}})}
