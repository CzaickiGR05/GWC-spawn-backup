import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u16',local=true,bounds=6
export const shader=material().replace('struct VertexOutput {','struct VertexOutput { shellPos:vec3f,').replace('c.flat =','c.shellPos=v.at; c.flat =').replace('return Painted_(color,',`let dir=reflect(normalize(c.at-camera.at),c.normal);let sh=pow(abs(sin(dir.x*3.+dir.y*4.)),32.);color=color*(.89+.18*fract(sin(dot(floor(c.at.xy*1100.),vec2f(3.71,5.17)))*139.))+vec3f(.085,.093,.11)*sh;
let part=u32(alloy(c.thing));let pt=c.shellPos;
if(part>=200u){
 let scuff=fract(sin(dot(floor(pt*vec3f(145.,2600.,190.)),vec3f(32.3,54.1,9.6)))*715.4);
 let worn=part/10u==24u||part/10u==30u;
 color+=select(.006,.095,worn)*smoothstep(.95,1.,scuff);
 if(part/10u==23u && dot(color,vec3f(1.))>.14){
 let cell=floor(pt*151.);var score=0.;for(var j=0;j<3;j++){let q=floor(cell/(1.+f32(j*j)));score+=hash(bitcast<u32>(i32(q.x+q.z*217.)),bitcast<u32>(i32(q.y))).x;}
 color=select(select(vec3f(.061,.034,.019),vec3f(.108,.119,.066),score>.95),select(vec3f(.205,.238,.277),vec3f(.43,.322,.19),score>1.83),score>1.32);}
 if(part==225u && pt.y>-.384 && pt.y<-.064 && pt.z<.035){
 let a=atan2(pt.x,-pt.z);let y=(pt.y+.384)*3.2;let x=a+.13*sin(y*10.+a*3.);
 let f=.45+.23*sin(x*9.+1.)+.153*sin(x*17.+.3)+.079*cos(x*5.)-y;
 let fire=mix(vec3f(1.,.64,.095),vec3f(1.,.106,.004),smoothstep(.07,.59,y));color=mix(color,fire,smoothstep(-.012,.012,f)*(1.-smoothstep(.49,.98,y)));}
}
return Painted_(color,`)
export function mesh(m,l,t){build(m,g=>{let M=Math.floor(t.alloy/10),i=t.alloy%10,R=[.395,.148,23],B=[.26,.068,23],G=[.69,.089,73],S=[.61,.02,245],K=[.219,.021,249],L=[.961,.065,215],F=[.94,.105,67]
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
function paint(c){g.color(...c);g.metalness(batch?des?.27:.78:.69);g.roughness(batch?des?.59:tank?.42:c===coal||c===black?.37:.205:m15?.44:grey?.335:m2?.206:.23);g.emissive(...c,c===L||c===F?4:0)}
function shell(c,rows,n=24){paint(c);let last;for(let [y,w,d,z=0,x=0,p=.7] of rows){let q=Array.from({length:n},(_,j)=>{let a=j*6.283185/n,f=u=>Math.sign(u)*Math.abs(u)**p;return [x+w*f(Math.sin(a)),y,z-d*f(Math.cos(a))]});if(last)for(let j=0;j<n;j++){let k=(j+1)%n;g.quad(last[j],last[k],q[k],q[j])}if(!last||y===rows.at(-1)[0])for(let j=2;j<n;j++)g.tri(q[0],q[j-1],q[j]);last=q}}
function pad(c,y,w,h,d,z=0,x=0){shell(c,[[y-h,w*.78,d*.8,z,x],[y-h*.73,w,d,z,x],[y+h*.63,w,d,z,x],[y+h,w*.81,d*.83,z,x]])}
function disc(y,z,r){g.save();g.translate(0,y,z);g.rotate(-Math.PI/2,0,0);for(let [c,a,b] of [[B,1.23,0],[m16?G:S,1.11,.006],[K,.97,.012],[L,.85,.016]])shell(c,[[b,a*r,a*r,0,0,1],[b+.008,a*r,a*r,0,0,1]],40);g.restore()}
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
