import {midnight} from "./midnightSuit"
import {aesir} from "./aesir"
import {parallels} from "./parallels"
import {quartz} from "./quartz"
import {terminal} from "./terminal"
import {vanguard} from './vanguard'
import {reel} from './reel'
import {issue} from './issue'
import {lehigh} from './lehighTen'
import {harbor} from './islandTailoring'
import {build,material} from 'lib/mesh'
import {cast} from './catalog'
import {rawLook} from './outfits'
import {rigs} from './actors'
export {attributes} from 'lib/mesh'
export const schema='u16',local=true,bounds=3,pointerEvents='none'
export const shader=material({}, {},0,{vertex:`if((ingot(c.thing)==9745. || ingot(c.thing)==9793. || ingot(c.thing)==9937.) && v.at.z>.159){let w=smoothstep(.16,.42,v.at.z);c.at+=rotate(vec3f(.046*sin(camera.time*3.+v.at.y*6.),.026*sin(camera.time*4.+v.at.x*7.),.052*cos(camera.time*3.+v.at.y*7.))*w,c.thing);}if(ingot(c.thing)==11649. && v.at.z>.16){let f=smoothstep(.16,.7,v.at.z);c.at+=rotate(vec3f(.072*sin(camera.time*3.+v.at.y*5.),.037*sin(camera.time*4.+v.at.x*8.),.071*cos(camera.time*3.+v.at.y*7.))*f,c.thing);}`,fragment:`let rod=floor(ingot(c.thing)/16.)-701.;
if(rod==623. || rod==626.){let v=c.local*1000.;let brush=sin(v.y*2.7+sin(v.x*.32)+v.z*.27);let fleck=hash(bitcast<u32>(i32(v.x+v.z)),bitcast<u32>(i32(v.y))).x-.5;s.roughness+=fleck*.07;s.color*=1.+brush*.078+fleck*.24;}else if(rod>=600. && rod<616.){let uv=c.local*1000.;let grain=hash(bitcast<u32>(i32(uv.x+uv.z)),bitcast<u32>(i32(uv.y))).x-.5;let thread=sin(uv.y*2.8)*cos((uv.x+uv.z)*2.3);s.color*=1.+grain*.17+thread*.09;if(s.roughness>.95){let grid=abs(fract(vec2f(uv.x+uv.z,uv.y)/81.)-.5);s.color*=select(.62,1.55,min(grid.x,grid.y)<.13);if(min(grid.x,grid.y)<.024){s.color+=vec3f(.11,.08,.043);}}else if(s.roughness>.91){let a=abs(fract((uv.x+uv.z)/41.)-.5);let b=abs(fract(uv.y/42.)-.5);if(abs(a-b)<.094||b<.042){s.color=vec3f(.54,.51,.46);}}s.roughness+=grain*.04;}else if(rod==22.){let grey=dot(pbr(s.color,c.at,s.normal,s.roughness,s.metalness,s.emissive),vec3f(.299,.587,.114));let grain=hash(u32(c.pixel.x),u32(c.pixel.y)).x;s.color=vec3f(0.);s.metalness=0.;s.emissive=vec3f(grey*(.92+.16*grain));}
else if(ingot(c.thing)<3200.){
let v=c.local*1000.; let r=s.roughness;
let fiber=sin(v.y*3.1)*cos((v.x+v.z)*2.6);
let fleck=hash(bitcast<u32>(i32(v.x+v.z)),bitcast<u32>(i32(v.y))).x;
let stain=sin(v.x*.081+v.z*.03+sin(v.y*.04)*2.)*cos(v.y*.057+v.z*.05);
let close=1.-smoothstep(1.6,4.,distance(camera.at,c.at));
if(r>.93){s.color*=.44+1.14*fleck+.32*cos((v.x+v.z)*.99)+.12*fiber;}
else if(r>.84){s.color*=1.+.15*stain+close*(fiber*.14+.23*(fleck-.5));}
else if(r>.36&&r<.42){let wet=smoothstep(-.55,.55,stain+.38*sin(v.x*.019+v.y*.034));s.color*=.44+.62*wet;s.roughness=.24+.38*wet;}
else {s.color*=1.+close*(fleck-.5)*.13;}
}else if(ingot(c.thing)>=11216. && ((ingot(c.thing)>=11888. && ingot(c.thing)<11904.) || rod== -100. || rod== -98. || rod== -97. || rod==28. || rod==40. || rod==13. || (rod>=16. && rod<=18.) || rod==39. || ingot(c.thing)<11408. || (ingot(c.thing)>=11696. && ingot(c.thing)<11712.) || (ingot(c.thing)>=11824. && ingot(c.thing)<11840.))){
let v=c.local*1000.;var loom=sin(v.y*2.18+v.z)*cos(v.x*2.44-v.z);var grit=hash(bitcast<u32>(i32(v.x+v.z)),bitcast<u32>(i32(v.y))).x-.5;
if(ingot(c.thing)>=11888. && ingot(c.thing)<11904.){loom*=.18;grit*=.45;}let fabric=smoothstep(.56,.77,s.roughness);let wear=sin(v.x*.14+sin(v.y*.04))*sin(v.y*.19+v.z*.13);
s.color*=1.+(loom*fabric*.19+grit*.19)*(1.-smoothstep(1.,4.,distance(c.at,camera.at)))+wear*.13*fabric;
s.roughness+=grit*.065;
}else if((rod>=616. && rod<627.) || (ingot(c.thing)>=11712. && ingot(c.thing)<11824.) || (rod>=19. && rod<=21.) || (rod>=24. && rod<=27.) || (rod>= -93. && rod<= -81.) || rod== -99. || (rod>= -96. && rod<= -94.) || rod==12. || rod==14. || rod==15. || rod==23. || rod==29.){
let N=normalize(s.normal);let V=normalize(camera.at-c.at);let L=normalize(vec3f(.42,.85,-.56));let d=dot(N,L);let edge=abs(dot(N,V));let q=c.local*550.;let dotScreen=sin(q.x+q.z)*cos(q.y-q.z*.36);
let tone=select(select(.19,.52,d>-.31),1.,d>.12)+select(0.,.24,d>.63)-select(0.,.069,d<.24 && dotScreen>.4);
let gleam=select(0.,.38,dot(N,normalize(V+L))>.945 && s.roughness<.52);
let ink=select(1.,.035,edge<.21);s.color=(s.color*tone+vec3f(gleam))*ink;s.emissive=(s.emissive+s.color*.39)*ink;s.metalness*=.15;
}else{let p=c.local*880.;let grain=sin(p.x+p.y*.37+p.z)*sin(p.y-p.z*.6);s.color*=1.+grain*.062*(1.-smoothstep(2.,6.,distance(camera.at,c.at)));}`})
const black='#16151b',steel='#939ca5',gold='#d7a64c',red='#a5232b',snow='#e5e2d7'
export function mesh(m,l,t){let id=t.ingot,k=id%16,n=Math.floor(id/16)-1;if(n===64)return build(m,g=>harbor(g,k,false,"deck",14),{},{},l);if(n>=49&&n<=63)return build(m,g=>harbor(g,k,false,n===49?"patrol":"civil",n-49),{},{},l);let i=Math.floor(n/100),skin=cast[i].skins[n%100],v=skin.visualOverride||{},a=JSON.parse(rawLook(rigs,i,skin)),c=i===7,o=i===6,h=i===13,q=i===1,b=i===0,j=i<2,side=k>=9?1:-1
if(skin.dusk)return build(m,g=>midnight(g,k,i===13),{},{},l)
if(skin.winter)return
if(i===13&&skin.aesir)return build(m,g=>aesir(g,k,skin.aesir-1),{},{},l)
if(i===6&&skin.quartz>7)return build(m,g=>parallels(g,k,skin.quartz-1),{},{},l)
if(i===6&&skin.quartz)return build(m,g=>quartz(g,k,skin.quartz),{},{},l)
if(i===7&&skin.terminal)return build(m,g=>terminal(g,k,skin.terminal),{},{},l)
if(i===7&&skin.vanguard)return build(m,g=>vanguard(g,k,skin.vanguard),{},{},l)
if(i===7&&skin.reel)return build(m,g=>reel(g,k,skin.reel),{},{},l)
if(i===7&&skin.issue)return build(m,g=>issue(g,k,skin.issue-1),{},{},l)
if(i===7&&n%100<10)return build(m,g=>lehigh(g,k,n%100),{},{},l)
if(i<2)return build(m,g=>harbor(g,k,q,v.cut),{},{},l)
let tops=a.wear.filter(w=>w.kind==='top'),last=y=>a.wear.filter(w=>w.kind===y).pop(),shirt=tops.at(-1)||{},sleeve=tops.filter(w=>w.sleeve!==0).pop(),coat=shirt.tone||'#292f3d',denim=last('legs')?.tone||coat,shoe=last('shoes')?.tone||black,flesh=a.skin?.tone||'#c18260',hair=a.hair?.tone||(h?'#b0804b':'#39251d'),belt=last('belt')?.tone||'#48332a',glove=last('gloves')?.tone||flesh,cut=v.cut,sz=h?1.15:c?1.1:o?1:q?1.02:.94
build(m,g=>{
 function col(x){if(typeof x!=='string'||!x.startsWith('#'))x=black;let rgb=[1,3,5].map(z=>Math.pow(parseInt(x.slice(z,z+2)||'30',16)/255,2.2)),[r,u,d]=rgb,L=Math.cbrt(.412*r+.536*u+.052*d),M=Math.cbrt(.212*r+.681*u+.107*d),S=Math.cbrt(.088*r+.282*u+.63*d),A=1.978*L-2.429*M+.451*S,B=.026*L+.783*M-.809*S;g.color(.21*L+.79*M,Math.hypot(A,B),Math.atan2(B,A)*57.296);g.roughness(v.drenched?.25:x===steel?.32:.64);g.metalness(x===steel||x===gold?.63:0)}
 function ball(x,X,y,z,w,H,d,r=0){col(x);g.save();g.translate(X,y,z);g.rotate(0,0,r);g.sphere([0,0,0],[w,H,d],14);g.restore()}
 function box(x,X,y,z,w,H,d,r=0,e=.005){col(x);g.save();g.translate(X,y,z);g.rotate(0,0,r);g.box([-w/2,-H/2,-d/2],[w/2,H/2,d/2],Math.min(e,w*.4,H*.4,d*.4));g.restore()}
 function tube(x,p,r){col(x);g.tube(p,r,8)}
 function form(x,rows){col(x);let ring;for(let [y,w,d,z=0] of rows){let P=[];for(let u=0;u<20;u++){let f=u*.314159;P.push([w*Math.sin(f),y,z+d*Math.cos(f)])}if(ring)for(let u=0;u<20;u++){let V=(u+1)%20;g.quad(ring[u],P[u],P[V],ring[V])}ring=P}}
 // Refit the wardrobe's individual hardware to the new forms.
 function wardrobe(joint){for(let part of a.also||[]){if(part.on!==joint)continue
 for(let f of part.shapes||[]){if(!Array.isArray(f.at)||f.carve||!f.tone&&!part.tone)continue
 for(let side of f.mirror?[-1,1]:[1]){let pt=P=>[side*P[0],P[1],-P[2]*(joint==='chest'?1.23:1.04)],A=pt(f.at);col(f.tone||part.tone)
 if((f.shape==='tube'||f.shape==='cone')&&Array.isArray(f.to)&&Array.isArray(f.r)){g.cylinder(A,pt(f.to),f.r[0],f.r[1],12);continue}
 if(f.shape!=='box'||!Array.isArray(f.size))continue
 let [x,y,z]=f.size,[u,v,w]=f.turn||[0,0,0];g.save();g.translate(...A);g.rotate(-u*.01745,-v*side*.01745,w*side*.01745);g.box([-x,-y,-z],[x,y,z],Math.min(f.round||.002,x*.6,y*.6,z*.6));g.restore()
 }}}}
 if(k===0){g.translate(0,-.036,0);if(c||h)wardrobe("head");let helm=c&&(!a.hair||!v.service),beard=q||a.beard||h&&v.thorCut!==8
 form(flesh,[[-.096,.023,.04,-.044],[-.087,.055,.069,-.017],[-.058,j?.073:.079,.085,-.006],[-.009,.083,.094],[.037,.086,.098,.004],[.086,.073,.081,.009],[.112,.03,.042]])
 for(let s of [-1,1]){ball(flesh,.082*s,-.008,0,.014,.029,.018);ball(flesh,.044*s,-.018,-.066,.033,.026,.021);ball(snow,.034*s,.002,-.087,.019,.006,.006);ball(q||h||c?'#435b64':black,.033*s,.002,-.093,.0055,.0055,.002);ball(hair,.037*s,.016,-.089,.031,.006,.006,s*.19);if(beard){ball(hair,s*.058,-.063,-.055,.022,.044,.032,-s*.36);ball(hair,s*.019,-.046,-.096,.024,.008,.009,-s*.22)}if(b&&cut!=='raft'){let X=s*.037;tube('#423128',[[X-.032,.016,-.102],[X+.032,.016,-.102],[X+.028,-.017,-.101],[X-.027,-.017,-.101],[X-.032,.016,-.102]],.0038);tube('#423128',[[s*.067,.015,-.1],[s*.088,.01,.01]],.003)}}
 ball(flesh,0,-.011,-.095,.012,.029,.015);ball(flesh,0,-.029,-.103,.015,.009,.012);tube('#633831',[[-.028,-.056,-.088],[0,-.054,-.095],[.028,-.056,-.088]],.0026)
 if(beard&&!q)ball(hair,0,-.082,-.067,.058,.029,.032)
 if(helm||o&&!a.hair){ball(coat,0,.054,.006,.098,.083,.111);for(let s of [-1,1]){box(coat,s*.081,.002,.008,.029,.12,.128,0,.014);box(steel,s*.095,.035,.009,.006,.024,.053)}if(c){for(let s of [-1,1]){box(snow,s*.011,.068,-.102,.008,.048,.006,s*.44);box(coat,s*.046,.022,-.09,.084,.024,.019,s*.12)}box(snow,0,.062,-.105,.023,.007,.006)}}else{ball(hair,0,.077,.013,.096,.064,.108);for(let u=-5;u<=5;u++){let x=u*.016;ball(hair,x,.092-Math.abs(x)*.23,-.054+x*x*6,.022,.042,.047,-.55);ball(hair,x,h&&a.hair?.long>.8?-.022:.028,.071,.028,h&&a.hair?.long>.8?.16:.094,.046)}}
 if(h&&(!v.thorCut||a.hair?.long>.7))for(let s of [-1,1])for(let u=0;u<5;u++)tube(u%2?hair:'#a27743',[[.063*s,.085,.022*u],[.089*s,.019,.019*u],[.095*s,-.07,.015*u],[.117*s,-.148+.009*u,.02*u]],.017)
 if(q){let band=cut==='bandana';ball(band?red:'#463b2d',0,.089,.006,.105,.067,.123);if(!band)ball('#514538',0,.057,-.105,.091,.009,.076);else box(red,0,.059,0,.198,.046,.221,0,.017)}
 if(o){for(let s of [-1,1])box(gold,s*.093,.004,-.037,.022,.042,.132);box(v.opticCut===8?steel:gold,0,.003,-.099,.186,.044,.034,0,.014);box(black,0,.003,-.116,.172,.024,.007);g.emissive(.68,.23,23,3);box('#f62032',0,.003,-.121,.164,.009,.004);g.emissive(0,0,0,0)}
 }else if(k===1){g.scale(sz,1,sz);ball(flesh,0,.172,0,.065,.142,.069);ball(coat,0,.119,0,.194,.079,.105);ball(coat,0,.053,0,.236,.108,.113);form(coat,[[-.327,.148,.111],[-.19,.148,.11],[-.08,.176,.128],[.029,.207,.144],[.104,.209,.112],[.154,.086,.081],[.158,0,0]])
 for(let s of [-1,1]){ball(coat,s*.093,.026,-.077,.103,.082,.07,s*.12);ball(coat,s*.084,.009,.073,.112,.123,.064);if(j){box(tops[0].tone,0,-.071,-.14,.111,.33,.017);box(coat,s*.067,.046,-.151,.058,.179,.027,-s*.32);box(coat,s*.132,-.026,-.141,.079,.086,.02);box(shirt.collarTone||coat,s*.132,.01,-.154,.085,.023,.009);ball(steel,s*.13,.006,-.16,.005,.005,.004)}else if(h){for(let u=0;u<3;u++){let x=s*(.127-u*.021),y=.076-u*.123,z=-.145+u*.008;ball(black,x,y,z,.053,.053,.014);ball(steel,x,y,z-.011,.046,.046,.013);ball('#55606b',x,y,z-.02,.038,.038,.008)}}else{for(let f of [-1,1]){box(o?gold:belt,s*.139,.037,.137*f,.042,.232,.025,s*.31);box(steel,s*.145,.046,.152*f,.046,.028,.008)}if(c)for(let u=0;u<3;u++)box(v.service===2||v.service===4||v.service===6?coat:u%2?snow:red,s*(.023+.044*u),-.17,-.123+u*.009,.043,.168,.022)} }
 if(c||o||h)wardrobe("chest");if(c){col(snow);function star(u){let r=u%2?.033:.08;return [r*Math.sin(u*.62832),.025+r*Math.cos(u*.62832),-.159]}for(let u=0;u<10;u++)g.tri([0,.025,-.162],star(u),star(u+1))}
 if(o){box(gold,0,.012,-.152,.34,.045,.023);ball(black,0,.012,-.17,.05,.05,.012);for(let s of [-1,1])box(red,0,.012,-.184,.014,.084,.009,s*.78)}
 if(j){for(let u=0;u<6;u++)ball(steel,0,.09-u*.055,-.153,.005,.005,.004);if(cut==='patrol'||cut==='summer')ball(gold,-.122,.004,-.16,.027,.034,.009);if(cut==='raft')for(let s of [-1,1])box('#bb5427',s*.099,-.025,-.146,.104,.332,.066,-s*.11,.026);if(cut==='cozy')box('#79624b',0,-.125,-.168,.234,.426,.019)}
 }else if(k===2){wardrobe("hips");ball(denim,0,0,0,.178,.132,.127);box(belt,0,.082,0,.356,.069,.259,0,.032);box(o?gold:steel,0,.08,-.135,.084,.059,.019);for(let s of [-1,1])box(belt,s*.142,.071,-.097,.074,.103,.084,0,.014)}else{
 let p=(k-3)%6,x=sleeve?.tone||flesh,long=sleeve?.sleeve>.44,arm=long?x:flesh,boot=last('shoes')?.top==='calf'?shoe:denim
 g.scale(sz,1,sz)
 if(p===0){ball(x,-side*.046,-.045,0,.098,.088,.084);ball(x,0,-.061,0,.086,.113,.091);col(x);g.cylinder([0,-.038,0],[0,-.231,0],.089,.072,16);ball(x,0,-.183,-.024,.072,.122,.07);ball(x,0,-.183,.031,.069,.138,.065);ball(arm,0,-.298,0,.058,.072,.061);if(h)for(let u=0;u<6;u++){col(steel);g.torus([0,-.07-u*.032,0],[0,1,0],.087-.003*u,.006,14)}if(j||o)box(o?gold:shirt.collarTone||x,0,-.16,0,.159,.034,.172,0,.016)}
 if(p===1){ball(arm,0,-.109,0,.069,.148,.08);col(arm);g.cylinder([0,-.08,0],[0,-.28,0],.066,.043,14);for(let u=0;u<3;u++){col(h&&u===0?steel:o?gold:j?arm:belt);g.cylinder([0,-.149-u*.042,0],[0,-.187-u*.042,0],.069-u*.005,.064-u*.005,14)}}
 if(p===2){box(glove,0,-.046,0,.094,.127,.108,0,.032);for(let u=0;u<4;u++)ball(glove,0,-.093,.038-u*.025,.047,.031,.014);ball(glove,-side*.042,-.049,-.036,.024,.051,.023,side*.45)}
 if(p===3){ball(denim,0,-.164,0,.092,.232,.112);ball(denim,0,-.321,0,.079,.151,.086);col(denim);g.cylinder([0,-.16,0],[0,-.436,0],.093,.067,16);if(!j)box(belt,0,-.237,0,.181,.042,.214,0,.018)}
 if(p===4){ball(boot,0,-.036,0,.073,.115,.077);ball(denim,0,0,0,.074,.091,.082);ball(boot,0,-.159,.019,.074,.16,.079);col(boot);g.cylinder([0,-.113,0],[0,-.439,0],.074,.051,14);if(!j){box(shoe,0,-.018,-.063,.124,.132,.058,0,.026);for(let u=0;u<3;u++)box(shoe,0,-.264-u*.061,0,.125,.066,.139,0,.022)}}
 if(p===5){box(shoe,0,-.025,-.056,.142,.137,.268,0,.047);box(black,0,-.084,-.061,.149,.035,.278,0,.012);for(let u=0;u<4;u++)box(belt,0,.045,-.05-u*.023,.092,.009,.012)}
 }
}, {},{},l)}
