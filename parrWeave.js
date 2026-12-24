export const local=true,bounds=4,pointerEvents='none',schema={anchor:'thing',kind:'u8',a:'thing',b:'thing',c:'thing',bend:'f32'}
export const attributes={normB:'float32x3',mixB:'float32x4',offB:'float32x3',endB:'float32x3'}
export const shader=`struct VertexOutput{at:vec3f,N:vec3f,style:vec2f,pt:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let a=parrWeave_a(k);let b=parrWeave_b(k);let d=parrWeave_c(k);let w=v.mixB;let n=v.normB;
 var p=v.at;let curl=parrWeave_bend(k)*w.w; p.x-=curl*.047;p.y+=abs(curl)*.11;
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
