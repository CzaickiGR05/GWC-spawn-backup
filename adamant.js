import {latch} from './xLatch'
import {finalMetal} from './finalMetal'
import {dress as mask2} from './feralFaces'
import {dress as coat2} from './feralCoat'
import {dress as limb2} from './feralLimbs'
import {dress as face} from './howlettFaces'
import {dress as coat} from './howlettCoats'
import {dress as limb} from './howlettLimbs'
import {claws} from './clawSmith'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema={part:'u8',cut:'u8',ink:'u8',hp:'f32',heat:'f32',out:'f32'},bounds=1.55
// The cutting field is in bind coordinates. The outer rim frays first;
// ahead of the moving aperture the exposed fibres run along the muscle.
export const shader=material(null,null,0,{
vertex:`c.logan=v.at;
let cutID=adamant_cut(k);
if((cutID==22.||cutID==24.||cutID==28.)&&adamant_part(k)==0.&&v.at.z>.104){var a=v.at;let w=smoothstep(.0,1.,.48-a.y);a.z+=w*(.034+.034*sin(5.*a.y+camera.time*3.+a.x*7.));a.x+=.034*w*sin(camera.time*2.+a.y*4.);c.at=toWorld(a,k);}
if(cutID==25.&&v.material.y<.965){let dmg=1.-adamant_hp(k)*.01;var h=v.at;h.z+=.003*dmg*sin(145.*h.y+4.*sin(h.x*54.)+camera.time*16.);c.at=toWorld(h,k);}
if(cutID!=25.&&v.material.y>.85&&v.material.y<.965&&adamant_part(k)<6.){
 var b=v.at;b.x*=.835;b.z*=.786;
 if(adamant_part(k)==1.){b.y=.121+(b.y-.121)*.898;}
 if(adamant_hp(k)>68.){b=vec3f(0.);}c.at=toWorld(b,k);
}
if(v.material.y>.965){let h=adamant_out(k);var p=v.at;p.y=-.112+(p.y+.112)*h;p.x=mix(sign(p.x)*.057,p.x,h);c.at=toWorld(p,k);}`,
fragment:`let p=c.logan;let part=adamant_part(c.thing);let M=c.material.y;
let uv=vec2f(p.x+p.z*.8,p.y-.37*p.z);let weave=sin(2480.*uv.x)*sin(2130.*uv.y);
let speck=fract(52.982*fract(dot(floor(uv*1550.),vec2f(.06711,.00584))));
if(M>.85){
 let v=abs(dot(normalize(camera.at-c.at),normal));
 let glint=pow(1.-v,3.)+.5*pow(abs(sin(normal.y*6.+normal.x*2.5)),18.);
 s.emissive+=vec3f(.71,.84,1.)*(.045+.42*glint);s.roughness+=.055*speck;
 if(M>.965){let h=adamant_heat(c.thing);let white=smoothstep(.1,.73,v+.11*sin(47.*p.y+camera.time*24.));s.emissive+=h*mix(vec3f(5.,.63,.04),vec3f(8.,4.1,1.5),white);s.color*=.91+.09*sin(3700.*p.z);}
}else{
 if(part==0. && adamant_cut(c.thing)==0.){let x=abs(p.x);let y=p.y;let a=abs(p.z);let r=select(.192,.175,p.z>0.);
 let stripe=min(min(abs(y-.267-.13*x)-.19*x,abs(y-.239+.28*x)-.17*x),abs(y-.169+.36*x)-.142*x);
 if((stripe<0. && x>.009 && y>.073)||(y>.34&&y<.54&&abs(x-.096-.55*(y-.34))<(y-.34)*.28)){s.color=vec3f(.006,.008,.014);s.roughness=.49;}
 }
 if(adamant_ink(c.thing)<.5){
 s.color*=.935+.115*speck+.052*weave;
 if(part>=2.&&part<=5.&&s.color.r>s.color.b*2.){s.color*=.94+.055*sin(92.*uv.x+4.*sin(50.*p.y))+.1*speck;}
 }
 if(adamant_cut(c.thing)!=25.&&adamant_hp(c.thing)<99.99&&(part<8.||adamant_cut(c.thing)>=11.)){
 let d=loganTear(p,c.thing);
 if(d>0.){let fibre=.64+.25*sin(790.*uv.x+sin(p.y*65.)*3.)+.21*speck;
 var tissue=mix(vec3f(.45,.162,.092),vec3f(.245,.016,.013)*fibre,smoothstep(.023,.113,d));
 tissue*=1.-.78*smoothstep(.145,.214,d);s.color=mix(s.color*.52,tissue,smoothstep(0.,.018,d));s.roughness=.44;s.emissive=vec3f(0.);}
 }
}
if(adamant_ink(c.thing)==1.){
 // Three flat press colours, a navy keyline and a small shadow-only dot screen.
 let N=normalize(normal);let V=normalize(camera.at-c.at);
 let L=normalize(vec3f(-.56,.87,.27)+.47*V);
 let key=dot(N,L);let edge=abs(dot(N,V));let halfTone=dot(N,normalize(V+L));
 let ink=vec3f(.002,.002,.009);
 let page=c.pixel.xy;let dotCell=fract(vec2f(page.x+.43*page.y,page.y-.43*page.x)/4.5)-.5;
 let screen=1.-.35*(1.-smoothstep(.15,.33,length(dotCell)))*(1.-smoothstep(.04,.21,key));
 var base=s.color;
 let dark=max(base.x,max(base.y,base.z))<.025;
 var print=base*mix(vec3f(.39,.235,.49),vec3f(1.04,1.,1.),smoothstep(.045,.075,key));
 print=mix(ink+base*.047,print,smoothstep(-.42,-.39,key))*screen;
 if(dark){print=mix(ink,vec3f(.013,.037,.112),smoothstep(.63,.655,key));}
 if(!dark && key>.77){print+=base*.18+vec3f(.035,.037,.052);}
 if(M>.85){
  let flash=abs(N.x*.65+N.y*.76);
  print=select(vec3f(.058,.135,.27),vec3f(.64,.85,1.),flash>.32);
  if(flash>.77||abs(flash-.22)<.06){print=vec3f(1.5);}
 }else if(halfTone>.964 && s.roughness<.54){print+=vec3f(.11,.15,.22);}
 let fill=smoothstep(.19,.24,edge);
 print=mix(ink,print,fill);
 s.color=print*.24;s.emissive=s.emissive+print*.76;s.roughness=.99;s.metalness=0.;
}else if(adamant_ink(c.thing)>1.){
 let series=adamant_ink(c.thing);
 let N=normalize(normal);let V=normalize(camera.at-c.at);let L=normalize(vec3f(-.61,.93,.21)+.46*V);
 let light=dot(N,L);let rim=abs(dot(N,V));let gloss=dot(N,normalize(L+V));
 let dark=vec3f(.002,.002,.007);let cool=vec3f(.045,.076,.14);
 let base=s.color;let hard=1.-smoothstep(.3,.8,s.roughness);
 var tone=base;var width=.195;
 if(series==7.){tone=base*mix(vec3f(.28,.23,.51),vec3f(1.17,1.04,.91),smoothstep(-.14,.23,light))+vec3f(.21,.45,.72)*pow(1.-rim,4.)+vec3f(.31)*smoothstep(.84,.94,gloss);width=.115;}else if(series==2.){
  // Modern: clean cool shadow shapes against warm contour light.
  tone=base*mix(vec3f(.27,.29,.46),vec3f(1.06,1.,.95),smoothstep(-.075,.02,light));
  tone+=base*.18*smoothstep(.56,.63,light)+vec3f(.26,.36,.47)*smoothstep(.94,.98,gloss)*(.23+hard);
  if(rim<.34 && light<.02){tone+=cool*.76;}width=.145;
 }else if(series==3.){
  // Bold 90s: broad ink pools, sharp block highlights, electric blue bounce.
  tone=mix(dark,base*vec3f(.52,.45,.58),smoothstep(-.28,-.26,light));
  tone=mix(tone,base*1.13,smoothstep(.17,.19,light));
  if(light>.73){tone+=vec3f(.18,.16,.11);}if(light<-.12&&rim<.45){tone+=vec3f(.014,.082,.19);}width=.25;
 }else if(series==4.){
  // Painted leather and linen: directional brushwork in model space.
  let stroke=sin(118.*uv.x+39.*uv.y+sin(67.*uv.y)*1.9)*cos(315.*uv.y-59.*uv.x);
  let value=light+.068*stroke;
  tone=base*mix(vec3f(.25,.22,.33),vec3f(1.29,1.09,.81),smoothstep(-.66,.63,value));
  tone+=vec3f(.28,.17,.062)*smoothstep(.78,.91,gloss)*(.36+hard)+cool*(1.-smoothstep(.13,.4,rim));width=.107;
 }else if(series==5.){
  // Anime two-tone shadow with a graphic cut of reflected cyan.
  tone=base*select(vec3f(.39,.52,.71),vec3f(1.16,1.11,1.09),light>.03);
  if(light<-.41){tone*=.36;}if(light>.71&&gloss>.86){tone+=vec3f(.19,.23,.25);}
  if(rim<.31&&N.x>.18){tone+=vec3f(.021,.18,.26);}width=.177;
 }else{
  // McFarlane: blue-black silhouettes and broken, tapering nib highlights.
  let nib=sin(238.*(p.y+.47*p.z)+17.*p.x+sin(54.*p.y)*.84);
  let key=light+.12*nib;
  tone=mix(dark,base*.39,smoothstep(-.14,-.11,key));tone=mix(tone,base*1.1,smoothstep(.31,.34,key));
  if(gloss>.88||rim<.39&&N.x<-.38){tone+=vec3f(.064,.106,.17)*(.7+.3*nib);}if(gloss>.959){tone+=vec3f(.39,.5,.64);}width=.215;
 }
 if(M>.85){let streak=abs(dot(N,normalize(vec3f(.81,.61,.04))));tone=select(vec3f(.036,.09,.14),vec3f(.48,.73,.89),streak>.34);if(streak>.72||abs(streak-.2)<.07){tone=vec3f(1.65);}}
 tone=mix(dark,tone,smoothstep(width-.02,width+.02,rim));
 s.color=tone*.22;s.emissive+=tone*.78;s.metalness=0.;s.roughness=.97;
}
if(adamant_cut(c.thing)==25.){let wear=1.-.01*adamant_hp(c.thing);let gap=abs(sin(39.*uv.x+19.*uv.y+sin(106.*uv.y)+.09*sin(380.*uv.y)));let burnt=smoothstep(.04,.5,wear-gap);let arc=1.-smoothstep(.0,.065,abs(gap-wear*.69));let flash=sin(camera.time*44.+p.y*80.);s.emissive=s.emissive*(1.-burnt)+arc*smoothstep(.01,.28,wear)*mix(vec3f(3.,.44,.012),vec3f(.04,2.,4.),step(.0,flash))*(.5+.5*flash);s.color*=1.-burnt;}
if(M>.965 && adamant_cut(c.thing)==28.){let v=abs(dot(normalize(camera.at-c.at),normal));s.color=vec3f(.39,.005,.009);s.metalness=.21;s.emissive=vec3f(2.2,.001,.006)*(.64+pow(1.-v,2.))+adamant_heat(c.thing)*vec3f(9.,3.1,1.7);}
if(M>.965 && adamant_cut(c.thing)==21.){s.emissive*=vec3f(.79,.51,.28);}
if(M>.965 && adamant_cut(c.thing)==13.){let dentin=vec3f(.94,.66,.256)*(.63+.36*normal.y+.1*speck);s.emissive=mix(.52*dentin,s.emissive,adamant_heat(c.thing));s.color=dentin*.55;s.metalness=0.;}
if(M>.965 && adamant_cut(c.thing)==9.){
 let heat=adamant_heat(c.thing);let v=abs(dot(normalize(camera.at-c.at),normal));
 let plasma=mix(vec3f(1.82,.006,.54),vec3f(4.4,.71,2.28),smoothstep(.31,.96,v));
 s.emissive=mix(plasma,s.emissive,heat);s.color*=heat;
}`}).replace('struct VertexOutput {','struct VertexOutput { logan: vec3f,')+`
fn loganTear(p:vec3f,k:Thing)->f32{
 let part=adamant_part(k);let t=min(.898,1.-adamant_hp(k)*.01);let u=p.x+.64*p.z;
 let q=p.y+.4*u+.01*sin(u*52.+part)+.002*sin(u*563.);
 let rag=.038*sin(q*240.+13.*u)+.022*sin(581.*p.y+611.*u);
 var gate=.58+.21*sin(23.*u+part*3.)+.19*cos(p.y*31.+.8);
 if(part==0.){gate=min(gate,.266+abs(p.y-.458)*3.7+abs(p.x-.089)*1.1);gate=min(gate,.432+abs(p.y-.291)*1.74+abs(p.x+.096)*1.33);}
 if(part==1.){gate=.564+.39*smoothstep(-.03,.035,p.x)+max(0.,p.y-.2)*3.+.051*sin(33.*p.y);gate=min(gate,.483+abs(p.y-.049)*4.+abs(p.x+.057)*1.32);}
 if(part==4.||part==5.){gate=min(gate,.229+abs(p.y+.118)*1.8+abs(p.z)*1.2);}
 if(part>=6.){gate+=select(.32,.07,adamant_cut(k)>=11.);}
 let cut=.11+abs(sin(q*37.+part)) * 1.86+.124*(1.+sin(19.*u+part));
 if(part==0.){gate+=.31*smoothstep(.46,.51,p.y)+.31*(1.-smoothstep(.10,.19,p.y));}
 if(part==1.){gate+=.35*smoothstep(.2,.27,p.y);}
 return t-min(gate,cut+.87*max(0.,t-.32))+rag;
}
fn keep(c:VertexOutput)->bool{
 if(adamant_cut(c.thing)==25.){return true;}if(c.material.y>.965 && adamant_cut(c.thing)==9. && c.logan.y<-.118){
  let density=fract(52.982*fract(dot(c.pixel.xy,vec2f(.06711,.00584))));
  if(density>.76+.25*adamant_heat(c.thing)){return false;}
 }
 if(c.material.y>.85||(adamant_part(c.thing)>=8.&&adamant_cut(c.thing)<11.)||adamant_hp(c.thing)>68.){return true;}
 return loganTear(c.logan,c.thing)<.208;
}`

export function mesh(m,l,t){build(m,g=>{
 const k=t.adamant.part,s=k%2?1:-1,both=[-1,1],Y=[.887,.183,93],D=[.173,.025,263],B=[.476,.175,254],N=[.304,.105,258],S=[.692,.095,52],F=[.525,.091,40],H=[.197,.024,45],R=[.55,.212,27],G=[.833,.162,78],M=[.829,.022,244],A=[.958,.018,236],W=[.98,.006,75],I=[.078,0,0],sin=Math.sin,cos=Math.cos
 function paint(c){g.color(...c);g.metalness(c===A?1:c===M?.91:c===G?.66:0);g.roughness(c===A?.144:c===M?.19:c===G?.28:c===S?.55:c===D?.478:.684)}
 const ball=(c,x,y,z,a,b=a,d=a)=>{paint(c);g.sphere([x,y,z],[a,b,d],a>.046?20:10)},line=(c,p,r=.003,n=7)=>{paint(c);g.tube(p,r,n)},box=(c,x,y,z,a,b,d,r=.003)=>{paint(c);g.box([x-a,y-b,z-d],[x+a,y+b,z+d],r)},range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
 // Horizontal anatomical sections: height, width radius, depth radius, depth bias, lateral drift
 function loft(c,r,n=24,pow=1,detail=null){paint(c);let warp=x=>Math.sign(x)*Math.abs(x)**pow;let prev
 for(let [y,a,b,z=0,x=0] of r){let ring=range(n,u=>{let h=6.283185*u,X=x+a*warp(sin(h)),Z=z-b*warp(cos(h));return detail?detail(X,y,Z,h):[X,y,Z]});if(prev)for(let i=0;i<n;i++)g.quad(prev[i],prev[i+1],ring[i+1],ring[i]);prev=ring}}
 function shard(c,p,depth){paint(c);let q=p.map(([x,y,z])=>[x,y,z+depth]);for(let i=0;i<p.length;i++){let j=(i+1)%p.length;g.quad(p[i],p[j],q[j],q[i]);if(i>0&&j>0){g.tri(p[0],p[i],p[j]);g.tri(q[0],q[j],q[i])}}}
 let seed=k*121+22;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function fur(x,y,z,dx,dy,dz,w){g.tri([x-w,y,z+w],[x+w,y,z-w],[x+dx,y+dy,z+dz])}
 g.smooth(1.08)
 const cut=t.adamant.cut
 if(cut>0){
   const kit={s,both,paint,loft,ball,line,box,shard,range,Y,D,B,N,S,F,H,R,G,M,A,W,I,rand,fur}
   g.save();if(cut===61){(k===0?coat:k===1?face:limb)(g,2,k,{...kit,dusk:true});if(!k)latch(g)}else if(cut===60){if(k===1)face(g,4,k,kit);if(k===6||k===7)limb(g,6,k,kit)}else (cut>=21?finalMetal:cut>=11?k===0?coat2:k===1?mask2:limb2:k===0?coat:k===1?face:limb)(g,cut,k,kit);g.restore()
   if(cut===25)return
   if(cut>=11&&k>=8&&k<=11){let y=k>=10?-.36:-.37;line(M,[[0,0,0],[0,y,0]],[.029,.024]);ball(M,0,0,0,.051);ball(M,0,y,0,.043);if(k>=10)line(M,[[0,y,0],[0,y,-.137]],.029)}
   // Reuse the stock internal skeleton, including separate floating ribs and spine.
   if(k===0){for(let i of both){
 line(M,[[0,.409,-.101],[i*.088,.435,-.102],[i*.162,.449,-.075],[i*.227,.46,-.012]],[.015,.02,.016,.025],10)
 shard(M,[[i*.03,.438,.106],[i*.202,.447,.065],[i*.17,.369,.096],[i*.087,.276,.104]],.021)
 for(let n=0;n<10;n++){let y=.417-.023*n,w=.15+.043*sin(n*.37),d=.111+.017*sin(n*.37);line(M,range(14,u=>[i*(.018+w*sin(u*3.04)),y-.045*u+.009*sin(u*6),d*cos(u*3.12)]),.009,7)}
 }
 box(M,0,.343,-.122,.02,.081,.014,.011);line(M,[[0,.034,.062],[0,.309,.105],[0,.454,.077],[0,.585,.024]],.025,12)
 for(let n=0;n<17;n++)ball(M,0,.055+n*.03,n<12?.082+.033*sin(n*.245):.096-(n-12)*.012,.035,.013,.023)
 }
   if(k===1){
 ball(M,0,.16,.004,.091,.096,.099);ball(M,0,.106,-.049,.07,.049,.053)
 for(let i of both){ball(I,i*.04,.138,-.09,.029,.026,.015);line(M,[[0,.152,-.108],[i*.057,.168,-.096],[i*.078,.128,-.07],[i*.049,.106,-.09]],[.01,.014,.012,.015]);line(M,[[i*.068,.102,-.012],[i*.065,.047,-.04],[i*.026,.026,-.095],[0,.027,-.096]],[.013,.018,.018,.017]);for(let j=0;j<5;j++)box(M,i*(.005+.009*j),.063,-.101+j*j*.0007,.004,.014,.011)}
 }
   if(k===2||k===3){
 line(M,[[0,0,0],[0,-.075,0],[0,-.218,0],[0,-.29,0]],[.047,.023,.019,.035],12);ball(M,0,0,0,.078,.066,.083);ball(M,0,-.283,0,.055,.037,.039)
 }
   if(k===4||k===5){for(let i of both)line(M,[[i*.024,0,-.01],[i*.029,-.06,0],[i*.017,-.203,i*.014],[i*.016,-.26,i*.016]],[.027,.017,.012,.023],10)}
   if(k===6||k===7){
    for(let j=0;j<4;j++){let z=(j-1.5)*.032;line(M,[[0,0,z*.62],[s*.022,-.1,z],[-s*.019,-.123,z]],[.009,.013,.01])}
    claws(g,cut,kit)
   }
   return
 }
 if(k===0){
 loft(Y,[[-.041,.146,.099],[.047,.158,.109],[.114,.158,.112],[.19,.178,.118],[.257,.211,.133],[.326,.241,.145],[.413,.245,.135],[.458,.216,.112],[.492,.134,.092],[.53,.088,.085],[.593,.08,.07],[.594,0,0]],36,.93)
 for(let i of both){
 loft(Y,[[.269,.039,.022,-.122,i*.077],[.277,.078,.046,-.114,i*.087],[.297,.099,.064,-.109,i*.104],[.345,.111,.077,-.102,i*.113],[.409,.108,.062,-.093,i*.11],[.445,.091,.048,-.081,i*.127],[.469,.041,.025,-.073,i*.159],[.472,0,0,-.07,i*.159]],24,.81)
 line(Y,[[i*.202,.447,0],[i*.109,.477,.024],[i*.046,.542,.02]],[.04,.069,.032],14)
 for(let n=0;n<3;n++)ball(Y,i*.046,.241-n*.065,-.109+n*.006,.052,.039,.035)
 ball(Y,i*.098,.372,.089,.114,.105,.064);ball(Y,i*.059,.241,.099,.053,.146,.033)
 line(M,[[0,.409,-.101],[i*.088,.435,-.102],[i*.162,.449,-.075],[i*.227,.46,-.012]],[.015,.02,.016,.025],10)
 shard(M,[[i*.03,.438,.106],[i*.202,.447,.065],[i*.17,.369,.096],[i*.087,.276,.104]],.021)
 for(let n=0;n<10;n++){let y=.417-.023*n,w=.15+.043*sin(n*.37),d=.111+.017*sin(n*.37);line(M,range(14,u=>[i*(.018+w*sin(u*3.04)),y-.045*u+.009*sin(u*6),d*cos(u*3.12)]),.009,7)}
 }
 box(M,0,.343,-.122,.02,.081,.014,.011);line(M,[[0,.034,.062],[0,.309,.105],[0,.454,.077],[0,.585,.024]],.025,12)
 for(let n=0;n<17;n++)ball(M,0,.055+n*.03,n<12?.082+.033*sin(n*.245):.096-(n-12)*.012,.035,.013,.023)
 }
 if(k===1){
 loft(S,[[.009,.021,.026,-.075],[.017,.044,.054,-.057],[.033,.068,.072,-.046],[.064,.083,.082,-.027],[.113,.088,.088,-.019],[.146,.081,.078,-.01],[.154,0,0]],32,.76)
 loft(Y,[[.055,.056,.045,.032],[.098,.091,.085,.012],[.146,.101,.113,0],[.196,.098,.109,.003],[.226,.087,.096,.006],[.249,.063,.076,.008],[.262,.034,.045,.007],[.266,0,0,.006]],36,.91)
 for(let i of both){
 const mirror=a=>a.map(([x,y,z])=>[x*i,y,z]);
 // Cowl sweep: swept points rise out of a faceted cheek shield
 let rows=[[[.022,.098,-.119],[.076,.108,-.087],[.094,.068,-.046]],[[.012,.128,-.128],[.065,.134,-.11],[.103,.128,-.008]],[[.003,.15,-.131],[.063,.16,-.114],[.127,.178,.008]],[[.027,.174,-.118],[.08,.196,-.095],[.143,.239,.021]],[[.068,.205,-.089],[.118,.253,-.053],[.153,.297,.032]],[[.113,.253,-.04],[.145,.304,.008],[.158,.347,.044]],[[.158,.347,.044],[.158,.347,.044],[.158,.347,.044]]].map(mirror)
 paint(D);for(let n=1;n<rows.length;n++)for(let j=0;j<2;j++){let a=rows[n-1],b=rows[n];g.quad(a[j],a[j+1],b[j+1],b[j])}
 shard(D,mirror([[.081,.116,-.061],[.054,.035,-.057],[.095,.067,.016],[.107,.137,.056],[.136,.226,.055],[.158,.347,.044],[.083,.172,-.073]]),.008)
 shard(I,mirror([[.008,.133,-.129],[.079,.175,-.112],[.067,.138,-.115],[.036,.125,-.13]]),.011)
 g.emissive(.954,.021,101,.94);shard(W,mirror([[.015,.135,-.134],[.073,.165,-.118],[.064,.143,-.122],[.051,.134,-.127],[.034,.13,-.134]]),.004);g.emissive(0,0,0,0)
 ball(D,i*.096,.141,-.003,.011,.056,.059);line(F,mirror([[.027,.091,-.108],[.045,.084,-.101],[.056,.07,-.097],[.05,.046,-.096]]),[.001,.003,.002,.0006]);
 line(H,mirror([[.081,.105,-.057],[.074,.062,-.071],[.062,.033,-.074],[.032,.019,-.08]]),[.009,.015,.011,.003]);
 paint(H);for(let n=0;n<270;n++){let u=rand(),x=.077-.036*u*u,y=.089-.067*u,z=-.065-.019*u;fur(i*(x+rand()*.021-.009),y,z-rand()*.01,i*.008,-.015*rand(),-.006,.0012)}
 }
 shard(Y,[[0,.082,-.143],[-.026,.104,-.117],[0,.159,-.132],[.026,.104,-.117]],.024)
 ball(F,0,.062,-.104,.05,.019,.011);ball(I,0,.064,-.109,.046,.014,.009)
 for(let j=-4;j<4;j++){let x=.0095*(j+.5),a=(x/.04)**2;box(W,x,.068+a*.006,-.119+.004*a,.00467,.005,.002,.001);box([.813,.03,85],x,.058+a*.007,-.119+.004*a,.0046,.0043,.002,.001)}
 paint(H);for(let j=0;j<280;j++){let x=rand()*.096-.048;fur(x,.014+rand()*.03,-.116+.016*(x/.048)**2,x*.06,-.006,-.003,.0005)}
 ball(M,0,.16,.004,.091,.096,.099);ball(M,0,.106,-.049,.07,.049,.053)
 for(let i of both){ball(I,i*.04,.138,-.09,.029,.026,.015);line(M,[[0,.152,-.108],[i*.057,.168,-.096],[i*.078,.128,-.07],[i*.049,.106,-.09]],[.01,.014,.012,.015]);line(M,[[i*.068,.102,-.012],[i*.065,.047,-.04],[i*.026,.026,-.095],[0,.027,-.096]],[.013,.018,.018,.017]);for(let j=0;j<5;j++)box(M,i*(.005+.009*j),.063,-.101+j*j*.0007,.004,.014,.011)}
 }
 if(k===2||k===3){
 loft(S,[[-.34,0,0],[-.317,.05,.051],[-.261,.064,.069],[-.204,.079,.09],[-.157,.088,.099],[-.109,.092,.091],[-.072,.103,.099],[-.012,.107,.104],[.037,.086,.088],[.062,.04,.042],[.069,0,0]])
 ball(S,0,-.158,-.056,.068,.105,.058);ball(S,s*.039,-.056,-.003,.078,.104,.102);ball(S,s*.013,-.143,.059,.074,.126,.054)
 loft(N,[[-.081,.066,.086],[-.049,.109,.117],[.004,.121,.126],[.068,.066,.073],[.077,0,0]])
 loft(B,[[-.034,.119,.131],[.003,.141,.147],[.026,.143,.148],[.064,.125,.124],[.087,.087,.088],[.096,0,0]],28,.91,(x,y,z)=>[x+s*.027,y+x*s*.33,z]);
 paint(H);for(let n=0;n<310;n++){let h=rand()*6.28,y=-.081-rand()*.167,r=.087-.024*((y+.138)/.13)**2;fur(sin(h)*r,y,cos(h)*(r+.024),sin(h)*.007,-.02*rand(),cos(h)*.007,.00084)}
 line(M,[[0,0,0],[0,-.075,0],[0,-.218,0],[0,-.29,0]],[.047,.023,.019,.035],12);ball(M,0,0,0,.078,.066,.083);ball(M,0,-.283,0,.055,.037,.039)
 }
 if(k===4||k===5){
 loft(S,[[-.204,.046,.043],[-.119,.077,.084],[-.078,.083,.087],[-.034,.075,.079],[.017,.058,.062],[.046,0,0]])
 paint(H);for(let n=0;n<370;n++){let h=rand()*6.28,y=-rand()*.138,r=.084-.018*((y+.08)/.076)**2;fur(sin(h)*r,y,cos(h)*(r+.005),sin(h)*.009,-.024*rand(),cos(h)*.008,.0011)}
 loft(B,[[-.281,.049,.053],[-.244,.046,.053],[-.194,.052,.062],[-.142,.072,.076],[-.115,.086,.09],[-.105,.087,.091],[-.1,.071,.074]])
 for(let i of both){line(N,[[s*.048,-.26,i*.014],[s*.054,-.188,i*.022],[s*.076,-.123,i*.027]],.002);line(M,[[i*.024,0,-.01],[i*.029,-.06,0],[i*.017,-.203,i*.014],[i*.016,-.26,i*.016]],[.027,.017,.012,.023],10)}
 }
 if(k===6||k===7){box(B,0,-.066,0,.047,.075,.064,.032);ball(B,0,-.01,0,.052,.049,.055)
 for(let j=0;j<4;j++){let z=(j-1.5)*.032;line(B,[[s*.022,-.085,z],[s*.018,-.132,z],[-s*.036,-.129,z],[-s*.051,-.091,z]],[.018,.021,.021,.016],10);line(M,[[0,0,z*.62],[s*.022,-.1,z],[-s*.019,-.123,z]],[.009,.013,.01])}
 line(B,[[-s*.023,-.032,-.034],[-s*.061,-.056,-.05],[-s*.068,-.104,-.018]],[.024,.023,.019],12)
 for(let j=-1;j<=1;j++){let z=j*.04;line(N,[[s*.044,-.012,z*.76],[s*.05,-.108,z]],[.011,.018]);line(M,[[s*.045,-.034,z*.8],[s*.057,-.116,z]],[.008,.014],12)
 g.flat();loft(A,[[-.515+Math.abs(j)*.018,.0001,.0001,z*1.95,s*.042],[-.472,.007,.003,z*1.88,s*.057],[-.364,.011,.004,z*1.65,s*.073],[-.23,.011,.004,z*1.34,s*.074],[-.108,.009,.004,z,s*.057]],4);g.smooth(1.08)}
 }
 if(k===8||k===9){loft(Y,[[-.43,0,0],[-.396,.066,.065],[-.35,.075,.084],[-.279,.093,.107],[-.164,.115,.127],[-.088,.117,.127],[-.014,.103,.099],[.058,0,0]])
 ball(Y,s*.039,-.163,-.044,.082,.157,.087);ball(Y,-s*.03,-.24,-.049,.065,.1,.071);ball(Y,0,-.36,-.047,.059,.059,.05)}
 if(k===10||k===11){ball(Y,0,0,0,.076,.096,.079)
 loft(B,[[-.368,.059,.076],[-.284,.053,.061],[-.202,.068,.079,.011],[-.116,.092,.099,.018],[-.066,.087,.09,.007],[-.042,.07,.07]])
 loft(D,[[-.163,.084,.096,.016],[-.106,.099,.111,.012],[-.033,.12,.101,.01],[.022,.143,.096,.01],[.026,.135,.091,.01]],28,1,(x,y,z,h)=>[x,y+Math.abs(sin(h))**5*(y+.16)*.92-.082,z])
 loft(B,[[-.393,.076,.141,-.063],[-.372,.078,.145,-.065],[-.341,.073,.134,-.059],[-.329,.069,.104,-.029],[-.294,.058,.068],[-.269,.051,.057]],24,.75)
 loft(D,[[-.41,0,0,-.062],[-.409,.079,.145,-.062],[-.39,.08,.146,-.062],[-.384,.076,.142,-.062]],24,.72)}
 if(k===12){loft(B,[[-.151,.051,.08],[-.102,.167,.129],[-.059,.208,.134],[.006,.193,.122],[.056,.161,.114],[.065,0,0]])
 for(let i of both)ball(B,i*.089,-.052,.066,.102,.092,.083)
 loft(R,[[.002,.176,.121],[.01,.197,.138],[.076,.174,.13],[.082,.162,.121]],32,.82)
 box(G,0,.043,-.141,.068,.045,.012,.007);box(R,0,.043,-.15,.057,.034,.006)
 for(let i of both){box(R,i*.091,.043,-.12,.019,.034,.016);for(let j=0;j<3;j++)ball(G,i*(.018+j*.014),.042,-.157,.003)}}
})}
