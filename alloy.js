import {cowlFit} from "./cowlFit"
import {royalFold} from "./royalFold"
import {regalia} from "./regalia"
import {courtVisor} from './courtVisor'
import {field} from "./field"
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u16',local=true,bounds=6
export const shader=material().replace('struct VertexOutput {','struct VertexOutput { shellPos:vec3f,').replace('c.flat =','c.shellPos=v.at; c.flat =').replace('return Painted_(color,',`let dir=reflect(normalize(c.at-camera.at),c.normal);let sh=pow(abs(sin(dir.x*3.+dir.y*4.)),32.);color=color*(.89+.18*fract(sin(dot(floor(c.at.xy*1100.),vec2f(3.71,5.17)))*139.))+vec3f(.085,.093,.11)*sh;
let part=u32(alloy(c.thing));let pt=c.shellPos;
let dm=part/10u;
if(part==1911u||part==1921u){
 if(c.color.r>.16){
  let R=reflect(normalize(c.at-camera.at),normal);
  let softbox=pow(max(0.,dot(R,normalize(vec3f(-.48,.42,.88)))),18.);
  let strip=pow(max(0.,1.-abs(R.x-.51+.17*R.y)),12.);
  let sweep=exp(-abs(R.y+.14*R.x-.18)*8.);
  let window=exp(-abs(R.x+.13+.15*R.y)*14.);
  let rim=pow(1.-saturate(abs(dot(normal,normalize(camera.at-c.at)))),3.);
  let up=smoothstep(-.65,.75,R.y);
  let fill=mix(vec3f(.061,.044,.05),vec3f(.1,.13,.175),up);
  let shine=fill+vec3f(.32,.48,.55)*softbox+vec3f(.63,.41,.31)*strip+vec3f(.22,.26,.33)*rim+vec3f(.14,.16,.21)*sweep+vec3f(.4,.39,.37)*window;
  let polish=.97+.06*hash(u32(abs(pt.x)*6200.),u32(abs(pt.y)*6000.)).x;
  let occlusion=(1.-.96*smoothstep(.041,.069,pt.y))*(1.-.64*smoothstep(.066,.103,abs(pt.x)));
  let crease=1.-.38*exp(-abs(pt.y+.101)*360.);
  return Painted_(c.color.rgb*.085*occlusion,c.at,normal,.225,.98,shine*c.color.rgb*polish*occlusion*crease,1.,false);
 }
 if(c.color.g<c.color.r*1.4){return Painted_(c.color.rgb,c.at,normal,.94,0.,vec3f(0.),1.,false);}
}
if(dm==180u){color=c.color.rgb*(1.+.083*sin((pt.x+pt.z)*870.)*cos(pt.y*1030.));}
if(dm==165u){let weave=sin(pt.x*1200.)*cos(pt.y*1100.);color=c.color.rgb*(.93+.14*weave)+vec3f(.085*sh);}
if(dm==170u||dm==171u){let weave=sin(pt.x*1340.)*cos(pt.y*1470.);color=c.color.rgb*(1.+.073*weave);if(dm==171u&&part%10u==1u&&pt.z<-.12&&pt.y>-.025&&abs(pt.x)>.012){color+=vec3f(.089,.033,.006)*(.6+sh);}}
if(dm>=150u&&dm<170u&&dm!=165u&&dm!=151u&&dm!=152u&&dm!=154u){
let n=dot(normal,normalize(vec3f(-.45,.74,.51)));let edge=abs(dot(normal,normalize(camera.at-c.at)));let brush=sin(670.*pt.y+sin(70.*pt.x)*4.+pt.z*320.);let paintstyle=dm==153u||dm==159u;
var d=c.color.rgb*select(select(.23,1.22,n>-.06),1.48,n>.45);
if(dm==150u&&sin(pt.x*640.)*sin(pt.y*640.)>.56&&n<.4){d*=.38;}
if(dm>=155u&&dm<=157u&&n<.08+brush*.09){d=c.color.rgb*(.52+.19*brush);}
if(sh>.72&&edge>.32&&(dm<160u||dm!=169u&&dm!=162u)){d+=vec3f(.44);}
if(paintstyle){d=mix(d,c.color.rgb*(1.+n+.14*brush),.79)+vec3f(sh*select(.04,.52,dm==153u));}
if(edge<select(.21,.07,paintstyle)){d=vec3f(.003);}
if(dm>=160u){let ink=dm==163u||dm>=168u;let hatch=sin((pt.x+pt.y)*483.)+sin((pt.x-pt.y)*544.);
if(dm<=161u&&n<.21&&hatch>select(1.13,.54,dm==160u)){d*=.19;}
if(dm==164u&&n<.22&&hatch>.8){d*=.24;}
if(dm==166u||dm==167u){d=c.color.rgb*select(.48,1.43,n>-.15);if(dm==166u){d+=vec3f(.19*sh)+c.color.rgb*.43*n;}}
if(ink&&n<-.19||edge<select(.159,.251,ink)){d=vec3f(.003);}}
if(length(c.emissive)>.01){d=c.emissive;if((dm==166u||dm==168u)&&part%10u==1u){d=vec3f(5.,.008,.001);}if(dm==153u){d=vec3f(4.,.03,.01);}if(dm==158u&&part%10u==1u){d=vec3f(3.,.02,1.65);}}
return Painted_(vec3f(0.),c.at,normal,1.,0.,d,1.,false);}
if(dm<150u&&part>=1010u&&part/10u!=140u&&part/10u!=141u&&part/10u!=131u){
 let ed=part/10u;let modern=ed>=106u;let bold=ed==105u||ed==127u||ed==132u;let view=normalize(camera.at-c.at);let face=abs(dot(normal,view));let shade=dot(normal,normalize(vec3f(-.56,.78,.43)));let ink=vec3f(.002,.002,.005);
 let band=abs(dot(normal,normalize(view+vec3f(-.67,.22,.4))));let stroke=select(.16,.23,bold);let block=shade<select(select(-.25,-.08,ed==103u||ed==104u),.12,bold);
 let uv=pt.xy*vec2f(290.,177.)+pt.z*147.;let tex=sin(uv.x+uv.y+2.*sin(pt.y*44.));let hatch=tex>.36||modern&&sin(uv.x-uv.y)>.68;
 var dye=c.color.rgb*select(1.22,select(.66,1.42,shade>.37),modern);
 if(modern&&band>.835){dye+=vec3f(.16,.129,.096);}
 if(block){dye=select(ink,dye*.24,modern&&shade>-.44);}
 if(hatch&&shade<.1&&ed!=104u&&!bold){dye=ink;}
 if((band>.94||face<stroke+.067)&&!block&&length(c.color.rgb)>.025){dye=select(vec3f(1.57),mix(dye,vec3f(1.73),.44),modern||bold);}
 if(ed>=116u&&ed<=120u){
 let rv=ed>=118u;let brush=sin(uv.x*.55+uv.y*1.92+sin(uv.x*.24)*2.)*sin(uv.y*.28-uv.x*.09);let key=shade+.063*brush;
 dye=c.color.rgb*(.41+.51*smoothstep(-.33,-.23,key)+.39*smoothstep(.27,.41,key)+brush*.094);
 if(band>.86+.035*brush){dye+=vec3f(.24,.18,.15)*select(.43,1.,rv);}
 if(face<.255&&shade>-.31){dye+=vec3f(.33,.52,.71)*select(.3,1.,rv);}
 if(!rv&&brush>.84){dye*=.61;}
 }
 if(ed==123u||ed==129u||ed==130u||ed==134u||ed==135u){dye=c.color.rgb*select(.32,1.25,shade>-.12);if(band>.91&&shade>0.){dye+=vec3f(.53,.41,.33);}if((ed==123u||ed==134u||ed==135u)&&band>.965){dye=vec3f(1.6);}}
 if(ed==127u||ed==132u){dye=select(ink,c.color.rgb*1.56,shade>-.23&&abs(dir.y+.24)>.18);if(band>.92){dye+=vec3f(.77,.72,.51);}}
 if(ed==114u&&tex>.92){dye*=.58;}
 if(ed>=130u){if(length(c.color.rgb)<.048){dye=ink;}else if(ed==130u||ed>=134u){dye=c.color.rgb*select(.26,1.18,shade>-.09);if(band>.98||face<.23){dye+=vec3f(.28,.19,.14);}}else if(ed==132u&&band>.92){dye=c.color.rgb*1.41;}}
 if(face<stroke){dye=ink;}
 if(length(c.emissive)>.01){dye=select(select(c.emissive,vec3f(.07,1.68,3.4),ed==107u),vec3f(4.,.12,.008),ed==108u);}
 if(ed>=110u&&length(c.emissive)>.01){dye=vec3f(.06,1.62,3.);if(ed==110u){dye=vec3f(.71,1.79,3.);}if(ed==112u){dye=vec3f(.02,3.,.43);}if(ed==115u||ed==119u){dye=vec3f(4.,.19,.01);}}
 if(ed>=120u&&length(c.emissive)>.01){dye=vec3f(.42,1.7,3.);if(ed==135u){dye=vec3f(3.,2.16,.39);}if(ed==134u){dye=vec3f(.04,2.,3.);}if(ed==133u){dye=select(vec3f(5.,.095,.006),vec3f(5.,2.,1.4),c.color.b>.5);}if(ed==120u||ed==130u){dye=vec3f(4.,.115,.012);}if(ed==121u||ed==126u){dye=vec3f(2.2);}if(ed==125u){dye=vec3f(4.,.43,.44);}if(ed==127u||ed==128u){dye=vec3f(3.,1.34,.028);}if(ed==129u){dye=vec3f(.09,1.03,2.);}}
 return Painted_(vec3f(0.),c.at,normal,1.,0.,dye,1.,false);
}
if(part/10u==140u && c.color.g>c.color.r*1.25){color=c.color.rgb*(1.+.13*sin(pt.x*920.)*sin(pt.y*913.));}else if(part>=200u){
 let scuff=fract(sin(dot(floor(pt*vec3f(145.,2600.,190.)),vec3f(32.3,54.1,9.6)))*715.4);
 let worn=part/10u==24u||part/10u==30u;
 color+=select(.006,.095,worn)*smoothstep(.95,1.,scuff);
 if(part/10u==23u && dot(color,vec3f(1.))>.14){
 let cell=floor(pt*151.);var score=0.;for(var j=0;j<3;j++){let q=floor(cell/(1.+f32(j*j)));score+=hash(bitcast<u32>(i32(q.x+q.z*217.)),bitcast<u32>(i32(q.y))).x;}
 color=select(select(vec3f(.061,.034,.019),vec3f(.108,.119,.066),score>.95),select(vec3f(.205,.238,.277),vec3f(.43,.322,.19),score>1.83),score>1.32);}
 if(part>=370u){
 let mark=part/10u;
 let ax=normalize(c.normal);let glint=pow(abs(dot(dir,normalize(vec3f(.78,.25,.6)))),15.);
 color*=.46+.26*abs(ax.y)+.32*max(0.,dir.y)+glint*.85;
 color+=vec3f(.09,.1,.12)*pow(1.-abs(dot(ax,normalize(camera.at-c.at))),3.);
 if(mark==45u||mark==43u){color+=.048*smoothstep(.97,1.,scuff);}
 if((mark==39u||mark==41u)&&c.color.r<.115){let uv=(pt.xy+pt.z*vec2f(.53,.34))*select(112.,54.,mark==39u);let h=vec2f(1.,1.732);let a=uv-h*round(uv/h);let b=uv-h*.5-h*round(uv/h-.5);let d=abs(select(a,b,dot(a,a)>dot(b,b)));color*=.45+.84*(1.-smoothstep(.37,.51,max(d.x,dot(d,vec2f(.5,.866)))));}
}
 if(part==225u && pt.y>-.384 && pt.y<-.064 && pt.z<.035){
 let a=atan2(pt.x,-pt.z);let y=(pt.y+.384)*3.2;let x=a+.13*sin(y*10.+a*3.);
 let f=.45+.23*sin(x*9.+1.)+.153*sin(x*17.+.3)+.079*cos(x*5.)-y;
 let fire=mix(vec3f(1.,.64,.095),vec3f(1.,.106,.004),smoothstep(.07,.59,y));color=mix(color,fire,smoothstep(-.012,.012,f)*(1.-smoothstep(.49,.98,y)));}
}
if(dm>=190u&&dm<=197u&&!(dm<=192u&&part%10u==1u)){color=c.color.rgb*(.67+.23*normal.y+.08*dir.y+.045*sin(pt.x*1680.)*cos(pt.y*1540.));if(dm>=193u&&dm<=195u){let f=dot(normal,normalize(vec3f(-.45,.72,.49)));let e=abs(dot(normal,normalize(camera.at-c.at)));let modern=dm==194u;let tone=select(select(.24,1.15,f>-.12),1.43,f>.48);color=c.color.rgb*select(tone,.87+.55*f,modern);if(modern){color+=vec3f(.35,.46,.56)*sh;}if(dm==195u&&f<.17&&sin(pt.x*560.)*cos(pt.y*560.)>.55){color*=.49;}if(e<select(.19,.065,modern)){color=vec3f(.003);}}}
if(part==1906u){
 // Silverwork in the cloth's own coordinates, from neck to scalloped hem.
 let v0=(.59-pt.y)/1.36;
 let u0=abs(pt.x)/(.318+.24*v0);
 let v=(.59-pt.y)/(1.36+.033*cos(10.*u0));
 let x=abs(pt.x)/(.318+.24*v);
 let y=v*2.48;
 let hem=min(1.-x,2.48-y);
 let border=min(abs(hem-.029),abs(hem-.17));
 let grid=abs(fract(vec2f(x+y,x-y)*5.)-.5)*.2;
 let lattice=min(grid.x,grid.y);
 let crest=x+abs(y-.86)*.78;
 let rays=abs(fract(atan2(y-.86,x+.0001)*7.64+.5)-.5)*length(vec2f(x,y-.86))*.131;
 let arch=abs(fract((y-.82*x)*2.6+.5)-.5)*.385;
 var dist=min(abs(crest-.62),abs(crest-.55));
 dist=min(dist,select(min(abs(arch-.06),arch),min(rays,abs(crest-.28)),crest<.55));
 dist=min(dist,abs(crest-.18));
 dist=select(dist,lattice,hem<.17);
 dist=min(dist,border);
 let aa=clamp(pixels(1.,c.at),.001,.009)*1.4;
 let width=select(.007,.014,border<.02||abs(crest-.62)<.024);
 let thread=1.-smoothstep(width-aa,width+aa,dist);
 let satin=vec3f(.125,.174,.226)+vec3f(.23*sh+.073*normal.y);
 let pearl=vec3f(.91,.945,.96)*(.84+.15*normal.y+.105*dir.y);
 color=mix(color*select(1.,.78,hem<.17||crest<.28),satin,thread);
 color=mix(color,pearl,1.-smoothstep(.009-aa,.009+aa,abs(dist-width-.012)));
}
return Painted_(color,`)
export function mesh(m,l,t){build(m,g=>{let M=Math.floor(t.alloy/10),i=t.alloy%10,R=[.395,.148,23],B=[.26,.068,23],G=[.69,.089,73],S=[.61,.02,245],K=[.219,.021,249],L=[.961,.065,215],F=[.94,.105,67]
if(M===199){if(i!==1&&i!==3)return;M=140}
const m5=M===5,m2=M===2,m6=M===6,m11=M===11,m12=M===12,m13=M===13,m15=M===15,m16=M===16,m17=M===17,grey=m12||m13||m15,steel=[.77,.017,247],smoke=[.34,.025,251],black=[.185,.013,256],brass=[.622,.082,92],hot=[.52,.2,25],gold=[.783,.116,79]
if(M){R=m2?[.705,.021,257]:grey?m12?[.265,.015,246]:m13?[.407,.019,245]:[.316,.036,261]:m16||m11?[.425,.173,22]:hot;G=m2||m5||grey?steel:gold;B=m2||grey?smoke:m16?black:[.305,.112,22];S=steel}
const batch=M>=20,py=M===20,mid=M===21,rod=M===22,des=M===23,tank=M===24,dis=M===27,jack=M===28,blue=M===30,pis=M===31,rom=M===32,heavy=tank||rom
const coal=[.316,.016,253],brz=[.626,.115,60],pale=[.842,.099,87],amber=[.749,.177,57],orange=[.641,.174,43],wine=[.315,.044,353],umber=[.326,.053,49],nickel=[.815,.036,85]
if(batch){R=py||rod?coal:mid?pale:des?steel:tank?umber:dis?[.452,.177,265]:jack?amber:blue?[.532,.17,244]:pis?[.464,.108,168]:wine
 G=py?gold:mid?brz:dis?R:jack?amber:rom?[.39,.037,35]:steel;B=mid?brz:dis?orange:rom?[.246,.018,340]:black
 if(rod&&(i===3||i===5))R=hot
 if(jack&&i===0)R=coal
 if(mid&&i>=2&&i<=4)R=brz
 if(mid)K=steel
}
function line(c,a,b,w=.003){let [x,y,z]=a,dx=b[0]-x,dy=b[1]-y,dz=b[2]-z,h=Math.hypot(dx,dy,dz);g.save();g.translate(x,y,z);g.rotate(Math.atan2(Math.hypot(dx,dz),dy),Math.atan2(dx,dz),0);shell(c,[[0,w,w],[h,w,w]],7);g.restore()}
function plate(c,pts,z,d=.009){paint(c);let a=pts.map(([x,y])=>[x,y,z]),b=pts.map(([x,y])=>[x*.94,y*.94+pts[0][1]*.06,z-d]);for(let j=0;j<a.length;j++){let k=(j+1)%a.length;g.quad(a[j],a[k],b[k],b[j]);if(j>0&&k)g.tri(b[0],b[j],b[k])}}
function core(){
 if(rod||des||blue){for(let [j,c] of [black,S,coal,L].entries()){let r=1-j*.118,w=(rod?.078:des?.035:.109)*r,h=(rod?.044:des?.084:.093)*r;plate(c,blue?[[-w,.46+h*.71],[w,.46+h*.71],[0,.46-h]]:[[-w*.8,.46+h],[w*.8,.46+h],[w,.46+h*.73],[w,.46-h*.73],[w*.8,.46-h],[-w*.8,.46-h],[-w,.46-h*.73],[-w,.46+h*.73]],-.203-j*.008)}return}
 if(heavy){disc(.46,-.222,.105);if(rom){g.save();g.translate(0,.46,-.247);g.rotate(-Math.PI/2,0,0);for(let [j,r] of [.079,.074,.058,.054,.033,.03].entries())shell(j%2?L:smoke,[[j*.002,r,r,0,0,1],[j*.002+.002,r,r,0,0,1]],64);g.restore()}return}
 if(!m6&&!m13){disc(.46,-(m17?.216:.192),m17?.102:m15?.05:m5?.055:m16?.06:.066);return}
for(let [j,c] of [K,steel,smoke,L].entries()){let w=(m6?.111:.048)*(1-j*.112),h=(m6?.095:.092)*(1-j*.112);plate(c,m6?[[-w,.46+h*.66],[w,.46+h*.66],[0,.46-h]]:[[-w,.46+h],[w,.46+h],[w,.46-h],[-w,.46-h]],-.19-j*.007,.008)}}
function stencil(x,y,z){let glyph=['101101101010111','101110100110101','010110010010111','111100111001111'];for(let j=0;j<4;j++)for(let n=0;n<15;n++)if(glyph[j][n]==='1'){let u=x+.036-.0048*(j*4+n%3),v=y-.005*Math.floor(n/3);paint([.91,.014,234]);g.quad([u,v,z],[u-.0049,v,z],[u-.0049,v-.0051,z],[u,v-.0051,z])}}
function house(){
 let trim=py?gold:mid?brz:dis?orange:jack?amber:tank?nickel:rom?G:S
 for(let s of [-1,1]){
 function side(c,a,z,d=.008){plate(c,a.map(([x,y])=>[s*x,y]),z,d)}
 if(i===0){
 if(heavy){side(trim,[[0,.575],[.151,.56],[.214,.463],[.111,.321],[0,.29]],-.193,.021);line(rom?wine:brass,[s*.114,.375,-.214],[s*.219,.437,-.14],.017)}
 if(rod||des){side(trim,[[.127,.49],[.206,.536],[.243,.464],[.214,.394],[.147,.42]],-.165);side(R,[[.032,.567],[.153,.567],[.111,.416],[.154,.334],[.042,.375]],-.189);line(B,[s*.044,.495,-.199],[s*.072,.568,-.168])}
 if(!des){line(heavy?coal:trim,[s*.083,.559,-.146],[s*.182,.616,-.067],heavy?.034:.022);line(B,[s*.112,.555,-.163],[s*.198,.589,-.083],.004)}
 if(blue||pis||jack){side(trim,[[.028,.361],[.236,.506],[.212,.431],[.058,.317]],-.175);line(B,[s*.058,.317,-.184],[s*.212,.431,-.184],.004)}
 if(py||mid||dis||jack)line(trim,[s*.146,.346,-.142],[s*.202,.439,-.129],.014)
 for(let k=0;k<3;k++)line(heavy&&tank?brass:B,[s*.137,.17+k*.059,-.157],[s*.195,.202+k*.06,-.103],.007)
 if(py||mid||tank)pad(mid?pale:S,.016,.019,.065,.074,0,s*.187)
 }
 if(i===1){line(rom?S:B,[s*.038,-.079,-.138],[s*.083,-.032,-.126],.003);if(tank)side(umber,[[0,.094],[.054,.096],[.03,.026],[0,.018]],-.133);if(des)pad(black,.005,.018,.05,.094,-.025,s*.101)}
 if(i===2){if(heavy||rod)pad(coal,-.179,.092,.052,.098);if(blue)side(R,[[0,.078],[.148,.17],[.126,-.024],[0,-.071]],-.085,.032);line(mid?pale:des?R:B,[s*.026,.071,-.113],[s*.1,.031,-.114],.003)}
 if(i===3){if(pis||jack||tank||dis)pad(pis?R:jack?coal:tank?brass:orange,-.162,.014,.111,.033,0,s*.074)}
 if(i===4){if(py||dis||blue||mid||tank)line(tank?brass:trim,[s*.084,-.084,-.119],[s*.077,dis?-.236:-.319,-.111],.013)}
 if(i===5&&blue)line(S,[s*.072,-.085,-.085],[s*.053,-.386,-.078],.011)
 }
 if(i===0){if(!rod&&!heavy)for(let j=0;j<4;j++){let y=.11+j*.062,w=pis?.048:.092;plate(jack&&j%2?coal:des?R:trim,[[-w,y+.064],[0,y+.043],[w,y+.064],[w*.86,y+.016],[0,y-.009],[-w*.86,y+.016]],-.158-j*.005)}core()}
 if(i===1){if(des)plate(black,[[-.108,.046],[.108,.046],[.1,-.027],[0,-.045],[-.1,-.027]],-.136,.007);if(jack)plate(coal,[[-.039,.018],[.039,.018],[.054,-.061],[0,-.096],[-.054,-.061]],-.137);if(dis||jack)pad(dis?orange:coal,.084,.034,.039,.011,-.124);if(dis)pad(orange,-.107,.043,.014,.015,-.12)}
 if(i===4&&rod)pad(hot,-.335,.105,.067,.11)
 if(i===5){if(py||pis||tank||jack||mid)plate(mid?pale:trim,[[-.079,-.101],[.079,-.101],[.046,-.358],[0,-.383],[-.046,-.358]],-.114);if(dis||jack)pad(trim,-.338,.081,.046,.088);if(py)pad(gold,-.39,.059,.026,.065,-.14)}
}
function detail(){
if(i===0){for(let s of [-1,1]){let side=(c,pts,z,d)=>plate(c,pts.map(([x,y])=>[s*x,y]),z,d)
if(m2||M===3||m6){line(B,[s*.071,.414,-.187],[s*.115,.381,-.177]);line(B,[s*.115,.381,-.177],[s*.24,.461,-.097]);for(let j=0;j<3;j++)line(m6?S:B,[s*.165,.332+j*.028,-.137],[s*.235,.386+j*.024,-.091],.005)}
if(m2)for(let j=0;j<9;j++){let u=j/8;pad(K,.391+.065*u,.003,.003,.005,-.18+.052*u*u,s*(.103+.112*u));pad(K,.51+.043*u,.003,.003,.006,-.179+.052*u*u,s*(.07+.123*u))}
if(m5){for(let j=0;j<5;j++){let x=s*(.094+j*.031);pad(j%2?smoke:S,.508,.014,.064,.017,-.169+j*.012,x);line(S,[x,.464,-.19+j*.012],[x*.75,.334,-.16],.005);pad(K,.463,.009,.009,.007,-.196+j*.012,x)}for(let j=0;j<7;j++){pad(S,.123+j*.043,.084,.019,.019,-.151-j*.002);line(S,[s*.083,.128+j*.043,-.165],[s*.157,.116+j*.043,-.112],.009)}}
if(m11||m12||m17){line(m12?S:smoke,[s*.093,.559,-.147],[s*.194,.606,-.066],.029);for(let j=0;j<4;j++)line(K,[s*(.118+j*.018),.558+j*.009,-.171+j*.014],[s*(.118+j*.018),.589+j*.009,-.158+j*.014],.004)}
if(m11){side(G,[[.082,.366],[.135,.438],[.189,.391],[.133,.312]],-.161);for(let j=0;j<6;j++)pad(j%2?S:G,.125+j*.038,.007,.007,.009,-.15,s*.088)}
if(m13||m15){side(m15?smoke:R,[[.059,.49],[.186,.563],[.246,.467],[.113,.359],[.059,.405]],-.173);line(m15?S:K,[s*.068,.495,-.186],[s*.185,.568,-.185],.004);if(m15){line(S,[s*.108,.371,-.185],[s*.229,.462,-.187],.004);for(let j=0;j<4;j++)line(S,[s*.076,.136+j*.047,-.16],[s*.135,.163+j*.047,-.143],.003)}}
if(m16){line(G,[0,.35,-.182],[s*.107,.372,-.17],.016);pad(G,.311,.023,.05,.016,-.162)}
if(m17){side(G,[[0,.563],[.16,.537],[.191,.427],[.096,.311],[0,.295]],-.194,.021);for(let j=0;j<3;j++)line(smoke,[s*.154,.399+j*.024,-.214],[s*.232,.363+j*.029,-.108],.013)}
}
if(m15){stencil(-.139,.498,-.19);plate(S,[[-.083,.392],[.083,.392],[.045,.33],[-.045,.33]],-.182)}
if(m12||m17)for(let j=0;j<4;j++)plate(m12?brass:G,[[-.096,.17+j*.059],[.096,.17+j*.059],[.077,.112+j*.059],[0,.094+j*.059],[-.077,.112+j*.059]],-.158-j*.004)
core()}
if(i===1){for(let s of [-1,1]){line(B,[s*.039,-.077,-.137],[s*.079,-.039,-.133],.003);if(m5||m2)line(B,[s*.032,.049,-.136],[s*.042,.098,-.125],.002)}if(m17)for(let j=0;j<5;j++)pad(j%2?G:R,.064+j*.014,.036,.006,.009,-.139+j*.006);if(m5)line(K,[0,.055,-.14],[0,-.078,-.141],.002)}
if(i===2){if(m15){plate(R,[[-.145,-.031],[-.113,.106],[.086,.112],[.15,.024],[.094,-.076]],-.122);stencil(0,.041,-.135)}if(m13)plate(smoke,[[-.075,.018],[0,.152],[.078,.066],[.075,-.059]],.115);if(m17||m6)pad(smoke,-.157,.09,.064,.094);if(m5||M===3)for(let j=0;j<4;j++)pad(B,-.107-j*.043,.085,.005,.089)}
if(i===3){if(m11||m17)pad(G,-.274,.071,.025,.08);if(m17)pad(G,-.426,.06,.014,.045);if(m15)plate(hot,[[-.024,-.22],[.024,-.22],[0,-.255]],-.084);if(m16)pad(K,-.196,.047,.091,.022,-.068)}
if(i===4){if(m13)for(let j=0;j<5;j++)pad(K,-.21-j*.019,.047,.005,.012,-.127);if(m16)for(let s of [-1,1])line(G,[s*.068,-.113,-.124],[s*.053,-.342,-.122],.012)}
if(i===5){if(m13||m15||M===3)plate(M===3?G:R,[[-.086,.052],[0,.117],[.086,.052],[0,-.103]],-.134);if(m11||m17||m12)plate(m12?brass:G,[[-.069,-.119],[.069,-.119],[.037,-.37],[-.037,-.37]],-.109);if(m11||m17)pad(G,-.398,.063,.042,.075,-.143)}
if(m2&&i>=2&&i<=4)for(let s of [-1,1])for(let j=0;j<8;j++)pad(K,(i===2?.048:i===3?-.074:-.039)-j*.022,.003,.003,.005,i===2?-.113:i===3?-.084+j*.002:-.119,s*(i===3?.038:.066))
if(m5&&i>=2&&i<=5)for(let j=0;j<5;j++){let y=(i===2?.057:i===3?-.063:i===4?-.072:-.122)-j*(i===2?.025:.044);pad(i===4?S:B,y,i===2?.115:i===4?.103:.079,.008,i===2?.118:i===4?.129:.092)}
if(i===9)for(let j=0;j<3;j++)pad(R,-j*.048,.067,.031,.012,.015*j)
}
function paint(c){g.color(...c);if(M===180){let metal=c[2]===236||c[2]===79;g.metalness(metal?.77:0);g.roughness(metal?.31:.82);g.emissive(.59,.24,24,c[0]===.86?2:0);return}if(M===170||M===171){let metal=c[2]===236||c[2]===85;g.metalness(metal?.87:0);g.roughness(metal?.24:c[2]===149?.87:.48);g.emissive(...c,c[0]===.86?3:0);return}if(M>=150){let textile=c[2]===161||c[2]===164;g.metalness(textile?0:.73);g.roughness(textile?.93:M===154?.58:.29);g.emissive(...c,c[0]===.86?3:0);return}g.metalness(M===140?(c[2]===164||c[2]===161?0:.79):batch?des?.27:.78:.69);g.roughness(M===140?(c[2]===164||c[2]===161?.98:.34):M===37?.42:M===39?.35:batch?des?.59:tank?.42:c===coal||c===black?.37:.205:m15?.44:grey?.335:m2?.206:.23);g.emissive(...c,M>100&&c[0]===.86?3:c===L||c===F||M>=37&&c[0]===.714?4:0)}
function shell(c,rows,n=24){paint(c);let last;for(let [y,w,d,z=0,x=0,p=.7] of rows){let q=Array.from({length:n},(_,j)=>{let a=j*6.283185/n,f=u=>Math.sign(u)*Math.abs(u)**p;return [x+w*f(Math.sin(a)),y,z-d*f(Math.cos(a))]});if(last)for(let j=0;j<n;j++){let k=(j+1)%n;g.quad(last[j],last[k],q[k],q[j])}if(!last||y===rows.at(-1)[0])for(let j=2;j<n;j++)g.tri(q[0],q[j-1],q[j]);last=q}}
function pad(c,y,w,h,d,z=0,x=0){shell(c,[[y-h,w*.78,d*.8,z,x],[y-h*.73,w,d,z,x],[y+h*.63,w,d,z,x],[y+h,w*.81,d*.83,z,x]])}
function disc(y,z,r){g.save();g.translate(0,y,z);g.rotate(-Math.PI/2,0,0);for(let [c,a,b] of [[B,1.23,0],[m16?G:S,1.11,.006],[K,.97,.012],[L,.85,.016]])shell(c,[[b,a*r,a*r,0,0,1],[b+.008,a*r,a*r,0,0,1]],40);g.restore()}
if(M>=120){
 const blood=M===120,lord=M===121,ult=M===122,anime=M===123,man=M===124,scab=M===125,demon=M===126,green=M===127,tw=M===128,em=M===129,right=blood&&i>=8
 if(right)i-=6
 const ink=[.14,.012,260],sl=[.412,.044,249],vio=[.41,.14,303],iron=[.328,.026,257],red=[.548,.216,24],sun=[.844,.169,87],cu=[.594,.118,43],ag=[.772,.027,253],nav=[.276,.088,259]
 R=blood||demon?iron:lord?cu:man?sl:green?[.58,.172,153]:tw?[.47,.183,22]:red
 G=blood||lord?gold:man||demon?sl:ult?ag:tw?R:sun
 let joint=man?vio:anime?nav:blood?B:ink,limb=blood?iron:man?vio:demon?sl:G
 function hull(c,a){shell(c,a.map(([y,w,d=w,z=0])=>[y,w,d,z,0,anime?.46:green||lord||tw?.98:.77]),anime?10:26)}
 function med(c,x,y,z,r,h=r){g.save();g.translate(x,y,z);g.rotate(-1.571,0,0);hull(c,[[0,r,h],[.007,r,h],[.011,r*.91,h*.91]]);g.restore()}
 function tip(c,x,y,z,r,h,a=0,b=0){g.save();g.translate(x,y,z);g.rotate(a,0,b);shell(c,[[0,r,r],[h*.16,r*.87,r*.87],[h,.001,.001]],9);g.restore()}
 function skull(c,x,y,z,r){g.save();g.translate(x,y,z);g.scale(r,r,r);hull(c,[[-1.2,.43,.31],[-.22,.84,.45],[.46,.94,.53],[.92,.55,.38]]);for(let s of [-1,1]){pad(ink,.1,.29,.21,.12,-.45,s*.4);line(c,[0,.1,-.56],[s*.8,.5,-.4],.109);pad(ink,-.89,.04,.25,.05,-.33,s*.17)}tip(ink,0,-.61,-.46,.19,.47);g.restore()}
 function ring(c,y,w,d=w,h=.009){pad(c,y,w,h,d)}
 function rivets(y,r){for(let a=0;a<6;a++)med(G,r*Math.sin(a-2.5),y,-r*Math.cos(a-2.5),.008)}
 if(M===141){if(i===1){hull(iron,[[-.15,.072],[-.045,.149],[.09,.136],[.17,.071]]);pad([.86,.21,158],.019,.119,.019,.032,-.126);for(let j=-3;j<=3;j++)pad(sl,-.062,.008,.042,.027,-.116,j*.021)}if(i===6){pad(iron,0,.164,.138,.159);pad(sl,.091,.166,.057,.153);for(let j=0;j<3;j++)ring([.86,.2,157],.025-j*.039,.166,.162,.007)}return}
const royalHead=i===1&&M>=190&&M<=192,robeMark=M
 if(royalHead&&M!==190){courtVisor(g);return regalia(g,M,1)}
 if(royalHead)M=140
 else if(M>=190&&M<=197)return regalia(g,M,i)
 if(M===180)return field(i,g,shell,pad,line,plate)
 if(M===170||M===171){
 const show=M===171,c=[.435,.094,149],d=[.353,.074,149],lap=[.485,.096,149],tee=[.297,.008,278],boot=[.204,.012,248],skin=[.729,.083,49],tan=[.616,.093,41],hair=[.265,.049,49],pepper=[.386,.025,55],glint=[.814,.118,85],frame=[.226,.036,56],amber=[.504,.117,49],chrome=[.715,.016,236],ss=[-1,1]
 function shape(col,rows){shell(col,rows.map(([y,w,h=w,z=0,x=0])=>[y,w,h,z,x,.91]),36)}
 function bead(col,x,y,z,r){pad(col,y,r,r,r,z,x)}
 if(i===0){shape(c,[[-.13,.204,.143],[.08,.167,.122],[.24,.165,.125],[.437,.225,.145],[.539,.241,.114],[.603,.09,.087]])
 shape(skin,[[.517,.076],[.697,.073]])
 pad(boot,.058,.18,.032,.13);pad(chrome,.058,.045,.027,.012,-.135)
 plate(tee,[[-.142,.55],[.142,.55],[0,.241]],-.149)
 for(let s of ss){let panel=pts=>pts.map(([x,y])=>[s*x,y]);plate(c,panel([[.002,.244],[.14,.51],[.18,.35],[.208,-.13],[.068,-.13],[.026,-.063]]),-.145);plate(lap,panel([[0,.239],[.166,.432],[.109,.445],[.153,.506],[.089,.52]]),-.16);plate(d,panel([[.115,.03],[.202,.054],[.197,.017],[.124,-.009]]),-.157);for(let j=0;j<3;j++)line(d,[s*.03,.24,-.156],[s*.134,.25+j*.025,-.146],.002)}
 for(let y of [.107,.247])bead(boot,.009,y,-.164,.011)
 for(let j=0;j<36;j++){let a=j*Math.PI/18,b=a+Math.PI/18;function pt(u,v){let w=.134+.244*v;return [w*Math.sin(u),.608-.213*v+.021*Math.cos(5*u)*v,-(.115+.124*v+.009*Math.cos(u*14))*Math.cos(u)]}paint(c);for(let k=0;k<6;k++)g.quad(pt(a,k/6),pt(b,k/6),pt(b,(k+1)/6),pt(a,(k+1)/6))}
 for(let s of ss)bead(boot,s*.143,.546,-.154,.022)
 for(let j=-15;j<=15;j++){let u=j/15;g.save();g.translate(.141*u,.361+.181*u*u,-.23+.064*u*u);g.rotate(0,j%2?.84:0,-Math.atan(2.5*u));for(let k=0;k<10;k++){let f=a=>[.007*Math.sin(a*.6283),.012*Math.cos(a*.6283),0];line(glint,f(k),f(k+1),.0028)}g.restore()}
 if(show)for(let j=0;j<3;j++)pad(j===1?d:c,.595+.019*j,.165-.012*j,.026,.109,.054)
 }
 if(i===1&&!show){shape(chrome,[[-.122,.067,.081,-.018],[-.031,.103,.114],[.079,.107,.118],[.13,.063,.079]])
 for(let s of ss){pad(ink,.004,.041,.016,.013,-.119,s*.046);pad(tan,.004,.024,.006,.004,-.133,s*.047);bead(ink,s*.045,.005,-.139,.006);line(chrome,[0,.012,-.15],[s*.089,.047,-.117],.013);plate(chrome,[[s*.017,-.013],[s*.095,-.004],[s*.056,-.097]],-.13,.01);for(let k=0;k<6;k++)bead(sl,s*(.022+.012*k),-.018,-.142,.003)}
 plate(chrome,[[0,.031],[-.019,-.034],[.019,-.034]],-.136,.024);pad(chrome,-.085,.057,.038,.021,-.117);for(let k=0;k<3;k++)pad(ink,-.056-k*.011,.043,.003,.003,-.14)
 cowlFit(g,paint,c,d)}
 if(i===1&&show){shape(skin,[[-.123,.036,.056,-.047],[-.105,.061,.078,-.032],[-.077,.081,.092,-.018],[-.021,.094,.111],[.049,.095,.113],[.103,.086,.101],[.137,.047,.069]])
 shape(hair,[[.066,.102,.094,.017],[.12,.094,.11],[.153,.061,.074]])
 for(let j=-8;j<=8;j++){let u=j/8;line(j%3?hair:pepper,[u*.08,.099-.038*u*u,-.092+.034*u*u],[u*.068+.017,.164-.039*u*u,-.007],.012)}
 for(let s of ss){pad(skin,-.008,.014,.033,.017,0,s*.098);pad(hair,.052,.013,.041,.047,0,s*.094);line(pepper,[s*.081,-.065,-.045],[s*.039,-.107,-.094],.008);line(pepper,[0,-.054,-.119],[s*.039,-.068,-.102],.007);line(tan,[0,-.077,-.118],[s*.038,-.071,-.109],.004);line(pepper,[s*.037,-.072,-.105],[s*.028,-.108,-.104],.005)
 let x=s*.047;pad(frame,.006,.044,.034,.006,-.114,x);pad(amber,.005,.041,.03,.004,-.121,x);line(frame,[s*.09,.032,-.118],[s*.104,.016,.008],.003);line([.69,.117,69],[x-.028,.027,-.126],[x+.006,.028,-.126],.0016);pad([.372,.078,44],.009,.019,.006,.002,-.126,x);bead(frame,x,.01,-.128,.005)}
 pad(pepper,-.108,.033,.012,.009,-.104);line(frame,[-.044,.036,-.123],[.044,.036,-.123],.003);shape(skin,[[-.04,.014,.009,-.128],[-.032,.019,.016,-.132],[.026,.006,.007,-.117]])}
 if(i===2)shape(c,[[-.336,.061],[-.26,.068],[-.24,.076],[-.217,.071],[-.08,.085],[.035,.079],[.062,.049]])
 if(i===3||i===9){shape(c,[[.038,.063],[-.037,.068],[-.077,.062],[-.127,.069],[-.31,.052]]);pad(d,-.302,.053,.009,.052);pad(skin,-.354,.048,.059,.029);for(let j=0;j<4;j++){let x=(j-1.5)*.023;line(skin,[x,-.389,0],[x,-.469+.007*Math.abs(j-1),-.022],.011);if(i===9&&j===2)pad(glint,-.407,.013,.006,.013,-.006,x)}line(skin,[.036,-.332,-.014],[.052,-.398,-.046],.014)}
 if(i===4)shape(c,[[.036,.106,.119],[-.172,.095,.108],[-.38,.078,.082],[-.426,.081,.08]])
 if(i===5){shape(c,[[.032,.079],[-.124,.084],[-.318,.069],[-.337,.076],[-.373,.069],[-.39,.075]]);shape(boot,[[-.48,.072,.14,-.066],[-.444,.069,.135,-.065],[-.41,.067,.086,-.019],[-.337,.063,.064]]);pad(ink,-.486,.072,.009,.141,-.066)}
 if(i===7||i===8)shell([.86,.217,151],[[0,.048,.048],[i===8?-1.06:-.39,.001,.001]])
 return}
 if(M>=160){
 const lit=[.86,.217,151],king=M===160,cal=M===161,dict=M===162,pres=M===163,cam=M===164,film=M===165,cy=M===166,planet=M===167,imp=M===168,smith=M===169,hard=king||cy||planet||smith
 const c=pres?[.321,.058,263]:king?[.642,.163,137]:dict?[.686,.179,137]:cal?[.449,.105,161]:cy||planet?[.334,.07,164]:film?[.448,.099,161]:[.568,.158,146],shade=[c[0]*.72,c[1]*.75,c[2]],yellow=[.915,.18,93],white=[.964,.01,85],brass=pres?[.824,.157,79]:film?[.647,.107,69]:[.779,.134,80],olive=[.399,.038,111],metal=film||pres?brass:cy?[.382,.051,186]:planet?[.501,.057,254]:smith?[.282,.034,286]:cam?[.61,.05,234]:[.726,.023,241],light=smith?[.428,.037,260]:film||pres?[.812,.115,81]:cy||planet?[.594,.052,220]:[.884,.019,222],black=[.117,.014,271],hide=[.373,.068,52],face=[.778,.092,48],navy=[.263,.069,275],glow=[.86,.001,240],ruby=[.86,.238,23],sides=[-1,1]
 function round(col,x,y,z,w,h=w){g.save();g.translate(x,y,z);g.rotate(-1.571,0,0);shell(col,[[0,w,h,0,0,1],[.01,w,h,0,0,1],[.017,w*.84,h*.84,0,0,1]],28);g.restore()}
 function stud(x,y,z,r=.006){round(black,x,y,z,r);round(light,x,y,z-.011,r*.66)}
 function strip(col,pts,w){for(let j=1;j<pts.length;j++)line(col,pts[j-1],pts[j],w)}
 if(i===0){
 hull(hard?metal:c,[[-.118,.18,.131],[.055,.185,.147],[.245,.191,.15],[.421,.262,.183],[.525,.25,.164],[.61,.121,.118],[.69,.085,.085]])
 if(hard){for(let j=0;j<6;j++){let y=.128+j*.063,w=.178+j*.014;hull(metal,[[y,w,.166+j*.004],[y+.044,w+.009,.175+j*.004],[y+.064,w+.003,.153+j*.004]])}
 for(let s of sides){if(!king)plate(metal,[[0,.35],[s*.221,.395],[s*.241,.504],[s*.12,.569],[0,.529]],-.198,.021);for(let j=0;j<5;j++){if(smith)stud(s*(.121+j*.013),.15+.07*j,-.208,.011);if(planet&&j<3)line(olive,[s*.105,.16+j*.058,-.195],[s*.214,.246+j*.058,-.153],.019)}}}
 else for(let s of sides)for(let j=0;j<4;j++)line(j%2?c:shade,[s*(.104+j*.019),.095,-.124+j*.012],[s*(.11+j*.032),.51,-.144+j*.014],.012)
 if(!cam)for(let j=0;j<3;j++)shell(j===1?shade:film&&j===0?brass:c,[[.511+j*.027,.218-j*.017,.149],[.548+j*.027,.26-j*.026,.179],[.605+j*.027,.155,.117]],36)
 if(dict){g.save();g.scale(-1,1,1);for(let col of [black,yellow]){let z=col===black?-.193:-.21;strip(col,[[-.067,.184,z],[-.067,.484,z],[.028,.484,z],[.075,.454,z],[.075,.221,z],[.034,.184,z],[-.092,.184,z]],col===black?.023:.018)}g.restore()}
 if(cy){plate(black,[[-.09,.533],[.09,.533],[.049,.401],[-.049,.401]],-.221);for(let j=0;j<5;j++)pad(metal,.421+j*.023,.046+j*.006,.005,.005,-.233);pad(c,.547,.274,.047,.211);pad(c,.58,.103,.066,.159,0,-.287);plate(c,[[-.462,.527],[-.365,.679],[-.16,.578],[-.262,.5]],-.17)}
 for(let s of sides){let x=.184*s
 if(king){for(let j=0;j<6;j++){let a=s*(.142+j*.044),y=.625-.004*j*j;pad(white,y,.063,.078,.145,0,a);for(let k=0;k<3;k++)round(black,a+.014*Math.sin(j*9+k*2),y-.04+.037*k,-.146,.007,.011)}}
 if(!cam&&!dict&&!film&&!smith&&(!cy||s>0)){let r=cy?.047:pres||imp||king?.073:.059;round(black,x,.517,-.22,r+.006);round(planet?olive:brass,x,.517,-.231,r);if(!pres&&!cy)round(planet?olive:brass,x,.517,-.245,r*.79);if(imp)for(let j=-3;j<=3;j++)line(yellow,[x-.043,.517+j*.011,-.264],[x+.043,.517+j*.011,-.264],.003)}
 if(planet||cal||imp)for(let n=0;n<(imp?2:1);n++)for(let j=0;j<12;j++){let u=j/11;round(planet?iron:brass,x*u,.49-(1-u*u)*(.076+.064*n),-.232,.014,j%2?.007:.014)}
 if(dict&&s<0||film&&s>0){pad(hide,-.053,.057,.148,.048,-.122,s*.191);pad([.462,.073,48],.022,.063,.043,.018,-.17,s*.191);round(brass,s*.191,.015,-.192,.01)}
 }
 if(planet){round(olive,0,.425,-.238,.121);round(black,0,.425,-.255,.096);round(light,0,.425,-.269,.088);round(glow,0,.425,-.281,.078);for(let j=0;j<10;j++)stud(.107*Math.sin(j*.628),.425+.107*Math.cos(j*.628),-.253)}
 pad(cal?navy:planet?olive:film||king?hide:black,.056,.21,.056,.168)
 if(cal){for(let j=0;j<6;j++)pad(navy,.012+j*.018,.217,.011,.172);line(navy,[.103,.093,-.176],[.176,-.2,-.21],.04)}else if(imp){let bone=[.916,.041,223];pad(bone,.061,.091,.078,.041,-.197);for(let s of sides){round(black,s*.039,.054,-.238,.029,.022);line(bone,[0,.051,-.259],[s*.073,.088,-.253],.009);tip(bone,s*.059,.022,-.221,.014,.08,3.14)}for(let z=-2;z<=2;z++)pad(bone,-.009,.007,.021,.012,-.231,z*.016)}else{pad(dict||smith?metal:planet?olive:brass,.056,.069,.05,.014,-.17);pad(black,.056,.046,.032,.01,-.18)}
 }
 if(i===1){
 if(dict){let hair=[.302,.074,53];hull(face,[[-.131,.06,.092,-.023],[-.096,.088,.11,-.009],[.008,.108,.119],[.1,.098,.103],[.128,.071,.083]])
 pad(hair,.107,.112,.051,.121,.012);for(let j=-5;j<=5;j++)line(j%3?hair:hide,[j*.018,.088+.021*Math.abs(j/5),-.108],[j*.018+.016,.157,.014],.014)
 for(let s of sides){pad(face,-.018,.016,.037,.022,0,s*.106);pad(hair,.047,.019,.047,.067,.017,s*.098);round(white,s*.044,.01,-.119,.026,.009);round(black,s*.038,.01,-.135,.008);line(black,[0,.017,-.141],[s*.083,.041,-.11],.009);line(hide,[s*.075,-.019,-.095],[s*.047,-.063,-.12],.003);line(black,[0,-.071,-.13],[s*.041,-.078,-.123],.004)}plate(face,[[0,.03],[-.017,-.043],[.019,-.043]],-.122,.028);return}
 let mask=imp?sl:metal
 hull(cal?face:mask,[[-.136,.067,.098],[-.06,.096,.119],[.053,.112,.121],[.104,.099,.11],[.143,.048,.064]])
 if(cam||cal){for(let j=0;j<5;j++)pad(metal,.069+j*.018,.116-j*j*.004,.012,.128-j*j*.004)}
 if(cal){for(let j=0;j<5;j++){g.save();g.rotate(0,0,(j%2?1:-1)*.132);pad(j%2?shade:c,.062+j*.025,.193-.003*j*j,.049,.158-.002*j*j,.025);g.restore()}tip(metal,0,.07,-.14,.035,.201);pad(black,-.116,.093,.052,.058,-.07);for(let j=-5;j<=5;j++)line(j%2?navy:black,[j*.016,-.094+.002*j*j,-.122],[j*.013,-.186+.002*j*j,-.088],.013);pad(black,-.071,.046,.012,.009,-.126);pad(white,-.069,.033,.005,.004,-.136)}
 plate(mask,[[-.101,.054],[0,.13],[.101,.054],[0,.012]],-.12,.014)
 for(let s of sides){pad(black,.005,.041,.019,.012,-.13,s*.046);round(planet?glow:cy||imp?ruby:smith?black:white,s*.044,.005,-.143,.026,.007);if(!planet&&!cy&&!imp)round(black,s*.042,.004,-.159,.005);line(mask,[0,.016,-.16],[s*.096,.046,-.127],.015);if(!cal)plate(mask,[[s*.018,-.017],[s*.098,-.008],[s*.082,-.089],[s*.051,-.114]],-.125,.015);for(let j=0;j<4;j++)stud(s*(.028+.017*j),-.021+.002*j,-.141,.004);if(planet||cy)for(let j=0;j<3;j++)line(black,[s*(.048+j*.012),-.032,-.146],[s*(.04+j*.012),-.071,-.146],.004)}
 plate(mask,[[0,.041],[.02,-.043],[-.02,-.043]],-.145,.026)
 if(!cal){pad(mask,-.092,.058,.042,.021,-.123);pad(black,-.079,.047,.019,.006,-.146);if(film||pres)pad(mask,-.079,.043,.004,.005,-.153);for(let j=-4;j<=4;j++)if(!(film||pres)||Math.abs(j)===3)pad(mask,-.079+(imp?j%2*.005:0),.002,.016,.003,-.153,j*.01)}
 if(!cam&&!cal)cowlFit(g,paint,c,shade)
 }
 if(i>=2&&i<=5){let w=smith||planet?.111:.092
 if(i===2){hull(metal,[[-.32,.066],[-.189,w],[-.051,w],[.029,.081]])
 for(let j=0;j<3;j++){let r=(smith?.163:planet?.146:.12)-j*.01,y=-.069+j*.058;shell(king?sl:metal,[[y-.042,r*.91,r],[y,r,r*1.05],[y+.043,r*.92,r],[y+.075,r*.66,r*.7],[y+.089,r*.34,r*.37]],32)}
 if(dict)hull(metal,[[.015,.12,.13],[.08,.18,.15],[.1,.17,.14]])
 if(king||imp)for(let s of sides)for(let j=0;j<3;j++)tip(metal,s*.09,j*.048-.07,0,.026,.112,0,-s*1.13)}
 if(i===3){hull(metal,[[-.33,.066],[-.28,.076],[-.101,w+.014],[-.049,w+.022],[-.022,.067],[.017,.062]])
 pad(metal,-.375,.064,.063,.05);for(let j=-1.5;j<2;j++)for(let n=0;n<3;n++)pad(metal,-.425-.021*n,.014,.013,.021,-.023,j*.032)}
 if(i===4){if(cal)hull([.562,.089,105],[[-.457,.076],[-.386,.134,.155],[-.267,.144,.175],[0,.108,.119]])
 else hull(metal,[[-.432,.075],[-.24,.101,.113],[0,.11,.118]])}
 if(i===5){pad(metal,0,.096,.089,.107);hull(metal,[[-.426,.075],[-.294,.071],[-.115,w,.108],[0,.077]]);round(king?brass:metal,0,0,-.107,.077);for(let j=0;j<4;j++)pad(metal,-.393-j*.015,.086,.052,.067,-j*.046);pad(black,-.479,.09,.014,.144,-.064);pad(lit,-.494,.04,.006,.04)}
 if(i!==4||!cal)for(let j=0;j<6;j++){let y=-.094-j*.038,r=(i===4?.113:w+.01)-j*.005;if(smith||king||imp||cal||j===0)pad(metal,y,r,.012,r+.008);if(!cy&&!planet)stud(.03,y,-r-.006);if(imp&&i!==2&&j%2===0)tip(metal,0,y,-r,.023,.085,-1.96)}
 if((smith||cam||dict||film)&&(i===5||i===3||smith&&i===2)){for(let s of sides){g.save();g.translate(s*(smith&&i===2?.139:.082),0,0);g.rotate(0,-s*1.571,0);round(black,0,0,0,.069);round(metal,0,0,-.015,.059);round(smith?black:light,0,0,-.032,.033);g.restore()}}
 }
 if(i===6&&!cam||i===9&&(!hard||king)){
 let back=i===6,N=32,H=24;function point(j,k){let u=j/N*2-1,v=k/H;return back?[u*(.322+.142*v),.605-1.364*v,royalFold(u,v,Math.cos(u*23+v*3))]:[u*(imp?.106:king?.149:.204+v*.051),.036-v*(imp?.748:cal?.39:.312),-.154-.06*v+.059*u*u+.008*Math.cos(u*19+v)]}
 for(let j=0;j<N;j++)for(let k=0;k<H;k++){let col=c;if(back&&smith&&j%6<2)col=black;if(!back&&cal&&k>=20)col=k===20||k===23||j%4===0?black:white;if(!back&&imp){let x=Math.abs(j-15.5),y=Math.abs(k%8-4);col=x>14?c:x>12?black:Math.abs(x-2*y)<2?yellow:x<2*y?black:white}paint(col);g.quad(point(j,k),point(j+1,k),point(j+1,k+1),point(j,k+1))}}
 if(i===7||i===8)shell(lit,[[0,.048,.048],[-.16,.037,.037],[i===8?-1.06:-.39,.001,.001]])
 return}
 if(M===140||M>=150){
 let D=M-150,kir=D===0,coat=D===1,bio=D===2,father=D===3,dead=D===4,iv=D===5,sash=D===6,mut=D===7,neo=D===8,rust=D===9,alt=D>=0
 
 let cloth=[.317,.058,161],deep=[.231,.04,164],steel=[.56,.018,246],silver=[.718,.015,234],hide=[.254,.037,52],lit=[.86,.217,151]
 if(robeMark===190){steel=[.964,.009,238];silver=[.995,.003,235]}
 if(alt){cloth=[[.59,.17,146],[.314,.03,118],[.236,.01,245],[.31,.127,270],[.338,.068,157],[.944,.041,91],red,[.49,.125,161],[.242,.066,247],[.442,.082,41]][D];deep=mut||neo?ink:[cloth[0]*.67,cloth[1]*.71,cloth[2]];steel=iv?[.793,.105,77]:rust?[.487,.078,262]:bio?[.436,.049,63]:neo?[.26,.026,245]:coat?[.733,.023,226]:dead?[.526,.019,228]:ag;silver=neo?sl:iv?sun:ag}
 let cyan=[.86,.154,213],bloodstain=[.364,.14,24],eye=neo?[.86,.27,328]:father?[.86,.23,22]:bio?lit:dead?[.92,.014,98]:ink
 function rim(c,y,w,d){pad(c,y,w,.009,d)}
 // Scoop the stacked folds below the jaw; carry their full height around the nape.
 function mantle(w,d){
 for(let j=0;j<3;j++){
 paint(j===1?deep:cloth);let prev
 for(let [dy,r] of [[-.033,.69],[-.018,.97],[0,1],[.014,.98],[.022,.91],[.029,.5]]){
 let row=[]
 for(let k=0;k<=48;k++){
 let a=k*Math.PI/24,c=Math.cos(a),f=Math.max(0,c),drop=f*f*(.034+.012*j)
 let v=[(w-.021*j)*Math.sin(a)*r,.581+j*.027+dy-drop,-(d-.01*j)*c*r];row.push(v)
 if(prev&&k)g.quad(prev[k-1],prev[k],v,row[k-1])
 }prev=row
 }
 }
 }
 if(!i&&alt){let base=sash||bio||father?steel:neo||mut?ink:cloth
 hull(base,[[-.17,.211,.156],[0,.19,.147],[.19,.172,.148],[.45,.26,.175],[.558,.236,.139],[.641,.106,.104]])
 for(let q of [-1,1]){
 if(father||bio||sash){pad(steel,.447,.13,.087,.061,-.139,q*.119);for(let k=0;k<5;k++)pad(bio?cu:steel,.36-k*.052,.078,.034,.032,-.153,q*.081)}
 if(bio)for(let j=0;j<6;j++)line(j%2?cu:sl,[q*.02,.12+j*.058,-.19],[q*.181,.23+j*.057,-.17],.011)
 if(!bio&&!sash&&!rust&&(!mut||q===1)){med(neo?sl:gold,q*.162,.534,-.196,kir?.076:.054);med(neo?cyan:sun,q*.162,.534,-.21,neo?.031:.041)}
 if(neo)for(let k=0;k<3;k++)line(cyan,[q*(.165-.04*k),.474-.051*k,-.182],[q*(.125-.04*k),.423-.051*k,-.182],.011)
 if(father)for(let j=0;j<5;j++)tip(ag,q*(.09+j*.044),.569,-.129,.024,.099,-.35,-q*.42)
 if(coat)line(deep,[q*.034,.057,-.171],[q*.198,.56,-.179],.018)
 if(kir&&q>0){pad(hide,-.034,.054,.147,.048,-.09,.215);pad(cu,.035,.061,.052,.021,-.132,.215);med(gold,.215,.016,-.156,.012)}
 }
 if(!bio){pad(sash?ag:ink,.051,.201,.048,.167);pad(gold,.051,.066,.046,.01,-.172);pad(ink,.051,.041,.028,.011,-.18);if(coat)pad(ag,.131,.045,.021,.018,-.164)}
 if(!sash&&!bio)for(let k=-4;k<=4;k++){let h=dead?.12+.06*Math.sin(k*14):.148;pad(father?steel:base,-h,.029,h,.029,-.154+k*k*.003,k*.045)}
 if(dead){for(let k=-6;k<=6;k++){pad(k%2?bloodstain:red,.205+.012*Math.sin(k*8),.018,.055-.003*Math.abs(k),.031,-.157,k*.021);med(gold,k*.023,.465+.001*k*k,-.182,.013)}}
 if(sash){line(red,[-.206,.563,-.221],[.157,.084,-.221],.084);for(let q of [-1,1])line(gold,[-.206+q*.067,.563,-.271],[.157+q*.067,.084,-.271],.009);med(gold,-.206,.554,-.305,.052);pad(ink,-.194,.121,.235,.021,-.17);pad(red,-.19,.11,.227,.017,-.193)}else mantle(.233,.19)
 if(rust)med(steel,0,.521,-.195,.046)
 }
 if(!i&&!alt){hull(deep,[[-.2,.225,.166],[0,.18,.139],[.245,.174,.143],[.46,.26,.169],[.586,.227,.126],[.64,.104,.098]])
 for(let j=0;j<7;j++)for(let k=-3;k<=3;k++){let u=k*(.043+j*.002),y=.142+j*.058,z=-.146-j*.004+.9*u*u;pad(iron,y,.021+j*.001,.028,.015,z,u);pad(sl,y,.016+j*.001,.022,.013,z-.006,u);line(steel,[u-.014,y+.017,z-.02],[u+.014,y-.017,z-.02],.002)}
 for(let q of [-1,1]){line(cloth,[q*.14,.081,-.115],[q*.226,.56,-.107],.032);med(gold,q*.171,.544,-.178,.052);med(steel,q*.171,.544,-.189,.041);for(let k=0;k<8;k++)line(gold,[q*.171,.544,-.204],[q*.171+.036*Math.sin(k*.785),.544+.036*Math.cos(k*.785),-.203],.004);pad(cloth,-.176,.055,.214,.024,-.148,q*.13)}
 for(let k=-7;k<=7;k++)med(gold,k*.017,.491+.0007*k*k,-.187,.012,.007)
 pad(hide,.06,.202,.055,.16);for(let j=0;j<4;j++)rim(iron,.025+j*.023,.204,.163);pad(gold,.057,.065,.047,.009,-.17);pad(hide,.057,.055,.038,.011,-.175);pad(hide,.005,.055,.082,.074,0,.202)
 mantle(.209,.176)
 }
 if(i===1){hull(alt?steel:ink,[[-.134,.063,.091],[-.045,.101,.122],[.08,.113,.119],[.139,.06,.079]])
 for(let q of [-1,1]){pad([.47,.055,47],.009,.034,.012,.009,-.119,q*.045);med(eye,q*.043,.01,-.134,alt?.019:.009,.009);line(silver,[0,.023,-.153],[q*.088,.045,-.109],.018);plate(steel,[[q*.016,-.008],[q*.095,.003],[q*.076,-.086],[q*.046,-.121],[q*.026,-.048]],-.128);for(let j=0;j<3;j++)med(silver,q*(.079-j*.009),-.015-j*.032,-.139,.004)}
 plate(steel,[[-.098,.055],[0,.13],[.098,.055],[0,.019]],-.126);plate(silver,[[0,.052],[.021,-.035],[-.021,-.035]],-.146,.018);if(!dead&&!mut){pad(steel,-.088,.058,.045,.021,-.124);pad(ink,-.071,.043,.014,.006,-.146);for(let j=-4;j<=4;j++)pad(silver,-.071,.002,.012,.003,-.152,j*.009)}
 if(dead||mut){pad(dead?bloodstain:[.65,.084,38],-.086,.063,.05,.022,-.129);pad(ink,-.079,.047,.022,.01,-.149);if(dead)for(let k=-4;k<=4;k++)for(let q of [-1,1])pad([.794,.056,86],-.077+q*.013,.005,.011,.009,-.16,k*.01)}
 if(bio)for(let q of [-1,1])for(let j=-3;j<4;j++)line(lit,[q*(.051+.012*Math.sin(j*4)),j*.028,-.143],[q*(.051+.012*Math.sin((j+1)*4)),(j+1)*.028,-.144],.003)
 if(iv||kir||sash){for(let q of [-1,1])for(let j=0;j<5;j++)med(ink,q*(.019+j*.016),.042+j*.006,-.146,.004);pad(ink,-.077,.051,.024,.007,-.161);for(let j=-1;j<2;j++)pad(steel,-.077+j*.016,.046,.003,.005,-.17)}
 if(royalHead)return regalia(g,robeMark,1)
 if(!sash&&!rust)cowlFit(g,paint,cloth,deep)}
 if(i===2){hull(coat?cloth:iron,[[-.339,.065],[-.204,.084],[-.097,.096],[.041,.087]]);for(let j=0;j<13;j++)rim(coat?cloth:alt?steel:sl,-.091-j*.017,.094-j*.001,.094-j*.001);for(let j=0;j<3;j++)pad(coat?deep:j===2&&!sash?cloth:steel,-.049+j*.056,.125-j*.009,.047,.13-j*.01)}
 if(i===3){hull(coat?cloth:father?sun:steel,[[-.332,.06],[-.295,.068],[-.084,.093],[-.021,.076],[.02,.061]]);for(let q of [-1,1]){line(silver,[q*.05,-.055,-.074],[q*.035,-.317,-.06],.008);for(let j=0;j<5;j++)med(j===2?lit:iron,q*.042,-.12-j*.034,-.083,.005)}pad(coat?ag:iron,-.38,.063,.061,.044);for(let k=-1.5;k<2;k++)for(let j=0;j<3;j++)pad(coat?ag:sl,-.429-j*.023,.014,.014,.019,-.017,k*.031)}
 if(i===4)hull(sash||bio||kir?steel:deep,[[-.436,.075],[-.192,.104,.118],[.018,.108,.114]])
 if(i===5){pad(steel,0,.093,.091,.098);hull(steel,[[-.424,.073],[-.302,.063],[-.123,.091,.105],[.009,.083]]);line(silver,[0,.03,-.103],[0,-.365,-.069],.012);for(let j=0;j<4;j++)pad(steel,-.398-j*.013,.083,.053,.067,-j*.047);pad(iron,-.479,.087,.015,.143,-.061);pad(lit,-.493,.041,.005,.041)}
 if(alt&&i>=2&&i<=5){if(neo||kir||iv||father)for(let k=0;k<2;k++)rim(neo?cyan:father?sun:steel,-.085-k*.194,i===4?.111:.096,i===4?.13:.106);if(dead||bio)for(let k=-2;k<=2;k++)line(dead?bloodstain:cu,[k*.023,-.05,-.089],[k*.017+.021,-.24+.047*Math.sin(k*12),-.083],.007);if(coat&&i===4)pad(cloth,-.27,.125,.37,.11,.012);if(coat&&i===5)pad(ink,-.412,.091,.066,.146,-.067)}
 if(i===7||i===8)shell(lit,[[0,.048,.048],[-.16,.037,.037],[i===8?-1.06:-.39,.001,.001]]);if(i===6){paint(cloth);for(let j=0;j<48;j++)for(let n=0;n<12;n++){function pt(k,y){let u=k/24-1;return [u*(.312+y*.153),.627-y*1.418+((dead||bio)&&y>.99?.116*Math.sin(k*17):0),royalFold(u,y,Math.cos(u*22+y*2))]}let y=n/12,z=(n+1)/12;if(sash)paint(j<2||j>=46?gold:red);g.quad(pt(j,y),pt(j+1,y),pt(j+1,z),pt(j,z));if(father){paint(red);let a=(k,v)=>{let r=pt(k,v);r[2]-=.006;return r};g.quad(a(j,y),a(j+1,y),a(j+1,z),a(j,z));paint(cloth)}}}
 return}
 if(M>=130){
 const x=M===130,f=M===131,a=M===132,h=M===133,t=M===134,c=M===135,s=i>=8?1:-1,W=[.98,.005,90],steel=[.57,.034,220],hot=[.86,.213,34]
 if(i>=8)i-=6
 R=h?[.396,.032,222]:f?[.46,.181,22]:t?[.603,.225,32]:red;G=f?[.831,.072,83]:h?steel:[.88,.184,91];if(f)L=[.96,.08,93]
 function face(col,pts,z,d=.009){plate(col,pts.map(([u,v])=>[u*.001,v*.001]),z,d)}
 function bolt(u,y,z,r){med(ink,u,y,z,r);med(steel,u,y,z-.008,r*.81);for(let j=0;j<5;j++)med(iron,u+.58*r*Math.sin(j*1.257),y+.58*r*Math.cos(j*1.257),z-.017,.007)}
 if(!i){
 hull(R,[[-.103,.091,.092],[.011,.184,.139],[.128,.158,.131],[.35,.221,.154],[.515,.255,.161],[.62,.126,.107]])
 ring(R,.055,.192,.154,.041);pad(h||f?steel:R,.647,.084,.075,.09);ring(R,.613,.128,.122,.021)
 for(let j=0;j<4;j++){let y=.097+j*.064,w=.165+j*.013;hull(x||t?G:R,[[y,w*.85,.144],[y+.055,w,.159],[y+.074,w,.143]]);if(h||t||f)face(G,[[0,y*1000-20],[f?83:149,y*1000+46],[f?79:145,y*1000+97],[0,y*1000+39],[f?-79:-145,y*1000+97],[f?-83:-149,y*1000+46]],-.159);if(x||c)for(let q of [-1,1])pad(x?G:R,y+.035,.071,.036,.024,-.149,q*.074)}
 hull(R,[[.334,.194,.157],[.405,.254,.19],[.496,.273,.193],[.566,.231,.159],[.615,.124,.119]])
 for(let q of [-1,1]){
 pad(R,.463,.096,.124,.047,.134,q*.105);for(let j=0;j<4;j++)pad(ink,.4+j*.027,.062,.005,.009,.18,q*.105)
 if(h){pad(iron,.534,.045,.153,.046,.135,q*.192);pad(steel,.669,.048,.012,.049,.135,q*.192);pad(ink,.688,.035,.014,.036,.135,q*.192);bolt(q*.226,.48,-.14,.049)}
 if(f||t){med(R,q*.174,.024,-.109,.062);med(ink,q*.174,.024,-.12,.032);med(L,q*.174,.024,-.131,.023)}
 if(c)med(R,q*.143,.507,-.169,.024)
 if(f||a){line(G,[0,.425,f?-.19:-.213],[q*(f?.214:.174),f?.542:.547,f?-.115:-.175],a?.022:.039);med(G,q*.157,.535,-.161,.041);med(ink,q*.157,.535,-.172,.031);med(f?L:G,q*.157,.535,-.183,.022)}
 }
 if(x){pad(G,.06,.075,.028,.013,-.158);for(let r of [1,.79])face(r===1?ink:G,[[-61,48],[61,48],[74,-14],[0,-66],[-74,-14]].map(([u,v])=>[u*r,411+v*r]),r===1?-.193:-.205)}
 else if(t){face(R,[[-236,555],[236,555],[183,432],[0,379],[-183,432]],-.193,.028);face(ink,[[-99,552],[99,552],[0,454]],-.222);face(L,[[-76,544],[76,544],[0,476]],-.232)}
 else {if(f)face(G,[[0,569],[143,443],[86,306],[0,343],[-86,306],[-143,443]],-.19)
 let j=0;for(let [col,r] of h?[[steel,.132],[ink,.119],[hot,.106],[R,.072],[W,.066]]:a?[[ink,.105],[G,.098],[ink,.063],[R,.056]]:f?[[steel,.079],[ink,.066],[G,.057],[L,.046]]:[[R,.084],[L,.068]])med(col,0,.447,-.202-.01*j++,r)
 if(h){med(L,0,.447,-.253,.056);for(let k=0;k<32;k++)med(R,.091*Math.cos(k*.196),.447+.091*Math.sin(k*.196),-.236,.004+.004*Math.abs(Math.sin(k*3)))} }
 }
 if(i===1){hull(R,[[-.126,.058,.078,-.026],[-.061,.098,.106],[.031,.113,.126],[.093,.1,.108],[.13,.071,.076],[.15,.031,.035]])
 shell(a?W:G,[[-.106,.047,.022,-.106],[-.047,.078,.029,-.109],[.024,.097,.036,-.107],[.086,.084,.028,-.092]],20)
 face(R,[[-57,109],[57,109],[0,c?62:39]],-.122)
 for(let q of [-1,1]){pad(R,0,.022,.045,.051,0,q*.103);g.save();g.translate(q*.045,.005,-.14);g.rotate(0,-q*.26,q*(c?.045:a?.46:.22));pad(ink,0,.042,.013,.008);if(h||t||f||x)pad(x?B:h?hot:L,0,.034,.007,.006,-.007);g.restore()
 if(t)face(W,[[0,7],[q*180,131],[q*94,36],[0,18]],-.153,.015)
 if(h){tip(steel,q*.076,.034,-.075,.026,.152,.53,-q*.32);med(steel,q*.066,-.037,-.136,.008)}
 if(x)line(G,[0,.048,-.138],[q*.074,.091,-.107],.006)}
 if(f||h)face(G,[[0,154],[20,62],[0,h?-64:42],[-20,62]],-.144,.014)
 pad(x?B:ink,-.066,.039,a?.014:.005,.009,-.137);if(a)for(let k=-3;k<=3;k++)pad(W,-.066,.004,.006,.003,-.147,k*.01)
 }
 if(i===2){hull(f?R:G,[[-.337,.06],[-.24,.081],[-.159,.096],[0,.073]])
 let w=a||h||t?.143:.12;hull(a?G:R,[[-.1,w*.78],[-.041,w],[.051,w],[.101,w*.68],[.121,w*.29]])
 if(a)for(let j=-4;j<=4;j++){g.save();g.translate(s*.082,0,0);g.rotate(j*.34,0,0);tip(G,0,.105,0,.031,.075);g.restore()}
 if(x||t||h)for(let j=0;j<3;j++){g.save();g.rotate(0,0,s*.3);ring(h?steel:R,.068-j*.05,w+j*.003,w+.005,.022);g.restore()}
 if(f)face(G,[[s*132,173],[s*155,-48],[s*93,-91],[s*64,61]],-.095,.024)
 if(h)bolt(0,0,-.153,.054)
 }
 if(i===3||i===4){let arm=i===3,w=arm?.104:.116;hull(!arm&&(a||c)?G:R,arm?[[-.343,.059],[-.247,.078],[-.116,w],[-.044,w],[.006,.068]]:[[-.432,.075],[-.313,.094,.109],[-.137,w,.124],[-.033,w,.117],[.032,.08]])
 if(x){pad(G,-.17,.024,.101,.058,0,s*w);for(let j=0;j<3;j++)pad(B,-.117-j*.052,.007,.008,.044,0,s*(w+.023))}
 if(f||h||t){face(arm&&!t?G:R,[[-79,-67],[0,-30],[79,-67],[57,-204],[0,-292],[-57,-204]],arm?-.092:-.121,.015);if(h)bolt(0,-.099,arm?-.109:-.138,.027)}
 if(arm){ring(R,-.079,.115,.114,.022);pad(R,-.38,.064,.065,.048);med(h?hot:L,0,-.384,-.048,.028);for(let j=-1.5;j<2;j++)pad(R,-.446,.014,.038,.024,-.009,j*.031)} }
 if(i===5){pad(t?G:R,0,.09,.091,.106);hull(R,[[-.432,.079],[-.307,.068],[-.155,.101,.112],[-.047,.087,.105]]);ring(R,-.107,.108,.118,.026)
 if(a||h||f||t)face(a?W:t?ink:G,[[-79,-101],[79,-101],[56,-251],[0,-337],[-56,-251]],-.111)
 if(t)for(let q of [-1,1])med(L,q*.076,0,-.089,.017)
 if(h)for(let j=0;j<3;j++)tip(steel,0,-.035-j*.097,-.111,.022,.063,-1.04)
 pad(R,-.418,.088,.068,.146,-.057);pad(ink,-.476,.086,.011,.146,-.057);pad(L,-.489,.046,.006,.046)}
 return
 }
 if(!i){
 hull(joint,[[-.11,.076,.09],[0,.182,.138],[.19,.17,.134],[.405,.24,.164]])
 ring(lord?G:R,-.01,.192,.149,.067)
 for(let j=0;j<5;j++){let y=.065+j*.056,w=.155+j*.011;hull(anime||lord||demon?G:ult?coal:R,[[y,w*.81,.141],[y+.041,w,.155],[y+.064,w,.142]]);if(demon||scab||man)for(let s of [-1,1])line(demon?steel:ink,[0,y,-.152],[s*w*.85,y+.053,-.123],.006)}
 hull(lord?iron:ult?ag:R,[[.321,.18,.15],[.394,.239,.182],[.468,.27,.192],[.54,.25,.165],[.604,.164,.121],[.63,.106,.095]])
 pad(joint,.64,.089,.066,.09);ring(blood?G:lord?ink:R,.616,.126,.116,.023)
 if(lord){hull(cu,[[.437,.29,.181],[.525,.28,.188],[.597,.202,.154],[.655,.118,.119]]);ring(ink,.66,.123,.124,.025);ring(umber,.046,.196,.155,.026);med(G,0,.046,-.154,.037);med(black,0,.46,-.196,.111,.068);for(let k=-1;k<=1;k++)med(L,k*.049,.46,-.207,.011,k?.034:.046);med(cu,0,.265,-.155,.078);med(ink,0,.265,-.168,.063);line(ag,[-.042,.228,-.181],[.041,.301,-.181],.005)}
 for(let s of [-1,1]){
 if(lord){med(L,s*.066,.659,-.111,.027,.016);for(let k=0;k<4;k++)med(G,s*(.13+k*.04),.477,-.178+.014*k,.008)}
 if(em||anime||blood){for(let j=0;j<3;j++)line(anime?ag:G,[s*(.05+j*.05),.55+.009*j,-.169+j*.016],[s*(.095+j*.05),.558+.009*j,-.155+j*.016],.013);if(em)for(let k=0;k<2;k++)line(G,[s*.147,.336+k*.042,-.141],[s*.229,.373+k*.04,-.052],.01)}
 if(blood){tip(G,s*.126,.567,.026,.041,.144,.21,-s*.3);for(let k=0;k<4;k++)line(G,[s*(.026+k*.012),.39+k*.032,-.221],[s*(.059+k*.019),.416+k*.033,-.193],.007)}
 if(ult){plate(red,[[0,.34],[s*.182,.509],[s*.15,.576],[0,.586]],-.186);if(s>0){med(iron,.131,.548,-.195,.041);med(L,.131,.548,-.206,.031)}}
 if(tw||green){med(R,s*.165,.021,-.118,.059,.078);if(tw){med(L,s*.165,.021,-.13,.025);med(R,s*.057,.021,-.154,.053);med(L,s*.057,.021,-.166,.023)}}
 pad(R,.46,.095,.138,.052,.132,s*.106);for(let k=0;k<4;k++)pad(ink,.4+.026*k,.061,.004,.008,.184,s*.106)
 }
 if(blood||demon||scab||anime||em){let w=blood?.067:anime?.061:scab?.072:.108,y=anime?.581:.464,h=blood?.13:w;for(let j=0;j<2;j++){let a=w*(j?.7:1),b=h*(j?.71:1);plate(j?(demon?iron:anime?ag:L):blood?G:demon?sl:ink,[[-a,y+b*.51],[a,y+b*.51],[0,y-b]],anime?-.152-j*.011:-.2-j*.011)}}else if(!lord){med(ink,0,.46,-.199,.083);med(L,0,.46,-.211,.064);if(green)for(let s of [-1,1])pad(L,.46+s*.074,.086,.009,.009,-.205)}
 }
 if(i===1){hull(lord||blood?G:R,[[-.13,.06,.079,-.024],[-.064,.098,.109],[.024,.113,.127],[.099,.096,.106],[.137,.064,.07],[.15,.024,.036]])
 if(lord||blood){line(G,[0,.045,-.144],[0,.159,-.037],.014);line(G,[0,.159,-.037],[0,.109,.09],.014)}
 if(!lord){shell(G,[[-.103,.046,.018,-.106],[-.042,.075,.024,-.114],[.022,.095,.033,-.107],[.091,.074,.024,-.093]],anime?6:14)
 if(!blood&&!man&&!demon)plate(R,[[-.043,.108],[.043,.108],[0,.054]],-.124)
 for(let s of [-1,1]){g.save();g.translate(s*.042,.007,-.142);g.rotate(0,-s*.26,s*(man?.04:.25));pad(ink,0,.042,.014,.009);if(!green&&!anime)pad(L,0,.034,.007,.009,-.006);g.restore();if(man||scab)tip(G,s*.075,.047,-.053,.034,scab?.169:.126,scab?.76:.19,-s*(scab?.51:.2))}
 if(demon){for(let j=-1;j<=1;j++)tip(steel,0,j?.121:.144,j*.075,.028,.097,j*.56);pad(ink,-.066,.05,.022,.01,-.132);for(let j=-3;j<=3;j++)tip(ag,j*.013,-.081,-.145,.006,.027)}else if(blood){for(let j=-3;j<=3;j++)pad(ink,-.066,.004,.031,.006,-.138,j*.014)}else pad(ink,-.069,.041,.005,.008,-.135)
 }else for(let s of [-1,1])med(cu,s*.045,-.029,-.118,.011)
 }
 if(i===2){hull(limb,[[-.334,.058],[-.23,.083],[-.16,.092],[0,.078]])
 if(man||demon||scab)for(let j=0;j<6;j++)ring(limb,-.122-j*.03,.092,.093,.012)
 let w=anime||man||lord||blood||demon?.145:.122;hull(R,[[-.091,w*.81],[-.058,w],[.037,w*.98],[.099,w*.69],[.121,w*.32]])
 if(lord||ult||anime)ring(ult?ag:anime?G:iron,-.053,w+.003);if(lord)rivets(-.05,w+.01)
 if(anime){pad(G,0,.083,.069,.029,-.124);pad(nav,-.011,.051,.041,.01,-.151)}
 if(scab)for(let k=0;k<4;k++)ring(R,.054-k*.054,.123-k*.006,.126-k*.006,.031)
 if(right||demon){for(let j=-1;j<=1;j++)tip(steel,j*.074,j?.065:.101,-.046,.029,.101,-.33,-j*.54);if(right)for(let j=-1;j<=1;j++)skull(G,j*.069,j?.012:-.017,j?-.118:-.149,.039)}else if(blood)for(let j=-4;j<=4;j++)tip(coal,j*.029,-.033,-.129+.004*j*j,.026,.08+.027*Math.cos(j*5),-2.85,j*.12)
 }
 if(i===3){pad(joint,0,.071,.077,.076);let w=ult||lord?.111:.091;hull(ult?ag:R,[[-.34,.058],[-.268,.071],[-.107,w],[-.055,w],[-.027,.073]])
 if(lord||green||tw||right)ring(right?G:R,-.08,w+.009,w+.009,.028);if(lord)rivets(-.082,w+.011)
 if(ult||anime||right)plate(ult?R:G,[[-.058,-.085],[.058,-.085],[0,-.294]],-w)
 if(demon)for(let j=0;j<3;j++)tip(sl,0,-.089-j*.064,-.081,.02,.066,-1.2)
 pad(R,-.381,.063,.062,.047);med(L,0,-.388,-.048,.029);for(let j=-1.5;j<2;j++){pad(R,-.45,.013,.038,.022,-.006,j*.03);if(demon)tip(sl,j*.03,-.467,-.016,.012,.042,-2.85)}
 }
 if(i===4){hull(limb,[[-.432,.075],[-.32,.093,.109],[-.138,.114,.124],[-.05,.114,.12],[.03,.081]])
 if(man||tw||scab)for(let k=0;k<8;k++)ring(limb,-.114-k*.028,.111-k*.002,.126-k*.002)
 if(scab||man||blood||anime){plate(R,[[-.1,-.039],[.1,-.039],[.078,-.215],[0,-.323],[-.077,-.211]],-.123);if(blood){line(red,[0,-.104,-.14],[0,-.317,-.14],.009);skull(sl,0,-.152,-.151,.054)}if(scab)for(let k=0;k<4;k++)ring(R,-.061-k*.046,.126-k*.003,.137,.027)}
 }
 if(i===5){pad(scab?G:R,0,.096,.093,.106);hull(R,[[-.431,.079],[-.313,.069],[-.148,.098,.108],[-.047,.089,.103]])
 if(blood||scab||man||anime){plate(man?sl:G,[[-.112,.061],[0,.023],[.112,.061],[.067,-.066],[0,-.131],[-.067,-.066]],-.106);if(blood)skull(G,0,0,-.119,.054)}
 if(demon||man)for(let j=0;j<3;j++)tip(sl,0,-j*.094,-.099,.022,.066,-1.07)
 if(green||lord)ring(R,-.121,.106,.117,.032);if(lord)pad(G,-.231,.03,.117,.032,0,.083)
 if(tw||anime||blood)line(tw?L:blood?red:G,[0,-.117,-.114],[0,-.35,-.074],.012)
 pad(scab?ag:R,-.42,.088,.067,.148,-.06);pad(ink,-.474,.085,.012,.147,-.06);pad(L,-.49,.05,.007,.05);if(anime)tip(R,0,-.413,-.153,.062,.084,-1.57)}
 if(i===7||i===8)shell(L,[[0,.047,.047],[-.14,.06,.06],[i===7?-.38:-1.42,.002,.002]])
 return
}
const sea=M===37,star=M===39,mach=M===40,bones=M===41,son=M===42,sentry=M===43,friday=M===45,civil=M===46,remote=M===47,nano=M===50||M===85
function legacy(){
 const red=[.425,.171,22],white=[.845,.015,253],teal=[.504,.061,167],blueGrey=[.373,.052,247],chrome=[.672,.019,247],champ=[.722,.096,78],bronze=[.603,.092,64],dusk=[.205,.012,245],cyan=[.714,.15,223]
 const base=sea?teal:star?white:mach?blueGrey:bones?black:son?pale:red,mask=sea?brass:star||bones?bronze:mach?chrome:champ,mid=remote?chrome:star?dusk:base
 const edge=son?red:star?white:sea?brass:mach?chrome:bones?bronze:champ,flex=son||sentry?smoke:black
 const rho=nano?1:.82
 function hull(c,rows){shell(c,rows.map(([y,x,z,o=0])=>[y,x,z,o,0,rho]),36)}
 function rail(c,s,a,w=.005){for(let j=1;j<a.length;j++)line(c,[s*a[j-1][0],...a[j-1].slice(1)],[s*a[j][0],...a[j].slice(1)],w)}
 function flank(c,s,a,z,d=.009){plate(c,a.map(([x,y])=>[s*x,y]),z,d)}
 function lamp(x,y,z,r=.009){pad(black,y,r*1.5,r*1.5,.006,z,x);pad(L,y,r,r,.006,z-.005,x)}
 function reactor(){let outline=star?[[-8,5],[8,5],[9,3],[2,-7],[-2,-7],[-9,3]]:mach?[[-3.1,7],[3.1,7],[3.1,-7],[-3.1,-7]]:nano?[[-8,5],[8,5],[6,-1],[0,-8],[-6,-1]]:friday?[[-5,6],[5,6],[8,2],[4,-6],[-4,-6],[-8,2]]:null
 if(!outline){disc(.46,-.2,sea?.057:bones?.069:.06);return}
 ;[black,chrome,coal,L].forEach((c,j)=>plate(c,outline.map(([x,y])=>[x*(.011-j*.0011),.46+y*(.011-j*.0011)]),-.199-j*.006,.007))}
 if(i===0){
 hull(mid,[[-.112,.074,.087],[-.049,.161,.123],[.036,.194,.128],[.096,.166,.119],[.18,.149,.113],[.332,.193,.144],[.39,.207,.151]])
 if(!nano)for(let j=0;j<(bones?15:4);j++){let y=.073+j*(bones?.018:.064),w=.143+y*.13;hull(bones?smoke:mid,[[y,w,.132],[y+.008,w+.006,.15],[y+(bones?.013:.057),w+.011,.141]])}
 hull(star?dusk:base,[[.306,.179,.147],[.347,.203,.168],[.421,.248,.192],[.478,.264,.193],[.527,.246,.16],[.594,.199,.114],[.623,.112,.091]])
 pad(flex,.644,.086,.077,.084)
 for(let s of [-1,1]){
 pad(star?white:base,.465,.078,.154,.074,.13,s*.118)
 if(star){pad(white,.608,.071,.104,.126,.072,s*.151);pad(dusk,.682,.048,.009,.049,.052,s*.152)}
 rail(edge,s,[[.064,.54,-.164],[.143,.583,-.127],[.222,.536,-.081]],bones?.008:nano?.006:.016)
 if(sea){pad(brass,.317,.053,.054,.037,-.117,s*.178);for(let j=0;j<6;j++)pad(coal,.317+.027*Math.cos(j*1.047),.006,.006,.008,-.154,s*(.178+.027*Math.sin(j*1.047)));pad(brass,.486,.027,.032,.028,-.108,s*.23)}
 if(mach||star||son||sentry||remote){flank(mach?smoke:star?white:remote?chrome:edge,s,[[.093,.346],[.228,.465],[.205,.36],[.148,.305]],-.157);rail(flex,s,[[.085,.352,-.175],[.177,.426,-.168],[.244,.46,-.102]])}
 if(bones){for(let j=0;j<11;j++){let y=.287+j*.022;rail(j%3?smoke:bronze,s,[[.05,y,-.197],[.152,y+.033,-.174],[.212,y+.057,-.111]],.006)}rail(bronze,s,[[.03,.08,-.154],[.121,.18,-.151],[.142,.363,-.179],[.076,.428,-.202]],.009)}
 if(friday){flank(black,s,[[.105,.418],[.203,.441],[.162,.344]],-.172);flank(cyan,s,[[.122,.409],[.187,.425],[.16,.365]],-.182)}
 for(let j=0;j<4;j++){let y=.086+j*.062;rail(bones?bronze:star?white:sea?teal:edge,s,[[bones?0:.104,y,-.154],[.149,y+.035,-.122],[.164+j*.009,y+.062,-.066]],civil||son||sentry?.015:.006)}
 if(nano||civil||remote){for(let [x,y,z] of [[.133,.555,-.157],[.189,.391,-.155],[.144,.267,-.141],[.112,.128,-.158],[.154,.019,-.105]])lamp(s*x,y,z,remote?.006:.01)}
 }
 reactor()}
 if(i===1){hull(son?red:base,[[-.134,.062,.079,-.026],[-.085,.097,.11],[-.022,.113,.123],[.052,.11,.122],[.101,.096,.103],[.132,.065,.077],[.145,.024,.034]])
 shell(mask,[[-.096,.044,.018,-.11],[-.05,.067,.026,-.113],[.021,.092,.029,-.109],[.084,.082,.023,-.097],[.112,.061,.017,-.079]],20)
 pad(son?red:base,.095,.028,.035,.01,-.109);pad(black,-.076,.043,.004,.006,-.139)
 for(let s of [-1,1]){pad(flex,-.006,.018,.051,.042,0,s*.102);rail(mach||bones?black:base,s,[[.039,-.076,-.138],[.069,-.044,-.129],[.094,-.019,-.093]],.006);g.save();g.rotate(0,s*.3,s*.11);pad(black,.002,.038,.012,.007,-.149,s*.003);pad(L,.002,.033,.005,.008,-.154,s*.003);g.restore()}}
 if(i===2){let arm=M===85?champ:remote||mach?chrome:sentry||civil?champ:star?dusk:base
 hull(arm,[[-.343,.061,.063],[-.264,.074,.074],[-.184,.085,.086],[-.099,.081,.084],[.023,.08,.081]])
 if(!bones)hull(M===85?champ:mach||star?coal:base,[[-.098,.098,.098],[-.054,.116,.118],[.024,.119,.123],[.086,.095,.099],[.115,.061,.062],[.121,.026,.031]])
 if(star||sentry||sea)pad(star?white:sea?brass:champ,.075,.099,.042,.101)
 if(!nano)pad(star?bronze:flex,-.301,.074,.027,.076)
 if(nano||civil||remote)lamp(0,-.036,-.122,.01)}
 if(i===3){pad(star?bronze:flex,0,.071,.067,.07);let w=sea?.105:bones?.067:.085
 hull(son?red:base,[[-.338,w*.74,.065],[-.286,w,.076],[-.175,w,.089],[-.095,w*1.04,.091],[-.038,w*.84,.074]])
 if(sea){pad(brass,-.283,.104,.04,.093);for(let s of [-1,1])lamp(s*.054,-.286,-.092,.017)}
 if(star)pad(dusk,-.13,.052,.08,.018,-.078)
 if(civil||remote||nano)lamp(0,-.26,-.087)
 pad(son?red:base,-.389,.059,.071,.045);disc(-.39,-.05,.032);for(let j=0;j<4;j++)pad(son?red:base,-.45,.013,.04,.024,-.009,j*.028-.042)}
 if(i===4){hull(M===85?champ:remote?chrome:star?dusk:sentry?champ:base,[[-.421,.078,.085],[-.344,.087,.098],[-.216,.105,.12],[-.105,.113,.126],[-.031,.104,.105],[.035,.073,.086]])
 if(sea||civil||star)plate(sea?brass:star?white:champ,[[-.078,-.117],[.064,-.163],[.029,-.341],[-.063,-.292]],-.115)
 if(nano)lamp(0,-.185,-.123)}
 if(i===5){pad(M===85?champ:son?red:star?bronze:base,0,.089,.092,.103);hull(base,[[-.433,.071,.075],[-.331,.065,.071],[-.21,.087,.106,.014],[-.145,.091,.11,.015],[-.054,.079,.097]])
 if(star||mach)pad(star?dusk:chrome,-.219,.041,.136,.015,-.088)
 pad(son?red:base,-.418,.086,.067,.148,-.058);pad(flex,-.472,.087,.014,.146,-.06);pad(L,-.489,.054,.007,.06)
 if(sea){pad(brass,-.353,.084,.02,.092);for(let j=-2;j<=2;j++)pad(smoke,-.419,.006,.006,.009,-.207,j*.028)}}
 if(i>=2&&i<=5){for(let s of [-1,1]){if(bones||nano||friday||mach||remote&&i===5)rail(edge,s,[[.069,-.085,-.068],[.05,-.171,-.102],[.032,-.297,-.086]],bones?.008:.005)
 if(bones&&i===2)rail(bronze,s,[[.041,.02,.052],[.075,.126,0],[.116,.05,-.052],[.11,-.044,-.076],[0,-.07,-.104]],.011)}
 if(bones)for(let j=0;j<8;j++)pad(j%3?smoke:bronze,-.087-j*.032,i===4?.107:.081,.007,i===4?.119:.088)}
 if(i===6)pad(star?white:base,.081,.068,.119,.022)
}
if(M>=110){
 const sup=M===110,prime=M===111,nil=M===112,mys=M===113,forge=M===114,exp=M===115,zom=M===116,sak=M===117,riv=M>=118,dark=M===119,left=i>=8,bulk=sak||forge||mys
 if(sak&&left)i-=6
 const ice=[.895,.046,275],chrome=[.68,.042,230],slate=[.324,.034,242],ink=[.156,.017,258],white=[.975,.014,240],teal=[.435,.087,217],rust=[.345,.112,23],skin=zom?[.64,.043,159]:[.775,.083,47],hair=[.202,.03,34],eye=[.749,.176,55]
 L=nil?[.84,.235,148]:exp||dark?[.686,.226,34]:sup?[.943,.047,220]:[.857,.134,212]
 R=sup?ice:nil?slate:exp||dark?[.246,.023,272]:sak?[.622,.204,37]:forge?[.467,.159,28]:riv?[.535,.225,7]:[.545,.214,21]
 G=sup?ice:nil||exp?ink:forge?[.715,.13,76]:mys?[.779,.112,56]:sak?[.838,.171,82]:[.808,.135,78]
 const trim=nil||exp?chrome:G,coat=mys?[.648,.029,169]:R,n=prime||riv?10:sup?32:18
 function body(c,a){shell(c,a.map(([y,w,d=w,z=0,x=0])=>[y,w,d,z,x,sup?.98:.78]),n)}
 function trace(c,a,w=.004){for(let j=1;j<a.length;j++)line(c,a[j-1],a[j],w)}
 function disk(c,x,y,z,w,h=w){g.save();g.translate(x,y,z);g.rotate(-1.5708,0,0);shell(c,[[0,w,h,0,0,1],[.009,w,h,0,0,1]],prime?6:32);g.restore()}
 function lamp(x,y,z,w,h=w,c=L){disk(ink,x,y,z,w+.005,h+.005);disk(c,x,y,z-.008,w,h)}
 function band(c,y,w,d=w){body(c,[[y-.009,w,d],[y+.009,w,d]])}
 function bolts(y,w,d){for(let a=0;a<14;a++){let u=a*Math.PI/7;pad(G,y,.006,.006,.006,-d*Math.cos(u),w*Math.sin(u))}}
 if(!i){
 body(sup||mys||forge?ink:R,[[-.123,.063,.084],[-.032,.18,.14],[.076,.17,.127],[.226,.184,.139],[.375,.22,.159],[.55,.216,.141]])
 for(let a=0;a<4;a++){let y=.08+.064*a,w=.15+.014*a;body(mys||forge?black:R,[[y,w*.74,.14],[y+.044,w,.156],[y+.07,w,.147]])}
 body(coat,[[.329,.197,.148],[.382,.24,.176],[.47,.269,.193],[.546,.254,.165],[.604,.177,.115],[.624,.114,.098]])
 pad(ink,.642,.083,.066,.088);band(forge?G:R,.615,.128,.115);band(forge?umber:R,.046,.192,.15)
 for(let s of [-1,1]){
 let path=(c,a,w)=>trace(c,a.map(([x,y,z])=>[s*x,y,z]),w)
 path(riv||mys||forge?G:exp?L:sup?chrome:ink,[[.019,.343,-.163],[.13,.376,-.158],[.207,.425,-.126],[.233,.492,-.091]],riv?.019:forge||mys?.012:.005)
 if(!sup)path(riv?G:exp||sak?L:ink,[[.025,.477,-.198],[.129,.535,-.158],[.201,.558,-.106]],riv?.023:.005)
 if(exp||riv||sak){path(L,[[.024,.432,-.199],[.08,.402,-.187],[.084,.345,-.158],[.051,.305,-.161],[.052,.149,-.159],[.12,.087,-.126]],.004);for(let j=0;j<3;j++)line(L,[s*.052,.164+j*.059,-.158],[s*.157,.208+j*.059,-.107],.004)}
 if(mys||zom){line(mys?R:ink,[s*.175,.372,-.13],[s*.21,.518,-.115],.029);line(L,[s*.18,.402,-.163],[s*.2,.496,-.151],.007);lamp(s*.14,.548,-.16,.011)}
 if(sup||forge){disk(trim,s*.16,.029,-.098,.052);lamp(s*.16,.029,-.11,.035,.035,forge?R:L)}
 if(forge){bolts(.389,.24,.177);pad(G,.041,.045,.035,.017,-.15)}
 if(sak){pad(steel,.505,.056,.14,.056,.162,s*.143);pad(ink,.607,.058,.016,.058,.162,s*.143)}
 pad(sup?ice:coat,.442,.092,.148,.049,.134,s*.106);for(let h=0;h<4;h++)pad(ink,.404+h*.025,.064,.006,.01,.184,s*.106)
 if(exp||riv||sak)line(L,[s*.06,.32,.168],[s*.166,.566,.163],.005)
 }
 if(riv||nil||zom){let p=riv?[[-1,.49],[1,.49],[0,-.87]]:[[-1,.52],[1,.52],[.68,-.14],[.23,-.73],[-.23,-.73],[-.68,-.14]];[riv?G:ink,ink,L].forEach((c,j)=>plate(c,p.map(([x,y])=>[x*(riv?.117-j*.022:.073-j*.009),.458+y*(riv?.117-j*.022:.073-j*.009)]),-.19-.01*j))}
 else if(sak){pad(ink,.46,.108,.031,.014,-.192);pad(L,.46,.086,.012,.013,-.201)}else{if(forge)disk(G,0,.46,-.19,.082);lamp(0,.46,-.201,prime?.039:sup?.079:.061,sup?.056:prime?.039:.061);if(mys)disk(ink,0,.46,-.22,.041)}
 if(zom)trace(ink,[[.05,.47,-.2],[.081,.506,-.185],[.117,.492,-.181],[.151,.531,-.155]],.003)
 }
 if(i===1){
 if(sup||zom){body(skin,[[-.118,.043,.062,-.042],[-.084,.071,.088,-.021],[-.026,.092,.115],[.069,.095,.115],[.115,.076,.09],[.13,.05,.07]])
 body(hair,[[.059,.099,.114],[.103,.107,.123],[.145,.078,.091,.008,-.02],[.155,.028,.041,.02,-.025]])
 pad(hair,.033,.091,.084,.046,.079)
 for(let j=0;j<9;j++){let x=(j-4)*.021;line(hair,[x,.079,-.099+Math.abs(x)*.41],[x-.041,zom?.142+.029*Math.sin(j*4):.12-j*.004,zom?-.058:-.098+Math.abs(x)*.4],.016)}
 for(let s of [-1,1]){let x=.04*s;disk(zom?ink:umber,x,.007,-.114,.032,zom?.027:.012);disk(zom?eye:white,x,.006,-.124,.02,zom?.011:.006);disk(hair,x,.006,-.134,.005);line(hair,[s*.012,.025,-.119],[s*.064,.037,-.102],.006)
 if(sup){pad(ice,-.009,.021,.107,.097,0,s*.089);line(ice,[s*.088,-.042,-.065],[s*.038,-.111,-.103],.018);line(ice,[0,.054,-.122],[s*.08,.087,-.073],.011);trace(hair,[[0,-.048,-.119],[s*.042,-.057,-.11],[s*.048,-.08,-.097],[s*.021,-.099,-.109]],.006)}else{line(rust,[s*.038,.089,-.103],[s*.061,.03,-.102],.005);disk(rust,s*.06,-.048,-.094,.014,.022)}}
 pad(zom?ink:skin,-.019,.012,.023,.013,-.117);if(sup){line(hair,[-.032,-.066,-.114],[.036,-.061,-.114],.003);pad(hair,-.093,.03,.017,.01,-.108);lamp(0,-.121,-.116,.024)}else{disk(ink,0,-.074,-.111,.052,.028);for(let a=-4;a<=4;a++)for(let b of [-1,1])pad(nickel,-.074+b*.011+a*a*.00037,.004,.009,.004,-.124,a*.01)}
 }else{
 body(R,[[-.132,.051,.075,-.035],[-.074,.093,.109],[.01,.114,.129],[.079,.105,.111],[.129,.065,.076],[.144,.024,.029]])
 shell(sak?R:G,[[-.103,.044,.018,-.108],[-.04,.08,.025,-.112],[.023,.095,.035,-.11],[.084,.082,.026,-.098],[.111,.059,.016,-.083]],prime?6:14)
 plate(sak?white:R,[[-.044,.115],[.044,.115],[0,.057]],-.128);if(!prime)pad(ink,-.07,.043,.005,.007,-.135)
 for(let s of [-1,1]){g.save();g.translate(s*.043,.003,-.14);g.rotate(0,-s*.27,s*.258);pad(ink,0,.041,.014,.008);if(!forge)pad(L,0,.032,.006,.008,-.007);g.restore();line(sak?white:nil||exp?chrome:prime?G:R,[s*.086,-.021,-.101],[s*.049,-.096,-.105],.011);if(forge)trace(ink,[[s*.105,.016,0],[s*.117,-.056,.052],[s*.065,-.132,.064]],.011)}
 }}
 if(i===2){body(mys||forge?black:exp||nil?R:G,[[-.335,.059],[-.229,.084],[-.16,.092],[-.065,.083],[.05,.091]])
 let w=bulk?.142:exp?.102:.124,C=sak?left?teal:G:coat;body(C,[[-.095,w*.83],[-.05,w],[.045,w*.97],[.104,w*.61],[.118,w*.28]])
 if(bulk||riv){band(forge?G:ink,-.046,w+.002);band(C,.01,w+.006);if(forge||sak)bolts(-.025,w,w)}
 if(exp||sak)line(L,[-.075,.056,-.092],[.065,-.045,-.115],.006);if(sup||zom)lamp(0,0,-w,.023);if(mys||forge)for(let a=0;a<5;a++)band(coal,-.115-a*.035,.091)}
 if(i===3){pad(ink,0,.071,.079,.078);body(sak?G:R,[[-.335,.057],[-.266,.073],[-.133,bulk?.099:.084],[-.058,.093],[-.024,.068]])
 if(!exp)pad(sak&&!left?G:R,-.162,.061,.122,.024,-.077)
 if(prime||sup)lamp(0,-.236,-.103,.016,.04)
 pad(R,-.38,.06,.063,.048);lamp(0,-.389,-.049,.027);if(prime)lamp(0,-.386,.064,.027,.015)
 for(let a=0;a<4;a++)for(let b=0;b<2;b++)pad(prime||dark?G:R,-.443-b*.034,.013,.016,.022,-.01,a*.03-.045)}
 if(i===4){body(sup||forge?ink:prime||dark?G:R,[[-.43,.072],[-.324,.096,.11],[-.17,.113,.127],[-.076,.115,.121],[.025,.086]])
 pad(sak?coal:R,-.214,.077,.151,.035,-.099);if(sup||sak)line(sak?white:L,[0,-.103,-.136],[0,-.313,-.136],.007)}
 if(i===5){pad(sak?coal:R,0,.091,.092,.105);body(R,[[-.435,.082],[-.31,.069],[-.146,.094,.109],[-.04,.09,.098]])
 pad(sak?G:R,-.42,.089,.068,.149,-.061);pad(ink,-.474,.086,.012,.149,-.06);pad(L,-.49,.05,.007,.05)}
 if(i>=3&&i<=5){if(riv||exp||sak||nil)for(let s of [-1,1])trace(nil?chrome:L,[[s*.046,-.06,-.097],[s*.061,-.16,-(i===4?.136:.103)],[s*.031,-.212,-(i===4?.136:.104)],[s*.032,-.293,-(i===4?.135:.082)]],.004);if(forge){let w=i===4?.112:.092;band(G,-.106,w,w+.015);bolts(-.125,w,w+.015);line(ink,[w,-.11,0],[w*.85,-.31,0],.01)}}
 if(i===7||i===8)shell(L,[[0,.047,.047],[-.14,.06,.06],[i===7?-.38:-1.42,.002,.002]])
 return
}
if(M>100){
 const j=M-100,iron=j===1,horn=j===2,old=j<=4,ice=j===4,mod=j===5,tin=j===6,bleed=j===7,night=j===8,orbit=j===9
 const ink=[.124,.012,260],grey=[.723,.026,255],snow=[.935,.043,236],yellow=[.91,.192,99],red=iron?grey:night?[.278,.029,263]:tin?[.43,.164,15]:[.584,.239,24],gold=iron?grey:ice?snow:j<6?yellow:[.806,.148,78],light=night?[.714,.228,33]:bleed?L:[.86,.164,86],joint=old?gold:ink
 function tube(c,a){shell(c,a.map(([y,w,d=w,z=0,x=0])=>[y,w,d,z,x,.94]),32)}
 function ring(c,y,w,d=w,h=.006){tube(c,[[y-h,w*.97,d*.97],[y,w,d],[y+h,w,d]])}
 function node(x,y,z,r,c=light){g.save();g.translate(x,y,z);g.rotate(-1.5708,0,0);ring(ink,0,r*1.21,r*1.21,.009);ring(c,.011,r,r,.006);g.restore()}
 function ribs(c,y,n,w,d,step=.023){for(let a=0;a<n;a++)ring(a%2?c:ink,y-a*step,w,d,.0025)}
 if(i===0){
 tube(red,[[-.12,.071,.095],[-.056,.163,.136],[.018,.194,.134],[.119,.16,.122],[.25,.184,.142],[.35,.209,.157]])
 tube(mod?gold:red,iron?[[.114,.206,.161],[.148,.237,.17],[.55,.259,.187],[.602,.235,.163],[.63,.133,.11]]:[[.08,.164,.128],[.24,.184,.143],[.342,.22,.164],[.472,.261,.18],[.563,.233,.142],[.622,.114,.101]])
 if(!iron){tube(red,[[.341,.211,.15],[.39,.239,.18],[.472,.269,.196],[.539,.254,.171],[.594,.192,.124],[.624,.116,.098]])
 if(!horn)for(let a=0;a<4;a++)tube(mod?gold:red,[[.09+a*.061,.105,.137],[.113+a*.061,.149+a*.012,.156],[.15+a*.061,.15+a*.012,.146]])}
 ring(red,.065,iron?.21:.188,.15,.034);if(horn||iron||mod)pad(horn?snow:gold,.065,.049,.035,.01,-.153)
 if(iron||horn)ribs(red,.111,8,iron?.21:.193,.146)
 pad(old?red:ink,.641,.089,.066,.094)
 for(let s of [-1,1]){
 if(iron){for(let a=0;a<5;a++)node(.158*s,.208+a*.076,-.143,.009,grey);pad(grey,.065,.034,.059,.054,-.105,s*.158)}
 if(j===3){node(s*.132,.445,-.169,.014,ink);node(s*.17,.033,-.09,.058,red)}
 if(j>=5){line(orbit||bleed?gold:ink,[s*.036,.513,-.19],[s*.187,.557,-.095],orbit?.021:.008);for(let a=0;a<5;a++)line(tin||night?gold:ink,[s*.13,.12+a*.045,-.107],[s*(.165+a*.011),.153+a*.046,-.048],tin?.012:.006)}
 if(bleed||night){node(s*.113,.53,-.153,.019);node(s*.14,.081,-.108,.021);if(bleed){node(s*.094,.405,-.171,.014);node(s*.163,.556,-.106,.012)}}}
 if(ice||tin||mod){let poly=mod?[[-8,3],[0,8],[8,3],[6,-6],[-6,-6]]:[[-11,6],[11,6],[0,-9]];[ink,mod?gold:red,ink,mod?gold:ice?snow:light].forEach((c,k)=>plate(c,poly.map(([x,y])=>[x*(.012-.0013*k),.461+y*(.012-.0013*k)]),-.193-k*.008))}
 else node(0,.46,iron?-.19:-.2,iron?.05:old?.073:.062,old?gold:light)
 }
 if(i===1){tube(red,[[-.133,.06,.088,-.022],[-.086,.098,.116],[-.02,.113,.132],[.048,.112,.124],[.098,.099,.105],[.133,.067,.072],[.149,.026,.031]])
 if(!iron){shell(orbit?red:gold,[[-.107,.054,.019,-.108],[-.063,.077,.027,-.114],[.026,.096,.031,-.109],[.081,.086,.025,-.102],[.105,.064,.021,-.085]])
 if(horn)plate(red,[[-.068,.114],[.068,.114],[0,.008]],-.14)
 if(tin||night)plate(ink,[[-.034,.125],[.034,.125],[.02,.041],[-.02,.041]],-.13)
 if(mod)for(let a=0;a<4;a++)pad(ink,.059+a*.014,.046-a*.004,.004,.005,-.132)
 if(orbit)pad(ink,.005,.094,.027,.019,-.129)}
 pad(ink,-.071,iron?.066:.043,.006,.007,-(iron?.115:.14));for(let s of [-1,1]){
 if(!iron)pad(horn?gold:red,-.013,.019,.044,.041,0,s*.109)
 if(orbit){line(gold,[s*.025,.04,-.139],[s*.066,.106,-.095],.012);line(gold,[s*.048,-.1,-.119],[s*.079,-.05,-.123],.011)}
 g.save();g.translate(s*.044,.003,iron?-.119:-.14);g.rotate(0,-s*.29,s*.159);pad(ink,0,.037,.013,.009);if(!old)pad(mod?snow:light,0,.032,.006,.007,-.008);g.restore()}}
 if(i===2){tube(gold,[[-.336,.062],[-.28,.079],[-.19,.094],[-.108,.083],[-.045,.102],[.031,.105],[.088,.08],[.106,.036]])
 if(ice){tube(red,[[-.086,.101,.104],[.04,.162,.14],[.087,.181,.158],[.103,.176,.145],[.117,.083,.073]]);for(let a=0;a<3;a++)ring(red,.035+a*.02,.166+a*.009,.149)}
 else if(!old){tube(red,[[-.09,.114],[-.035,.131],[.048,.12],[.098,.082],[.113,.032]]);if(mod||tin||orbit)for(let a=0;a<4;a++)ring(red,.055-a*.039,.12+a*.007,.128,.014);if(night||bleed)node(0,0,-.131,night?.035:.017)}
 if(tin)ribs(gold,-.093,15,.091,.094,.014)}
 if(i===3){pad(joint,0,.072,.079,.079);tube(night?gold:red,[[-.34,.061],[-.285,.069],[-.156,.085],[-.086,.097],[-.04,.08]])
 if(old||mod)ring(red,-.096,.108,.108,.037);if(iron)ring(red,-.31,.081,.08,.024)
 if(night)pad(red,-.176,.069,.13,.034,-.064)
 if(horn||mod||tin)ribs(red,-.135,8,.083,.085)
 if(bleed||night)node(0,-.245,-.084,.022)
 pad(red,-.389,.06,.072,.047);node(0,-.388,-.047,.031,old?gold:light);for(let a=0;a<4;a++)for(let h=0;h<2;h++)pad(red,-.438-h*.036,.013,.018,.025,-.012,a*.029-.044)}
 if(i===4){tube(mod?red:gold,[[-.426,.076,.089],[-.332,.093,.104],[-.212,.113,.127],[-.109,.116,.129],[.009,.092,.101],[.036,.06,.065]])
 if(mod){pad(gold,-.295,.062,.098,.026,-.109);for(let a=0;a<4;a++)pad(ink,-.235-a*.038,.044,.008,.006,-.134)}
 if(tin)ribs(gold,-.104,18,.114,.128,.015);if(bleed||orbit)pad(red,-.243,.053,.153,.024,-.101);if(bleed)node(0,-.207,-.127,.021)}
 if(i===5){pad(old?gold:red,0,.087,.091,.099);tube(red,[[-.432,.081],[-.33,.069,.079],[-.171,.092,.108,.016],[-.092,.094,.109],[-.056,.086,.097]])
 if(old||mod)ring(red,-.101,.108,.121,.039);if(tin||horn||mod)ribs(red,-.15,10,.091,.098,.021)
 if(orbit||night)pad(gold,-.194,.044,.152,.021,-.091)
 pad(red,-.419,.088,.071,.153,-.057);pad(ink,-.473,.088,.012,.154,-.06);if(iron)for(let a=0;a<6;a++)pad(grey,-.486,.084,.012,.018,-.18+a*.046)}
 if(bleed&&(i===6||i===9))tube(ink,i===6?[[0,.056,.014],[.117,.07,.024],[.184,.034,.012]]:[[-.152,.025,.012],[-.051,.06,.018],[0,.052,.012]])
 return
}
if(M>=37){legacy();return}
if(i===0){pad(B,0,.186,.118,.136);pad(R,.016,.192,.086,.14);pad(B,.222,.178,.184,.137);for(let j=0;j<4;j++)shell(m16?black:j===3?B:R,[[.084+j*.063,.16+j*.014,.135],[.14+j*.063,.18+j*.013,.157],[.173+j*.063,.18+j*.014,.144]])
shell(R,[[.319,.182,.155],[.42,.251,.19],[.51,.269,.175],[.58,.211,.128],[.63,.122,.109]]);if(!M)disc(.46,-.188,.075);pad(K,.65,.087,.091,.087);for(let s of [-1,1]){if(!M||m11||m17)pad(M?smoke:S,.54,.052,.051,.143,0,s*.199);pad(B,.43,.083,.171,.075,.13,s*.116);pad(S,.47,.055,.11,.027,.203,s*.116);for(let j=0;j<5;j++)pad(K,.414+j*.024,.042,.007,.014,.23,s*.116)}}
if(i===1){shell(R,[[-.135,.065,.082,-.026],[-.08,.104,.119],[.042,.117,.132],[.11,.097,.104],[.138,.06,.076],[.144,.012,.022]]);shell(mid?pale:G,[[-.096,.045,.017,-.115],[-.04,.074,.028,-.111],[.024,.094,.029,-.108],[.094,.082,.019,-.106],[.112,.073,.012,-.082]],14);pad(R,.098,.031,.039,.012,-.109);pad(K,-.079,.048,.005,.006,-.136);pad(G,-.102,.044,.018,.012,-.119);for(let s of [-1,1]){g.save();g.rotate(0,s*.29,s*.117);pad(K,.001,.039,.011,.008,-.15,s*.003);pad(L,.001,.032,.005,.009,-.154,s*.003);g.restore();pad(B,-.022,.023,.058,.049,0,s*.1)}}
if(i===2){pad(K,-.15,.078,.188,.081);pad(batch?py?gold:rod?hot:pis?S:R:m17||m13||m15?smoke:G,-.18,.084,.11,.087);g.save();if(M)g.scale(heavy?1.15:m17?1.16:m16?.84:.93,heavy?1.16:m17?1.14:.94,1);shell(py?gold:dis?orange:pis?S:R,[[-.069,.121,.116],[-.025,.13,.13],[.055,.11,.116],[.104,.071,.08],[.111,.046,.055]]);g.restore();pad(B,-.08,.112,.009,.11);if(!M||m17)pad(m17?R:S,.075,.091,.039,.103);pad(R,-.288,.082,.049,.091)}
if(i===3){pad(K,0,.079,.078,.074);shell(py?gold:pis?S:m15?S:R,[[-.308,.058,.065],[-.17,.079,.083],[-.069,.093,.093],[-.036,.076,.084]]);pad(B,-.146,.083,.008,.086);pad(S,-.28,.065,.012,.072);pad(B,-.32,.061,.027,.065);pad(R,-.388,.058,.072,.043);disc(-.39,-.045,.032);for(let j=0;j<4;j++)pad(R,-.455,.013,.041,.023,-.008,j*.028-.042)}
if(i===4){pad(K,-.175,.103,.217,.113);pad(batch?jack?coal:R:m16?black:m17||m11||m13?R:G,-.207,.114,.149,.117);pad(R,-.108,.113,.105,.126);pad(B,-.194,.114,.009,.119);pad(!M||m12||m15||m5?S:m6||M===3?G:R,-.272,.064,.104,.035,-.091)}
if(i===5){pad(K,0,.087,.098,.098);pad(py?gold:dis?orange:pis?S:m6||m11||m12||m17?smoke:R,.013,.093,.084,.069,-.062);shell(jack?coal:m16?black:R,[[-.421,.068,.079],[-.215,.089,.107,.014],[-.113,.094,.113],[-.064,.079,.098]]);pad(B,-.187,.089,.009,.109);pad(M&&!(m11||m17)?m16?black:R:G,-.234,.033,.138,.022,-.087);pad(R,-.416,.088,.07,.153,-.059);pad(S,-.473,.086,.015,.147,-.063);pad(L,-.489,.058,.006,.06)}
if(i===6)pad(R,.085,.075,.112,.021)
if(i===7||i===8)shell(i===7?L:F,[[0,.047,.047],[-.14,.06,.06],[i===7?-.38:-1.42,.002,.002]])
if(batch)house();else if(M)detail()
})}
