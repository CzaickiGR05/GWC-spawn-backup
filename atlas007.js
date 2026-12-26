// 007 atlas. Survey pixels from the supplied 1024 by 576 layout; six metres
// between survey lines. The franchise's logical playSpaceId is not a room id.
export const profileKey='james_bond_007',playSpaceId=14,stage007=15
export const project=(x,z)=>[(x-512)*6,(z-288)*6]
export const sites=[['Atlantis',95,316,5],['Auric Enterprises',373,224,28],['Casino Royale',438,260,8],['Crab Key',129,473,12],['Hoffler Klinik',432,101,174],['Istanbul',611,284,9],['Janus Satellite Control Centre',460,476,10],['Lauterbrunnen',382,141,81],['Olympatec Meditation Institute',364,429,45],['Republic of Isthmus',246,408,8],['Saigon',776,368,7],["Scaramanga’s Island",885,490,8],['Scottish Highlands',222,142,51],['Sea Dolphin II',771,493,5],['Udaipur',807,217,13],['MI6 Vauxhall Cross',195,235,8],['Skyfall Estate',147,201,29],['Piz Gloria',511,124,210],['Alpine Dam • Bungee Gorge',326,134,143],['Matera Old Town',468,219,20],['Monaco Yacht Harbor',533,198,8],['Basilica Cistern',582,307,9],['Hagia Sophia Plaza',642,263,9],['Orient Express Depot',668,317,9],['Monsoon Palace',835,161,46],['Carver Media Group',821,387,8],['Mekong Delta Wetlands',694,422,6],["Sanchez’s Villa",319,364,19],['Isthmus Coastal Airstrip',276,485,6],['Q Branch Testing Dock',195,235,8]].map(([s,x,z,y])=>[s,...project(x,z),y])
export function zoneAt(x,z){let u=x/6+512,v=z/6+288;return v>328&&u<560||u>835&&v>423?'jungle':u<305&&v<260?'scotland':u<592&&v<186?'alps':u<590&&v<280?'riviera':u>=681&&v<270?'udaipur':u>=553&&u<711&&v>=181&&v<345?'istanbul':u>615&&v>=269&&v<454?'saigon':'ocean'}
const {sin,cos,hypot,sqrt,min,max,abs,floor,exp}=Math,cl=x=>max(0,min(x,1)),ease=x=>cl(x)**2*(3-2*cl(x))
// Continuous rounded centerlines. Third coordinate = surveyed deck elevation.
const routes=[
// north grand tour, east bridge, west causeway, south causeway
[[195,239,8],[232,251,8],[249,248,8],[305,231,18],[342,246,20],[374,241,20],[409,265,8],[428,267,8],[438,269,8],[448,267,8],[463,262,8],[477,247,9],[491,235,8],[497,211,8],[515,202,8],[551,202,8],[568,186,9],[582,156,13]],
[[582,156,13],[662,191,13]],[[244,249,8],[234,358,8]],[[510,407,10],[609,352,10]],
[[195,239,8],[182,239,8],[169,221,16],[147,207,29],[124,206,28],[138,176,35],[162,142,52],[141,116,61],[191,93,74],[232,101,64],[273,76,62],[300,86,84],[314,91,84],[332,100,84],[350,109,89],[364,145,81],[382,145,81],[401,172,69],[388,193,46],[386,228,28],[373,228,28],[374,241,20]],
[[162,142,52],[222,146,51],[263,150,56],[268,181,40],[251,201,23],[249,248,8]],[[263,150,56],[314,165,48],[339,192,31],[305,231,18]],
[[314,91,84],[299,98,84],[278,107,101],[296,142,124],[318,139,143],[326,134,143]],
[[382,145,81],[422,156,99],[445,144,116],[405,119,139],[380,80,157],[408,106,174],[432,105,174],[449,105,179],[458,80,189],[484,94,199],[490,128,210],[511,128,210],[527,128,210],[557,90,176],[584,115,139],[505,140,104],[564,154,69],[490,171,41],[556,177,16],[551,202,8]],
[[401,172,69],[429,174,47],[448,199,28],[453,223,20],[468,223,20],[406,230,14],[406,265,8]],[[468,223,20],[491,235,8]],
[[662,191,13],[680,218,11],[683,266,9],[642,267,9],[624,288,9],[611,288,9],[599,311,9],[582,311,9],[569,324,9],[609,352,10],[649,364,8],[668,321,9],[680,321,9],[683,266,9],[742,274,9],[781,299,7],[791,330,7],[791,374,7],[776,372,7],[740,401,7],[710,429,6],[694,429,6],[675,429,6],[657,406,8],[649,364,8]],
[[662,191,13],[704,163,14],[729,149,21],[773,152,27],[835,165,46],[861,184,22],[876,238,10],[849,268,8],[811,264,10],[807,221,13],[755,234,11],[742,274,9]],
[[781,299,7],[811,264,10],[853,288,8],[873,323,8],[842,339,8],[836,391,8],[821,391,8],[808,391,8],[776,372,7],[759,374,7],[739,346,8],[668,321,9],[650,321,9],[611,288,9],[597,288,9],[574,279,9]],
[[234,358,8],[267,369,8],[282,369,8],[319,368,19],[362,388,24],[403,393,19],[464,369,18],[510,407,10],[535,447,8],[512,484,10],[460,480,10],[418,509,11],[361,518,13],[296,503,6],[289,489,6],[276,489,6],[260,489,6],[260,439,7],[246,412,8],[232,412,8],[211,391,8],[234,358,8]],
[[267,369,8],[268,409,8],[246,412,8]],[[268,409,8],[303,431,25],[345,433,45],[364,433,45],[373,444,45],[393,461,24],[396,488,14],[460,480,10]],[[362,388,24],[335,399,34],[345,433,45]],[[364,433,45],[357,444,45],[354,448.714,45],[336,474,21],[296,503,6]],
[[108,477,12],[129,477,12],[145,479,12],[151,465,9]],[[862,501,7],[885,494,8],[901,503,8]],
[[633,246,9],[589,268,9],[560,302,9],[579,341,9],[609,352,10]],[[683,266,9],[696,303,9],[739,346,8],[742,274,9]],[[742,274,9],[834,302,8],[835,391,8],[821,391,8]],[[195,239,8],[209,239,8],[209,211,18],[227,205,21],[249,248,8]],[[234,358,8],[204,367,8],[211,391,8]],[[535,447,8],[508,453,9],[512,484,10]]]
// Quay and boulevard blocks
for(let [x,z,w,h,y] of [[610,316,53,32,9],[794,345,48,47,7],[242,395,36,18,8]]){
 for(let i=-2;i<=2;i++){let u=x+i*13;if(x===242&&(i===0||i===1)||x===610&&i<=0||x===794&&i>=2||x===794&&i<=-1)continue;routes.push([[u,z-h,y],[u,z+h,y]])}
 for(let i=-1;i<=1;i++){let v=z+i*13;if(x===242){if(i===1)continue;v-=13};if(x===610&&i===-1)v+=9;if(x===610&&i===0)v+=6;if(x===794&&i===1)v+=15;routes.push([[x-w,v,y],[x+(x===610?34:w),v,y]])}
}
const index=new Map(),key=(x,z)=>floor(x/96)+128*floor(z/96)
function put(a,b,c,d,what){for(let x=floor(a/96);x<=floor(c/96);x++)for(let z=floor(b/96);z<=floor(d/96);z++){let k=x+128*z;if(!index.has(k))index.set(k,{r:[],s:[]});index.get(k)[what.i].push(what)}}
export const roads=routes.map((path,id)=>{
 const pts=path.map(([x,z,y])=>[...project(x,z),y]),out=[pts[0]],mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
 for(let j=1;j<pts.length-1;j++){
  if(id===16&&(j===2||j===3)){out.push(pts[j]);continue}
  let b=pts[j],cut=a=>mix(b,a,min(.29,67/hypot(a[0]-b[0],a[1]-b[1]))),a=cut(pts[j-1]),c=cut(pts[j+1]);for(let t=0;t<1.01;t+=.125)out.push(mix(mix(a,b,t),mix(b,c,t),t))
 }out.push(pts[pts.length-1]);
 // Redistribute climbs over approach and exit straights, not the hairpin apex.
 if(id===8||id===4||id===7){for(let pass=0;pass<14;pass++)for(let k=1;k<out.length-1;k++){let a=out[k-1],b=out[k],c=out[k+1],da=hypot(a[0]-b[0],a[1]-b[1]),dc=hypot(b[0]-c[0],b[1]-c[1]);b[2]=max(a[2]-.139*da,c[2]-.139*dc,min(b[2],a[2]+.139*da,c[2]+.139*dc))}}
 for(let j=1;j<out.length;j++){let [x,z,h]=out[j-1],[u,v,k]=out[j],dx=u-x,dz=v-z;put(min(x,u)-91,min(z,v)-91,max(x,u)+91,max(z,v)+91,{i:'r',id,x,z,h,dx,dz,dh:k-h,l:1/(dx*dx+dz*dz)})}
 return out.map(([x,z])=>[x,z])
})
for(let id=0;id<sites.length;id++){if(!id||id===13||id===29)continue;let [,x,z,y]=sites[id],w=id===2?139:id===28?56:60,d=id===2?65:id===28?262:45,off=id===2?23:id===28?70:36;put(x-w-110,z-off-d-110,x+w+110,z-off+d+110,{i:'s',id,x,z:z-off,w,d,y})}
let nearD,nearY,nearID
function nearest(x,z,cell){nearD=1e6;nearY=0;nearID=-1;if(!cell)return
 for(let s of cell.r){let a=x-s.x,b=z-s.z,t=cl((a*s.dx+b*s.dz)*s.l),d=(a-t*s.dx)**2+(b-t*s.dz)**2;if(d<nearD){nearD=d;nearY=s.h+s.dh*t;nearID=s.id}}
 nearD=sqrt(nearD)

}
export function clearance(x,z){nearest(x,z,index.get(key(x,z)));return nearD}
export function bridgeAt(x,z){nearest(x,z,index.get(key(x,z)));return nearID>0&&nearID<=3&&nearD<10?(nearID===1?13:nearID===2?8:10):null}
// Signed shore grid, 12m cells; ridge folds are evaluated at full resolution.
import {rows} from './coast007'
const field=new Float32Array(512*288)
for(let j=0;j<rows.length;j++){let a=rows[j],x=0,y=a.charCodeAt(1)-232;for(let k=2;k<a.length;k+=2){let u=a.charCodeAt(k)-192,h=a.charCodeAt(k+1)-232;for(let m=x;m<=u;m++)field[512*j+m]=y+(h-y)*(m-x)/(u-x);x=u;y=h}}
function bank(x,z){let a=x/12+256,b=z/12+144,i=floor(a),j=floor(b);if(i<0||i>=511||j<0||j>=287)return -500;let n=i+512*j;a-=i;b-=j;return 12*((1-b)*(field[n]*(1-a)+field[n+1]*a)+b*(field[n+512]*(1-a)+field[n+513]*a))+9*sin(x*.024+z*.04)+4*cos(x*.079-z*.061)+2*sin(z*.19+x*.13)}
const landings=[...roads[1].map(([x,z])=>[x,z,13]),...roads[2].map(([x,z])=>[x,z,8]),...roads[3].map(([x,z])=>[x,z,10])]
export function height(x,z){
 let cell=index.get(key(x,z)),f=1,Y=0,cut=1
 if(cell)for(let s of cell.s){let dx=abs(x-s.x)-s.w,dz=abs(z-s.z)-s.d,d=max(dx,dz);let n=ease(d/(s.id===6||s.id===14?37:85));if(n<f){f=n;Y=s.y;cut=ease((d+17)/44)}}
 nearest(x,z,cell);let b=bank(x,z),u=x/6+512,v=z/6+288
 let bridge=nearID>=1&&nearID<=3&&b<8,road=bridge?0:1-ease((nearD-15)/48)
 if(b< -165&&!road&&f===1)return -38
 let t=max(-38,min(6,b*.19)),land=ease(b/121)
 if(land>0){let r=sin(x*.012+z*.007)+cos(z*.022-x*.005)+.45*sin(z*.049+x*.023),hill=2.4+r*.79+2*sin(z*.0034+x*.002)**2
  if(v<285&&u<611){let high=exp(-(((u-442)/132)**2+((v-101)/66)**2));let folds=abs(sin(x*.006+sin(z*.009))+.5*cos(z*.011))
   t+=land*(max(0,1-(u-201)**2/14000)*hill*16+high*max(0,348-118*folds+r*15)+(v<225?hill*3.3:0))
   if(u>304&&u<354&&v>128&&v<192)t*=1-ease((v-130)/15)*ease((192-v)/18)*ease((24-abs(u-326))/10)
  }else if(u<555||u>843&&v>417)t+=land*hill*(u<184||u>830?24:12)
  else t+=land*(hill*.8+max(0,1-(v-145)**2/5900)*hill*9)
 }
 // Keep the engineered crossfall on alpine passes beyond the apron.
 t=Y+(t-Y)*f
 if(u>420&&u<500&&v>401&&v<470||u>770&&u<844&&v>155&&v<217){let j=u>700,dx=x-(j?1770:-312),dz=z-(j?-605:943),k=ease((1-hypot(dx/(j?155:216),dz/(j?131:145)))*4);t+=(-9-t)*k}
 let ground=t+road*(nearY-t)*cut
 if(nearD<55){for(let [u,v,h] of landings){let d=(x-u)**2+(z-v)**2;if(d<2704)ground+=(h-ground)*(1-ease((sqrt(d)-19)/33))}}
 if(abs(x+2298)<158&&z>1141&&z<1400){let a=x+2298,d=z-1110,k=ease((158-abs(a))/46)*ease((290-d)/60),shore=82+6*sin(a*.08)+3*cos(a*.15),h=12-11*ease((d-34)/35)-.11*max(0,d-69)-7*ease((d-shore)/38);ground+=k*(h-ground)*ease((d-31)/6)}
 if(abs(x+888)<165&&z>571&&z<854){
 let X=x+888,Z=800-z,A=abs(X),rim=ease((165-A)/55)*ease((229-Z)/60)*ease((Z+8)/27),beyond=ease(max((Z-78)/51,(A-54)/42)),ridge=27+6*sin(X*.055+Z*.03)+5*cos(Z*.092-X*.018)
 let rise=rim*beyond*ridge*ease((nearD-15)/26)
 let front=ease((Z+4)/22)*ease((23-Z)/5)*ease((A-9)/9)*ease((62-A)/14)*(X>0?ease((abs(X-28)-7)/7)*ease((Z-13)/6):1)
 ground+=(45-ground)*(1-ease((A-57)/34))*(1-ease((Z-79)/24))*ease((Z+49)/9)+rise+front*8.3
 }
 if(Math.abs(x+888)<55&&Math.abs(z-870)<52)ground+=(45-ground)*ease((53-hypot(x+888,z-870))/19)
 return ground
}
export function deckHeight(x,z){return bridgeAt(x,z)??height(x,z)}
