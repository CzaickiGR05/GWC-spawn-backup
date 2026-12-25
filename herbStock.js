import {interiorPBR} from './materialPool'
import {build,material} from 'lib/mesh'
import {textures,inks} from './herbPrint'
export {attributes} from 'lib/mesh'
export {textures}
export const schema='u8',local=true,bounds=6
export const surfaces={hwood:interiorPBR.walnut,hcloth:interiorPBR.fabric}
export const shader=material(surfaces,textures,0)
export function mesh(m,lod,t){build(m,g=>{
 const k=t.herbStock,near=lod<3,mid=lod<5,pi=Math.PI,N=near?12:7,ink='#19171a',gold='#d4a752',milk='#fff6db',wood='#754938',rim='#a17046',stone=['#3c3343','#dcbea6','#699f85','#8a638f','#d26837','#c1d7df'],tau=pi*2
 let seed=51
 function R(){return (seed=seed*16807%2147483647)/2147483647}
 function at(x,y,z,a,f){g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()}
 function paint(c){g.color(c).metalness(c===gold?.7:0).roughness(c===gold?.21:.49)}
 function b(x,y,z,w,h,d,c,r=0){paint(c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],near?r:0)}
 function disk(y,r,h,c,s=r,n=N){paint(c);g.cylinder([0,y,0],[0,y+h,0],r,s,n)}
 function print(i,x,y,z,w,h){g.save();g.texture('herbal',i).color('#fff');g.quad([x-w/2,y,z,0,1],[x+w/2,y,z,1,1],[x+w/2,y+h,z,1,0],[x-w/2,y+h,z,0,0]);g.restore()}
 function tag(x,y,z){b(x,y,z,.074,.052,.005,'#5dd277');if(near)b(x,y+.028,z+.003,.042,.004,.001,ink)}
 function book(i,x,y,z,w,h,d){b(x,y,z,w,h,d,inks[i]);print(i,x,y,z+d/2+.001,w,h)}
 if(k<2){g.surface('hwood',.82);b(0,0,-.22,2.31,2.42,.04,'#291b16');b(0,0,0,2.35,.12,.48,wood,.009);b(0,2.395,0,2.35,.065,.48,wood,.01)
 for(let x of [-1.126,0,1.126]){b(x,.12,0,.054,2.275,.44,wood);b(x,.12,.219,.076,2.275,.027,rim,.005)}
 for(let j=0;j<6;j++){let y=.12+.38*j;if(j)b(0,y-.04,0,2.25,.04,.45,wood,.006);g.save();g.surface(null)
 for(let s of [-1,1]){let start=.563*s-.519
 if(!mid){b(.563*s,y,0,1.04,.26,.3,k?'#70523c':'#574239');continue}
 if(!k){let x=0;while(x<.991){let w=Math.min(1.038-x,.049+R()*.104),h=.158+R()*.158,d=.193+R()*.114,i=Math.floor(R()*12);if(w>.02)book(i,start+x+w/2,y,R()*.045,w-.005,h,d);x+=w}}
 else {let v=j===2,n=v?9:5;for(let u=0;u<n;u++)at(start+(u+.5)*1.038/n,y,.053+R()*.037,R()*.34-.17,()=>{
 let r=v?.041:.087,h=(.21+R()*.081)*(v?.66:1),l=r*(v?.64:.9),c=['#514935','#92704a','#6a4540','#52433c','#927c55','#474639'][Math.floor(R()*6)],n=near?9:6
 g.color(c).roughness(.118).metalness(.21);g.lathe([[r,0],[r,h*.81],[l,h]],n);g.color(gold).metalness(.65).roughness(.25);g.lathe([[l,h],[l,h+.021],[0,h+.021]],n)
 print(12+(u+j*5+(s+1)*3)%12,0,h*.27,r+.001,r*1.32,r*.89)
 if(near&&!v){g.color('#dfd7b9').roughness(.12);g.quad([-.061,h*.09,.065],[-.056,h*.09,.067],[-.056,h*.74,.067],[-.061,h*.74,.065])}
 })}}
 g.restore()}return}
 function basket(r,c){g.save();g.texture('herbal',24).color('#fff');g.lathe([[r*.73,0],[r,.91*r],[r*.89,r],[r*.82,.7*r],[0,.7*r]],N);g.restore();if(!mid)return
 paint(rim);if(near)g.torus([0,.95*r,0],[0,1,0],r*.94,.053*r,16,4)
 for(let j=0;j<(near?13:6);j++)at(0,r*(j<10?.79:1),0,j*2.4,()=>{g.translate(0,0,(j<10?.66:.34)*r);g.rotate(R(),0,R());g.color(c||stone[j%6]).roughness(.21);g.sphere([0,0,0],r*(.18+R()*.108),5)})
 tag(0,r*.92,r*.91)}
 if(k===4){g.surface('hwood',1);b(0,0,0,3.87,.99,.86,wood,.013);b(0,.98,0,4,.07,1,rim,.015);b(0,.02,0,3.94,.12,.94,wood,.009)
 for(let i=-2;i<=2;i++){b(i*.76,.17,.432,.694,.76,.021,rim,.009);b(i*.76,.2,.445,.628,.7,.016,wood,.009)}g.surface(null)
 at(-1.42,1.05,0,0,()=>{disk(0,.147,.036,ink,.125);disk(.035,.11,.088,ink,.024);disk(.112,.021,.34,gold);for(let y of [.123,.139,.271,.46])disk(y,.041,.015,gold);disk(.475,.031,.025,ink,.013)
 const rows=[[.168,.251],[.217,.304],[.174,.383],[.033,.465]]
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
 function p(u,v){let [r,y]=rows[j+v],a=(i+u)*pi/4;return [Math.sin(a)*r,y,Math.cos(a)*r,u,1-v]}
 g.save();g.texture('herbal',28+j+((i%4===0)?1:0)).color('#fff').emissive(j===2?'#ffe58b':'#39d0cb',j===2?.79:.23);g.quad(p(0,0),p(1,0),p(1,1),p(0,1));g.restore()
 if(near){paint(ink);let a=p(0,0).slice(0,3);for(let d of [p(1,0),p(0,1)])g.cylinder(a,d.slice(0,3),.005,.005,5)}}})
 at(.45,1.05,-.15,0,()=>{b(0,0,0,.48,.105,.44,ink,.012);b(0,.105,0,.09,.22,.1,'#383636');g.translate(0,.323,0);g.rotate(-.16,0,0);b(0,-.145,0,.49,.29,.046,ink,.009);b(0,-.025,.024,.031,.018,.005,'#766e62')})
 at(-.26,1.05,.28,0,()=>{disk(0,.077,.015,ink);disk(.015,.067,.042,gold,.048);disk(.057,.009,.02,ink);disk(.077,.017,.006,gold)})
 for(let x of [-.88,1.56])at(x,1.05,.2,-.13,()=>{b(0,0,0,.25,.018,.16,ink);g.rotate(-.21,0,0);b(0,0,0,.234,.31,.015,gold);print(27,0,.012,.01,.21,.287)})
 for(let i=0;i<9;i++)book(i,-.7+i*.114,1.05,.34,.104,.118,.056)
 for(let x of [-1.78,1,1.3])at(x,1.05,-.14,0,()=>basket(.147));return}
 // Rounded top, pinched folds growing towards a scalloped hem.
 const sage=k===3,H=.89,C=sage?'#c3ba84':'#ca7431',L=near?120:48
 g.save();g.surface('hcloth',.42);disk(H-.055,1,.055,C,1,48)
 for(let i=0;i<L;i++)for(let j=0;j<3;j++){
 function p(u,v){let a=tau*(i+u)/L,f=[0,.09,.48,1][j+v],r=1+.012*Math.sin(f*pi)+f*(.043*Math.sin(19*a)+.052*Math.cos(8*a)-.052);return [Math.sin(a)*r,H-f*(.684+.143*Math.cos(4*a)+.037*Math.sin(11*a)),Math.cos(a)*r,u,1-f]}
 g.save();if(sage)g.texture('herbal',25).color('#fff');g.quad(p(0,0),p(1,0),p(1,1),p(0,1));g.restore()}
 g.restore();disk(0,.56,H-.05,ink,.56,22)
 if(!mid)return
 if(!sage){for(let i=0;i<11;i++)at(0,0,0,i*.57,()=>{g.translate(0,0,1.145);basket(.191,stone[i%6]);if(near&&i%2){let path=[];for(let j=0;j<=10;j++)path.push([.183*Math.cos(pi*j/10),.169+.23*Math.sin(pi*j/10),0]);paint(rim);g.tube(path,.01,5)}})
 disk(H,.29,.056,ink,.29,20);b(0,H+.056,0,.34,.74,.34,ink)
 for(let j=0;j<5;j++)b(0,H+.056+.18*j,0,.52,.026,.52,ink,.005)
 for(let i=0;i<4;i++)at(0,H+.082,0,i*pi/2,()=>{for(let j=0;j<4;j++)for(let x of [-.104,0,.104])at(x,.18*j,.217,0,()=>{disk(0,.04,.105,j%2?milk:'#5b3d32',.04,7);disk(.105,.041,.018,ink,.041,7);print(12+j,0,.02,.041,.056,.068)})})
 for(let i=0;i<5;i++)at(0,H,0,i*1.257+.36,()=>{g.translate(0,0,.666);let h=.48+(i%3)*.092;b(0,0,0,.379,.227,.285,'#48383a',.009)
 for(let j=0;j<3;j++)for(let z of [-.067,.067])at((j-1)*.117,.227,z,z<0?pi:0,()=>{disk(0,.051,h-.227,milk);disk(h-.227,.049,.005,'#dfd3bc');print(26,0,h-.333,.052,.075,.082)})
 tag(0,.168,.145)})
 for(let i=0;i<15;i++)at(0,H,0,i*tau/15,()=>{g.translate(0,0,.92);disk(0,.046,.028,ink);disk(.028,.038,.079,stone[i%6],.031,6);disk(.107,.031,.053,stone[i%6],0,6)})
 }else{
 disk(H,.31,.17,wood,.31,24)
 for(let i=0;i<9;i++)at(0,H,0,i*tau/9,()=>{g.translate(0,0,.842);basket(.131,stone[i%6])})
 for(let i=-1;i<=1;i++)at(i*.46,H+(i===0?.17:0),-.08,i*.55,()=>{let h=i===0?.79:.59;disk(0,.139,.045,ink);disk(.045,.017,h,gold);paint(ink);g.cylinder([-.19,h,0],[.19,h,0],.029,.029,9)
 for(let j=0;j<6;j++){let x=-.155+.062*j,y=h-.247-R()*.2;paint(j%2?gold:'#cec7b9');g.tube([[x-.017,h-.012,-.026],[x,y,0],[x+.017,h-.012,.026]],.004,4);g.color(stone[j]);g.sphere([x,y,0],[.024,.043,.019],7)}})
 for(let s of [-1,1])at(0,H,s*.486,s<0?pi:0,()=>{for(let j=-1;j<=1;j++)at(j*.29,0,0,0,()=>{disk(0,.098,.056,wood);paint(milk);g.cylinder([0,.179,-.04],[0,.188,0],.145,.145,24);paint(gold);g.torus([0,.188,.001],[0,-.22,1],.12,.006,22,5);print(26,0,.142,.025,.079,.089)})})
 }
})}
