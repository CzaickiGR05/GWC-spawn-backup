import {family} from "./family"
import {summer} from './poolSummer'
import {ronin} from './poolRonin'
import {future} from './poolFuture'
import {neon} from './poolNeon'
import {printing,writhe} from './poolInk'
import {panels} from './poolPanels'
import {corps} from './poolCorps'
import {savage} from './poolSavage'
import {major} from './poolMajor'
import {bond} from './poolBond'
import {face} from './poolFaces'
import {soldier} from './poolSoldier'
import {cloth} from './poolCloth'
import {finish} from './poolDetail'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u16',bounds=16,pointerEvents='none'
// Object-space bias weave. Fade out both thread and hide grain before they shimmer.
export const shader=material().replace('c.at = afloat(toWorld(v.at, k), k);',writhe).replace('uv: vec2f }','uv: vec2f, warp: vec3f }').replace('c.uv = v.uv;', 'c.uv = v.uv; c.warp = v.at;').replace('return Painted_(',`
  if(mercPart(c.thing)>=1200.&&mercPart(c.thing)<1800.){
   let edge=abs(dot(normal,normalize(camera.at-c.at)));
   let base=c.color.rgb;let tone=select(.79,1.,dot(normal,vec3f(-.33,.82,-.21))>-.53);
   let flatRed=select(vec3f(.0016,.0007,.0015),base*tone,edge>.21);
   return Painted_(vec3f(0.),c.at,normal,1.,0.,flatRed,c.color.a,false);
  }
  let scaleMM = 1000.0*c.warp;
  let thread = vec3f(scaleMM.x + scaleMM.z*.68,scaleMM.y - scaleMM.z*.57,scaleMM.z);
  let dxm = dpdx(scaleMM); let dym = dpdy(scaleMM);
  let pixWidth = max(length(dxm),length(dym));
  let fade = 1.0-smoothstep(.38,1.8,pixWidth);
  let fine = sin((thread.x+thread.y)*2.17)*sin((thread.x-thread.y)*2.17);
  let warpGrain = sin(dot(thread,vec3f(1.73,2.24,.71)) + sin(thread.z*2.18))*sin(dot(thread,vec3f(2.43,-1.15,.87)));
  let marbling = sin(dot(thread,vec3f(.51,.78,.28))+sin(thread.x*.36))*sin(dot(thread,vec3f(.35,-.47,.18))+sin(thread.y*.54));
  let fuzz = select(.45*warpGrain, .48*fine+.22*warpGrain,roughness>.62);
  let grain = fade*fuzz + marbling*.089*(1.0-smoothstep(1.3,4.8,pixWidth));
  let amount = smoothstep(.3,.56,roughness);
  color *= 1.0 + grain*amount;
  roughness = clamp(roughness+.28*grain*amount,.08,1.0);
  normal = normalize(normal + amount*fade*.074*(vec3f(fine,warpGrain,marbling)));
  let tailor = floor(mercPart(c.thing)/20.)%30.;
  let bone = mercPart(c.thing)%20.;
  ${printing}
  if (tailor>0. && bone<8. && bone!=3. && metalness<.4 && roughness>.27){
    let grainP = thread*.032;
    let fog1 = sin(grainP.x+sin(grainP.y*2.5)+grainP.z)*sin(grainP.y*.68+grainP.x*.67+sin(grainP.z));
    let fog2 = sin(thread.x*.133 + sin(thread.z*.081)*3.)*sin(thread.y*.126+sin(thread.x*.086)*2.);
    let dust = clamp(.5 + fog1*.25 + fog2*.12 + marbling*.084 + grain*.32,0.,1.);
    if(tailor==28.){color*=1.+fade*fine*.29;roughness=select(.64,.26,color.r<.035);}else if(tailor==1.){
      let ash = mix(vec3f(.007,.008,.01),vec3f(.105,.109,.114),dust*dust);
      color = mix(color*.76,ash,select(.17,.46,roughness>.59));roughness=.94;
    } else if(tailor==4.){
      let twill = sin((thread.x*1.7+thread.y+thread.z)*3.4);
      color *= .87+dust*.27+fade*.16*twill;roughness=max(roughness,.71);
    } else if(tailor==5. && color.r>color.b*4. && color.g>color.b*4.){
      let holes = smoothstep(.53,.94,sin(thread.x*2.05)*sin(thread.y*1.79));
      color *= 1.-holes*.76*(1.-smoothstep(.65,2.7,pixWidth));
    } else if(tailor==10.||tailor==9.||tailor==11.||tailor==12.){
      color *= .69+dust*.62;
      color += vec3f(.057,.047,.032)*smoothstep(.68,.89,dust);roughness=min(.94,roughness+.1);
    }
  }
  return Painted_(`)

export function mesh(m,l,t){build(m,g=>{
const side=t.mercPart>=600?1:-1,id=Math.floor(t.mercPart/20)%30,i=t.mercPart%20,army=id===6||id===7,bare=army||id===8,over=id===5||id===9,plain=over||army||id===3||id>=11,armor=id===8||id===2||id===10,blue=id===4
let R=[.433,.147,19],H=[.326,.107,17],C=[.48,.149,20],K=[.222,.014,264],B=[.135,.009,258],F=[.28,.014,257],T=[.373,.057,48],U=[.29,.04,45],L=[.46,.058,51],M=[.64,.017,250],G=[.405,.017,250],W=[.98,.008,235],V=[.61,.26,310],A=[.77,.19,212],D=[.31,.138,295],P=[.508,.23,341]
const gold=[.805,.135,83],scarlet=[.53,.206,23],nickel=[.71,.015,240],ink=[.196,.012,250]
if(id===1){R=[.33,.01,248];H=[.24,.005,260];C=[.5,.01,70];K=[.204,.011,250]}
if(id===2||id===8){R=[id===8?.505:.552,.204,22];H=[.364,.144,20];C=[.618,.213,23];K=[.194,.012,254];T=[.334,.046,43]}
if(id===3){R=[.536,.208,16];H=[.388,.15,18];K=[.171,.009,256]}
if(blue&&i<=7){R=[.611,.075,255];H=[.425,.077,259];C=[.79,.056,244];B=[.254,.063,261];K=[.375,.076,260];F=[.475,.075,260];T=[.423,.07,262];U=[.288,.06,264]}
if(id===9&&i===4){R=[.231,.014,274];H=[.176,.01,255]}
if(id===10){R=[.301,.008,248];H=[.303,.061,22];C=[.425,.065,19];K=[.194,.009,255];F=[.275,.008,253]}
if(army){T=[.19,.008,254];U=[.147,.008,256];L=[.294,.017,245]}
if((id===2||id===8)&&i===9){G=gold;K=[.672,.117,75];M=[.916,.096,91]}

if(id>=11){
 const slate=[.593,.108,237],shadow=[.183,.031,254],soft=[.797,.021,240],jet=[.238,.029,261],ruby=[.591,.241,20],nights=[.101,.012,259]
 R=ruby;H=[.353,.14,18];B=nights;K=shadow;F=jet;T=[.467,.078,52];L=[.598,.087,58]
 if(id===11){R=i===4||i===5?jet:[.436,.158,20];H=i===4||i===5?shadow:[.313,.106,21]}
 if(id===12){R=[.494,.17,22];K=[.256,.018,238]}
 if(id===13){R=[.555,.215,9];H=[.33,.13,8]}
 if(id===14){R=[.627,.255,25];T=R;U=H;L=[.731,.175,49];if(i===1||i===4||i===7)K=slate}
 if(id===15||id===18||id===16){T=jet;U=B;L=[.327,.03,250];R=id===15?soft:jet;H=id===15?[.434,.047,237]:shadow;C=soft;if(id===16&&i===5)K=soft}
 if(id===17){if(i===1||i===5){R=[.877,.179,91];H=[.642,.159,64]}else if(i!==2){R=jet;H=B}T=[.615,.115,56];L=[.772,.118,68]}
 if(id===18){if(i===2){K=[.951,.015,230];F=soft};if(i===1){T=soft;U=[.509,.026,231];L=W}}
 if(id===22){R=[.548,.214,348];H=[.311,.127,339];T=[.895,.015,65];U=[.65,.018,56]}
 if(id===23){R=[.159,.024,260];K=R;T=R;U=B;L=F;H=B}
 if(id===25){R=soft;H=R;F=R;if(i!==2){B=R;K=R;T=R;L=R;U=R}}
 if(id===27){R=[.49,.185,25];T=[.321,.054,48]}
 if(id===28){R=[.522,.197,22];T=jet;U=B;L=K}
 if(id===20){R=[.603,.223,3];H=[.348,.117,0]}
 if(id===19||id===29||id===27){if(i===1)H=shadow;if(i===7){K=R;B=H;H=R;F=R}}
}
const {sin,cos,PI}=Math,pair=[-1,1],near=l<=1
function c(a){
 if(a===gold||a===nickel||a===G&&id===8&&i===9){g.color(...a);g.metalness(.91);g.roughness(.226);g.emissive(...a,0);return}
 g.color(...a);g.metalness(a===M||a===G?.86:a===D||a===P?.58:.035);g.roughness(id===8&&(a===R||a===K||a===C||a===H)?.246:a===M?.26:a===G?.35:a===W?.19:a===K||a===B||a===F?.472:a===R||a===C||a===H?.67:.55);g.emissive(...a,a===W?.48:a===V||a===A?3:a===P?.46:0)}
function b(a,x,y,z,w,h,d,r=3){c(a);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
function e(a,x,y,z,w,h,d,n=16){c(a);g.sphere([x,y,z],[w,h,d],n)}
function line(a,p,q,r,u=r,n=12){c(a);g.cylinder(p,q,r,u,n)}
function seam(a,p,r=1.6,n=5){c(a);g.tube(p,r,n)}
function plate(a,z,d,pts,r=1){g.save();g.translate(0,0,z);c(a);g.extrude(pts,d,r);g.restore()}
function pin(x,y,z,a=M){line(a,[x,y,z-1],[x,y,z+1],3.5,3.5,8)}
// Horizontal cross sections in millimetres; the same surface carries gussets and piping.
function shell(a,rows,n=near?24:16,paint=null){
 let prev
 for(let j=0;j<rows.length;j++){
  const [y,w,d,o=0,dx=0]=rows[j],ring=[]
  for(let k=0;k<n;k++){let r=2*PI*k/n;ring.push([dx+w*sin(r),y,o-d*cos(r)])}
  for(let k=0;k<n;k++){
   const h=(k+1)%n
   if(j===0){c(a);g.tri([dx,y,o],ring[h],ring[k])}
   else{c(paint?paint(j,Math.min(k,n-k-1)/n):a);g.quad(prev[k],prev[h],ring[h],ring[k])}
   if(j===rows.length-1){c(a);g.tri([dx,y,o],ring[k],ring[h])}
  }prev=ring
 }
}
// Flat strap with welted edges. Last two components are the half-width along x and y.
function ribbon(a,rows,trim=F,r=1.6){let sides=pair.map(s=>rows.map(([x,y,z,w,h=0])=>[x+w*s,y+h*s,z]));c(a)
 for(let k=1;k<rows.length;k++)g.quad(sides[0][k-1],sides[1][k-1],sides[1][k],sides[0][k]);for(let p of sides)seam(trim,p,r)
}
g.scale(.001,.001,.001);g.smooth(.82)
if(t.mercPart>=1200&&t.mercPart<1800&&i!==8&&i!==9&&i!==15&&i!==16)return family(g,i,t.mercPart>=1220?1:-1)
const kit={g,id,i,side,W,near,c,b,e,line,seam,shell,ribbon,pin,plate,pair,R,H,C,K,B,F,T,U,L,M,G,gold,nickel,ink,scarlet}
if(id===29&&summer(kit))return
if((id===21||id===22)&&ronin(kit))return
if((id===24||id===26)&&future(kit))return
if((id===23||id===25||id===27||id===28)&&neon(kit))return
if(id===11||id===12){if(corps(kit))return}
if(id===16&&bond(kit))return
if(id===19&&major(kit))return
if(id===20&&savage(kit))return
if(id>=13&&id<=18&&id!==16)panels(kit)
if(army&&(i===1||i>=4&&i<=7)){soldier(kit);if(i!==1)return}
if(bare&&i===2){face(g,id,near);return}
if(bare&&i===3)return
if(over)cloth(kit)
if(id)finish(kit)
if(i===1){
 if(!army){
 shell(H,[[-109,45,65],[-83,132,97],[-43,178,125],[6,179,122],[65,160,105]])
 shell(R,[[28,162,116],[91,159,111],[126,156,108],[161,159,111],[213,170,113],[228,174,117],[240,175,115],[286,193,125],[320,206,134],[377,225,143,-3],[411,230,143,-2],[452,219,123],[479,201,108],[498,157,98],[526,98,83],[548,74,75]],24,(j,u)=>id!==3&&u>=.17&&u<.337&&j<12?K:u>.32&&u<.38&&j>=12?H:R)
 // Trapezius and a high, closed neck gaiter under the turning jaw.
 shell(H,[[490,116,90],[522,95,84],[539,87,82],[558,84,80],[599,79,78,2],[637,72,72,2],[653,61,57,3]])
 shell(R,[[512,102,91],[518,101,92],[531,93,85],[543,91,84],[548,87,83]])
 shell(B,[[548,89,84],[552,90,85],[565,86,82],[569,83,81]])
 for(let y of [520,538,553]){let n=y===520?98:y===538?92:89;shell(y===553?F:H,[[y,n+2,n-5],[y+3,n+2,n-5]],20)}
 }
 for(let s of pair){
  if(!army&&id!==3)e(R,s*94,383,-81,117,88,73,20)
  if(!plain){
  seam(H,[[s*4,313,-140],[s*52,317,-139],[s*103,334,-144],[s*141,349,-137],[s*182,370,-117],[s*203,388,-93]],2.4)
  seam(H,[[s*7,447,-132],[s*62,449,-131],[s*113,451,-121],[s*155,458,-96]],2)
  seam(H,[[s*8,102,-113],[s*9,240,-119],[s*8,312,-139],[s*8,398,-148],[s*8,448,-133],[s*8,500,-103],[s*7,514,-94]],1.9)
  seam(H,[[s*79,93,-99],[s*82,165,-96],[s*88,226,-104],[s*94,279,-111],[s*134,297,-100],[s*164,314,-87]],2)
  ribbon(B,[[s*181,473,-77,17],[s*184,424,-103,19],[s*185,381,-110,20],[s*181,341,-103,20],[s*164,306,-86,19],[s*164,284,-75,16]],K,2.5)
  if(!armor){g.save();g.translate(s*146,351,-140);g.rotate(0,-s*.41,s*.32)
  b(B,0,0,0,99,43,14,5);b(K,1,1,-7,92,35,8,3);b(G,-s*42,0,-11,7,36,5,1)
  for(let x of [-30,31])pin(x,1,-12,G);g.restore()}}
  // Crossed carriage, weighted toward the spine rather than floating above it.
  ribbon(B,[[s*159,501,60,23],[s*151,474,99,23],[s*122,411,129,22,10*s],[s*74,339,136,22,10*s],[0,264,136,19,17*s],[-s*65,179,114,19,12*s],[-s*143,70,80,24,13*s]],K,3)
  if(!army)seam(H,[[s*42,494,103],[s*62,418,137],[s*58,358,136],[s*80,301,122],[s*99,267,107]],2.3)
  g.save();g.translate(s*250,542,157);g.rotate(0,0,-s*.605)
  let v=s*19
  seam(B,[[0,0,0],[0,-97,v*.5],[0,-182,v],[0,-790,v]],23,10)
  for(let [y,z] of [[-22,0],[-137,v*.75],[-371,v],[-743,v]])line(K,[0,y,z],[0,y-21,z],26,25)
  line(G,[0,-4,0],[0,-18,0],26,26);line(G,[0,-774,v],[0,-808,v],24,18)
  if(near)seam(K,[[0,-23,23],[0,-183,v+23],[0,-761,v+23]],1.8)
  g.restore()
 }
 b(K,0,270,131,112,105,27,12)
 if(!plain){
 // Wide shoulder saddle narrowing to a slim leather diagonal.
 ribbon(K,[[159,464,98,38],[161,498,67,42],[154,516,17,44],[145,518,-49,43],[138,498,-87,41],[125,466,-129,40,9],[110,431,-153,37,11],[98,417,-161,23,8]],B,3)
 const sling=[[117,451,-148,13,5],[99,414,-161,13,6],[72,365,-161,13,6],[48,315,-146,13,6],[26,268,-133,13,6],[-5,206,-122,13,6],[-40,137,-112,13,6],[-78,78,-121,14,7]]
 ribbon(B,sling,K,2)
 g.save();g.translate(87,391,-165);g.rotate(0,0,-.46);b(G,0,0,0,37,32,8);b(K,0,0,-4,26,20,6);b(M,0,11,-7,34,4,3,1);g.restore()
 if(!armor)for(let y of [396,420])pin(-127,y,-145,G)
 g.save();g.translate(65,555,-58);g.rotate(0,-.72,.19);b(G,0,0,0,17,16,8);b(M,0,0,-5,5,15,4,1);g.restore()
 }
 // Saddle leather: backing, lips, gusseted flap pockets and snaps.
 shell(U,[[6,187,133],[12,193,139],[84,190,137],[92,184,131]])
 for(let y of [13,79])shell(T,[[y,193,140],[y+6,193,140]])
 if(id!==22&&id!==25)for(let s of pair){for(let [x,y,z,w,h,a] of [[87,47,-125,58,98,.48],[152,45,-85,63,111,.89],[182,44,-25,53,97,1.37],[150,46,87,69,97,2.22],[67,46,132,92,98,2.82]]){
  g.save();g.translate(s*x,y,z);g.rotate(0,-s*a,0)
  b(U,0,0,0,w,h,52,7);b(T,0,0,-13,w-5,h-8,38,6);b(T,0,h*.28,-11,w+3,h*.5,53,6);b(L,0,h*.07,-38,w-6,4,3,1);pin(0,h*.16,-39,G);g.restore()
 }}
 if(army){b(G,0,49,-146,104,65,14,5);b(K,0,49,-154,86,49,7);b(G,0,49,-159,12,48,5);return}
 if(id===15||id===17)return
 let mark=id===25?G:id===18?W:id===10?scarlet:R
 for(let [a,r,z] of [[G,55,-137],[M,51,-146],[mark,47,-151],[B,37,-157]])line(a,[0,51,z],[0,51,z-8],r,r,24)
 b(mark,0,51,-166,10,79,6,2);for(let s of pair){g.save();g.translate(s*19,54,-169);g.rotate(0,0,s*.31);e(M,0,0,0,10,5,2,10);g.restore()}
}
if(i===2){
 const head=[[-133,21,29,-58],[-129,40,44,-49],[-114,56,69,-29],[-94,68,87,-14],[-69,76,98,-8],[-49,86,104,-7],[-28,93,110,-4],[-8,96,112,-1],[18,99,112],[53,98,113,2],[84,93,107,6],[109,83,95,7],[130,66,76,7],[145,44,53,7],[153,24,31,7],[156,6,8,7]]
 shell(R,head,near?40:28)
 // Tailored rear tie and the double crown seams.
 if(id!==3)shell(H,[[83,22,18,99],[101,30,25,104],[116,27,23,110],[132,16,14,115],[145,4,5,124]],12)
 for(let s of pair){
  let drag=head.slice(1,13).map(([y,x,d,o=0])=>[s*x*.485,y,o-d*.886]);drag.push([s*32,140,-35],[s*36,148,7],[s*36,137,53]);
  for(let [y,x,d,o=0] of head.slice(3,13).reverse())drag.push([s*x*.49,y,o+d*.884])
  seam(H,drag,1.85)
  // Curved, recessed eye well. Scaled loops create a broad brow, cheek and inner lid.
  const cut=id===3?[[17,14,-118],[21,32,-117],[38,47,-111],[64,49,-96],[78,31,-83],[83,15,-79],[78,-9,-89],[59,-33,-108],[48,-36,-110],[30,-23,-118],[19,-6,-118]]:[[10,13,-116],[17,35,-114],[29,68,-109],[39,80,-101],[65,87,-80],[73,83,-70],[83,45,-69],[89,12,-60],[86,-9,-67],[76,-26,-80],[53,-49,-102],[46,-49,-106],[24,-25,-115],[13,-5,-118]]
  const rings=[cut,cut.map(([x,y,z])=>[x*.94+3,y*.94+.7,z-3]),cut.map(([x,y,z])=>[x*.8+10,y*.77+2.6,z*.67-45]),cut.map(([x,y,z])=>[x*.65+17.5,11+(y-11)*.29,-126+(x-50)*.205]),cut.map(([x,y])=>[x*.59+20.5,11+(y-11)*.22,-122+(x-50)*.17])]
  const mirror=p=>[s*p[0],p[1],p[2]]
  for(let k=0;k<cut.length;k++){
   let h=(k+1)%cut.length
   for(let j=1;j<rings.length;j++){let a=rings[j-1],b=rings[j];c([B,K,F,K,B][j]);g.quad(mirror(a[k]),mirror(a[h]),mirror(b[h]),mirror(b[k]))}
   c(B);g.tri(mirror(rings[4][k]),mirror(rings[4][h]),[s*50,11,-122])
  }
  seam(B,[...cut,cut[0]].map(mirror),2.2)
  if(near)seam(K,[...rings[1],rings[1][0]].map(mirror),1.1)
  seam(H,[[s*44,-48,-106],[s*41,-71,-97],[s*37,-98,-88],[s*29,-119,-85]],1.55)
  seam(H,[[s*63,86,-79],[s*68,102,-59],[s*70,119,-23]],1.8)
 }
}
if(i===3&&id!==3){e(B,0,0,3,24,10.8,5);e(W,0,0,0,21.3,8,5.4,20)}
if(i===4){
 shell(R,[[-305,48,50],[-277,59,61],[-246,64,65],[-222,67,67],[-177,74,76,-4],[-140,78,80,-4],[-86,77,83],[-22,75,74],[24,53,54]])
 if(id!==5){shell(K,[[-126,81,85],[-118,84,87],[-70,96,98],[-29,100,101],[8,97,97],[41,84,85],[64,65,66],[77,40,39],[83,17,16]])
 for(let y of [-126,-119,-209]){let w=y===-209?71:85;shell(y===-119?F:B,[[y,w,w+2],[y+(y===-209?11:4),w+1,w+3]],20)}
 for(let s of pair){seam(F,[[s*86,-98,-21],[s*90,-54,-39],[s*87,-6,-47],[s*63,42,-57],[s*22,69,-52]],1.8);seam(H,[[s*42,-144,-71],[s*37,-184,-69],[s*26,-231,-65],[s*21,-269,-61]],1.8)}}
}
if(i===5){
 shell(R,[[-271,44,47],[-218,48,51],[-167,57,59],[-101,67,70],[-58,70,72],[-16,66,68],[18,57,62],[45,39,41]])
 e(K,0,0,28,62,64,48)
 for(let s of pair)seam(H,[[s*34,-14,-59],[s*42,-72,-58],[s*35,-149,-53]],2)
 for(let j=0;j<4;j++){let y=-135-32*j,w=68-j*5;shell(j===2?U:K,[[y-35,w-6,w-4],[y-30,w-3,w-1],[y-4,w,w+2],[y,w-2,w]],16);shell(j===2?T:B,[[y-8,w+1,w+3],[y-3,w+1,w+3]],16)}
 b(G,0,-215,-54,37,28,12);b(B,0,-216,-61,27,16,6)
 e(B,0,-307,-8,51,70,56);for(let j=0;j<4;j++)e(K,0,-347,-47+j*24,48,21,15,10)
}
if(i===6){
 shell(R,[[-414,62,67],[-376,69,77],[-332,77,86,-4],[-264,89,99,-3],[-211,97,106],[-150,101,109],[-97,103,111],[-31,99,109,4],[9,94,104,5],[36,70,76]],20,(j,u)=>u>.34&&j>2?H:R)
 for(let s of pair)seam(H,[[s*66,-57,-83],[s*71,-151,-80],[s*63,-233,-82],[s*48,-305,-78],[s*40,-366,-68]],2.1)
 shell(id===14?K:B,[[-222,100,108],[-170,104,113]],20)
 for(let y of [-219,-179])shell(K,[[y,102,111],[y+6,105,114]],20)
}
if(i===7){
 shell(H,[[-399,51,57],[-280,59,64,4],[-201,70,83,12],[-116,78,90,11],[-45,71,77],[4,71,74],[42,60,57]])
 e(B,0,-6,-51,80,96,52);b(K,0,-3,-92,114,127,35,14)
 for(let j=0;j<5;j++){let y=-74-55*j,w=[86,84,80,72,68][j],o=j<3?10:0;shell(K,[[y-61,w-6,w+2,o],[y-46,w,w+7,o],[y-17,w-2,w+6,o],[y-6,w+1,w+10,o],[y,w-3,w+6,o]],16);shell(B,[[y-12,w+2,w+11,o],[y-2,w+2,w+11,o]],16)}
 for(let s of pair)seam(F,[[s*46,-100,-65],[s*40,-188,-69],[s*35,-275,-72],[s*29,-346,-72]],2)
 b(B,0,-403,-52,147,91,287,18);b(K,0,-437,-52,152,32,294,10);b(K,0,-390,-131,149,60,128,18)
 e(K,0,-361,-47,70,62,115);b(B,0,-398,51,148,92,90,11)
 for(let j=0;j<8;j++)b(B,0,-455,-178+j*36,148,14,29,3)
 for(let j=0;j<4;j++)b(B,0,-317-j*12,-83-j*16,87,9,10,3)
}
if(i===17){
 // The carrier is ambidextrous; the belt clip is the outward (+local X) face.
 b(U,99,-159,0,62,181,103,10);b(T,121,-159,0,35,177,113,9)
 b(U,99,-178,-39,70,184,81,8);b(T,123,-169,-31,34,189,80,7)
 for(let z of [-63,45])seam(L,[[140,-85,z],[140,-167,z],[139,-243,z]],1.5)
 b(U,140,-187,-8,12,39,134,4);b(G,148,-188,-8,9,27,38);b(U,153,-188,-8,5,15,23,1)
 line(M,[140,-105,23],[145,-105,23],5)
}
if(i===8||i===15){
 line(B,[0,0,0],[0,280,0],17,16)
 for(let j=0;j<10;j++){let y=22+j*24;for(let s of pair){let p=[];for(let k=0;k<=12;k++){let a=PI*k/6;p.push([17*sin(a),y+s*(k*2-7),17*cos(a)])}seam(s===1?F:K,p,3.3,4)}}
 for(let y of [12,263]){line(G,[0,y,0],[0,y+17,0],21,20);line(M,[0,y+2,0],[0,y+5,0],21,21)}
 shell(id===7||id===8?gold:G,[[-9,39,59],[-6,43,62],[4,43,62],[8,38,59]],16);line(T,[0,-23,0],[0,-8,0],20,24)
 if(i===8){
  let prev
  for(let [y,z,d,w] of [[-15,0,21,6],[-520,1,21,6],[-690,6,20,5],[-753,14,17,4],[-792,32,1,1]]){
   let ring=[[0,y,z-d],[w,y,z-d*.49],[w,y,z+d],[0,y,z+d+1],[-w,y,z+d],[-w,y,z-d*.49]]
   if(prev)for(let j=0;j<6;j++){let k=(j+1)%6;c(j===0||j===5?[.898,.02,230]:j===2||j===3?G:M);g.quad(prev[j],prev[k],ring[k],ring[j])}prev=ring
  }
 }
}
if(i===9){
 b(B,0,0,0,43,153,64,6);b(G,0,-74,0,48,14,70,3);b(K,0,54,-77,45,33,224,5)
 b(G,0,80,-86,51,48,249,6);b(K,0,102,-87,37,11,245,2)
 b(B,0,111,-182,12,13,14);b(B,0,112,18,38,12,13,1)
 for(let s of pair){b(K,s*21,-10,3,7,99,53);line(G,[s*23,-12,3],[s*26,-12,3],10);for(let j=0;j<7;j++)b(B,s*26,80,-32+j*8,3,30,4,1);b(M,s*26,94,-129,3,4,154,1)}
 line(G,[0,71,-210],[0,71,-219],16);line(B,[0,71,-218],[0,71,-220],11)
 seam(K,[[0,3,-23],[0,0,-71],[0,9,-81],[0,48,-89]],6);seam(G,[[0,47,-49],[0,24,-46],[0,14,-56]],4)
}
if(i===10){
 shell(D,[[39,124,124,6],[64,143,138,5],[135,148,145,4],[186,135,136],[222,110,115],[250,68,80],[259,39,52]],16)
 for(let [y,r] of [[55,144],[163,149],[211,125]])shell(V,[[y,r,r],[y+6,r,r]],16)
 for(let s of pair){
  let mirror=p=>p.map(([x,y])=>[x*s,y]);plate(P,0,151,mirror([[103,-59],[158,-24],[188,162],[159,229],[109,193]]),6)
  plate(D,0,94,mirror([[158,157],[317,219],[337,505],[397,561],[397,178],[182,83]]),6)
  plate(V,-51,13,mirror([[165,153],[335,209],[354,481],[379,514],[379,193],[181,113]]),3)
  seam(A,[[s*164,137,-60],[s*355,204,-60],[s*368,472,-60]],4)
  line(D,[s*111,71,0],[s*204,71,0],71,62);line(V,[s*201,71,0],[s*211,71,0],48);line(A,[s*211,71,0],[s*219,71,0],25)
  seam(V,[[s*119,-66,-91],[s*111,42,-105],[s*72,75,-133],[s*18,57,-143]],9)
 }
 plate(P,-142,22,[[0,30],[-46,102],[-21,155],[-19,224],[0,284],[19,224],[21,155],[46,102]],4)
 plate(A,-155,9,[[0,63],[-20,107],[0,148],[20,107]],2)
}
if(i===11||i===12||i===14){c(i===11?V:i===14?[.67,.25,19]:A);g.torus([0,0,0],[0,1,0],1000,37,48)}if(i===16)e(K,0,0,0,22,9,5,20);if(i===13)b(W,0,0,0,16,16,1000,4)
})}
