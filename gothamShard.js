// A cabinet-scale Gotham. The opaque vertex alpha tags separate the clockwork.
export const harborVertex=`if(miniature(k)==9.||miniature(k)==1009.){
 let id=v.color.a;let t=camera.time;var q=v.at;
 if(id<.15){q.x+=.26*sin(.55*t);q.y+=.05*cos(t*.98);q.z+=.08*cos(.55*t);}
 else if(id<.3){let center=round((q.x+.97)/.245)*.245-.97;q.x+=fract((center+1.02+sign(q.z-.905)*t*.34)/2.04)*2.04-1.02-center;}
 else if(id<.4){let a=-t*.23;let r=q.xy-vec2f(-.385,1.086);q.x=-.385+cos(a)*r.x-sin(a)*r.y;q.y=1.086+sin(a)*r.x+cos(a)*r.y;}
 c.at=toWorld(q,k);
}`
export const harborFragment=`if(miniature(c.thing)==9.||miniature(c.thing)==1009.){
 let p=c.local/max(.001,size_y(c.thing));let t=camera.time;let id=c.color.a;
 let key=saturate(dot(c.normal,vec3f(-.62,.73,.28)));let rim=1.-abs(dot(c.normal,normalize(camera.at-c.at)));
 let spill=exp(-3.3*distance(p,vec3f(.777,1.044,.24)));
 var f=0.; if(ringBleeds_count()>0u){let a=ringBleeds_k(0u);f=astral_power(a)*select(0.,1.,astral_bleed(a)==9.);}
 s.emissive+=s.color*(vec3f(.36,.59,1.1)*key+vec3f(.28,.41,.64)*rim*rim+vec3f(3.,1.6,.45)*spill+vec3f(1.,.55,.35)*f);
 if(id>.72&&id<.82&&c.normal.y>.4){
 let w=sin(115.*p.z+2.2*sin(p.x*11.+t)+t*2.)*.5+.5*sin(p.z*79.-t*1.7+p.x*8.);
 let x=p.x+.058*w;
 let gold=exp(-14.*abs(x+.38))+exp(-13.*abs(x-.74));
 let ice=exp(-12.*abs(abs(x)-.56))+exp(-10.*abs(x-.14));
 s.emissive+=(vec3f(.93,.418,.078)*gold+vec3f(.08,.47,.86)*ice+vec3f(.02,.09,.18))*(.25+.75*smoothstep(.08,.85,w));
 }else if(id>.45&&id<.55){
 let h=saturate((p.y-1.01)/.78);let d=abs(p.x-.77-.26*h)/(.038+.294*h);
 s.emissive+=vec3f(.39,.51,.62)*(.28+.6*pow(1.-h,3.))*(1.-smoothstep(.2,1.,d))*(.86+.14*sin(49.*d));
 }else if(id>.84&&id<.92){s.emissive*=.25+1.5*pow(max(0.,sin(4.*t)),5.);}
}`
export function harbor(g,far,r){
 const tau=2*Math.PI,cos=Math.cos,sin=Math.sin,night='#10182d',iron='#273650',stone='#526582',silver='#93b1c2',patina='#29777a',copper='#c67a46',cream='#ffdd8e',amber='#ffa03d',ice='#9ceaff',red='#ff352f',plum='#52364b'
 const c=(col,e=.32)=>g.color(col).emissive(col,e).roughness(.52).metalness(.07), box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),rod=(a,b,s)=>g.cylinder(a,b,s,s,far?4:6),post=(x,y,z,a,b,h,n=8)=>g.cylinder([x,y,z],[x,y+h,z],a,b,n),orb=(x,y,z,a,b=a,d=a)=>g.sphere([x,y,z],[a,b,d],far?6:12),lamp=(x,y,z,col=amber,w=.013)=>{c(col,1.9);orb(x,y,z,w)},set=(x,y,z,fn)=>{g.save();g.translate(x,y,z);fn();g.restore()}
 // Dark cut glass under the bay, with a foamed lip.
 c('#101931');post(0,-.29,0,1.09,1.47,.2,28);c('#33648b');post(0,-.09,0,1.47,1.5,.075,48);g.opacity(.77);c('#102f4e');post(0,-.015,0,1.5,1.5,.038,56);g.opacity(1)
 if(!far)for(let i=0;i<96;i++){let a=r()*tau,d=Math.sqrt(r())*1.435;c(i%4?'#447c9a':'#7bc5d9',.5);box(d*cos(a),.025,d*sin(a),.023+.065*r(),.003,.009)}
 function shore(x,z,w,d,col){set(x,0,z,()=>{g.scale(w,1,d);c(night);post(0,.023,0,1,1,.088,14);c(stone);post(0,.106,0,1,1,.019,14);c(col);post(0,.125,0,.99,.96,.032,14)})}
 shore(.045,.02,.95,.58,iron);shore(-.43,-.56,.82,.39,'#224051');shore(.01,.62,.82,.184,stone);shore(-1.03,.47,.256,.54,iron);shore(1.085,.39,.245,.62,iron)
 function row(x,y,z,w,d,n,col=cream,h=.035){c(col,1.28);for(let j=0;j<n;j++)box(x+w*((j+.5)/n-.5),y,z,w/n*.54,h,d)}
 // Layered street walls. Small luminous panes are actual facade geometry, not flat cards.
 function tower(x,z,w,h,d,col,hue){set(x,.156,z,()=>{
 c(col);box(0,0,0,w,h,d,.009);c(night);box(0,h-.034,0,w+.023,.039,d+.02);c(stone);box(0,h,0,w+.025,.017,d+.025);c(iron);box(0,h+.016,0,w*.6,.053,d*.5)
 let n=Math.max(2,Math.floor(w/.058));for(let j=.061;j<h-.055;j+=far?.124:.081){let color=r()<.32?'#365270':hue;row(0,j,d/2,w*.8,.008,n,color,.033);if(!far){c(color,.82);for(let u of [-1,1])box(u*w/2,j,0,.007,.027,d*.53)}}
 c(stone);for(let u of [-1,1])box(u*w*.456,.02,d/2,.011,h-.03,.02)
 if(!far&&r()>.55){c(night);post(.02,h+.045,0,.006,.005,.14);g.opacity(.88);lamp(.02,h+.185,0,red);g.opacity(1)}
 })}
 for(let [x,z,w,h,d] of [[-.68,-.39,.205,.8,.24],[-.467,-.51,.193,1.11,.2],[-.24,-.57,.197,1.27,.21],[-.039,-.37,.159,1.03,.22],[.36,-.42,.24,1.28,.22],[.591,-.25,.19,.96,.2],[.78,-.13,.16,.56,.24],[-.72,.04,.221,.52,.22],[-.48,-.064,.23,.78,.24],[-.146,.22,.16,.65,.21],[.421,.175,.199,.634,.24],[.087,.32,.233,.442,.202]])tower(x,z,w,h,d,[iron,stone,'#283455',plum][Math.floor(r()*4)],r()<.52?amber:ice)
 // Wayne Tower, illuminated setbacks and split chevron crown.
 set(.14,.157,-.022,()=>{
 for(let j=0;j<4;j++){let w=.345-.048*j,y=[0,1.133,1.35,1.52][j],h=[1.14,.22,.18,.107][j];c(j%2?stone:iron);box(0,y,0,w,h,w,.014);c(copper);box(0,y+h-.022,0,w+.014,.021,w+.014)
 for(let k=0;k<4;k++){g.save();g.rotate(0,k*tau/4,0);for(let s of [-1,1]){c(silver);box(s*w*.41,y,w*.48,.025,h+.043,.038);c(cream,1.45);box(s*w*.317,y+.01,w*.51,.012,h-.03,.008)}if(j===0){for(let a=.12;a<1.104;a+=.085)row(0,a,w*.502,.157,.007,3,r()>.45?cream:'#46718a',.051)}g.restore()}}
 c(night);box(0,1.149,.155,.184,.18,.021);c(cream,2.2);g.tube([[-.076,1.29,.17],[-.038,1.192,.17],[0,1.251,.17],[.038,1.192,.17],[.076,1.29,.17]],.012,6)
 c(copper);post(0,1.627,0,.103,.052,.116);c(cream,1.65);post(0,1.739,0,.047,.025,.109);c(stone);post(0,1.84,0,.02,.004,.18);g.opacity(.88);lamp(0,2.015,0,red,.023);g.opacity(1)
 })
 // Verdigris clock tower; minute hand is driven separately.
 const cx=-.385,cy=1.086,cz=.295
 set(cx,0,cz,()=>{
 c('#78414a');box(0,.157,0,.324,1.124,.292,.016);for(let y of [.239,.774,.89,1.258]){c(copper);box(0,y,0,.374,.039,.332);c(iron);box(0,y-.025,0,.355,.024,.32)}
 for(let u of [-1,1]){c(stone);box(.144*u,.2,.142,.034,1.102,.042);c(night);box(.076*u,.333,.15,.055,.41,.021);c(amber,1.35);box(.076*u,.379,.163,.024,.316,.006)}
 c(patina);post(0,1.294,0,.221,.068,.26,4);c(night);post(0,1.539,0,.077,.007,.19);c(copper);post(0,1.716,0,.016,.01,.069);lamp(0,1.785,0,cream,.019)
 for(let x of [-.141,.141])for(let z of [-.123,.123]){c(stone);post(x,1.285,z,.04,.038,.087);c(patina);post(x,1.372,z,.052,0,.162)}
 for(let u of [0,1,3]){g.save();g.rotate(0,u*tau/4,0);let f=u?.17:.15;c(night);g.cylinder([0,cy,f],[0,cy,f+.02],.144,.144,32);c(cream,1.76);g.cylinder([0,cy,f+.02],[0,cy,f+.023],.122,.121,32);c(copper);g.torus([0,cy,f+.024],[0,0,1],.131,.011,32);c(night);for(let j=0;j<12;j++){let a=tau*j/12;rod([.096*cos(a),cy+.096*sin(a),f+.029],[.116*cos(a),cy+.116*sin(a),f+.029],.006)}rod([0,cy,f+.033],[-.072,cy+.035,f+.033],.011);if(!u)g.opacity(.36);rod([0,cy,f+.034],[.042,cy+.086,f+.034],.009);g.opacity(1);orb(0,cy,f+.037,.017);g.restore()}
 })
 // Lanterns and high gables on Bristol Ridge.
 set(-1.034,0,-.26,()=>{
 c('#223145');post(0,.023,0,.427,.319,.57,11);c('#34515c');post(0,.57,0,.328,.27,.139,11)
 for(let j=0;j<13;j++){let a=j*2.39,d=.281+r()*.082;let x=d*cos(a),z=d*sin(a);c('#192333');post(x,.257,z,.102,.067,.38*r()+.086,5);if(z>.02){let y=.5+r()*.17;c('#131c2e');post(x,y,z,.015,.005,.23,5);for(let u of [-1,1])rod([x,y+.066,z],[x+u*.049,y+.173,z+.023],.008)}}
 c('#796171');box(0,.69,0,.438,.256,.274,.008);c(night);box(0,.938,0,.46,.034,.299);post(0,.97,0,.22,.109,.12,4);for(let y of [.752,.847])row(0,y,.141,.37,.009,6,amber,.049)
 c(iron);box(0,.7,.143,.112,.294,.077);c(night);box(0,.711,.183,.056,.108,.01);c(patina);post(0,.991,.143,.099,0,.148,4)
 for(let u of [-1,1]){let x=u*.199,z=.067,h=u>0?1.088:1.023;c(stone);post(x,.69,z,.084,.084,h-.69);c(cream,1.33);post(x,h-.075,z,.085,.085,.042);c(night);post(x,h-.019,z,.096,.096,.039);c(patina);post(x,h+.02,z,.101,.004,.208);c(copper);post(x,h+.22,z,.008,.005,.066)}
 })
 // GCPD with a brass roof projector and a luminous bat cutout.
 tower(.743,.204,.306,.723,.286,'#415773',cream);c(stone);box(.743,.878,.204,.354,.045,.318);c(night);box(.743,.737,.36,.296,.116,.025)
 function letters(word,x,y,z,s){let alphabet={G:[7,4,5,5,7],C:[7,4,4,4,7],P:[7,5,7,4,4],D:[6,5,5,5,6]};c(cream,1.6);for(let j=0;j<word.length;j++)for(let k=0;k<5;k++)for(let a=0;a<3;a++)if(alphabet[word[j]][k]&(4>>a))box(x+(j*4+a-7)*s,y+(4-k)*s,z,s*1.03,s*1.03,.006)}
 letters('GCPD',.743,.754,.376,.016);c(iron);post(.743,.918,.2,.091,.085,.084);c(copper);g.cylinder([.744,.99,.2],[.777,1.069,.22],.063,.085,16);lamp(.78,1.076,.22,cream,.07)
 g.opacity(.49);c('#243858',.3);g.quad([.746,1.075,.21],[.818,1.075,.21],[1.36,1.84,.209],[.696,1.84,.209]);g.opacity(1)
 set(1.03,1.815,.249,()=>{
 g.rotate(-.13,0,0);c(copper);g.cylinder([0,0,-.056],[0,0,-.019],.357,.357,48);c('#ffecac',1.61);g.cylinder([0,0,-.02],[0,0,.001],.339,.339,48);c(cream,1.14);g.torus([0,0,-.01],[0,0,1],.362,.006,48)
 let wing=[[0,.075],[.027,.075],[.043,.128],[.056,.038],[.094,.045],[.125,.081],[.114,.133],[.176,.122],[.241,.083],[.301,.016],[.254,.019],[.221,.003],[.207,-.034],[.174,-.017],[.138,-.019],[.099,-.069],[.068,-.058],[.034,-.08],[0,-.166]]
 c('#080d19',.05);g.translate(0,0,.008);g.extrude(wing.concat(wing.slice(1,-1).reverse().map(([x,y])=>[-x,y])),.009)
 })
 // Moorings, tenements, a crane and the raised approach quays.
 for(let i=-3;i<=3;i++){let x=i*.198,h=.107+.139*r();c([plum,iron,'#874949'][i+3-(Math.floor((i+3)/3)*3)]);box(x,.155,.583,.178,h,.174);c(stone);box(x,.155+h,.583,.194,.022,.188);row(x,.19,.671,.148,.01,3,amber);if(h>.169)row(x,.265,.671,.148,.01,3,cream);if(i%2){c(night);post(x,.177+h,.576,.039,.039,.071);c(copper);post(x,.248+h,.576,.045,.004,.031)}}
 set(1.089,.155,.39,()=>{c(iron);box(0,0,0,.225,.136,.202);c(copper);for(let u of [-1,1])rod([u*.084,.12,0],[0,.49,0],.022);rod([-.105,.385,0],[.24,.62,0],.025);rod([0,.48,0],[.24,.62,0],.011);c(night);rod([.224,.61,0],[.224,.266,0],.006);c('#d54b35');box(.224,.22,0,.095,.067,.095);lamp(0,.512,0,red)})
 for(let s of [-1,1]){c(iron);box(s*1.016,.024,.77,.235,.214,.436);c(stone);box(s*1.016,.238,.77,.25,.023,.445)}
 // Cross-bay suspension span. Wrap the moving cars by whole car, not per vertex.
 const bz=.905;c(night);box(0,.189,bz,2.106,.064,.173);c(stone);box(0,.25,bz,2.146,.016,.178)
 for(let u of [-1,1]){let x=.551*u;c(stone);box(x,.028,bz,.149,.146,.241);c(iron);box(x,.17,bz,.168,.031,.257);box(x,.516,bz,.072,.058,.215);box(x,.631,bz,.081,.055,.214)
 for(let s of [-1,1]){let z=bz+s*.096;c(iron);box(x,.157,z,.079,.562,.057,.007);c(silver);box(x,.29,z+s*.031,.019,.397,.011);c(copper);post(x,.712,z,.044,.024,.06,4);lamp(x,.782,z,amber,.018)}}
 for(let s of [-1,1]){let z=bz+s*.09;c(copper);box(0,.25,z,2.179,.024,.014);let path=[];for(let j=-18;j<=18;j++){let x=.0612*j,y=Math.abs(j)<=9?.382+.299*(j/9)**2:.678-.039*(Math.abs(j)-9);path.push([x,y,z]);if(j%2===0){c(silver);rod([x,.274,z],[x,y,z],.005);lamp(x,.269,z,cream,.009)}}c('#8babbc');g.tube(path,.011,5)}
 if(!far)for(let i=0;i<8;i++){let s=i%2?1:-1,x=-.97+i*.245,z=bz+s*.041;g.opacity(.21);c(i%3?night:amber);box(x,.266,z,.089,.031,.046);c(iron);box(x,.29,z,.049,.021,.041);lamp(x+.044*s,.282,z,cream,.012);lamp(x-.044*s,.282,z,red,.01);g.opacity(1)}
 // Patrolling dirigible, with ribs, car, stabilizers and running lights.
 g.opacity(.1);set(-1.011,1.821,.116,()=>{
 c('#627b9c',.53);orb(0,0,0,.396,.129,.135);c('#2b4362');orb(0,-.018,0,.405,.038,.143)
 for(let i=-2;i<3;i++){let x=i*.122;c(i===0?copper:iron);g.torus([x,0,0],[1,0,0],.134*Math.sqrt(1-(x/.4)**2),.006,16)}
 c(iron);g.extrude([[-.39,0],[-.443,.144],[-.345,.135],[-.234,.031],[-.267,-.056],[-.382,-.115]],.026);box(-.342,-.03,0,.11,.021,.308);box(.037,-.174,0,.223,.073,.104,.01);row(.037,-.152,.053,.181,.009,5,ice,.026);c(copper);box(.037,-.186,0,.23,.016,.109);lamp(.392,0,0,cream,.025);lamp(-.401,.143,0,red,.018)
 });g.opacity(1)
}
