import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema={rows:'vec4f[96]'},bounds=5,pointerEvents='none'
export const shader=`
struct VertexOutput {at:vec3f, normal:vec3f, cloth:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;c.flat=false;let i=u32(v.uv.x)*3u;let f=fract(v.uv.x);
 let a=mix(spiderBody_rows(k,i),spiderBody_rows(k,i+3u),f);
 let b=mix(spiderBody_rows(k,i+1u),spiderBody_rows(k,i+4u),f);
 let d=mix(spiderBody_rows(k,i+2u),spiderBody_rows(k,i+5u),f);
 let p=vec4f(v.at*4.,1.);let n=v.normal.xyz;
 c.at=toWorld(vec3f(dot(a,p),dot(b,p),dot(d,p)),k);c.normal=worldNormal(normalize(vec3f(dot(a.xyz,n),dot(b.xyz,n),dot(d.xyz,n))),k);c.cloth=vec4f(p.xyz,v.uv.y);return c;
}
fn fragment(c:VertexOutput)->Lit{
 let tag=c.cloth.w;var n=normalize(c.normal);let eye=normalize(camera.at-c.at);let rim=pow(1.-abs(dot(n,eye)),3.);
 if(tag>4.5){let r=reflect(-eye,n);let value=.6+.22*r.y+.11*sin(15.*r.x+4.*r.z);return Lit(vec3f(.8,.87,.99)*value,c.at,n,.16,.22,vec3f(.28,.32,.4)*value);}
 if(tag>1.5){var a=vec3f(.078,.088,.102);if(tag>2.5){a=vec3f(.009,.011,.019);}if(tag>3.5){a=vec3f(.54,.019,.024);}return Lit(a,c.at,n,.32,.43,a*.09);}
 let p=c.cloth.xyz;let q=vec2f(p.x+p.z*.57,p.y-p.z*.24)*vec2f(267.,410.);let detail=1.-smoothstep(.15,.72,length(fwidth(q)));let cell=fract(q+vec2f(.5*floor(q.y),0.))-.5;let h=1.-smoothstep(.27,.53,length(cell));
 let red=smoothstep(.47,.53,tag);let base=mix(vec3f(.009,.03,.075),vec3f(.39,.012,.019),red)*(1.+detail*(h-.5)*.41);n=normalize(n+vec3f(cell,0.)*detail*h*.29);
 return Lit(base,c.at,n,.65+.12*h*detail,.045,base*.075+vec3f(.025,.044,.073)*rim);
}`
const {sin,cos,PI,abs,min,max}=Math,T=2*PI
export function mesh(m){build(m,g=>{
 g.scale(.25,.25,.25);g.smooth(1.15)
 function grid(n,l,F){let last;for(let j=0;j<=l;j++){let row=[];for(let i=0;i<=n;i++){row.push(F(i/n,j/l));if(i*j)g.quad(last[i-1],last[i],row[i],row[i-1])}last=row}}
 // Hermite lofts through measured cross-sections: height, width, depth, sagittal offset, skin joint, x offset
 function loft(rows,x,N,material,ribs=0,step=.04,shape=null){let L=rows.length-1
 function point(a,t,e=0,col=null){let j=min(L-1,Math.floor(t)),u=t-j,r=rows[j],b=rows[j+1];function v(i){let A=r[i]||0,B=b[i]||0;return A+(B-A)*u*u*(3-2*u)+.5*u*(1-u)*((1-u)*(B-(rows[max(j-1,0)][i]||0))+u*(A-(rows[min(j+2,L)][i]||0)))}let y=v(0),h=v(1),d=v(2),s=sin(a),c=cos(a),k=shape?shape(y,s,c):0;return [x+v(5)+(h+e+k)*s,y,v(3)-(d+e+k)*c,r[4]+(b[4]-r[4])*u,col??material(y,s,c)]}
 grid(N,L*2,(u,t)=>point(T*u,t*L));if(ribs){let w=.00165
 for(let i=0;i<ribs;i++){let a=i*T/ribs;for(let j=0;j<L;j++){let p=point(a,j+.5);if(p[4]<.5||rows[j][1]<.016)continue;grid(3,2,(q,t)=>point(a+(q*2-1)*w/rows[j][1],j+t,.0005+.002*sin(PI*q),2))}}
 let dy=rows[L][0]-rows[0][0],M=Math.round(abs(dy)/step);function along(y){let j=0;while(j<L-1&&(rows[j+1][0]-y)*dy<0)j++;return max(0,min(L,j+(y-rows[j][0])/(rows[j+1][0]-rows[j][0])))}
 for(let i=1;i<M;i++)for(let j=0;j<ribs;j++){let y=rows[0][0]+dy*i/M,a=T/ribs;if(point((j+.5)*a,along(y))[4]<.5)continue;grid(5,3,(t,q)=>point((j+t)*a,along(y+.004*sin(PI*t)+(q*2-1)*w),.0006+.002*sin(PI*q),2))}
 }return point}
 let red=()=>1,blue=()=>0
 let body=loft([[.827,.044,.061,0,0],[.874,.133,.099,.014,0],[.94,.156,.11,.014,0],[1,.147,.103,.006,.12],[1.064,.146,.098,0,.36],[1.121,.152,.104,0,.61],[1.177,.165,.109,0,.85],[1.235,.183,.116,0,1],[1.27,.196,.12,0,1],[1.294,.205,.13,-.006,1],[1.345,.216,.133,-.006,1],[1.39,.22,.116,0,1],[1.427,.208,.093,0,1],[1.453,.155,.081,.005,1],[1.485,.086,.071,0,1.18],[1.526,.068,.067,-.01,1.53],[1.592,.067,.075,-.017,2]],0,64,(y,s,c)=>+(y>.984&& (y<1.05+.035*s*s||y>1.47||c>.62-.29*Math.max(0,(y-1.22)*5)+.22*Math.max(0,(1.22-y)*6))),24,.042,(y,s,c)=>c>0&&y>1.05&&y<1.4?.014*sin(PI*(y-1.05)/.35)*min(1,abs(s)*9)*max(0,c)*(.8+.45*cos((y-1.32)*98)):0)
 let face=loft([[1.548,.019,.031,-.091,2],[1.558,.043,.052,-.075,2],[1.578,.062,.075,-.052,2],[1.605,.075,.091,-.035,2],[1.636,.084,.103,-.029,2],[1.667,.088,.1,-.024,2],[1.701,.09,.102,-.021,2],[1.729,.085,.097,-.018,2],[1.755,.068,.08,-.017,2],[1.773,.041,.048,-.017,2],[1.78,.001,.001,-.017,2]],0,56,red,18,.027,(y,s,c)=>c>0?.012*Math.exp(-s*s*34-((y-1.642)/.022)**2):0)
 for(let S of [-1,1]){
 // swept triangular mirrored glass on a double bevel
 for(let [scale,z,col] of [[1,.004,3],[.94,.006,2],[.88,.008,3],[.77,.009,5]])grid(24,10,(t,u)=>{let x=(t-.5)*scale+.5,a=(.135+1.01*x)*S,h=(.03+1.48*Math.pow(sin(t*PI),.77))*scale;let p=face(a,4.87+x*.93+(u-.5)*h+.46*x*x,z+.004*sin(t*PI)*sin(u*PI),col);return p})
 // raised insignia conforming to the chest and scapulae
 for(let B of [0,1]){let f=B?1.42:1,C=B?4:3;function badge(x,y,e){return body(B*PI+S*x*f,9.8+y*f,e,C)}
 for(let [i,path] of [[[0,.16],[.14,.56],[.13,1.3],[.066,1.81]],[[.02,.11],[.24,.44],[.28,1.11],[.24,1.6]],[[0,0],[.28,-.18],[.32,-.85],[.27,-1.62]],[[0,0],[.17,-.35],[.18,-1.08],[.12,-2]]].entries())for(let j=0;j<3;j++){let [a,b]=path[j],[c,d]=path[j+1];grid(6,4,(t,q)=>{let w=(2*q-1)*(.023-.0057*(j+t));return badge(a+(c-a)*t+w*(d-b)*2,b+(d-b)*t-w*(c-a)*55,.001+.004*sin(q*PI))})}
 grid(10,16,(u,v)=>badge(.076*u*Math.sqrt(sin(v*PI))*(.74+.26*cos(v*PI*3)),-.67+1.25*v,.002+.006*(1-u*u)*sin(PI*v))) }
 let l=S===1?3:6,x=.088*S
 loft([[.978,.035,.045,0,l],[.936,.077,.099,.008,l],[.879,.087,.108,.006,l],[.795,.085,.107,-.009,l],[.693,.079,.095,-.012,l],[.598,.069,.078,-.01,l],[.537,.058,.063,-.004,l+.15],[.507,.052,.061,-.006,l+.5],[.474,.05,.052,0,l+.87],[.41,.056,.066,.018,l+1],[.354,.061,.069,.023,l+1],[.31,.056,.062,.021,l+1],[.254,.047,.055,.017,l+1],[.16,.033,.042,.006,l+1],[.097,.035,.046,0,l+1.44],[.053,.04,.049,0,l+2]],x,32,(y,s,c)=>+(y<.344+.032*c),10,.037)
 loft([[.007,.044,.122,-.065,l+2],[.018,.051,.133,-.071,l+2],[.042,.052,.131,-.071,l+2],[.062,.048,.111,-.051,l+2],[.082,.041,.076,-.021,l+2],[.112,.033,.045,0,l+2]],x,28,y=>+(y>.02),12,.033)
 let a=S===1?9:12
 loft([[1.469,.01,.022,0,a,0],[1.45,.047,.057,0,a,-.004*S],[1.41,.069,.084,0,a],[1.348,.07,.081,0,a],[1.299,.058,.068,.004,a],[1.236,.059,.071,0,a],[1.174,.051,.061,0,a],[1.115,.042,.044,0,a+.5],[1.071,.046,.055,0,a+1],[1.024,.049,.058,-.006,a+1],[.983,.045,.051,-.005,a+1],[.91,.034,.04,0,a+1],[.848,.027,.034,0,a+1.5],[.80,.026,.045,0,a+2],[.766,.021,.042,0,a+2],[.752,.012,.032,0,a+2]],.204*S,32,(y,s,c)=>+(y>1.36||y<.992+.029*c||s*S>.12),10,.036)
 for(let i=0;i<5;i++){let b=(S===1?15:20)+i,y=i===4?.81:.774,r=i===4?.014:.011,d=i===4?.066:.096-.012*abs(i-1);loft([[y,r,r,(i-1.5)*.021,b],[y-d*.4,r,r,(i-1.5)*.021,b],[y-d*.82,r*.88,r*.86,(i-1.5)*.021,b],[y-d,.004,.003,(i-1.5)*.021,b]],S*(i===4?.19:.204),10,red,0,.03,null)}
 }
 })}
