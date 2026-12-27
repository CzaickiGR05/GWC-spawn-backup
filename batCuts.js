import {portrait} from './batPortrait'
// Per-era tailoring. Joint sockets use the Saga armature's local meters.
export function cut(g,n,k,{form,ball,box,plate,both,line,skin}){
const {sin,cos,PI,abs}=Math,prime=n===1,old=n===2,gold=n===3,bw=n===4,west=n===5,keat=n===6,pan=n===7,ice=n===8,toon=n===9,dk=n===10,ink=toon||prime||gold,retro=bw||west||gold,film=pan||ice||keat
let mask=['','#142132','#274458','#0b0920','#252525','#20203e','#21232b','#1e1f29','#465876','#0b1122','#1d2026'][n],body=['','#818e94','#53515d','#bcbac2','#aaa','#89869c','#242733','#30303d','#929fba','#676875','#282b31'][n],belt=['','#191a22','#997041','#ffdf35','#eee','#f9bf25','#939ba5','#262435','#c4d6ef','#ffb815','#ae8852'][n],glove=gold?'#843c9c':mask,w=old?1.21:toon?1.25:retro?.93:1,bulk=old?1.21:retro?.9:toon?.96:1
function coat(c=body,m=film?null:'cloth'){skin(c,ink?null:m);g.roughness(ink?.83:ice?.23:pan?.26:keat?.52:west&&c===mask?.31:dk?.52:.72).metalness(ice?.57:pan?.21:.04)}
function metal(c){skin(c,null);g.metalness(ink?.05:.58).roughness(.32)}
function bat(y,z,r,h,col){g.save();g.translate(0,y,z);g.scale(r,h,1);metal(col);if(gold){both(()=>plate([[0,.31],[.25,.83],[.38,.96],[.51,.84],[1,-.88],[.75,-.32],[.59,-.21],[.45,-.32],[.33,-.65],[.24,-.35],[.13,-.36],[0,-.77]],0,.008));g.restore();return}both(()=>plate([[0,.55],[.085,.95],[.13,.48],[.29,.49],[.51,.89],[.79,.52],[1,-.12],[.81,.01],[.66,-.05],[.59,-.4],[.46,-.26],[.29,-.32],[.14,-.56],[0,-1]],0,.008));g.restore()}
if(k===1){
 coat();g.save();g.scale(1,1,old?1.15:1);form([[-.086,.11,.084],[0,.16,.104],[.13,old?.179:.144,.101],[.26,toon?.184:.171*w,.119],[.4,.23*w,.145],[.487,.232*w,.12],[.55,.1,.09]])
 if(!retro&&!toon)both(()=>{if(dk||keat){coat(dk?'#42444a':'#292b32','hide');plate([[.004,.326],[.116,.315],[.194,.37],[.17,.474],[.007,.486]],-.133,.046)}else ball(.094*w,.409,-.083,.122*w,.091,.076)
 for(let i=0;i<3;i++){let y=.156+i*.058;if(keat||dk)plate([[.006,y-.031],[.094,y-.008],[.102,y+.043],[.005,y+.022]],-.109-i*.008,.028);else ball(.045,y,-.094-i*.008,.055,.043,.034);if(pan||ice||prime||old)g.tube([[.078,y-.033,-.11],[.122,y,-.084],[.151,y+.044,-.049]],prime?.004:.017,10)}
 if(ice||pan){
 // Panther and ice suit: one continuous rubber finish, molded ribs and chest details.
 coat(ice?'#acbcd4':'#363747',null)
 g.tube([[.012,.354,-.134],[.058,.327,-.127],[.121,.325,-.117],[.171,.344,-.095],[.207,.384,-.053]],[.006,.011,.012,.009,.002],14)
 for(let j=0;j<3;j++){let y=.138+j*.055;g.tube([[.014,y,-.13-j*.008],[.061,y+.008,-.129-j*.008],[.103,y+.029,-.107],[.133,y+.069,-.082]],[.002,.006,.009,.002],12)}
 g.save();g.translate(.137,.386,-.151);g.rotate(-.2,-.24,0);coat(ice?'#8e9eb8':'#272735',null);ball(0,0,0,.014,.013,.005);g.torus([0,0,-.002],[0,0,1],.012,.0017,24);coat(ice?'#b2c4dd':'#393948',null);ball(0,0,-.005,.006,.006,.005);g.restore()
 }
 if(prime||dk){coat(mask,'hide');g.tube([[.001,.306,-.141],[.098,.304,-.127],[.189,.341,-.095],[.209,.426,-.063]],.004,9)} })
 if(retro&&!gold)for(let i=0;i<3;i++)g.torus([0,.125+i*.017,0],[0,1,0],.129,.006,26)
 let z=retro||toon?-.146:-.165,y=film?.465:.416
 if(old||film||west){let r=west?.08:old?.12:.106;metal(ice?'#d6e4ff':'#ffbf24');ball(0,y,z,r,.062,.018);if(pan||ice){coat(mask);ball(0,y,z-.006,r*.91,.052,.014)}bat(y,z-.022,r*.9,.046,ice?'#d2e3f8':pan?'#937445':'#090911')}
 else{if(prime)bat(y,z-.004,.17,.068,'#ffcd64');bat(y,z-.011,prime?.158:dk?.178:toon?.126:.114,prime?.056:dk?.038:.047,'#080912')}
 g.restore();coat(mask,film?'hide':'cloth');form([[.473,.255*w,.108],[.506,.231*w,.126],[.553,.123,.117],[.59,keat?.115:.085,.096],[.682,.084,.088]])
 // Only the silhouettes with fabric crossing the deltoid get a visible shoulder panel.
 const drape=({2:[.412,.128,.114,.011],3:[.305,.085,.089,.002],4:[.312,.137,.15,.008],6:[.347,.116,.079,.004],9:[.386,.135,.104,0]})[n]
 if(drape){let [span,reach,drop,fold]=drape;coat(mask,keat?'hide':'cloth');both(()=>{
 const panel=(u,v)=>{let x=.025+u*(span-.025),z=-reach*(1-u**5)+v*(.139+reach*(1-u**5)),r=abs(v-.52)*2,d=sin(PI*u),y=.581-.027*u-.019*u**3-drop*u**10-.069*r**2+.018*d+fold*sin(14*v+u*2)*d;
 return [x,y,z-.013*(1-u)]}
 g.parametric(panel,44,20);g.tube(Array.from({length:37},(_,j)=>panel(j/36,0)),toon?.002:.005,9)
 })}
 if(bw||old||west){both(()=>g.tube([[0,.523,-.124],[.108,.528,-.108],[.178*w,.514,-.057],[.212*w,.506,.048]],bw?.018:west?.009:.013,12));if(bw)ball(0,.52,-.123,.028,.025,.023)}
 if(dk)for(let i=0;i<4;i++)g.torus([0,.56+i*.024,0],[0,1,0],.094,.01,24)
 if(prime||dk||toon||gold){both(()=>{
 coat(toon?'#292937':gold?'#696477':dk?'#161820':'#293645',null)
 for(let i=0;i<(toon||gold?1:3);i++){let y=.32-i*.064;g.tube([[.011,y,-.137+i*.005],[.075,y+.006,-.128+i*.006],[.142-i*.012,y+.025,-.097],[.19-i*.019,y+.07,-.061]],[.001,.003,.004,.001],9)}
 if(dk){for(let i=0;i<4;i++){coat(i%2?'#3a3c40':'#323438','hide');let y=.29-i*.044;plate([[.092,y-.035],[.155-i*.006,y+.012],[.148-i*.006,y-.034],[.103,y-.071]],-.086,.032)}}
 })}
 coat(mask,film?'hide':'cloth');if(retro||toon||old)form([[-.115,.065,.072],[-.031,.153,.114],[.055,.161,.117]])
 let B=old?.205:.165;metal(belt);if(old)coat(belt,'hide');form([[.018,B,.13],[.106,B,.13]])
 for(let i=-8;i<=8;i++){g.save();g.rotate(0,i*.34,0);g.translate(0,.062,-.132*(1+.15*abs(sin(i*.34))));if(keat||dk||gold){line([0,-.036,0],[0,.037,0],gold?.007:.013);if(dk)g.torus([0,.019,0],[0,1,0],.014,.003,10)}else{box(0,0,0,.023,old?.056:.045,.016);if(old||toon||west){box(0,.019,-.016,.024,.023,.007);ball(0,.007,-.025,.005,.005,.004)}}g.restore()}
 if(prime||toon){both(()=>{metal(prime?'#ffbd43':'#c27111');for(let i=0;i<3;i++){let x=.051+i*.044;box(x,.062,-.155+i*.01,.004,.041,.006);if(toon)ball(x+.019,.068,-.159+i*.01,.006,.006,.005)}})}
 if(old||west||toon||bw||dk||keat||ice||pan){both(()=>{for(let i=0;i<3;i++){let x=.069+i*.046,z=-.147+i*.017;g.save();g.translate(x,.063,z);g.rotate(0,-.29-i*.2,0);if(keat||dk){metal(keat?'#545768':'#826443');line([0,-.034,0],[0,.034,0],.014);for(let y of [-.027,.024])g.torus([0,y,0],[0,1,0],.014,.003,12)}else{coat(old?'#735035':belt,old?'hide':null);box(0,0,0,.022,.042,.016);box(0,.019,-.014,.023,.019,.008);metal(old?'#452d1e':bw?'#999':'#58452f');ball(0,.007,-.023,.005,.005,.003)}g.restore()}})}
 if(gold)g.cylinder([0,.063,-.132],[0,.063,-.166],.065,.063,36);else{metal(prime?'#dfa962':belt);box(0,.062,-.148,.052,.042,.012);if(pan||ice||west||dk||prime)bat(.062,-.164,.047,.023,ice?'#62718b':'#10121a')}
}
if(k===2||k===3)return portrait(g,n,k,{skin,coat,mask,both,form,ball,line})
if(k===4){coat();g.scale(bulk,1,bulk);form([[.067,.024,.023],[.018,.085,.086],[-.063,.087,.088],[-.142,.075,.081],[-.249,.058,.06],[-.313,.047,.047]]);if(!retro)ball(0,-.018,0,.093,.096,.098);if(dk||prime){coat(mask,'hide');for(let i=0;i<3;i++)form([[-.01-i*.049,.096-i*.006,.104-i*.006],[-.054-i*.049,.1-i*.006,.105-i*.006]])}if(!retro&&!toon){ball(0,-.141,-.031,.071,.121,.06);both(()=>g.tube([[.064,-.053,-.024],[.072,-.105,-.037],[.062,-.171,-.039],[.042,-.245,-.015]],[.009,.014,.011,.003],12))}if(bw||west||old)for(let i=0;i<4;i++)g.torus([0,-.212-.016*i,0],[0,1,0],.058,.008,18)}
if(k===5){coat(glove,'hide');g.scale(bulk,1,bulk);form([[.016,.062,.069],[-.044,.079,.082],[-.128,.07,.074],[-.25,.045,.05],[-.275,.046,.052]]);if(!gold&&!bw)for(let i=0;i<3;i++){let y=-.062-i*.065;g.hull([[-.012,y,.05],[.012,y,.05],[0,y-.054,.05],[0,y+.067,.147-i*.009]])}if(!gold&&!bw){both(()=>{for(let i=0;i<(toon?1:3);i++){coat(ice?'#98abc6':toon?'#224c91':prime?'#334f65':mask,film?null:'hide');let z=(i-1)*.032;g.tube([[.052,-.008,z],[.076,-.064,z],[.065,-.138,z*.9],[.044,-.238,z*.6]],[.002,.007,.006,.002],10)}})}if(film||dk||bw)for(let i=0;i<6;i++)g.torus([0,-.155-i*.017,0],[0,1,0],.062-i*.003,.006,20)}
if(k===6||k===7){coat(glove,'hide');if(k===6){ball(0,-.043,0,.038,.055,.053);for(let i=-1;i<=1;i++)ball(0,-.076,.023*i,.034,.022,.016)}else{line([0,0,0],[0,-.039,0],.011);line([0,-.039,0],[0,-.052,.014],.01)}}
if(k===8||k===20){coat();g.scale(bulk,1,bulk);form([[.05,.065,.068],[-.046,.099,.108],[-.15,.104,.108],[-.272,.087,.094],[-.42,.062,.067]]);if(film||prime||dk||old){both(()=>{coat(ice?'#aabbd6':body,dk?'hide':film?null:'cloth');g.tube([[.041,-.07,-.096],[.063,-.154,-.083],[.055,-.244,-.071],[.021,-.362,-.061]],[.003,.018,.016,.002],14)})}if(old&&k===20){coat(belt,'hide');form([[-.14,.11,.117],[-.21,.109,.114]]);for(let i=-1;i<=1;i++)box(i*.058,-.175,-.101,.026,.038,.021)}if(dk||prime)both(()=>plate([[.009,-.067],[.078,-.102],[.064,-.306],[.018,-.338]],-.095,.026))}
if(k===9){coat();form([[.04,.065,.063],[-.15,.07,.07]]);coat(mask,'hide');form([[-.086,.075,.078],[-.147,.082,.084],[-.31,.055,.06],[-.421,.055,.068]]);form([[-.35,.056,.069],[-.399,.064,.106,-.038],[-.428,.068,.141,-.061],[-.455,.069,.142,-.061]]);coat(ink?mask:'#171922',null);form([[-.452,.07,.145,-.061],[-.469,.072,.145,-.061],[-.479,.068,.14,-.061]]);ball(0,-.477,-.061,.068,.004,.14);coat(mask,'hide');if(!dk&&!prime){coat(ice?'#8c9cb5':toon?'#153779':mask,film?null:'hide');both(()=>g.tube([[0,-.054,-.079],[.045,-.089,-.068],[.072,-.11,-.039],[.078,-.116,.005],[.06,-.104,.05]],[.005,.007,.007,.005,.002],10));if(!ink)for(let i=0;i<4;i++)g.torus([0,-.323-i*.018,0],[0,1,0],.059,.006,24)}if(dk||prime){plate([[-.065,-.024],[0,.052],[.065,-.024],[.048,-.099],[0,-.12],[-.048,-.099]],-.074,.027);for(let i=0;i<4;i++)box(0,-.13-i*.042,-.071,.049,.017,.012)}}
if(k>=10&&k<=17){let cape=(u,v)=>{let a=u*2-1,f=(k-10+v)/8;let tuck=k===10?(1-v)**2:0;return [a*(.27*w+f*(gold?.32:.17))*(1-.08*tuck),-.192*v+.013*tuck*(1-3*a*a)+(k===17?(ink?.148:old?.024:.079)*v*abs(sin(u*PI*6)):0),(.045*cos(a*17+f)+.009*sin(a*37+f*2))*(1-.92*tuck)-.14*a*a*(1-f)+.14*f-.091*tuck*(1-a*a)]};coat(mask,keat?'hide':'cloth');g.parametric(cape,72,6);if(toon||gold){coat(toon?'#184eb5':'#342272');g.parametric((u,v)=>{let q=cape(u,v);q[2]-=.004;return q},72,6)}}
}
