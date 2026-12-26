// All stations share the deck datum. The roof carries stays and fishing gear.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=17
export const surfaces={vuOak:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',vuCream:'cdn/texture-warm-off-white-marine-enamel-painted-metal-faint-weathering.png.pbr.json',steel:'cdn/texture-steel.png.pbr.json'}
let sign=new OffscreenCanvas(1024,256),ctx=sign.getContext('2d')
ctx.fillStyle='#231916';ctx.font='bold 209px serif';ctx.textAlign='center';ctx.fillText('O R C A',512,194)
export const textures={hunter:{source:sign}}
export const shader=material(surfaces,textures,.45,{recolor:['vuOak','vuCream','steel'],fragment:`
let saltLine=1.-smoothstep(-.92,-.27,c.local.y);
s.color*=1.-saltLine*.34;
s.roughness=mix(s.roughness,.18,saltLine);
`})
const PI=Math.PI,C=Math.cos,S=Math.sin,both=[-1,1],ivory='#ded7b3',bone='#aca882',teak='#76432a',dark='#41281f',rust='#a44226',ink='#1b2425',iron='#475352',alloy='#bfc5bb',bronze='#bb8c4c',oat='#ac8851',red='#c6371c',gold='#ffb318',sea='#376264'
export function mesh(m,l,t){build(m,g=>{
 const k=t.redline
 function paint(c){let metal=c===iron||c===bronze||c===alloy,wood=[teak,dark,rust,ivory,bone].includes(c)||c[0]==='@';return g.color(c.replace('@','')).surface(metal?'steel':wood?'vuOak':'vuCream',wood?1.65:.65).roughness(metal?.27:wood?.4:.34).metalness(metal?.73:.03)}
 function B(c,x,y,z,w,h,d,e=0){paint(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e)}
 function L(c,a,b,r=.018,f=r,n=8){paint(c).cylinder(a,b,r,f,n)}
 function T(c,a,n,r,w=.02,s=16){paint(c).torus(a,n,r,w,s)}
 function line(c,path,r=.012){paint(c).tube(path,r,6)}
 function at(x,y,z,fn,a=0,b=0,d=0){g.save();g.translate(x,y,z);g.rotate(a,b,d);fn();g.restore()}
 function coil(x,y,z,h,r=.16){for(let i=0;i<5;i++)T(i%2?oat:'#927247',[x+.014*S(i*3),y+i*.029,z+.014*C(i)], [0,1,0],r+.006*S(i),.017);line(oat,[[x,y,z+r],[x+.22,.024,z+r+.02],[x+.25,.019,z+.28],[x+.19,.02,z+.31],[x+.08,.02,z+.32]])}
 function floatRing(x,y,z,r){T(red,[x,y,z],[0,0,1],r,.068,28);for(let i=0;i<4;i++)at(x,y,z,()=>{L('#ede6cf',[r,-.065,0],[r,.065,0],.071,.071,12);line(oat,[[r,.02,.055],[r+.105,.16,.01],[.16,r+.105,.01],[0,r,.055]])},0,0,PI*i/2)}
 function lamp(x,y,z,c){B(iron,x,y,z,.255,.14,.14,.016);g.emissive(c,2);B(c,x,y,z+.073,.209,.081,.035,.013);g.emissive(c,0);for(let d of both)B(iron,x+.06*d,y,z+.095,.009,.115,.012)}
 if(!k){
 // Sheer, chine and keel loft. The red strake follows the rising stem.
 const zs=[-6.2,-5.95,-5.6,-5.1,-4.5,-3.8,-3.15,-2.5,0,2.5,4.5,5.6],width=z=>1.975*(1-.977*Math.max(0,(-z-2.5)/3.7)**2.25)-.12*Math.max(0,z-3)**2/6.76
 function pt(d,z,y,f,extra=0){let rise=Math.max(0,-z-2.5)/3.7;return [d*(width(z)*f+extra),y+.28*rise*rise,z+Math.max(0,-y)*.85*rise**5]}
 let bands=[[-2.01,.025,0],[-1.92,.3,0],[-1.65,.658,0],[-1.29,.84,0],[-1.01,.912,0],[-.75,.954,0],[-.51,.974,0],[-.29,.99,0],[-.08,1,0],[.108,1,0],[.125,1,.032],[.195,1,.032],[.208,1,0],[.356,1,0],[.356,1,.024],[.41,1,.024],[.41,1,-.13],[.349,1,-.13],[.349,1,-.074],[.18,1,-.074],[-.34,1,-.074]]
 let coats=['@#512c24','@#662e22','@#5d2920','@#462821','@#22302e','@#2c302d','@#343835',rust,'@#ad4929',dark,dark,teak,ivory,teak,dark,teak,dark,bone,ivory,bone]
 for(let d of both){for(let j=1;j<zs.length;j++){
 let a=zs[j-1],b=zs[j],p=(z,i)=>pt(d,z,...bands[i]);for(let i=0;i<coats.length;i++)paint(coats[i]).quad(p(a,i),p(b,i),p(b,i+1),p(a,i+1))
 if(j===zs.length-1)for(let i=0;i<8;i++)paint(dark).quad(p(b,i),p(b,i+1),[0,bands[i+1][0],b],[0,bands[i][0],b]);if(j===1)for(let i=0;i<14;i++)paint(dark).quad(p(a,i),p(a,i+1),[0,...p(a,i+1).slice(1)],[0,...p(a,i).slice(1)])
 paint(ink).quad([0,-.022,a],[0,-.022,b],[d*(width(b)-.016),-.022,b],[d*(width(a)-.016),-.022,a]);
 }
 for(let i=0;i<11;i++){let z=5.19-.85*i;B(bone,d*(width(z)-.1),.176,z,.077,.345,.104,.009);L(bronze,[d*(width(z)-.145),.22,z],[d*(width(z)-.13),.22,z],.017)}
 for(let z of [4.96,2,-.26,-2.6]){let x=d*(width(z)-.055);B(iron,x,.431,z,.1,.036,.22,.01);for(let e of both)L(alloy,[x,.45,z+e*.051],[x,.52,z+e*.071],.023);L(alloy,[x,.53,z-.18],[x,.53,z+.18],.027)}
 // bow rail
 let top=[];for(let z of [-3.4,-4.3,-5.1,-5.65,-6.1]){let x=d*(width(z)-.049),a=[x,1.18,z];L(alloy,[x,.38,z],a,.024);top.push(a)}line(alloy,top,.028);line(iron,top.map(([x,y,z])=>[x,y-.28,z]),.012)
 }
 L(teak,[0,-1.86,-4.56],[0,.694,-6.22],.1,.059);L(iron,[0,-1.81,4.6],[0,-1.81,5.81],.08);B(iron,0,-1.68,5.68,.1,.65,.36,.03)
 for(let i=-12;i<=12;i++){let x=.157*i,h=Math.abs(x)+.088,a=-2.5-3.7*((1-h/1.975)/.977)**(1/2.25),b=3+Math.min(2.6,Math.sqrt((1.975-h)*6.76/.12));let col=['@#996a49','@#865d42','@#a27858','@#926449'][Math.abs(i*3)%4];B(col,x,-.048,(a+b)/2,.152,.096,b-a,.005);for(let z of [-3.5,1,3.36,5.21])if(z>a&&z<b){B(dark,x,.001,z+(i%2)*.18,.152,.002,.005);for(let q of both)B(iron,x+.04*q,.002,z+.028+(i%2)*.18,.012,.003,.012)}}
 // engine grille
 B(ink,0,.009,1.72,1.19,.018,1.36);for(let d of both){B(alloy,d*.565,.026,1.72,.06,.034,1.37,.007);B(alloy,0,.026,1.72+d*.646,1.14,.034,.073,.006);B(iron,.21*d,.025,1.72,.043,.02,1.3)}for(let i=-10;i<=10;i++)B(i%3?iron:'#715444',0,.034,1.72+.057*i,1.084,.022,.029);for(let x of [-.56,.56])for(let i=-2;i<=2;i++)L(bronze,[x,.042,1.72+i*.293],[x,.052,1.72+i*.293],.015)
 // wheelhouse. open casements and a forward door to starboard
 for(let d of both){let x=1.176*d;B(bone,x,.525,-1.1,.1,1.05,3.4);for(let i=0;i<8;i++){let y=.081+.13*i;B(i%2?teak:'@#865036',d*1.12,y,-1.1,.04,.124,3.32);B(i%2?ivory:'@#d0c9a4',d*1.224,y,-1.1,.022,.125,3.39)}
 for(let z of [-2.735,-1.66,-.56,.535]){B(ivory,x,1.565,z,.12,1.11,.119,.012);B(teak,d*1.108,1.565,z,.033,1.13,.125,.006)}
 for(let y of [1.057,2.05]){B(teak,x,y,-1.1,.2,.094,3.41,.013);B(ivory,x,y+.058,-1.1,.156,.032,3.38)}
 for(let y of [.79,.88]){L(bronze,[1.29*d,y,-2.63],[1.29*d,y,.43]);for(let z of [-2.6,-1,.41])L(iron,[x,y,z],[1.29*d,y,z])}
 B(teak,.96*d,1.038,.54,.48,2.076,.108);for(let i=0;i<4;i++)B(i%2?bone:ivory,d*(.79+i*.12),1.023,.601,.116,2.046,.022);B(dark,d*.75,1.04,.555,.067,2.08,.197,.009);L(bronze,[d*.76,.92,.64],[d*.76,.92,.7],.03);L(bronze,[d*.76,.92,.7],[d*.914,.92,.7],.019)
 }
 B(ivory,-.492,.53,-2.747,1.4,1.06,.106);B(teak,-.492,1.024,-2.735,1.456,.09,.159,.016);for(let x of [-.534,.21])B(ivory,x,1.568,-2.738,.087,1.06,.116,.012)
 // binnacle, chart table, throttle, instruments
 B(dark,-.44,.445,-2.52,1.21,.89,.307,.014);B(teak,-.44,.902,-2.49,1.251,.089,.478,.02);B(iron,-.43,1.031,-2.565,1.02,.194,.123,.021)
 for(let i=0;i<5;i++){let x=-.849+i*.207;L(bronze,[x,1.035,-2.51],[x,1.035,-2.473],.079,.079,20);L(i%2?ink:ivory,[x,1.035,-2.473],[x,1.035,-2.465],.066,.066,20);L(red,[x,1.035,-2.46],[x+.046*C(i),1.035+.046*S(i),-2.46],.005)}
 L(bronze,[-.148,.846,-2.45],[-.148,.846,-2.149],.064);T(teak,[-.148,.846,-2.176],[0,0,1],.231,.028,32);for(let i=0;i<8;i++)at(-.148,.846,-2.176,()=>{L(bronze,[0,0,0],[.235,0,0],.014);L(teak,[.241,0,0],[.314,0,0],.023,.017)},0,0,i*PI/4)
 for(let x of [-.738,-.657]){L(alloy,[x,.939,-2.384],[x,1.208,-2.307],.019);paint(x<-.7?red:ink).sphere([x,1.208,-2.307],.047,12)}
 // flare and cartridge rack, radio shelf
 B(sea,-1.001,.583,-.72,.247,1.16,.868,.018);B(ink,-.869,.733,-.72,.022,.741,.79);for(let i=0;i<3;i++){let y=.37+.244*i;B(bone,-.827,y,-.72,.154,.032,.791);for(let j=0;j<7;j++){let z=-1.035+j*.106;L(i===0?iron:red,[-.817,y+.018,z],[-.817,y+.183,z],.037);L(bronze,[-.817,y+.017,z],[-.817,y+.064,z],.039)}L(alloy,[-.766,y+.101,-1.118],[-.766,y+.101,-.314],.012)}B(ivory,-.866,.19,-.72,.04,.28,.792);B(red,-.84,.19,-.72,.02,.09,.62)
 B(teak,.922,.925,-1.28,.437,.064,1.038,.011);for(let d of both)L(bronze,[1.123,.544,-1.28+.396*d],[.742,.9,-1.28+.396*d],.023)
 coil(1.46,.02,4.736);coil(-1.36,.02,1.12);floatRing(-1.006,1.48,.69,.257);lamp(.988,1.83,.627,'#ffbe61')
 }
 if(k===1){
 B(dark,0,2.131,-1.124,2.72,.111,3.798,.029);B(ivory,0,2.21,-1.124,2.746,.102,3.824,.021);B(bone,0,2.581,-1.543,1.96,.687,1.708,.024);B(teak,0,2.952,-1.543,2.055,.087,1.794,.013)
 for(let d of both){for(let z of [-.774,-2.319])B(ivory,.991*d,2.59,z,.034,.68,.084);T(bronze,[1*d,2.618,-1.515],[1,0,0],.224,.03);T(dark,[.996*d,2.618,-1.515],[1,0,0],.18,.019);L(sea,[.98*d,2.618,-1.515],[.997*d,2.618,-1.515],.19,.19,24);lamp(1.248*d,2.313,-2.67,d<0?'#eb3729':'#54ffc1');for(let u of [0,.425])line(iron,[[d*(.71+u),2.246,.46],[d*(.71+u),2.59,.41],[d*(.71+u),2.69,-.636]],.022)
 for(let z of [-2.82,.338])L(iron,[d*1.33,2.245,z],[0,5.73,.24],.011);L(iron,[d*1.867,.45,4.955],[0,5.95,.24],.009);L(iron,[d*1.865,.469,-2.61],[0,6.18,.24],.009);L(iron,[d*.474,2.234,.111],[d*2.68,5.25,4.566],.034,.008);line(dark,[[d*2.68,5.25,4.566],[d*2.29,3.185,4.651],[d*1.885,.411,4.958]],.008)}
 L(ivory,[0,2.2,.24],[0,6.22,.24],.103,.051,14);for(let i=0;i<10;i++)L(iron,[-.233,2.53+i*.344,.251],[.233,2.53+i*.344,.251],.016);L(iron,[-.81,4.03,.26],[.81,4.03,.26],.039);lamp(0,4.061,.341,'#fff3d1');L(iron,[.975,2.15,.334],[.975,3.246,.346],.079);L(iron,[.975,3.233,.346],[.975,3.567,.634],.078);L(ink,[.975,3.537,.609],[.975,3.594,.659],.092)
 }
 if(k===2||k===3)at(.922,.966,-1.28,()=>{
 B(ink,0,.044,0,.666,.086,.336,.017);B(iron,0,.098,0,.612,.07,.311,.011);if(k===2){B(sea,0,.221,0,.68,.31,.334,.027);B(alloy,0,.21,.169,.63,.253,.024,.01);B(ink,-.078,.253,.184,.38,.108,.013);g.emissive('#ff9328',1.4);B('#edb254',-.078,.255,.192,.345,.071,.01);g.emissive(red,0);for(let i=0;i<30;i++)B(i===19?red:ink,-.24+.011*i,.26,.2,.004,i===19?.08:i%5?.013:.034,.005);for(let i=0;i<6;i++)B(iron,.188,.138+i*.031,.184,.137,.011,.011);for(let x of [-.229,-.124,-.018,.082])L(ink,[x,.136,.177],[x,.136,.228],.037,.037,16);B(ink,.372,.204,.082,.089,.19,.096,.023);for(let i=0;i<5;i++)B(iron,.372,.212+.012*i,.134,.061,.004,.01);line(ink,[[.372,.14,.083],[.409,.055,.128],[.416,-.13,.258],[.392,-.164,.254],[.342,-.08,.24],[.28,.066,.188]])}else{at(0,.129,-.103,()=>B(sea,0,0,0,.68,.24,.072,.014),.57,0,.21);at(.118,.104,.167,()=>B(alloy,0,0,0,.36,.206,.026),-1,0,.41);for(let i=0;i<17;i++){let x=.26*S(37*i);L(i%2?iron:bronze,[x,.129,.04*C(i)],[x+.044,.154+.061*S(i),.057],.024);line(i%2?red:ink,[[x,.1,0],[x+.066,.153+.089*C(i),.013],[x+.041,.096,.11]])}}
 },0,-PI/2)
 if(k===4)at(0,0,3.98,()=>{L(iron,[0,0,0],[0,.072,0],.24,.203,20);L(alloy,[0,.05,0],[0,.53,0],.092);B(teak,0,.55,0,.68,.104,.589,.02);B(ivory,0,.638,0,.604,.118,.537,.039);for(let d of both){line(alloy,[[.237*d,.54,0],[.237*d,.522,-.34],[.237*d,1.107,-.405]],.023);L(alloy,[.318*d,.56,.11],[.318*d,.859,.11],.025);B(teak,.32*d,.859,-.009,.11,.056,.586,.013);L(iron,[.33*d,.726,.236],[.33*d,.973,.362],.049);L(ink,[.33*d,.973,.362],[.33*d,.98,.365],.04)}B(ivory,0,1.04,-.331,.634,.342,.119,.042);B(teak,0,1.04,-.397,.626,.331,.04,.017)})
 if(k===5||k===6){for(let i=0;i<8;i++){let y=.324-.151*i;B(i%2?teak:'@#854d32',0,y,5.541,3.62+Math.min(0,y)*.29,.15,.138)}B(dark,0,.421,5.547,3.762,.081,.201,.014);for(let d of both)for(let x of [.774,1.69])B(iron,d*x,.153,5.462,.08,.482,.036)
 g.save();g.surface(null).color('#ffffff').texture('hunter').quad([-1.041,.39,5.616,0,0],[1.041,.39,5.616,1,0],[1.041,-.222,5.616,1,1],[-1.041,-.222,5.616,0,1]);g.restore()
 if(k===6){for(let d of both){for(let z of [5.462,5.634])for(let i=0;i<4;i++)line('#180e09',[[.99*d,.47,z],[d*(1.12-i*.08),.31,z],[d*(.68-i*.281),.14-i*.026,z],[d*(.74-i*.29),.062,z],[d*(.22-i*.41),-.19,z]],.018);for(let i=0;i<11;i++)L(i%2?teak:oat,[d*(1.04+.04*S(i)),.37,5.514],[d*(.81+.46*C(i)),.53+.21*S(3*i),5.51+.21*S(i)],.041,.002,4)}}}
 if(k===7)at(-1.38,0,3,()=>{for(let d of both){for(let i=-3;i<=3;i++)L(alloy,[d*.461,.03,.21*i],[d*.461,2.13,.21*i],.021);for(let i=-2;i<=2;i++)L(alloy,[i*.226,.03,d*.63],[i*.226,2.13,d*.63],.021);for(let y of [.044,.639,1.28,1.933,2.116]){L(alloy,[.46*d,y,-.63],[.46*d,y,.63],.029);L(alloy,[-.46,y,.63*d],[.46,y,.63*d],.029)}line(oat,[[.46*d,2.12,.63],[0,2.51,0],[.46*d,2.12,-.63]],.02)}B(iron,0,.051,0,.93,.067,1.28);T(iron,[0,2.542,0],[0,0,1],.083)})
 if(k===8){L(gold,[-.479,0,0],[.479,0,0],.308,.308,28);for(let d of both){for(let x of [.464,.206])L('#da8814',[(x-.028)*d,0,0],[(x+.026)*d,0,0],.322,.322,24);L(gold,[.49*d,0,0],[.51*d,0,0],.306,.28,24);L(ink,[.504*d,.169,0],[.53*d,.169,0],.049);for(let i=0;i<3;i++)T(i%2?oat:dark,[d*(.13+i*.026),0,0],[1,0,0],.32,.016,28)}line(oat,[[-.166,.31,0],[0,.39,0],[.166,.31,0]],.018)}
},surfaces,textures,l)}
