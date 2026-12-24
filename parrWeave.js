export const local=true,bounds=4,pointerEvents='none',schema={slot:'u8',anchor:'thing',kind:'u8',a:'thing',b:'thing',c:'thing',bend:'f32'}
export const attributes={normB:'float32x3',mixB:'float32x4',offB:'float32x3',endB:'float32x3'}
export const shader=`struct VertexOutput{at:vec3f,N:vec3f,style:vec2f,pt:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let a=parrWeave_a(k);let b=parrWeave_b(k);let d=parrWeave_c(k);let w=v.mixB;let n=v.normB;
 var p=v.at;let curl=parrWeave_bend(k)*w.w; p.x-=curl*.047;p.y+=abs(curl)*.11;
 let suit=parrWeave_slot(k);let cut=parrWeave_kind(k);
 if(suit==12.&&cut==0.){p.x*=1.+.066*smoothstep(.55,.72,p.y);}if(suit==13.&&cut>=1.&&cut<=2.&&p.y> -.43&&p.y< -.357){p.x*=1.17;p.z*=1.17;}if(suit>1.&&suit<12.){if(cut==0.){let wide=select(select(1.04,1.17,suit==4.||suit==5.||suit==11.),.92,suit<=3.||suit==8.);p.x*=mix(wide,1.,smoothstep(.14,.46,p.y));}
 if(cut>=3.&&cut<=4.&&suit>=3.&&suit!=8.&&p.y> -.86){p.x*=1.+.42*smoothstep(.3,.85,-p.y);p.z*=1.+.39*smoothstep(.3,.85,-p.y);}
 if((cut==1.||cut==2.)&&suit>=3.&&suit!=8.){let cuff=select(-.63,-.23,suit>=5.&&suit<=7.||suit==10.);let f=1.+.09*smoothstep(cuff-.013,cuff+.01,p.y);p.x*=f;p.z*=f;}}
 var c:VertexOutput;c.pt=p;c.style=vec2f(w.z,w.w);
 c.at=mix(mix(toWorld(p,a),toWorld(p-v.offB,b),w.x),toWorld(p-v.endB,d),w.y);
 c.N=mix(mix(rotate(n,a),rotate(n,b),w.x),rotate(n,d),w.y);let part=parrWeave_kind(k);if(part>0. && part<5.){
 let arm=part<3.;let side=select(-1.,1.,part==1.||part==3.);let joint=parrWeave_anchor(k);
 let pin=select(vec3f(side*.122,0.,0.),vec3f(side*.394,.574,0.),arm);
 let hold=select(.69*smoothstep(-.128,.05,p.y),smoothstep(-.09,.16,p.y)*(.25+.75*(1.-smoothstep(-.13,.11,side*p.x))),arm);
 c.at=mix(c.at,toWorld(p+pin,joint),hold);c.N=mix(c.N,rotate(n,joint),hold);}
 return c;}
fn fragment(c:VertexOutput)->Lit{
 let n=normalize(c.N);let rim=pow(1.-abs(dot(n,normalize(camera.at-c.at))),3.);let m=c.style.x;
 var col=vec3f(.545,.009,.009);var r=.67;var emit=col*.044;
 if(m<.5){col=vec3f(.0045,.0045,.007);r=.51;emit=vec3f(.003,.004,.007)+rim*vec3f(.022,.027,.04);}
 else if(m>1.5){col=vec3f(.807,.175,.012);emit=col*.11;}
 else{col*=1.+.034*sin(c.pt.y*1500.)*sin((c.pt.x+c.pt.z)*1350.);}
 let slot=parrWeave_slot(c.thing);let part=parrWeave_kind(c.thing);let p=c.pt;let y=p.y;let x=abs(p.x);let chest=part==0.;let sleeve=part==1.||part==2.;let leg=part==3.||part==4.;let black=vec3f(.005,.006,.01);let skin=vec3f(.85,.428,.212);let white=vec3f(.91,.91,.86);let blue=vec3f(.06,.45,.83);
 if(slot>1.&&slot!=14.){
 let knit=sin(1250.*y)*sin(1300.*p.x);let ash=fract(sin(dot(floor(p*186.),vec3f(17.,31.,61.)))*713.);
 col=black;r=.65;
 if(slot==2.){if((chest&&(m<.5&&y<.1||m>.5&&m<1.5&&y<.59+.16*x))||(sleeve&&m<.5)||(leg&&m<.5&&y< -.3)||part>4.){col=blue;}}
 else if(leg||chest&&y<.118&&slot!=11.){
 col=vec3f(.023,.025,.03);if(slot==3.){col=black;}if(slot==10.){col=vec3f(.33,.26,.19);}if(slot==6.){col=vec3f(.077,.078,.059);}if(slot==11.){col=vec3f(.64,.52,.36);}
 if(slot==8.&&leg&&y< -.32){col=select(skin,white,y< -.68);}
 if(chest&&m>1.5){col=black;}
 if(leg&&y< -.84){col=black;r=.35;if(slot==6.||slot>=10.){col=vec3f(.067,.026,.015);}if(slot==8.||slot==9.){col=select(vec3f(.04,.07,.106),white,y< -.948||abs(p.z+.075)<.024);}}
 }else if(part>4.||sleeve&&(y< -.63||slot==13.&&y< -.43||slot==8.||(slot==5.||slot==6.||slot==7.||slot==10.)&&y< -.23)){col=skin;if(part==6.&&(slot==4.||slot==11.)&&abs(p.z-.018)<.018&&abs(y+.122)<.007){col=vec3f(.99,.56,.045);r=.23;}}
 else if(slot==4.){col+=vec3f(.29)*smoothstep(.37,.73,select(y+.61,y,chest))*pow(ash,3.);}
 else if(slot==5.){col=white;}
 else if(slot==6.){col=vec3f(.154,.238,.431);}
 else if(slot==7.){col=vec3f(.48,.012,.018);}
 else if(slot==8.){col=select(vec3f(.37,.39,.41)*(.92+ash*.16),skin,x>.26+.14*(.7-y)||y>.55+4.8*x*x);}
 else if(slot==9.){col=vec3f(.47,.48,.054);if(y< -.554||chest&&y<.17){col*=.62+.12*sin(p.x*507.);}}
 else if(slot==10.){col=vec3f(.89,.786,.622);}
 else if(slot==11.){let a=abs(fract(vec2f(p.x+p.z*.53,y)*6.)-.5);col=mix(vec3f(.25,.012,.03),vec3f(.014,.078,.05),select(0.,.87,a.x<.21||a.y<.21));if(max(a.x,a.y)>.4){col*=.25;}if(min(a.x,a.y)<.016){col+=vec3f(.38,.29,.19);}}
 if(chest&&p.z<0.){
 if(slot==3.&&y>.34&&x<(y-.34)*.29){col=white*(.95+.05*sin(p.x*411.));}
 if(slot==11.&&y>.38&&x<(y-.38)*.31){col=vec3f(.78,.67,.51);}
 if(slot==9.&&y>.52&&x<(y-.52)*.45){col=white;}
 if(slot==4.&&y>.59&&x<(y-.59)*.69){col=white;}
 if(slot==5.||slot==10.){if(abs(p.x+.17)<.069&&y>.41&&y<.566){col*=select(.91,.65,y>.556);}}
 }
 col*=1.+knit*.037;emit=col*.065;
 }
 if(slot==12.){
 let V=normalize(camera.at-c.at);let edge=abs(dot(V,n));let dry=sin(127.*p.x+27.*sin(14.*p.y))*sin(213.*p.z+43.*p.y);let brush=.955+.045*dry;
 let sun=dot(n,normalize(vec3f(-.45,.76,-.36)));var ink=select(vec3f(.012,.027,.044),vec3f(.093,.493,.8),m>.5);
 if(chest&&m>1.5){ink=vec3f(.98,.773,.112);}
 if(chest&&p.z<0.&&y>.15&&y<.375&&(x<.003||x<.067&&abs(sin(49.*y))<.105)){ink*=.44;}
 ink*=brush*select(.66,select(.87,1.07,sun>.46),sun> -.13);
 if(edge<.21&&n.y>.29&&dry> -.28){ink=vec3f(.98,.91,.7);}else if(edge<.105){ink*=.23;}
 return Lit(ink*.09,c.at,n,1.,0.,ink*.79);}
 if(slot==13.&&((sleeve&&y> -.43)||chest&&y>.07)){col=vec3f(.182,.149,.135)*(.96+.04*sin(102.*y+sin(19.*p.x)*4.));if(sleeve&&y< -.355){col*=1.56;}if(chest&&p.z<0.&&(x<.007||abs(p.x+.161)<.069&&y>.398&&y<.546)){col*=.68;}emit=col*.046;}
 return Lit(col,c.at,n,r,0.,emit);}`
const {sin,cos,PI,hypot,exp,abs,max,min}=Math
function blend(t){t=min(1,max(0,t));return t*t*(3-2*t)}
export function mesh(m,l,t){let k=t.parrWeave.kind,s=k%2?1:-1,zero=[0,0,0],B=zero,C=zero
function loft(rows,shape,n=36){let rings=rows.map(([y,w,d,z=0,x=0],i)=>Array.from({length:n},(_,j)=>{let a=j*2*PI/n;return shape([x+w*sin(a),y,z-d*cos(a)],a,i)}));let sub=(a,b)=>a.map((x,i)=>x-b[i]);function put(i,j,mat){j=(j+n)%n;let [p,u=0,v=0,f=0]=rings[i][j],a=sub(rings[i][(j+1)%n][0],rings[i][(j+n-1)%n][0]),b=sub(rings[min(i+1,rows.length-1)][j][0],rings[max(i-1,0)][j][0]),N=a.map((_,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]);m.vertex(...p,...N.map(q=>q/(hypot(...N)||1)),u,v,mat,f,...B,...C)}for(let i=1;i<rows.length;i++)for(let j=0;j<n;j++)for(let [h,q] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])put(i-1+h,j+q,rows[i][5]??1)}
if(!k){loft([[-.145,.01,.014,0,0,0],[-.12,.14,.105,0,0,0],[-.067,.211,.158,0,0,0],[.012,.238,.18,0,0,0],[.069,.228,.178,0,0,0],[.075,.229,.18,0,0,2],[.115,.237,.188,0,0,2],[.12,.236,.187,0,0,2],[.18,.258,.201],[.25,.3,.222],[.32,.341,.239],[.4,.367,.253],[.45,.382,.265],[.49,.397,.28],[.54,.415,.29],[.59,.437,.285],[.64,.447,.26],[.684,.417,.215],[.715,.353,.181],[.73,.246,.155],[.755,.177,.142],[.769,.16,.14,0,0,0],[.786,.135,.124,0,0,0],[.79,.01,.01,0,0,0]],([x,y,z],a)=>[[x,y-.024*cos(a)*exp(-(((y-.1)/.1)**2)),z-.023*max(0,cos(a))*exp(-(((y-.534)/.087)**2))*sin(x*10)**2],blend((y-.01)/.29)],60)}
if(k===1||k===2){B=[0,-.344,0];C=[0,-.665,0];loft([[.143,.012,.022,0,-s*.059],[.135,.072,.087,0,-s*.045],[.115,.117,.134,0,-s*.033],[.082,.143,.159,0,-s*.019],[.032,.154,.171],[0,.156,.169],[-.057,.15,.16],[-.119,.139,.145],[-.18,.135,.149,-.015],[-.222,.132,.144,-.014],[-.272,.119,.126],[-.298,.108,.113],[-.302,.11,.115,0,0,0],[-.345,.113,.116,0,0,0],[-.396,.119,.121,0,0,0],[-.438,.119,.117,0,0,0],[-.5,.107,.107,0,0,0],[-.6,.076,.078,0,0,0],[-.654,.06,.065,0,0,0],[-.69,.054,.061,0,0,0]],([x,y,z])=>[[x,y,z],blend((-y-.234)/.218),blend((-y-.603)/.096)])}
if(k===3||k===4){B=[0,-.45,0];C=[0,-.89,0];loft([[.061,.078,.09,0,0,0],[.012,.124,.14,0,0,0],[-.044,.137,.156,0,0,0],[-.069,.14,.16,0,0,0],[-.085,.14,.161,-.009],[-.148,.14,.16,-.01],[-.208,.135,.151,-.016],[-.271,.121,.139,-.015],[-.332,.099,.117,-.01],[-.39,.08,.091],[-.449,.078,.085],[-.48,.073,.081],[-.49,.077,.083,0,0,0],[-.536,.086,.092,.007,0,0],[-.586,.088,.099,.016,0,0],[-.65,.078,.089,.018,0,0],[-.766,.055,.062,.006,0,0],[-.836,.05,.059,0,0,0],[-.88,.059,.078,-.014,0,0],[-.912,.069,.127,-.058,0,0],[-.937,.071,.155,-.082,0,0],[-.968,.069,.16,-.087,0,0],[-.98,.062,.145,-.083,0,0],[-.98,.002,.002,0,0,0]],([x,y,z],a)=>[[x*(y<-.9?1-.21*cos(a):1),y+.052*s*sin(a)*exp(-(((y+.075)/.085)**2))+.025*cos(a)*exp(-(((y+.49)/.061)**2)),z],blend((-y-.346)/.208),blend((-y-.812)/.099)])}
if(k>=5){let hand=(rows,f)=>loft(rows.map(r=>[...r,0]),([x,y,z])=>[[x,y,z],0,0,f?blend((-y-.085)/.124)*s:0],20);hand([[.024,.049,.061,0,0],[-.04,.054,.077,0,0],[-.093,.049,.079,0,0],[-.124,.028,.062,0,0]],false);for(let i=0;i<4;i++){let z=(i-1.5)*.037,d=[.197,.211,.204,.184][i];hand([[-.086,.028,.019,z,0],[-.127,.025,.019,z,-s*.004],[-.159,.022,.017,z,-s*.011],[-d+.008,.018,.016,z,-s*.026],[-d,.008,.008,z,-s*.035]],true)}hand([[-.018,.022,.026,-.039,-s*.021],[-.055,.03,.029,-.071,-s*.048],[-.107,.023,.023,-.082,-s*.071],[-.123,.007,.01,-.082,-s*.071]],false)}
}
