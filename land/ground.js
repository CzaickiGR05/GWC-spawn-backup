import {height as oaxacaY} from '../sierra'
import {laneInk,oxGround} from '../calzada'
import {elevation} from "../dcAtlas"
import {surveyInk} from "../surveyInk"
import {north} from '../alberta'
import {west,routeZ} from '../pacific'
import {highway,linkWG,spanAt} from '../linksNY'
import {vale} from "../vale"
import {noise2} from 'lib/noise'
export const surfaces={beach:'cdn/texture-soft-pale-golden-fine-beach-sand-delicate-wind-ripples-smooth-pure-grains.png.pbr.json',grass:'cdn/texture-salty-coastal-scrub-grass-dirt.png.pbr.json',road:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json',lawn:'cdn/texture-lush-emerald-stylized-meadow-grass.png.pbr.json',court:'cdn/texture-warm-creamy-gold-limestone-cobblestone.png.pbr.json'}
import {bank,roads} from '../geography'
function lineD(x,z,a,b,u,v){let t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v)));return Math.sqrt((x-a-u*t)**2+(z-b-v*t)**2)}
export function marketD(x,z){if(x< -61||x>66||z< -9||z>48)return 1000
return Math.min(lineD(x,z,-48.6,36,91.6,0),lineD(x,z,43,36,6,-1),lineD(x,z,49,35,4,-4),lineD(x,z,53,31,1,-5),lineD(x,z,54,26,0,-22.93))}
import {alpine} from '../crownRoad'
export function roadsD(x,z){if(x< -1500&&z>3000)return 4+Math.min(2,Math.abs(Math.hypot(x+5200,z-6000)-185)*.08);if(x< -7000)return 0;if(x< -1500)return Math.min(Math.abs((x+5000)%80-40),Math.abs((z+1600)%80-40))*.4;let d=marketD(x,z);d=Math.min(d,lineD(x,z,-174,247,-4,-6));d=Math.min(d,lineD(x,z,-178,241,-1,-6));d=Math.min(d,lineD(x,z,-179,235,2,-6));d=Math.min(d,lineD(x,z,-177,229,5,-7));d=Math.min(d,lineD(x,z,-172,222,10,-9));d=Math.min(d,lineD(x,z,-162,213,23,-16));d=Math.min(d,lineD(x,z,-139,197,43,-53));d=Math.min(d,lineD(x,z,-96,144,45,-104));d=Math.min(d,lineD(x,z,-51,40,18,-30));d=Math.min(d,lineD(x,z,-33,10,74,0));d=Math.min(d,lineD(x,z,41,10,75,-40));d=Math.min(d,lineD(x,z,116,-30,83,-34));d=Math.min(d,lineD(x,z,199,-64,52,32));d=Math.min(d,lineD(x,z,251,-32,71,-4));d=Math.min(d,lineD(x,z,322,-36,58,70));d=Math.min(d,lineD(x,z,380,34,0,71));d=Math.min(d,lineD(x,z,380,105,10,51));d=Math.min(d,lineD(x,z,390,156,23,68));d=Math.min(d,lineD(x,z,413,224,-63,14));d=Math.min(d,lineD(x,z,350,238,-169,-10));d=Math.min(d,lineD(x,z,181,228,-146,17));d=Math.min(d,lineD(x,z,35,245,-117,22));d=Math.min(d,lineD(x,z,-82,267,-58,15));d=Math.min(d,lineD(x,z,-140,282,-34,-35));d=Math.min(d,lineD(x,z,337,156,116,0));d=Math.min(d,lineD(x,z,410,129,0,60));d=Math.min(d,lineD(x,z,390,156,-53,0));d=Math.min(d,lineD(x,z,310,-35.324,0,-68.676));return d}
export function pathsD(x,z){let d=1000;d=Math.min(d,lineD(x,z,41,10,70,109));d=Math.min(d,lineD(x,z,111,119,70,109));d=Math.min(d,lineD(x,z,-96,144,207,-25));d=Math.min(d,lineD(x,z,111,119,137,27));d=Math.min(d,lineD(x,z,248,146,102,10));d=Math.min(d,lineD(x,z,248,146,3,-178));d=Math.min(d,lineD(x,z,-140,282,26,-62));d=Math.min(d,lineD(x,z,-114,220,18,-76));d=Math.min(d,lineD(x,z,181,228,0,39));d=Math.min(d,lineD(x,z,350,238,0,25));return d}
function sat(t){return Math.max(0,Math.min(1,t))}
// Each perimeter street turns along the quay. Only bridge decks span the channel.
export function avenues(u,z){
 let a=Math.abs((u+1600)%80-40),b=Math.abs((z+1600)%80-40)
 let cross=Math.min(Math.abs(z+120),Math.abs(z-40),Math.abs(z-200))
 if(u>=380&&z< -222)return Math.min(Math.max(Math.abs(u-600),-444-z),Math.max(Math.abs(z+361),430-u,u-755))
 let x=u< -240?-360:u<200?-200:280,X=u< -240?-200:u<200?120:680
 let y=u< -240?-40:u<200?-440:-200,Y=u< -240?200:360
 let north=Math.max(a,x-u,u-X,y-z-9,z-Y-9)
 let east=Math.max(b,y-z,z-Y,x-u-9,u-X-9)
 if(u>=-240&&u<=-200&&z>=-49&&z<=209)east=b
 if(u>120&&u<280)east=cross
 if(z< -440&&u> -160&&u<160)north=a
 if(z< -200&&u>560&&u<640)north=a
 return Math.min(north,east)
}
// Distances inside the developed quays and park peninsulas, in city metres.
function harborEdge(u,z){
 const S=Math.sin,C=Math.cos
 let ripple=2.2*S(u*.094+z*.068)+1.2*C(z*.154-u*.077)+.62*S(z*.32+u*.19),east=9*S(z*.031)+4*C(z*.063),south=9*S(u*.036)+5*C(u*.065)
 let man=Math.min(u+226+10*S(z*.019),150+east-u,z+484,389+south-z)
 // Battery tapers into the Upper Bay; Hudson shoreline steps out at the piers.
 let battery=Math.min(z-295,546-z,178-.84*(z-365)-Math.abs(u+41+.15*(z-370))+east*.6)
 let west=Math.min(u+389+east,-160-u,z+67,226-z,u+470-Math.abs(z-84)*.55)
 let pier=Math.min(u+427+12*S(Math.floor(z/36)*9),-365-u,z+32,198-z,6-Math.abs((z+360)%36-18))
 let hills=Math.min(249+east-u,u+264,z+663+south+19*S(u*.021),-426-z,306-Math.abs(u)-.38*(-z-460))
 let compound=Math.min(u+433+8*S(z*.04),-96-u,z+678+south,-408-z,u+498-.65*Math.abs(z+550))
 let queens=Math.min(u-247+east,721+east-u,z+245+south,470+south+17*S(u*.023)-z,u-171-.66*(z-361),768-u-.59*(z-340))
 let works=Math.min(u-377+east,807+east-u,z+626+south,-204-z,800-u+.28*(z+470),u-380+.31*(z+460))
 let park=Math.min(u-660,282+east*.65+south*.41-Math.hypot(Math.max(0,u-840),z-60),z+222+south*.52,345-z+south*.7)
 let channel=Math.min(14-Math.abs(u-198-7*S(z*.021)),z+371,-149-z,22-.19*Math.abs(z+252))
 let westGrid=Math.min(u+471+east, -141-u,z+388+south,389+south-z)
 let tip=Math.min(z-285,u+304-.82*(z-381),577-z+south,137-u-.58*(z-360))
 let shore=Math.max(westGrid,tip,man,battery,west,pier,hills,compound,queens,works,park,channel)+ripple
 let span=Math.min(u-110,291-u,11-Math.min(Math.abs(z-40),Math.abs(z-200),Math.abs(z+120)))
 return shore
}
export function outerZone(u,z){return z< -677||z>462||u< -492||u>1124||u>806&&z< -228||u>733&&z>351}
export function outerStreet(u,z){return Math.min(Math.abs((u+3240)%80-40),Math.abs((z+3240)%80-40))}
export function outerNY(x,z){let wav=11*Math.sin(x*.042+z*.018)+8*Math.cos(z*.059-x*.016)+4*Math.sin(x*.107+z*.092)
 let bronx=Math.min(x-25+.37*(z+780),-695-z,z+1720,349-x-.34*(z+820)+Math.max(0,(-z-1200)*2.5))
 let sound=Math.min(x-275,1180-x,-1240-z,z+1690-.29*(x-330),-1050-z-.44*(x-410)+43*Math.sin(x*.027))
 let heights=Math.min(z+1150,-618-z,82-Math.abs(x+108+.29*(z+670))-.066*(-z-670))
 let brook=Math.min(z-388+.11*(x-292),x-57-.00082*(z-804)**2,1070-z+.04*(x-418),852-x-.63*(z-440),x-309-.61*(z-470)+350)
 let neck=Math.min(x-325,478-x,z-347,1050-z)
 let coney=Math.min(x+198,1375-x,z-993+.05*(x-400),1228-z-.000065*(x-395)**2,x+226-.93*Math.abs(z-1095),1435-x-1.62*Math.abs(z-1037))
 let tide=13*Math.sin(z*.036+x*.021)+8*Math.cos(x*.051-z*.026);let staten=tide+Math.min(290-Math.abs(x+605+.86*(z-1100))-.0016*(z-1100)**2,1550-z,z-726+.11*(x+480),-242-x-.18*(z-720),x+1118)
 let queens=Math.min(x-651,1390-x-.078*(z-180),z+471-.55*(x-886),804-z-.34*(1110-x),1370-x-.66*(z-520),x-525+.62*(z-180))
 let spit=Math.min(x-628,1350-x,41-Math.abs(z-1370+.225*(x-630)+14*Math.sin(.014*x)))
 let marsh=Math.max(88-Math.hypot(x-863,(z-848)*.76),56-Math.hypot(x-1017,z-792),44-Math.hypot(x-744,z-933))
 return Math.max(Math.max(bronx,sound,heights,brook,coney,staten,queens,spit,marsh)+wav,neck)
}
import {lake} from '../cunningham'
import {ground as voxelGround} from '../overworld'
import {height as spyHeight} from '../atlas007'
import {height as metroHeight} from '../metro'
export function column(x,z,space){if(space===22)return oaxacaY(x,z);if(space===42)return -40;if(space===68)return -22;if(space===67)return -9;if(space===66)return -16+1.5*Math.sin(x*.072+z*.036)+1.25*Math.cos(z*.105);if(space===21)return elevation(x,z);if(space===18||space===19||space===20)return -30;if(space===17)return Math.max(-12,Math.min(2.4,(273+.0018*(x-220)**2-z)*.082)+Math.max(0,1-Math.abs(z-241)/10)*(1+.7*Math.sin(x*.25)));if(space===16)return Math.max(-15,Math.min(1.6,(273-z)*.062)+Math.max(0,1-Math.abs(z-243)/11)*(.6+.4*Math.sin(x*.28))+.04*Math.sin(x*.28+z*.47));if(space===15)return spyHeight(x,z);if(space===14)return metroHeight(x,z);if(space===13)return coast(x,z);let base=mainland(x,z,space);return space===7&&x< -4685&&x> -5760&&z< -53&&z> -2270?north(x,z,base):base}
import {hill} from '../falls'
import {coast} from '../magnolia'
function mainland(x,z,space){if(space===13)return coast(x,z);if(space===11)return hill(x,z);if(space===10)return voxelGround(x,z);if(space===9)return lake(x,z);if(space===7&&z>2600){let a=x+5200,b=z-6000,r=Math.hypot(a,b),edge=1350+95*Math.sin(a*.009+b*.003)+52*Math.cos(.017*b)-r;if(edge< -160)return -32;let f=Math.min(1,Math.max(0,(r-196)/240)),n=Math.sin(a*.018+b*.011+1.4*Math.sin(.012*b))+.6*Math.cos(.028*b-.01*a);return Math.max(-32,Math.min(edge*.2,12+f*(26+15*n+4*Math.sin(a*.05+b*.063))+Math.min(1,Math.max(0,(r-162)/17))*.072*Math.sin(a*.61+b*.32))) }
if(space===7&&x<=-4280&&x> -7250){let h=west(x,z);if(h!==null&&x>=-6998){if(x>=-4860&&x<=-4510){let a=Math.abs(z-routeZ(x));let q=sat((a-20)/35),j=sat((-x-4610)/250);if(q>0){let u=x+3000,gap=highway(u,z)[0],pad=Math.min(Math.abs(u+1280)-185,Math.max(Math.abs(u+1480)-120,Math.abs(z+85)-93)),r=sat(Math.min(gap-14,pad)/65);let jersey=.21+r*r*(3-2*r)*(9+4*Math.sin(u*.033+z*.017)+4*Math.cos(z*.036));let coast=sat(Math.min(z+930,200-z)/145);let f=q*q*(3-2*q)*(1-j*j*(3-2*j));let shore=Math.min(1,Math.max(0,(-x-4510)/140));let keep=Math.min(jersey,(-12+coast*30)+shore*16);let end=sat(Math.min(z+1040+22*Math.sin(x*.036),310-z+24*Math.cos(x*.049))/150);return h+(keep-h)*f*end*end*(3-2*end)}}return h}}
if(space===7&&x< -5250&&x>= -7000)return -32;if(x< -7000&&space===7)return alpine(x+9000,z);
 if(space===7){let u=x+3000,d=avenues(u,z);let [gap,deck]=highway(u,z);if(gap<11.7&&spanAt(u,z)<.39)return .21;if(u< -810&&u< -926-147*Math.tanh((z-135)/217)&&z<790){let edge=Math.min(u+1710-.00038*(z+340)**2,-1000-u-188*Math.tanh((z-130)/208),z+985-.00065*(u+1290)**2,212-z-.22*(u+1370))+24*Math.sin(z*.023+u*.011)+11*Math.cos(z*.047-u*.029);let pad=Math.min(Math.max(Math.abs(u+1280)-185,Math.abs(z+610)-295),Math.max(Math.abs(u+1480)-120,Math.abs(z+85)-93));let bank=Math.abs(z+200)-21;let r=sat(Math.min(gap-14,pad,u< -1280?bank:100)/65);return Math.max(-12,Math.min(edge*.29,.21+r*r*(3-2*r)*(9+4*Math.sin(u*.033+z*.017)+4*Math.cos(z*.036))))}
 if(u< -760&&u> -1100&&z>390&&z<680&&Math.hypot((u+930+.27*(z-510))/139,(z-550)/100)<1.09){let a=u+930,b=z-510;return Math.min(.35,Math.max(-9,(1-Math.hypot((a+.27*b)/139,b/100)+.036*Math.sin(a*.074+b*.03))*22))}if(z< -680&&u>390&&u<1460&&z> -1210){let a=u-720,b=z+930,r=Math.max(Math.min(285-Math.abs(a),216-Math.abs(b),427-Math.abs(a)-Math.abs(b)*.79),159-Math.hypot(a-500,b+50));return Math.min(.31,Math.max(-10,(r+6*Math.sin(a*.052+b*.08)+3*Math.sin(b*.13)+4*Math.cos(a*.026-b*.031))*.26))}
 if(u> -228&&z>940){let edge=outerNY(u,z);let r=z-1218+.000065*(u-395)**2;return Math.min(.31-.083*sat((z-1128)/17)-1.1*sat((r+22)/36),Math.max(-9,edge*.23))}
 if(Math.abs(u+40)<70&&Math.abs(z+200)<150){let a=u+40,b=z+200,r=Math.hypot(a/46,(b+86)/39);return .31-5*sat((1-r)*4)+sat((r-1.16)*4)*sat((-b-10)/26)*sat((64-Math.abs(a))/12)*sat((146+b)/14)*sat((Math.hypot(a-40,b+40)-16)/14)*(2+1.23*Math.cos(a*.113+b*.073))}
 let coast=harborEdge(u,z)
 if(z< -670||z>385&&(u>130||z>565)||u>800||u< -492){let e=outerNY(u,z);coast=Math.max(coast,e)
 if(outerZone(u,z)){
 let ridge=sat(e/32)*sat((Math.abs(z)-470)/160)*sat((Math.abs(u-400)-42)/56+sat((880-z)/130));let relief=(z>620&&u< -230?17:5)*(1+.44*Math.sin(u*.026)+.37*Math.cos(z*.033+u*.012));
 let built=(u>142&&u<569&&z>443&&z<982)||(z< -1350&&u>312&&u<830)||(u>1115&&u<1300&&z>60&&z<510)
 let bluff=(u< -230&&z>640?1.55:1)*relief+1.7*Math.sin(u*.073+z*.058)+1.4*Math.cos(z*.091-u*.038)
 let edgeB=Math.min(Math.max(142-u,u-569,443-z,z-982),Math.max(312-u,u-830,z+1350),Math.max(1115-u,u-1300,60-z,z-510));let grade=sat((gap-(u< -230?45:13))/(u< -230?46:46)),urban=sat(edgeB/67)*sat((Math.abs(z)-476)/160)
 return Math.min(.31+grade*grade*(3-2*grade)*urban*sat((e-5)/44)*Math.max(.4,bluff),Math.max(-9,coast*.29))}}
 if(u>=76&&z< -449&&u<235){let q=z+560,t=sat((q-49)/58),d=Math.abs(u-160+40*t*t*(3-2*t)),bank=sat((d-13)/13)*sat((q-44)/13)*sat((111-q)/16)+sat((-q-24)/22)+sat((Math.abs(u-160)-36)/16)*sat((44-q)/12)*sat((q+24)/13);return Math.min(.31-.13*sat((q-85)/26)*sat(10-d)+bank*(2.7+1.39*Math.sin(u*.187+q*.105)+.93*Math.cos(q*.19)),Math.max(-8,coast*.62))}
 if(u>=-77&&u<76&&z< -449){let q=z+560,w=Math.abs(u),t=sat((q-50)/55),lane=Math.abs(w-40*t*t*(3-2*t)),fringe=sat((lane-11)/10)*sat((q-50)/13)*sat((111-q)/10)*sat((75-w)/12);return Math.min(.31-.13*sat((q-90)/21)*sat(10-Math.abs(w-40))+fringe*(1.12+.74*Math.sin(u*.22+q*.13)),Math.max(-8,coast*.62))}
 if(u< -77&&z< -430){let a=u+160,b=z+560;coast=Math.max(coast,Math.min(a+262+8*Math.sin(b*.078),b+105-9*Math.sin(a*.036),130-b-8*Math.sin(a*.067),85-a));return Math.min(.31-.13*sat((b-115)/15)*sat(10-Math.abs(a-40)),Math.max(-8,coast*.42))}
 let green=Math.max(sat((z-530)/34)*sat((180-u)/60),sat((Math.hypot(u-840,z-60)-260)/12)*sat((u-704)/20)*sat((z+210)/35),sat((z-398)/29)*sat((u-260)/70),sat((z+378)/20)*sat((-149-z)/25)*sat((u-160)/21)*sat((235-u)/21))
 return Math.min(.18+.13*sat(d-9)+green*sat(coast/13)*(1.65+.94*Math.sin(z*.061+u*.054)+.54*Math.cos(u*.13)),Math.max(-8,coast*.37))}
 if(space===1&&x< -1500)return -32
 if(space===4)return Math.hypot(x-1200,z)>240?-5000:vale(x-1200,z)
 const h=terrainHeight(x,z,space)
 if(space!==1)return h
 const market=marketD(x,z)
 if(market<11){let t=sat((11-market)/6);return h+(.045-h)*t*t*(3-2*t)}
 const distance=roadsD(x,z)
 // Graded lots on the narrow north spit, not a dune ridge through the cottages.
 if(x>278&&x<349&&z< -12){let f=sat(Math.min(x-278,349-x,-12-z,z+121)/16);f*=sat((bank(x,z)-1)/6);if(f>0)return h+(.07+.013*(x-310)*.1-h)*f*f*(3-2*f)}
 if(x< -68&&z>106){
 let u=sat((-x-72)/121), grade=.045+6.2*u*u*(3-2*u),shoulder=sat((32-distance)/25),w=sat((-x-68)/12)*sat((z-106)/18)*shoulder*shoulder*(3-2*shoulder)
 if(w>0)return h+(grade-h)*w}
 const cape=false; if(distance>(cape?28:10))return h
 // Keep the two channels open below the timber crossings.
 if((Math.abs(x-380)<6&&z>41&&z<81)||(x>443&&x<475&&Math.abs(z-156)<5))return h
 const t=cape?sat((28-distance)/23.5):sat((10-distance)/5.5)
 let level=Math.max(.045,h)
 if(h>.045){let total=0
 for(let [u,v] of [[4,0],[-4,0],[0,4],[0,-4]])total+=Math.max(.045,terrainHeight(x+u,z+v,1))
 level=h*.45+total*.1375}
 return h+(level-h)*t*t*(3-2*t)
}
function terrainHeight(x,z,space){if(space!==1)return -5000;let d=bank(x,z);if(d< -20)return Math.max(-32,d*.24-1.35);let n=noise2(x/9,z/9),west=sat((-x-117)/64)*sat((286-z)/46),h=Math.min(0,d*(.15+west*.7*sat((d+20)/12)))+Math.min(1.35,Math.max(0,d)*.117)-1.35+west*sat(d/14)*6.25
let town=sat(Math.max(0,Math.min(325-x,80-Math.abs(z-156)))/30),hill=sat((d-27)/70)*sat((230-z)/44)*sat(Math.max(Math.abs(x)-48,z-36)/38)*sat(Math.max(340-x,Math.abs(z-156)-38)/42)
h+=hill*(12+10*noise2(x/63,z/52)+3*noise2(x/29,z/26))+sat((d-14)/34)*sat((-z-37)/38)*8
h+=sat((x-314)/20)*sat((455-x)/25)*sat((50-Math.abs(z-156))/23)*Math.max(0,(445-x)*.026)
if(Math.abs(x)<58&&z<34){let w=sat((58-Math.abs(x))/12)*sat((34-z)/8);h=h*(1-w)+w*Math.min(0,(z+3+Math.min(14,.009*x*x)+1.4*Math.sin(x*.22))*.19)}
if(x>434&&x<486&&Math.abs(z-156)<8)h=Math.max(h,-Math.max(0,Math.min(x-447,474-x))*.44);if(Math.abs(x-380)<6&&z>32&&z<91)h=Math.max(h,-Math.max(0,Math.min(z-44,78-z))*.42);if(z>242&&x>165&&x<414&&d>0)return Math.min(0,(d-5)*.27)+sat((d-2)/8)*(.18*noise2(x/11,z/5)+.055*Math.sin(z*2+x*.21+noise2(x/3,z/4))+.44*sat((251-z)/9)*noise2(x/14,z/9));return h+sat((d-2)/4)*sat((21-d)/7)*sat((roadsD(x,z)-5)/4)*sat((Math.abs(x)-4)/9)*(.16*noise2(x/7,z/4)+.048*Math.sin(z*1.6+x*.35+n))+n*.38*sat((roadsD(x,z)-5)/9)*sat((Math.abs(x)-48)/16)}
export function land(x,y,z,h,cell,space){if(space===21&&Math.abs(x-300)<50&&Math.abs(z-180)<50&&y<9)return Math.min(h-y,Math.max(Math.abs(x-300)-2.7,Math.abs(z-183)-2.6,-18-y),Math.max(Math.abs(x-300)-42,Math.abs(z-180)-42,-21-y,y+6));if(space===21&&x> -866&&x< -611&&z> -774&&z< -624&&y<42){let u=x+780,v=z+700,X=Math.abs(u),Z=Math.abs(v),field=h-y
if(x>=-744&&Z<10){let road=Math.max(-31,Math.min(6,-31+(x+740)*.37));field=Math.min(field,Math.max(Z-5.9,road-y-.6,y-road-(x> -634?40:8)))}
let grain=2.4*Math.sin(.31*u+.09*y)*Math.cos(.28*v)+1.4*Math.cos(.55*v+.26*u-.18*y)+.65*Math.sin(.9*u+.58*v+.44*y)
let wall=Math.min(Math.hypot(u*.88,v*1.13)-52,Math.hypot(u+42,v+22)-26,Math.hypot(u-21,v-28)-22,Math.hypot(u+26,v-32)-23)+grain+4*Math.sin(.12*u+.14*v)+.009*(y+25)**2
let vault=Math.max(wall,-46-y,y+1+.003*(u*u+v*v)+grain+3*Math.cos(.16*u-.084*v));let shaft=Math.max(X-3,Math.abs(z+672)-3,-33-y,y-37);return Math.min(field,vault,shaft)}return space===10?-60-y:h-y}
export function lies(x,y,z,up,deep){let r=Math.min(1,Math.max(0,4.35-roadsD(x,z))),g=Math.min(1,Math.max(0,Math.min(pathsD(x,z)-1,Math.min(Math.max((242-z)*.32,(y-.45)*2),Math.max(y*3, Math.min((z-5)*.4,(y+.32)*4)))+.65*noise2(x/5,z/6))));return [(1-g)*(1-r),g*(1-r),r,0,0]}
export const dye=[.51,.36,.23,.33,.52]

// Road-space paint mask, sampled by the same fragment as the cracked asphalt.
const lanes=new OffscreenCanvas(4096,3072),pen=lanes.getContext('2d')
pen.scale(5.5,5.5);pen.translate(235,183);pen.fillStyle='black';pen.fillRect(-235,-183,745,559);pen.lineJoin='round';pen.lineCap='round'
function stripe(width,color,dash=[]){pen.strokeStyle=color;pen.lineWidth=width;pen.setLineDash(dash);for(let route of roads){pen.beginPath();pen.moveTo(...route[0]);for(let i=1;i<route.length-1;i++){let [x,z]=route[i],point=j=>{let [u,v]=route[j],k=Math.min(.31,5/Math.hypot(u-x,v-z));return [x+(u-x)*k,z+(v-z)*k]};pen.lineTo(...point(i-1));pen.quadraticCurveTo(x,z,...point(i+1))}pen.lineTo(...route[route.length-1]);pen.stroke()}}
stripe(9.6,'#222');stripe(8.7,'#888');stripe(8.05,'white');stripe(7.26,'#0ff');stripe(6.94,'white');stripe(5.66,'#ddd');stripe(4.83,'white');stripe(2.68,'#ddd');stripe(1.94,'white');pen.lineCap='butt';stripe(.215,'#f00',[3.4,4.3]);
// Fine mineral aggregate and crushed shell. One repeat, 2048 square, with filtered minification.
// Both consumers read only one scalar. Keep the original texel grid and seed.
function shellMap(){let data=new Uint8Array(2048*2048);for(let j=0,seed=217;j<data.length;j++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[j]=seed>>>24}return {source:data,size:[2048,2048],format:'r8unorm',mipLevelCount:12}}
function laneMap(){let data=new Uint8Array(4096*3072);for(let y=0;y<3072;y+=128){let a=pen.getImageData(0,y,4096,128).data;for(let n=0;n<a.length;n+=4)data[y*4096+n/4]=Math.max(a[n],a[n+1])}return {source:data,size:[4096,3072],format:'r8unorm',mipLevelCount:13}}
export const textures={oaxWays:{source:laneInk()},civicMap:{source:surveyInk()},shellDust:shellMap(),amityPaint:laneMap()}
// Distance to the lane in metres, independent of texture texels.
let segments=[]
for(let path of roads){let [x,z]=path[0],run=0
 function add(u,v){let len=Math.hypot(u-x,v-z);segments.push(`{let d=p-vec2f(${x},${z});let dir=vec2f(${(u-x)/len},${(v-z)/len});let l=clamp(dot(d,dir),0.,${len});let r=d-dir*l;let dist=dot(r,r);if(dist<best.x){best=vec2f(dist,l+${run});}}`);x=u;z=v;run+=len}
 for(let i=1;i<path.length-1;i++){let [cx,cz]=path[i];function point(j){let [u,v]=path[j],k=Math.min(.31,5/Math.hypot(u-cx,v-cz));return [cx+(u-cx)*k,cz+(v-cz)*k]}let [a,b]=point(i-1),[e,f]=point(i+1);add(a,b);for(let j=1;j<=4;j++){let t=j/4,w=1-t;add(w*w*a+2*w*t*cx+t*t*e,w*w*b+2*w*t*cz+t*t*f)}}add(...path[path.length-1])}
export const shader=`
fn accessLane(q:vec2f,a:vec2f,b:vec2f,w:f32,old:vec4f)->vec4f{
 let u=b-a;let h=clamp(dot(q-a,u)/dot(u,u),0.,1.);let d=length(q-a-u*h);let e=d-w;
 return select(old,vec4f(e,d,h*length(u),w),e<old.x);
}

fn laneDistance(p:vec2f)->vec2f{var best=vec2f(100.,0.);${segments.join('\n')}return vec2f(sqrt(best.x),best.y);}

fn fragment(c:VertexOutput)->Lit{
 ${oxGround}
 if(camera.space==21.){
 let q=c.at;let m=grained(q.xz*.0027).x+.47*grained(q.xz*.024).y+.27*grained(q.xz*.13).x;let steep=1.-smoothstep(.45,.91,c.normal.y);let coast=1.-smoothstep(1.,6.1,q.y+m*2.);let rock=max(steep,coast);let urban=step(-300.,q.z);let yard=step(425.,q.z);
 let turf=surface(grass,c,3.1);let gravel=surface(road,c,4.9);let blocks=surface(court,c,3.8);let patch=smoothstep(-.22,.24,m);let ivy=turf.color*mix(vec3f(.16,.25,.19),vec3f(.48,.57,.34),patch);let bed=gravel.color*mix(vec3f(.39,.35,.31),vec3f(.62,.69,.71),patch);let strata=.75+.25*sin(q.y*2.6+m*4.);let ridge=mix(bed,blocks.color*vec3f(.19,.23,.29),patch*.47)*strata;let path=1.-smoothstep(2.,3.9,abs(q.x+780.+m*1.7)+max(0.,q.z+628.));let mud=mix(ivy,bed*vec3f(1.,.71,.51),max(path,smoothstep(.1,.49,m)));let roadbed=mix(blocks.color*vec3f(.27,.32,.39),bed,saturate(.2+.52*yard+.6*m));let paint=mix(mix(mud,roadbed,urban),ridge,rock);let norm=normalize(mix(mix(turf.normal,blocks.normal,urban),gravel.normal,rock));return Lit(paint,q,norm,.37+.26*patch-.14*coast,0.,vec3f(0.));}
 if(camera.space==15.){
 let p=c.at.xz;let h=c.at.y;let g=surface(lawn,c,1.72);let r=surface(road,c,5.);let s=surface(beach,c,4.);let rock=surface(court,c,6.);
 let q=grained(p*.027).rg;let slope=1.-c.normal.y;let fleck=grained(p*.006).x;let hot=p.y>220.||p.x>780.;
 let shore=1.-smoothstep(1.2,5.7,h+q.r);let scree=smoothstep(.08,.44,slope+.1*q.g)*smoothstep(4.,24.,h);
 let snow=smoothstep(105.,165.,h+fleck*24.-slope*55.)*step(p.y,-503.);
 var turf=mix(vec3f(.106,.202,.046),vec3f(.029,.103,.033),fleck);
 if(p.x< -1170.&&p.y< -201.){turf=mix(vec3f(.134,.161,.046),vec3f(.184,.089,.085),smoothstep(.26,.82,fleck));}
 if(hot){turf=mix(vec3f(.034,.123,.029),vec3f(.106,.195,.072),fleck);}
 var base=turf*(.48+g.color.g*1.65+q.x*.3);var n=g.normal;
 base=mix(base,vec3f(.17,.152,.14)*(.48+rock.color.r+q.y),scree);n=mix(n,rock.normal,scree);
 base=mix(base,vec3f(.79,.85,.89)*(.83+.23*q.r+.07*r.color.r),snow);n=mix(n,s.normal,snow);
 base=mix(base,s.color*vec3f(1.07,1.,.87),shore);n=mix(n,s.normal,shore);
 // Saigon: mineral paving, shaded service lanes and the old market's terracotta apron.
 if(p.x>1196. && p.y> -114. && p.y<996.){
  let distSG=length((p-vec2f(1656.,357.))*vec2f(.92,1.));
  let built=(1.-smoothstep(336.,520.,distSG+fleck*57.))*(1.-shore)*(1.-scree);
  let gridSG=abs(fract(p/28.)-.5)*28.;let curb=max(gridSG.x,gridSG.y);
  let groutSG=abs(fract(p*vec2f(.58,1.16))-.5);
  let paving=vec3f(.418,.368,.313)*(.76+.32*rock.color.g+.15*q.y-.16*smoothstep(.46,.5,max(groutSG.x,groutSG.y)));
  let service=vec3f(.179,.169,.161)*(.7+.44*r.color.r+.11*q.x);
  base=mix(base,mix(paving,service,smoothstep(11.7,12.,curb)),built);n=mix(n,rock.normal,built*.78);
 }
 let market=min(min(length((p-vec2f(594.,-24.))*vec2f(.66,1.)),length((p-vec2f(1584.,480.))*vec2f(.69,1.))),min(length((p-vec2f(-1596.,720.))*vec2f(.65,1.)),length((p-vec2f(1770.,-426.))*vec2f(.85,1.))));
 let plaza=(1.-smoothstep(47.,52.,market+q.x*2.))*(1.-shore)*(1.-scree);
 let slab=abs(fract(p*vec2f(.83,1.66))-.5);let joint=smoothstep(.47,.5,max(slab.x,slab.y));
 base=mix(base,vec3f(.55,.443,.335)*(.65+rock.color.r*.64+.14*q.x-.27*joint),plaza);n=mix(n,rock.normal,plaza*.6);
 if(h<0.){base=mix(base,vec3f(.019,.114,.132),smoothstep(0.,6.,-h));}
 let tide=1.-smoothstep(.55,2.6,h+.66*q.r);let pebbles=smoothstep(.19,.72,slope+q.g*.33)*shore;
 let mud=smoothstep(.58,.81,.5+q.r*.6+fleck*.4)*(1.-plaza)*(1.-snow)*(1.-shore);
 base=mix(base,vec3f(.14,.094,.056)*(.43+.67*r.color.g),mud*.8);base=mix(base,rock.color*vec3f(.45,.52,.46),pebbles);base*=1.-.42*tide;
 return Lit(base,c.at,normalize(c.normal+.87*mix(n,rock.normal,pebbles)),mix(.84,.48,smoothstep(.3,.84,snow))-.53*tide-.25*mud-.33*plaza*(.5+q.r),0.,vec3f(0.));}
 if(camera.space==66.){let sand=surface(beach,c,3.);let p=c.at.xz;let t=camera.time;let net=sin(p.x*3.+sin(p.y*2.+t*.6))+cos(p.y*2.9+sin(p.x*2.5-t*.83));let ray=.51*pow(1.-abs(net)*.5,11.);return Lit(sand.color*vec3f(.43,.86,.93),c.at,sand.normal,.7,0.,vec3f(.04,.27,.24)*ray);}if(camera.space==16.||camera.space==17.){let dune=surface(beach,c,3.);let wet=smoothstep(.15,.85,c.at.y);return Lit(dune.color*mix(vec3f(.34,.31,.28),vec3f(.85,.8,.76),wet),c.at,dune.normal,.25+.65*wet,0.,vec3f(0.));}
 if(camera.space==14.){
 let p=c.at.xz;let h=c.at.y;let tile=surface(road,c,4.);let lawnA=surface(lawn,c,1.38);let jungle=p.x>740.&&p.y>220.;let grit=grained(p*.023).x;let fleck=grained(p*.47).x;
 let turfD=distance(camera.at,c.at);let mowing=select(.062*clamp(2.*sin(p.x*1.23+p.y*.24),-1.,1.)*(1.-smoothstep(43.,124.,turfD)),0.,jungle);let blades=clamp((lawnA.color.g-.18)*1.53,-.32,.58);var base=select(vec3f(.064,.132,.026),vec3f(.022,.077,.032),jungle)*(.66+grit*.43+fleck*.2+blades+mowing);
 let city=p.x> -353.&&p.x<646.&&p.y> -350.&&p.y<340.&&(p.x<125.||p.y> -118.)&&(p.x> -150.||p.y> -155.);
 if(city||distance(p,vec2f(342.,364.))<48.){base=vec3f(.33,.283,.239)*(.79+tile.color.r*.6+fleck*.14);if(min(fract(p.x/3.),fract(p.y/3.))<.019){base*=.72;}}
 if(p.y>302.&&p.x<40.&&p.x> -710.){base=vec3f(.108,.098,.092)*(.49+fleck+tile.color.r);}
 let rock=max(smoothstep(.062,.36,1.-c.normal.y),smoothstep(49.,95.,h));base=mix(mix(vec3f(.69,.46,.22),base,smoothstep(1.5,4.6,h)),vec3f(.062,.051,.049)*(.46+grit+fleck*.32),rock);
 let ink=civicMap((p+vec2f(1080.,800.))/vec2f(2560.,1600.)).rgb;
 if(ink.r>.13&&h>1.){base=select(vec3f(.28,.24,.2),vec3f(.047,.052,.061),ink.r>.68)*(.76+tile.color.r);if(ink.r<.68){
  if(p.x>790.&&p.y>220.){base=vec3f(.21,.128,.057)*(.7+grit);}
  else if(!city){let axis=p.x;let cut=min(fract(axis*.5),fract(p.y*.5));base=vec3f(.576,.477,.386)*(.975+.05*fleck)*mix(.77,1.,smoothstep(.0,.018,cut));}
 }if(ink.g>.45){base=select(vec3f(.93,.52,.06),vec3f(.8,.78,.71),ink.b>.35);}}
 return Lit(base,c.at,normalize(c.normal+select(lawnA.normal*3.4,tile.normal,city||ink.r>.1)*.19),.81,0.,vec3f(0.));}
 if(camera.space==13.){let p=c.at.xz;let x=p.x;let z=p.y;let a=surface(road,c,4.);let n=grained(p*.29).r;let dx=abs(x-60.*round(x/60.));let dz=min(min(abs(z-165.),abs(z+108.)),min(abs(z-45.),abs(z-123.)));let d=min(dx,dz);var col=vec3f(.09,.152,.065);var rough=.89;
 if(abs(x)>307.||z< -115.||z>172.){col=select(vec3f(.38,.245,.143),vec3f(.72,.49,.261),c.at.y<3.9);if(z< -116.&&abs(z+132.+9.*sin(x*.052))<2.6){col=vec3f(.58,.36,.21);}}
 else if(d<4.4||abs(z)<9.||z> -47.&&z<38.||z> -80.&&x> -178.&&x<58.&&z< -46.||x>60.&&x<120.&&z>45.&&z<123.){col=vec3f(.068,.078,.099)+a.color*.13;rough=.33;if(abs(z)<.42&&abs(z)>.12&&dx>5.||abs(z)<9.&&dx<.1&&abs(z)>8.){col=vec3f(.93,.49,.06);}if(abs(abs(z)-4.5)<.08&&fract(x/6.)<.47||abs(dx-6.)<1.3&&abs(z)<8.&&fract(z)>.47||abs(abs(z)-8.6)<.09&&dx>5.){col=vec3f(.73);}}
 else if(d<6.){col=vec3f(.38);}
 if(abs(x)<306.&&z> -106.&&z<168.){
 let az=abs(z);let joint=min(fract(x*.5),fract(z*.5));
 if((az>9.&&az<13.&&dx>5.||dx>4.45&&dx<6.35&&az>10.&&dz>4.6||dz>4.45&&dz<6.35&&dx>4.5)){col=vec3f(.44,.4,.36)*select(1.,.44,joint<.017);rough=.8;}
 if(az>9.&&dz>5.&&dx<.087&&fract(z*.16)<.55||dz<.08&&dx>5.&&fract(x*.16)<.55){col=vec3f(.78,.52,.16);}
 }return Lit(col*(.65+.65*n),c.at,normalize(c.normal+a.normal*.22),rough,0.,vec3f(0.));}

 let wx=c.at.x+5000.;let wz=c.at.z;let wt=-wz-100.;let wd=select(abs(wx-14.*smoothstep(1160.,1300.,wt)-smoothstep(175.,415.,wt)*(1.-smoothstep(1045.,1230.,wt))*(45.*sin(wt*.009)+17.*sin(wt*.016))),abs(length(vec2f(wx-120.,wz+208.))-120.),wz> -208.);
 let offRamp=-200.+405.*(1.-cos(3.141593*clamp((490.-wx)/1330.,0.,1.)))-wz;
 if(camera.space==7. && wx<315. && wx> -760. && wz< -53. && (wd<7. && offRamp>14. && wx<183. || wt>165. && wd<min(740.,wt*.72))){let g=surface(grass,c,4.);let a=surface(road,c,5.);let n=grained(c.at.xz*.026).x+.27*grained(c.at.xz*.39).x;let f=smoothstep(480.,1140.,wt+240.*(n-.66));let snow=vec3f(.69,.8,.93)*(.77+.21*n+.18*g.color.r);let rock=a.color*.52+vec3f(.054,.063,.077);let col=mix(mix(g.color*vec3f(.46,.56,.34),rock,smoothstep(250.,780.,wt)),snow,f*smoothstep(.51,.91,c.normal.y+.19*(n-.6)));let rut=abs(abs(wd-2.3)-.82);let tar=mix(a.color*.61,mix(vec3f(.13,.15,.17),snow,smoothstep(.1,.67,rut+n*.24)),f*.82);let line=smoothstep(17.,36.,offRamp)*select(0.,1.,(wd<.09&&fract(wt*.096)<.55)||abs(wd-4.46)<.08);let paint=mix(tar,vec3f(.99,.73,.26),line*(1.-f));let meadow=ground(c,1,6.);let outcrop=ground(c,2,6.);let fleckX=grained(c.at.xz*.018);let warm=mix((outcrop.color+.11)*vec3f(1.42,.69,.36),(meadow.color+.07)*mix(vec3f(.47,.77,.39),vec3f(1.54,1.02,.35),smoothstep(.08,.78,(490.-wx)/1330.+.17*(fleckX.x-.5))),smoothstep(.63,.94,c.normal.y)*(.6+.4*fleckX.x));let soil=mix(warm,col,smoothstep(165.,490.,wt)*smoothstep(0.,110.,min(315.-wx,min(760.+wx,wt*.72-wd))));return Lit(mix(soil,mix(paint,rock,smoothstep(4.6,5.,wd)),(1.-smoothstep(5.,6.7,wd+n*.6))*(1.-smoothstep(1360.,1383.,wt))),c.at,normalize(c.normal+mix(g.normal,a.normal,1.-smoothstep(5.,7.,wd))*.45),.85,0.,vec3f(0.));}

 if(camera.space==11.){let a=surface(road,c,4.);let n=grained(c.at.xz*.4).r;let snow=1.-smoothstep(-165.,215.,c.at.x);let grain=grained(c.at.xz*4.).x;let base=mix(vec3f(.24,.25,.27),vec3f(.75,.84,.96),snow);return Lit(base*(.78+.23*n+.15*grain),c.at,normalize(mix(c.normal,a.normal,.18)),.84,0.,vec3f(0.));}
 if(u32(camera.space)==9u){let s=ground(c,1,3.);let r=ground(c,2,5.);let f=smoothstep(.55,.84,c.normal.y);var moss=mix(r.color*.68,s.color*vec3f(.47,.54,.36),f);
 let pk=c.at.xz-vec2f(140.,620.);let beach=ground(c,0,3.);let fleck=grained(c.at.xz*.027).x-.5;
 let trail=min(abs(pk.x-15.+1.3*sin(pk.y*.25)),abs(pk.x-9.-.18*pk.y)+max(0.,-pk.y));
 let wear=1.-smoothstep(.6,2.2,trail+fleck*1.2);let bay=(1.-smoothstep(.28,1.48,c.at.y+fleck*.9))*smoothstep(9.,20.,-pk.y);
 let localBay=1.-smoothstep(36.,58.,length(pk));let dust=max(bay,.62*wear)*localBay;
 moss=mix(moss,beach.color*vec3f(.59,.48,.36)*(.89+fleck*.29),dust);
 return Lit(moss,c.at,normalize(mix(mix(r.normal,s.normal,f),beach.normal,dust)+c.normal),mix(.48,1.,smoothstep(1.5,3.,-c.at.y)),0.,vec3f(0.));}
 {let x=c.at.x-400.;let z=c.at.z+240.;let t=clamp((-x-4910.)/1330.,0.,1.);let a=abs(z-40.-405.*(1.-cos(3.141593*t)));
 // Westview junction: local two-lane asphalt fans into three lanes each way.
 let run=-c.at.x-4280.;
 if(u32(camera.space)==7u&&run>=0.&&run<241.&&a<=21.){
 let p=c.at.xz+vec2f(3000.,0.);let n=grained(p*.006);let lawn=surface(grass,c,4.);let tar=surface(road,c,4.);let stone=ground(c,2,6.);
 let grassNJ=(vec3f(.068,.106,.025)+lawn.color*.26)*(.7+n.x*.69)*vec3f(1.22,1.,.75);
 let grade=smoothstep(28.,231.,run);let width=mix(5.34,14.,grade);let shoulder=mix(.34,1.,grade);
 let crossing=min(run,a)-5.34;let corner=vec2f(run,a)-vec2f(11.34);
 let rim=select(select(a-width,crossing,run<12.),6.-length(corner),max(corner.x,corner.y)<0.);
 let dirt=vec3f(.29,.24,.18)*(.64+tar.color.r+n.g*.24);
 let express=stone.color*.076+vec3f(.046,.055,.066)+.017*grained(c.at.xz*1.5).y;
 let finish=smoothstep(170.,236.,run);var col=mix(tar.color*.61,express,grade);
 let edge=mix(.085,.017,finish);let line=mix(vec3f(.81,.74,.58),vec3f(.86),grade);
 if(abs(rim+shoulder)<mix(.078,.112,grade)&&max(run,a)>5.3){col=line;}
 if(run<5.3&&a>5.3&&run<.087&&fract((p.x+p.y)/8.)<.51){col=vec3f(.98,.64,.09);}
 if(run>5.3&&abs(a-.37*smoothstep(12.,54.,run))<.1&&(run>18.||fract((p.x+p.y)/8.)<.51)){col=vec3f(1.,.58,.08);}
 let stripe=width-shoulder;
 if(fract(x*.11)<.48&&((abs(a-5.)<.095&&stripe>5.96)||(abs(a-9.)<.095&&stripe>9.96))){col=line;}
 let verge=mix(mix(dirt,grassNJ,smoothstep(.86,2.06,rim)),grassNJ,finish);
 col=mix(col,verge,smoothstep(-edge,edge,rim));let off=smoothstep(.2,1.7,rim);
 return Lit(col,c.at,normalize(mix(mix(tar.normal,lawn.normal,off),c.normal,grade)),mix(.86,.84,grade),0.,col*mix(.07,.083,off)*(1.-grade));}
 if(u32(camera.space)==7u&&x<=-4680.&&x> -7398.&&z<2840.&&(x<=-4910.||a<=21.)){
 let sand=ground(c,0,4.);let stone=ground(c,2,6.);let grassCA=ground(c,1,6.);let f=grained(c.at.xz*.018);let flat=smoothstep(.63,.94,c.normal.y);
 var col=mix((stone.color+.11)*vec3f(1.42,.69,.36),(grassCA.color+.07)*mix(vec3f(.47,.77,.39),vec3f(1.54,1.02,.35),smoothstep(.08,.78,t+.17*(f.x-.5))),flat*(.6+.4*f.x));
 if(x> -5580.&&a>14.){
 let nj=c.at.xz+vec2f(3000.,0.);let njnoise=grained(nj*.006);let njlawn=surface(grass,c,4.);let east=(vec3f(.068,.106,.025)+njlawn.color*.26)*(.7+njnoise.x*.69)*vec3f(1.22,1.,.75);
 let meadow=smoothstep(5000.,5520.,-x+100.*(njnoise.x-.5)+22.*sin(z*.044));col=mix(east,col,meadow);
 if(x> -5140.&&a>21.){let p=nj;var dist=vec2f(80.);${linkWG}
 let d=dist.x;let tar=surface(road,c,4.);let lane=mix(tar.color*.61,vec3f(.29,.24,.18)*(.64+tar.color.r+njnoise.g*.24),smoothstep(5.25,5.42,d));col=mix(col,lane,(1.-smoothstep(6.2,7.4,d))*(1.-smoothstep(5030.,5140.,-x)));if(abs(nj.x+1480.)<34.&&abs(nj.y+85.)<42.){col=tar.color*.84;}return Lit(col,c.at,njlawn.normal,.93,0.,col*.083);}}
 if(z>940.&&c.at.y<6.){col=(sand.color+.12)*vec3f(1.18,.88,.55)*(.57+.43*smoothstep(.1,1.4,c.at.y));}
 let campus=abs(x+6420.)<151.&&abs(z-800.)<142.;let freeway=abs(x+6240.);let bend=smoothstep(7010.,7050.,-x);let pch=select(abs(z-mix(850.+30.*sin(max(0.,-x-6580.)*.014),860.,bend)),abs(length(vec2f(x+7050.,z-773.))-87.),x< -7050.);let rd=select(a,pch,x< -6580.);let latCA=select(rd,freeway,x< -6200.&&freeway<rd&&z>470.&&z<960.);let w=select(14.,9.-4.*bend*(1.-smoothstep(690.,830.,z)),x< -6580.);
 let drive=abs(x+6840.+13.*sin((z-938.)*.045));
 let sideCA=(abs(z-mix(692.+19.*sin(x*.018),686.,bend))<5.&&x< -6580.&&x>= -7050.)||((abs(x+6710.)<5.||abs(x+6950.)<5.)&&z>680.&&z<890.)||(abs(x+6580.)<7.&&z>670.&&z<=850.);
 let scrub=grained(c.at.xz*.039).y+.35*grained(c.at.xz*.012).x;
 if(x< -6585.&&z>595.&&z<985.||x< -7025.){
 col=mix(col,vec3f(.114,.15,.055),.77*smoothstep(.52,.94,scrub)*smoothstep(12.,30.,c.at.y));let oldCA=col;
 let block=abs(z-692.-19.*sin(x*.018));let lawnCA=(grassCA.color+.045)*vec3f(.39,.69,.33);col=mix(col,lawnCA,.7+.17*f.x);
 if(pch<37.||block<11.||abs(x+6710.)<8.||abs(x+6950.)<8.){col=(stone.color+.23)*vec3f(1.09,.99,.84);if(pch<19.&&pch>10.){col*=.54;if(fract((x+z*.22)*.32)<.04){col+=.38;}}if(abs(pch-19.)<.18){col=vec3f(.91,.85,.68);}}
 if(z>pch+810.&&z>890.&&z<917.){col=mix(col,lawnCA,.6);}col=mix(col,oldCA,max(smoothstep(940.,976.,z),max(1.-smoothstep(595.,647.,z),smoothstep(7030.,7095.+scrub*40.,-x))));}
 if(campus){col=vec3f(.14,.15,.166)+stone.color*.1;}
 if(sideCA||campus||latCA<w||x< -6100.&&((abs(x+6580.)<8.&&z>850.&&z<1042.)||(drive<6.&&z>809.&&z<970.))){col=stone.color*.076+vec3f(.046,.055,.066)+select(0.,.078,campus)+.017*grained(c.at.xz*1.5).y;if(latCA<w){let lane=abs(fract((latCA-1.)/4.)-.5);if((abs(latCA-w+1.)<.112 && !(offRamp>0.&&wx<183.&&wx>5.&&wd<5.))||lane>.476&&fract(select(x,z,freeway<rd&&x< -6200.)*.11)<.48){col=vec3f(.86);}if(abs(latCA-.37)<.112){col=vec3f(1.,.58,.08);}}}
 let pointMask=(1.-smoothstep(50.,113.,abs(x+6840.)))*smoothstep(980.,999.,z);let bands=grained(vec2f(x*.05,c.at.y*.38+x*.024)).x;col=mix(col,vec3f(.31,.205,.145)*(.48+bands+.3*scrub)*(.42+.58*smoothstep(1.,6.,c.at.y)),pointMask);
 return Lit(col,c.at,c.normal,.84,0.,vec3f(0.));}}
 if(u32(camera.space)==7u&&c.at.z>2600.){let s=ground(c,0,4.);let r=abs(length(c.at.xz-vec2f(-5200.,6000.))-185.);let dust=grained(c.at.xz*.003);let rip=sin(17.*c.at.z+7.*c.at.x+dust.y*14.);return Lit((s.color+.16)*vec3f(1.05,.67,.32)*(.88+dust.x*.24+.038*rip-.2*(1.-smoothstep(6.,11.,r))-.12*exp(-abs(r-1.)*4.)),c.at,s.normal,.94,0.,vec3f(0.));}
 if(u32(camera.space)==7u&&c.at.x< -7000.){let v=ground(c,1,4.);let r=ground(c,2,6.);let f=smoothstep(.66,.92,c.normal.y);let q=mix(r.color*.61,v.color*vec3f(.38,.59,.39),f);return Lit(mix(q,vec3f(.63,.71,.76),smoothstep(140.,260.,c.at.y)*f),c.at,c.normal,.9,0.,vec3f(0.));}
 if(u32(camera.space)==7u){
 if(c.at.x> -3228. && (c.at.z>1123. || (c.at.z>940. && c.at.y< -.6))){
  let shore=surface(beach,c,3.);let drift=grained((c.at.xz+vec2f(3000.,0.))*.004);
  let wet=1.-smoothstep(-1.29,-.61,c.at.y+.09*(drift.x-.5));
  let deep=1.-smoothstep(-6.,-1.9,c.at.y);
  let grains=shore.color*(.89+.26*drift.g)*mix(vec3f(1.),vec3f(.48,.44,.4),wet);
  let tintSea=mix(grains,vec3f(.01,.095,.15),deep);
  return Lit(tintSea,c.at,shore.normal,.91-.54*wet,0.,tintSea*.08);
 }
 if(c.at.y< -.6){return Lit(vec3f(.01,.095,.15),c.at,c.normal,.2,.14,vec3f(.01,.05,.085));}let p=c.at.xz+vec2f(3000.,0.);var dist=vec2f(80.);${linkWG}
if(p.x< -812.&&p.x< -926.-147.*tanh((p.y-135.)/217.)&&p.y<790.){
 let q=p+vec2f(1480.,85.);let town=p+vec2f(1280.,610.);let t=surface(road,c,4.);let lawn=surface(grass,c,4.);let n=grained(p*.006);let d=min(dist.x,length(abs(town-vec2f(0.,20.))-vec2f(130.,90.))-9.);
 let paint=(vec3f(.068,.106,.025)+lawn.color*.26)*(.7+n.x*.69)*vec3f(1.22,1.,.75);
 if(abs(q.x)<34.&&abs(q.y)<42.){return Lit(t.color*.84,c.at,t.normal,.8,0.,vec3f(.01));}
 if(d<7.4){let tar=t.color*.61;let edge=smoothstep(5.25,5.42,d);var col=mix(tar,vec3f(.29,.24,.18)*(.64+t.color.r+n.g*.24),edge);if(dist.y>5.3&&d==dist.x&&(abs(d-5.)<.078||d<.087&&fract((p.y+p.x)/8.)<.51)){col=select(vec3f(.81,.74,.58),vec3f(.98,.64,.09),d<1.);}
 return Lit(mix(col,paint,smoothstep(6.2,7.4,d)),c.at,t.normal,.86,0.,col*.07);}
 return Lit(paint,c.at,lawn.normal,.93,0.,paint*.083);}
if(abs(p.x)<19.&&p.y>130.&&p.y<192.){let tarA=surface(road,c,4.);return metroStreet(c.at,p,vec2f(abs(p.x),abs(p.y-200.)),tarA.color,tarA.normal,14.);}
if(dist.x<11.4){let asphalt=surface(road,c,4.);return metroStreet(c.at,p,select(dist,vec2f(dist.x,80.),p.x< -300.&&p.y>810.),asphalt.color,asphalt.normal,9.);}
if(p.x< -760.&&p.x> -1100.&&p.y>390.&&p.y<680.){let q=p+vec2f(930.,-510.);let u=q-vec2f(36.,12.);let v=ground(c,1,3.);let f=length(vec2f((q.x+.27*q.y)/139.,q.y/100.));let lawn=vec3f(.059,.14,.036)*(.66+v.color.g*1.51);let walk=abs(f-.85)<.035||length(u)<47.||abs(u.y)<4.&&u.x<0.||abs(u.x)<4.&&u.y>0.;let cL=select(lawn,vec3f(.38,.344,.28)*(.68+v.color.r),walk);return Lit(cL,c.at,v.normal,.9,0.,cL*.07);}if(p.y< -680.&&p.y> -1210.&&p.x>390.){let q=p-vec2f(720.,-930.);let a=ground(c,2,5.);let t=ground(c,1,5.);let lane=min(min(abs(q.y),abs(abs(q.y)-189.)),abs(abs(q.x)-90.));let d=min(lane,abs(abs(q.x)-264.));let edge=max(abs(q.x)-269.,abs(q.y)-196.);var col=vec3f(.058,.087,.041)*(.74+.63*grained(p*.005).r);if(d<8.&&edge<0.){col=vec3f(.09)*(.74+.53*grained(p*.004).r);if(abs(d-5.7)<.12||d<.1&&fract((q.x+q.y)/8.)<.54){col=vec3f(.69,.52,.23);}if(d>6.){col+=vec3f(.13);}}if(q.x>320.||c.at.y<.14){col=vec3f(.124)*(.7+.65*grained(p*.003).r);}return Lit(col,c.at,t.normal,.89,0.,col*.06);}if(p.y>940.&&p.x> -228.){
let tar=ground(c,2,5.);let sand=ground(c,0,3.);let n=grained(p*.004);let lawn=ground(c,1,3.);var col=sand.color*(.89+.26*n.g);var norm=sand.normal;
if(p.y<1104.&&p.x> -107.&&p.x<1177.){let dx=abs(fract((p.x+40.)/80.)*80.-40.);let d=min(min(abs(p.y-1050.),abs(p.y-986.)),dx);col=(vec3f(.05,.086,.024)+lawn.color*.23)*(.7+.61*n.r);if(p.x> -80.&&p.x<1120.&&p.y>978.&&p.y<1092.&&d<9.&&c.at.y>.08){col=tar.color*.6;norm=tar.normal;if(d>6.){col=vec3f(.31)*(.84+tar.color.r);}else if(abs(d-.14)<.072){col=vec3f(.87,.54,.07);}}if(p.y<1104.&&(p.y>=1090.||p.x>225.&&p.x<613.&&p.y>1059.)){col=vec3f(.33,.3,.26)*(.74+.48*n.g);if(min(fract(p.x/2.),fract(p.y/2.))<.021){col*=.72;}}}
return Lit(col,c.at,norm,.91,0.,col*.08);}
if(p.y< -677.||p.y>462.||p.x< -492.||p.x>1124.||p.x>806.&&p.y< -228.||p.x>733.&&p.y>351.){
 let lawn=ground(c,1,4.);let avenueSample=surface(road,c,4.);let sand=ground(c,0,4.);let n=grained(p*.005);var col=(vec3f(.044,.092,.023)+lawn.color*vec3f(.16,.29,.12))*(.61+.83*n.r);let D=abs(fract((p+40.)/80.)*80.-40.);let d=min(D.x,D.y);
 let cityGrid=(p.x>160.&&p.x<558.&&p.y>465.&&p.y<968.)||(p.y< -1375.&&p.x>346.&&p.x<820.)||(p.x>1140.&&p.x<1280.&&p.y>80.&&p.y<486.);
 if(p.y>1090.&&p.x>130.||p.y>790.&&p.x>674.&&c.at.y<.38){col=sand.color;}
 if(cityGrid&&d<10.&&c.at.y>.14){return metroStreet(c.at,p,D,avenueSample.color,avenueSample.normal,9.);}
 let meadow=grained(p*.0017);let loam=vec3f(.17,.143,.096)*(.76+n.r*.49);col=mix(col,vec3f(.124,.151,.043)*(.58+n.g*.7),smoothstep(.37,.8,meadow.r+.12*sin(p.y*.063+p.x*.03)));col=mix(col,loam,max(1.-smoothstep(.09,.29,c.at.y+.085*n.g),1.-smoothstep(.69,.91,c.normal.y)));if(c.at.y<.01){col=vec3f(.173,.143,.094)*(.54+n.g);}return Lit(col,c.at,lawn.normal,.9,0.,col*.06);}
if((p.x< -209.&&p.x> -452.&&abs(p.y)<372.)||(p.y>370.&&p.y<452.&&p.x> -292.&&p.x<52.)||(p.y>444.&&p.y<529.&&p.x> -202.&&p.x< -36.)){
 let asp=surface(road,c,4.);return metroStreet(c.at,p,abs(fract(p/80.)*80.-40.),asp.color,asp.normal,9.);}
if((p.y>373.&&p.x<200.)||(p.x>161.&&p.x<232.&&p.y< -145.&&p.y> -406.)||(p.x>689.&&p.y> -211.&&p.y<365.&&length(p-vec2f(840.,60.))>259.&&!(p.x<850.&&min(abs(p.y+120.),abs(p.y-200.))<8.))||(p.x>240.&&p.x<690.&&p.y>415.&&p.y<429.+7.*sin(p.x*.05))){
let grass=ground(c,1,3.);let n=grained(p*.004);var col=(vec3f(.042,.09,.021)+grass.color*vec3f(.17,.28,.1))*(.67+n.g*.75);if(p.y>376.&&p.x<180.&&abs(length((p+vec2f(64.,-375.))*vec2f(.91,1.))-115.)<2.6){col=vec3f(.31,.27,.2)*(.73+n.r*.5);}if(c.at.y<.02){col=vec3f(.14,.123,.085)*(.42+n.r);}return Lit(col,c.at,grass.normal,.93,0.,col*.05);}
if(p.x>689.&&p.y> -211.&&p.y<331.){
let q=p-vec2f(840.,60.);let v=ground(c,2,5.);let r=length(q);let wear=grained(p*.032).r;
let angle=atan2(q.y,max(.001,q.x));let row=round((r-142.)/18.);let laneR=142.+18.*row;let strip=abs(r-laneR);let pitch=round(laneR*.52359878/2.8);let sector=abs(fract(angle/.52359878+.5)-.5)*.52359878*laneR;
let stall=abs(fract(angle/.52359878*pitch+.5)-.5)*2.8;
let drive=min(abs(q.y+180.),abs(q.y-140.));let feed=q.x<10.&&drive<8.;let lot=r<=259.&&q.x>=0.;
var col=vec3f(.083,.085,.088)*(.74+.53*grained(p*.004).r);
if(r<116.){col=vec3f(.32)*(.87+.28*wear);}
else if(!lot&&!feed&&r>129.){col=vec3f(.061,.126,.028)*(.61+.78*grained(p*.006).g+.16*sin(q.x*.46));}
else if(abs(r-117.)<.17||abs(r-128.)<.16&&!feed||feed&&drive<.135&&q.x< -8.||lot&&abs(r-257.)<.17){col=vec3f(.83,.54,.08);}
else if(lot&&row>=0.&&row<=6.&&sector>6.&&strip<5.38&&(stall<.064||strip<.083)){col=vec3f(.74);}
else if(lot&&sector<.11&&r>131.&&fract(r/8.)<.51&&q.x>8.){col=vec3f(.76);}
col*=.76+.42*wear;return Lit(col,c.at,v.normal,.88,0.,col*.07);}
if(p.x>380.&&p.y< -222.){let s=ground(c,2,4.);let v=grained(p*.002);let d=max(abs(p.x-600.),-444.-p.y);let k=max(abs(p.y+361.),max(430.-p.x,p.x-755.));let lane=min(d,k);let wear=grained(p*.021);var col=(vec3f(.124,.115,.105)+s.color*.58)*(.78+.46*v.x+.13*wear.y);if(lane<9.){col*=.59;if(abs(lane-.18)<.088||lane>8.4&&lane<8.6){col=vec3f(.86,.57,.135)*(.59+wear.x*.52);}}else if(min(fract(p.x/8.),fract(p.y/8.))<.009){col*=.55;}return Lit(col,c.at,s.normal,.81,.01,col*.06);}if(p.y>426.&&p.x>265.){let sand=ground(c,0,2.);return Lit(sand.color,c.at,sand.normal,.87,0.,vec3f(.05));}if(p.x>=76. && p.x<235. && p.y< -449.){
let q=p.y+560.;let h=clamp((q-49.)/58.,0.,1.);let d=abs(p.x-160.+40.*h*h*(3.-2.*h))/length(vec2f(1.,4.138*h*(1.-h)));let width=3.64+1.4*smoothstep(50.,72.,q)+3.96*smoothstep(88.,111.,q);
let soil=ground(c,1,4.);let asphalt=ground(c,2,4.);let n=grained(p*.004);let moss=(vec3f(.039,.079,.019)+soil.color*vec3f(.17,.29,.13))*(.72+n.r*.7);let fade=smoothstep(53.,96.,q);let gravel=vec3f(.23,.19,.13)*(.71+soil.color.r);let edge=d-width+(n.g-.5)*(.9-.87*fade);var tar=asphalt.color*.52+vec3f(.025);tar*=.87+.49*n.r-.27*(1.-smoothstep(.12,.47,abs(abs(d-width*.49)-1.04)));if(abs(d-.16)<.078){tar=mix(tar,vec3f(.93,.51,.04),fade);}if(edge>-.34||width>7.&&abs(d-4.4)<.09&&fract(p.y/6.)<.52){tar=mix(tar,vec3f(.82),fade);}let curb=mix(gravel,vec3f(.31)*(.87+asphalt.color.r),smoothstep(82.,108.,q));let road=mix(mix(gravel,tar,smoothstep(46.,68.,q)),curb,smoothstep(-.07,.13,edge));let k=smoothstep(.3,1.7,edge-fade*1.3)*smoothstep(42.,46.,q);let field=mix(moss,mix(road,moss,k),smoothstep(43.,47.,q));return Lit(field,c.at,select(soil.normal,asphalt.normal,edge<.4&&q>50.),.91,0.,field*.058);}
if(p.x>=-77. && p.x<76. && p.y< -449.){
let q=p+vec2f(0.,560.);let w=abs(q.x);let tX=smoothstep(50.,105.,q.y);let mid=40.*tX;let slope=4.36364*sqrt(tX*(1.-tX))*sin(3.14159*clamp((q.y-50.)/55.,0.,1.));let dX=abs(w-mid)/sqrt(1.+slope*slope);let wid=3.05+1.89*smoothstep(55.,68.,q.y)+4.06*smoothstep(90.,111.,q.y);let e=dX-wid;
let gravel=ground(c,1,4.);let asphalt=ground(c,2,4.);let patch=grained(p*.004);let lawn=(vec3f(.044,.094,.025)+gravel.color*vec3f(.16,.29,.12))*(.84+patch.x*.37)*(.94+.06*sin(p.x*.68+p.y*.19));let sand=vec3f(.31,.277,.227)*(.66+gravel.color.r*1.36);
var col=lawn;var norm=gravel.normal;
if(q.y>39. && e<3.2){let wear=grained(p*.023);var tar=asphalt.color*.52+vec3f(.025);let a=smoothstep(65.,75.,q.y);if(abs(dX-.16)<.078){tar=mix(tar,vec3f(.93,.51,.04),a);}if(e>-.37||wid>7.&&abs(dX-4.4)<.09&&fract(p.y/6.)<.52){tar=mix(tar,vec3f(.82),a);}let tracks=abs(abs(dX-wid*.49)-1.02);tar*=.88+.48*grained(p*.0027).x+.26*wear.y-.28*(1.-smoothstep(.09,.42,tracks))-.32*exp(-abs(e+.1)*1.8);
let verge=vec3f(.32,.311,.29)*(.87+asphalt.color.r);let stone=mix(sand,verge,smoothstep(85.,107.,q.y));col=mix(mix(sand,tar,smoothstep(50.,68.,q.y)),stone,smoothstep(-.04,.1,e));col=mix(col,lawn,smoothstep(.35,1.5,e-1.25*smoothstep(54.,88.,q.y)+wear.y*.37));norm=asphalt.normal;}
if((w<2.65&&q.y>14.&&q.y<=39.)||(w<34.&&q.y>17.&&q.y<=39.)){col=sand;}
return Lit(col,c.at,norm,.91,0.,col*.065);}
if(abs(p.x+40.)<70.&&abs(p.y+200.)<150.){let q=p+vec2f(40.,200.);let r=length((q+vec2f(0.,86.))/vec2f(46.,39.));let walk=min(min(abs(abs(q.x)-54.+5.*sin(q.y*.063)),abs(q.y-10.*cos(q.x*.063))),min(max(-q.y-48.,abs(q.x-9.*sin(q.y*.048))*.68),min(abs(r-1.13)*40.,max(abs(q.y+86.),43.-abs(q.x)))));let g=ground(c,1,4.);let n=grained(p*.006);let lawn=(vec3f(.044,.094,.025)+g.color*vec3f(.16,.29,.12))*(.77+n.x*.49);let col=mix(vec3f(.35,.275,.177)*(.64+.68*g.color.r),lawn,smoothstep(1.72,2.35,walk+.41*n.g));return Lit(select(col,vec3f(.11,.096,.07),r<1.),c.at,g.normal,.93,0.,col*.06);}
var D=abs(fract(p/80.)*80.-40.);
let lo=select(select(vec2f(280.,-200.),vec2f(-200.,-440.),p.x<200.),vec2f(-360.,-40.),p.x< -240.);
let hi=select(select(vec2f(680.,360.),vec2f(120.,360.),p.x<200.),vec2f(-200.,200.),p.x< -240.);
let outside=max(lo-p,p-hi);
if(outside.y>9.&&!(p.y< -440.&&p.x> -160.&&p.x<160.)&&!(p.y< -200.&&abs(p.x-600.)<40.)){D.x=80.;}
if(outside.x>9.&&!(p.x>= -240.&&p.x<= -200.&&p.y>= -49.&&p.y<=209.)&&!(p.x>120.&&p.x<280.&&min(abs(p.y+120.),min(abs(p.y-40.),abs(p.y-200.)))<12.)){D.y=80.;}
if(outside.x>12.){D.x=80.;}if(outside.y>12.){D.y=80.;}
let d=min(D.x,D.y);let s=surface(road,c,4.);let t=ground(c,1,4.);if(abs(p.x)<76.&&p.y< -472.){let q=p+vec2f(0.,560.);let w=abs(q.x);let walk=(w<2.65&&q.y>14.)||(w<34.&&q.y>17.&&q.y<40.);let drive=w<4.6&&q.y>39.;let turf=ground(c,0,3.);let grassColor=vec3f(.059,.116,.022)*(.68+turf.color.g*2.2+.08*sin(floor(q.x/3.)*3.14+1.57));let rock=vec3f(.31,.277,.227)*(.66+t.color.r*1.36);return Lit(select(grassColor,rock,walk||drive),c.at,turf.normal,.94,0.,vec3f(0.));}if(p.x< -77.&&p.y< -430.){let q=p+vec2f(160.,560.);let width=6.+3.*smoothstep(108.,130.,q.y);var lane=accessLane(q,vec2f(40.,140.),vec2f(40.,108.),width,vec4f(1e4));var crossD=1e4;
lane=accessLane(q,vec2f(40.,108.),vec2f(38.,103.),6.,lane);
lane=accessLane(q,vec2f(38.,103.),vec2f(32.,97.),6.,lane);
lane=accessLane(q,vec2f(32.,97.),vec2f(12.,84.),6.,lane);
lane=accessLane(q,vec2f(12.,84.),vec2f(-2.,78.),6.,lane);
lane=accessLane(q,vec2f(-2.,78.),vec2f(-19.,75.),6.,lane);
lane=accessLane(q,vec2f(-19.,75.),vec2f(-93.,75.),6.,lane);
lane=accessLane(q,vec2f(-93.,75.),vec2f(-103.,72.),6.,lane);
lane=accessLane(q,vec2f(-103.,72.),vec2f(-137.,50.),6.,lane);
lane=accessLane(q,vec2f(-137.,50.),vec2f(-142.,43.),6.,lane);
lane=accessLane(q,vec2f(-142.,43.),vec2f(-142.,13.),6.,lane);
lane=accessLane(q,vec2f(-142.,13.),vec2f(-138.,6.),6.,lane);
lane=accessLane(q,vec2f(-138.,6.),vec2f(-126.,-4.),6.,lane);
lane=accessLane(q,vec2f(-19.,75.),vec2f(19.,70.),5.,lane);
lane=accessLane(q,vec2f(19.,70.),vec2f(36.,62.),5.,lane);
lane=accessLane(q,vec2f(36.,62.),vec2f(46.,52.),5.,lane);
lane=accessLane(q,vec2f(46.,52.),vec2f(50.,44.),5.,lane);
lane=accessLane(q,vec2f(50.,44.),vec2f(51.,28.),5.,lane);
lane=accessLane(q,vec2f(51.,28.),vec2f(51.,-39.),5.,lane);
lane=accessLane(q,vec2f(51.,-39.),vec2f(47.,-45.),5.,lane);
lane=accessLane(q,vec2f(47.,-45.),vec2f(-35.,-45.),5.,lane);
lane=accessLane(q,vec2f(-35.,-45.),vec2f(-41.,-39.),5.,lane);
lane=accessLane(q,vec2f(-41.,-39.),vec2f(-44.,-11.),5.,lane);
lane=accessLane(q,vec2f(-44.,-11.),vec2f(-48.,-5.),5.,lane);
lane=accessLane(q,vec2f(-48.,-5.),vec2f(-64.,0.),5.,lane);
lane=accessLane(q,vec2f(-64.,0.),vec2f(-140.,9.),5.,lane);
lane=accessLane(q,vec2f(-11.,75.),vec2f(-14.,53.),3.,lane);
lane=accessLane(q,vec2f(2.,80.),vec2f(2.,105.),4.,lane);
lane=accessLane(q,vec2f(2.,105.),vec2f(7.,110.),4.,lane);
lane=accessLane(q,vec2f(7.,110.),vec2f(39.,115.),4.,lane);
crossD=min(crossD,distance(q,vec2f(40.,115.)));crossD=min(crossD,distance(q,vec2f(2.,80.)));crossD=min(crossD,distance(q,vec2f(-19.,75.)));crossD=min(crossD,distance(q,vec2f(-11.,75.)));crossD=min(crossD,distance(q,vec2f(-142.,9.)));crossD=min(crossD,distance(q,vec2f(-44.,-6.)));
if(lane.x<1.85){let e=lane.x;let dst=lane.y;let w=lane.w;let grime=grained(p*.0027);let fine=grained(p*.023);var col=s.color*.52+vec3f(.025);
if(e>0.){col=vec3f(.32,.311,.29)*(.87+s.color.r);if(min(fract(p.x/2.),fract(p.y/2.))<.016){col*=.59;}if(e<.18){col=vec3f(.55);}if(e<.036){col*=.32;}}
else{if(crossD>6.5){if(abs(dst-.16)<.078&&w>3.){col=vec3f(.93,.51,.04);}if(e> -.37||w>7.&&abs(dst-w*.49)<.09&&fract((p.x+p.y)/6.)<.52){col=vec3f(.82);}}
if(q.y>123.&&q.y<127.&&fract(q.x*.86)<.52){col=vec3f(.81);}if(abs(q.y-122.)<.19){col=vec3f(.82);}let tracks=abs(abs(dst-select(w*.5,w*.49,w>7.))-1.02);col*=1.-.28*(1.-smoothstep(.09,.42,tracks))-.32*exp(-abs(e+.1)*1.8);if(e> -.74&&e< -.16&&fract((p.x+p.y)/19.)<.046){col=vec3f(.033+.024*sin((p.x+p.y)*71.));}}
col*=.88+.48*grime.x+.26*fine.y;return Lit(col,c.at,s.normal,.84,0.,col*.09);}
let m=grained(p*.004);let stripe=.94+.06*sin(p.x*.68+p.y*.19);let grass=(vec3f(.044,.094,.025)+t.color*vec3f(.16,.29,.12))*(.84+m.x*.37)*stripe;return Lit(grass,c.at,t.normal,.92,0.,grass*.06);}return metroStreet(c.at,p,D,s.color,s.normal,9.);}
 if(u32(camera.space)==4u){let p=c.at.xz-vec2f(1200.,0.);let s=ground(c,3,3.);let b=ground(c,4,4.);let path=min(abs(p.x-2.*sin(p.y*.12)),abs(p.y-.15*p.x+2.*sin(p.x*.14)));let t=max(1.-smoothstep(13.,14.,length(p)),1.-smoothstep(2.,3.,path+s.height));let green=vec3f(.088,.39,.028)*(.69+s.color.g+s.height*.47+.22*sin(p.x*.5));return Lit(mix(mix(vec3f(.38,.19,.105),green,smoothstep(.49,.81,c.normal.y)),vec3f(.62,.4,.21)*(.48+b.color.r),t),c.at,normalize(mix(s.normal,b.normal,t)+c.normal),.83,0.,vec3f(0.));}
 let ray9=camera.at-c.at;
 let view9=normalize(ray9);
 let near9=(1.-smoothstep(3.,16.,length(ray9)))*smoothstep(.06,.32,view9.y)*min(1.,camera.detail*1.6);
 let coarse9=ground(c,0,1.18);
 var probe9=c;
 probe9.at=c.at+vec3f(view9.x,0.,view9.z)*((coarse9.height-.5)*.038*near9/max(.28,view9.y));
 let a=ground(probe9,0,1.18);
 let micro9=ground(probe9,0,.235);
 occlusion(clamp(.84+.24*a.height+.07*micro9.height,.74,1.));
 let b=ground(c,0,3.37);
 let patches=shoreWear(c.at*.53);
 let variation=clamp(.38+patches*.36,.07,.78);
 let base=mix(a.color,b.color,variation)*mix(vec3f(.93,.91,.86),vec3f(1.06,1.06,1.08),.5+patches*.7);
 let normal=normalize(mix(mix(a.normal,b.normal,variation),micro9.normal,.21*near9));
 let uv=(c.at.xz+vec2f(235.,183.))*5.5/vec2f(4096.,3072.);
 let mask=textureSample(amityPaint,repeatSampler,uv).rgb*step(0.,min(uv.x,uv.y))*step(max(uv.x,uv.y),1.0);
 let damp=1.-smoothstep(-1.46,-.28,c.at.y+.15*patches);
 let aa=clamp(.46*length(fwidth(c.at.xz)),.002,.11);
 var lane=vec2f(10.,0.);
 if(max(mask.r,mask.g)>.3){lane=laneDistance(c.at.xz);}
 let mineral9=textureSample(shellDust,repeatSampler,probe9.at.xz*.82).rgb;
 let fleck9=near9*(mineral9.r-.33);
 let grain=shoreWear(c.at*45.)*(1.-smoothstep(.01,.055,aa))+fleck9;

 let edge=1.-smoothstep(.056-aa,.056+aa,abs(lane.x-3.57)+grain*.007);
 let dash=abs(fract(lane.y/8.4)-.5)*8.4-1.52;
 let paint=1.-smoothstep(-aa,aa,max(lane.x-.061+grain*.009,dash));
 let wear=clamp(.84+patches*.13+.23*grain+.34*(a.color.r-b.color.r),.28,.99);
 let tar=vec3f(.069,.074,.079)*(.7+clamp(dot(base,vec3f(.9)),.03,.85))*(.84+.16*patches);
 let grade=mix(base,tar,clamp(max(mask.r,mask.g)*1.08,0.,1.));
 let asphalt=mix(mix(grade,vec3f(.82,.81,.71),edge*wear)*mix(vec3f(1.),vec3f(.42,.49,.55),damp),vec3f(.96,.62,.055)*clamp(.57+a.color.r*2.,.5,1.),paint*wear);
 return Lit(asphalt*(1.+near9*.125*(micro9.height-.5)+fleck9*.33),c.at,normal,mix(clamp(a.roughness+fleck9*.13,.12,1.),.24,damp),a.metalness,vec3f(0.));
}`
