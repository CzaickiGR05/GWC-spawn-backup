// This opaque miniature uses vertex alpha as the rig channel.
export const bondVertex=`if(miniature(k)==8.||miniature(k)==1008.){
 var q=v.at;let t=camera.time;let tag=v.color.a;
 if(tag<.3){let a=.54*t;let p=q.xz-vec2f(.06,-.59);q.x=.06+cos(a)*p.x+sin(a)*p.y;q.z=-.59+cos(a)*p.y-sin(a)*p.x;}
 else if(tag<.5){q.y+=.024*sin(2.1*t)+.038*q.x*cos(1.9*t);q.x+=.045*sin(.91*t);}
 else if(tag<.7){q.x+=.21*sin(.54*t+7.*q.z); q.y+=.034*cos(.73*t+q.x*3.);}
 c.at=toWorld(q+vec3f(0.,.04*sin(t*1.14),0.),k);
}`
export const bondFragment=`if(miniature(c.thing)==8.||miniature(c.thing)==1008.){
 let p=c.local/max(.001,size_y(c.thing));let t=camera.time;
 if(c.color.a>.73&&c.color.a<.89 && abs(c.normal.y)>.6){
  let ripple=sin(p.z*104.+sin(p.x*24.+t)*1.9+t*3.)*.54+.46*sin(p.z*78.-t*2.+p.x*6.);
  let reef=1.-smoothstep(.34,.97,length(p.xz-vec2f(-.58,.18)));
  s.emissive+=vec3f(.01,.37,.39)*(.27+reef+.24*ripple)+vec3f(.62,1.,1.)*smoothstep(.79,1.,ripple);
 }
 if(camera.space==12.&&ringBleeds_count()>0u){
  let k=ringBleeds_k(0u);let f=astral_power(k)*select(0.,1.,astral_bleed(k)==8.);
  let key=saturate(dot(c.normal,vec3f(-.55,.74,.39)));let mist=exp(-6.*abs(p.y-1.12));
  s.color*=mix(vec3f(1.),mix(vec3f(.39,.58,.79),vec3f(1.27,1.06,.79),key),f);
  s.emissive+=f*(s.color*vec3f(1.5,.93,.47)*key+vec3f(.15,.25,.35)*mist+.14*astral_ink(k));
 }
}`
export function bondShard(g,far,r){
 const tau=Math.PI*2, n=far?8:18, cream='#ffd997', snow='#e0f6ff', gold='#ffb747', ink='#132645', teal='#217688', blue='#68eaff',steel='#839eb7',red='#cf1734'
 const c=(color,e=.24,m=0)=>g.color(color).emissive(color,e).metalness(m).roughness(m?.29:.59),
 b=(x,y,z,w,h,d)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2]),
 p=(x,y,z,w,v,h,N=n)=>g.cylinder([x,y,z],[x,y+h,z],w,v,N),
 line=(a,b,w)=>g.cylinder(a,b,w,w,far?4:6),
 ball=(x,y,z,a,h,d)=>g.sphere([x,y,z],[a,h,d],n),
 radial=(x,y,z,a,d)=>[x+d*Math.cos(a),y,z+d*Math.sin(a)]
 // Three split geodes. Dark tapered basalt faces and a thin turquoise water cap.
 g.flat()
 for(let [x,z,rad,h] of [[-.65,.16,.89,1.35],[.72,.12,.82,1.07],[.01,-.61,.88,1.64],[.025,.76,.74,.94]]){
  let edge=[],base=[],N=far?9:16
  for(let j=0;j<N;j++){let a=j*tau/N,d=rad*(.92+r()*.13);edge.push(radial(x,.04,z,a,d));base.push(radial(x,-.24-r()*.39,z,a+.13,d*.86))}
  for(let j=0;j<N;j++){
   let k=(j+1)%N,A=edge[j],B=edge[k],D=base[j],E=base[k],F=[x*.88,-h,z*.9]
   c(j%3?'#254263':'#0d5e75');g.tri(D,E,F);c(j%2?'#183155':'#39748e');g.tri(D,A,E);g.tri(A,B,E)
   c('#00779a',.29,.24);g.opacity(.8);g.tri(A,B,[x,.04,z]);g.opacity(1)
   if(!far){c(j%5?ink:teal);let depth=.24+r()*.48;p(D[0],D[1]-depth,D[2],0,.19,depth+.09,5)}
  }
 }
 // snow cornices above dark rock spurs
 function peak(x,z,w,h){let last=[],N=far?7:15
  for(let j=0;j<4;j++){
   let ring=[]
   for(let i=0;i<N;i++)ring.push(radial(x,j===3?h:.02+h*([0,.38,.66][j]+(j?r()*.17:0)),z,i*tau/N+j*.07,w*[1,.78,.52,.17][j]*(i%2?.78:1)))
   if(j)for(let i=0;i<N;i++){let k=(i+1)%N;c(j===3||j===2&&i%3===0?snow:i%2?steel:'#466083');g.tri(last[i],ring[i],last[k]);c(j===3?'#b6dcf3':i%2?'#6b84a0':'#344663');g.tri(last[k],ring[i],ring[k])}
   last=ring
  }
 }
 peak(.06,-.59,.78,1.65);peak(-.66,-.65,.54,1.19);peak(.73,-.65,.52,1.06)
 g.save();g.translate(.06,1.52,-.59);c(steel);p(0,0,0,.205,.34,.16);c(red);p(0,.15,0,.35,.35,.047)
 g.opacity(.2);c(ink);p(0,.19,0,.32,.35,.143);c(snow);p(0,.33,0,.38,.27,.057);c(gold,.9);p(0,.317,0,.355,.355,.016)
 if(!far)for(let i=0;i<16;i++){let a=i*tau/16;c(i%5?steel:gold,.62);line(radial(0,.19,0,a,.32),radial(0,.33,0,a,.35),.012)}
 c(ink);p(0,.37,0,.018,.013,.22);g.translate(0,.56,0);g.rotate(1,0,0);c(snow);p(0,-.08,0,.035,.15,.08);c(teal);p(0,0,0,.15,.15,.008);c(red,1.7);p(0,0,0,.016,.012,.09);g.restore()
 if(!far){g.opacity(.6);for(let j=0;j<5;j++){c('#accddd',.41);ball((j-2)*.47,1.02+.19*Math.sin(j*4),-.17-.024*j,.33,.033,.066)}g.opacity(1)}
 // Casino, ivory stone and verdigris bell towers
 g.save();g.translate(-.72,.04,.18);g.rotate(0,.23,0);c('#ab7655');p(0,0,0,.75,.71,.175);c(cream);p(0,.17,0,.74,.74,.058)
 c('#efb16f');b(0,.22,-.15,1.13,.36,.4);c(teal);b(0,.58,-.15,1.08,.104,.37)
 for(let x of [-.48,0,.48]){let center=x===0,y=center?.74:.81,w=center?.206:.129
 c(cream);b(x,.22,0,w*2,y-.22,.29);c(gold,.6);b(x,y,0,w*2+.042,.036,.33);c(teal);ball(x,y+.035,0,w*1.08,.16,.157);c(gold,.91);p(x,y+.17,0,.046,0,.142,6)
 c(ink);b(x,.22,.151,w*1.34,.274,.018);ball(x,.494,.155,w*.67,w*.67,.017)
 if(!far){c(teal);b(x,.62,.15,w*.9,.084,.019);c(gold,1.4);b(x,.259,.166,w*.94,.241,.018);c(red);b(x,.436,.19,w*1.47,.036,.133);c(cream);for(let s of [-1,1])p(x+s*w*.83,.22,.17,.021,.021,.43,7)}
 }
 if(!far){for(let x of [-.29,.29]){c(ink);b(x,.28,.054,.112,.245,.022);c(gold,1);b(x,.305,.072,.068,.16,.012)}
 c(red);b(0,.23,.36,.178,.012,.41);for(let x of [-.53,-.34,.34,.53]){let z=.58-Math.abs(x)*.39;c('#955430');p(x,.225,z,.068,.082,.089,6);c('#287051');ball(x,.42,z,.079,.161,.081)}
 c(cream);p(0,.23,.56,.153,.158,.047);c(blue,.68);p(0,.272,.56,.128,.128,.014);p(0,.28,.56,.021,.007,.155)}g.restore()
 // Atlantis: articulated pylons, panoramic windows, pressure hull and navigation lights.
 let X=.82,Z=.115
 for(let j=0;j<6;j++){let a=.23+j*tau/6,A=radial(X,.59,Z,a,.24),K=radial(X,.47,Z,a,.52),F=radial(X,.037,Z,a,.61);c(steel,.17,.62);line(A,K,.07);line(K,F,.057);c(ink);p(F[0],.02,F[2],.115,.083,.128,7);c(blue,1.24);p(F[0],.14,F[2],.089,.086,.017,7);if(!far){c(gold,.64);line(K,[K[0],.51,K[2]],.077)}}
 c(ink,.16,.4);ball(X,.61,Z,.446,.395,.446);c(steel,.22,.51);p(X,.58,Z,.478,.485,.088);c(blue,1.46);p(X,.67,Z,.44,.414,.076);c('#264966',.29,.51);ball(X,.727,Z,.42,.298,.42);c(steel);p(X,.734,Z,.453,.453,.038);p(X,.999,Z,.145,.106,.064);c(red,2);p(X,1.062,Z,.033,.024,.067,6)
 if(!far)for(let j=0;j<12;j++){let a=j*tau/12;c(ink);line(radial(X,.67,Z,a,.44),radial(X,.75,Z,a,.426),.017);c(steel,.24,.46);line(radial(X,.762,Z,a,.418),radial(X,.913,Z,a,.335),.012);line(radial(X,.913,Z,a,.335),radial(X,1.012,Z,a,.122),.012)}
 // Tender with flared prow, raked glazing and twin radomes
 g.save();g.opacity(.4);g.translate(-.02,.045,1.019);g.rotate(0,-.16,0)
 function deck(x,y,w,d,h,flare){g.hull([[x-w,y,-d],[x-w,y,d],[x+w*.6,y,d],[x+w*.6,y,-d],[x+w,y,0],[x-w,y+h,-d],[x-w,y+h,d],[x+w*.62,y+h,d],[x+w*.62,y+h,-d],[x+w+flare,y+h,0]])}
 c(ink);deck(0,-.044,.41,.133,.139,.132);c(snow);deck(0,.094,.412,.135,.033,.134);c(cream);deck(-.061,.126,.293,.113,.06,.024);c(ink);deck(-.061,.186,.286,.109,.067,-.075);c(snow);deck(-.121,.25,.247,.12,.036,.028);c(steel);p(-.13,.28,0,.036,.009,.18,6);if(!far){c(gold,1);for(let i=0;i<8;i++)b(-.35+i*.078,.051,.133,.037,.019,.009);c(snow);for(let x of [-.22,-.054])ball(x,.307,0,.048,.047,.048)}g.restore()
}
