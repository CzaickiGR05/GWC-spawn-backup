import {cosmic,night,veil} from './cosmicThread'
import {inkIndex} from './finishMap'
import {cheer,handsUp} from './airtime'
import {recut,loom} from "./fiveParker"
import {oneSave,flatSuit} from './oneSave'
import {defense,alloy} from './incursion'
import {swingLeg,looseLeg,arcArm} from "./swingLeg"
import {tailor65} from './maryJanes'
import {ghost} from './ghost'
import {reachBar} from './scooterPose'
import {ink8} from './eighth'
import {ink7} from './seventh'
import {ink6} from './sixth'
import {fifthFinish} from './fifth'
export {textures} from './campus'
import {sculpt} from './queens'
import {sewing,finish} from './parkerCut'
import {equipped} from './outfits'
import {spider,finishes} from './spiderProfile'
import {build} from 'lib/mesh'
import {threads} from './aerial'
export {attributes} from 'lib/mesh'
export const local=true,schema={gwenFlow:"range",poses1967:"range",ink:"u8",cut:"u8",rows:'vec4f[96]'},bounds=5,pointerEvents='none'
export const shader=`
struct VertexOutput {at:vec3f, normal:vec3f, cloth:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;c.flat=false;var i=u32(v.uv.x)*3u;var f=fract(v.uv.x);var j=i+3u;
 if(v.uv.x>=29.&&spiderBody_cut(k)!=98.){let arm=select(9u,12u,v.at.x<0.);let hose=v.uv.x>=31.;i=select(3u,0u,hose);j=3u*(arm+select(0u,1u,hose));f=clamp(select((abs(v.at.x)*4.-.149)/.075,(.11-v.at.z*4.)/.11,hose),0.,1.);}
 if(spiderBody_cut(k)==36.&&v.uv.x>=25.&&v.at.y*4.>1.){i=0u;j=3u;f=smoothstep(1.,1.24,v.at.y*4.);}
 let a=mix(spiderBody_rows(k,i),spiderBody_rows(k,j),f);
 let b=mix(spiderBody_rows(k,i+1u),spiderBody_rows(k,j+1u),f);
 let d=mix(spiderBody_rows(k,i+2u),spiderBody_rows(k,j+2u),f);
 let p=vec4f(v.at*4.,1.);let n=v.normal.xyz;
 c.at=toWorld(vec3f(dot(a,p),dot(b,p),dot(d,p)),k);c.normal=worldNormal(normalize(vec3f(dot(a.xyz,n),dot(b.xyz,n),dot(d.xyz,n))),k);c.cloth=vec4f(p.xyz,v.uv.y);return c;
}
${finish}
${fifthFinish}
${ink6}
${ink7}
${ink8}
fn keep(c:VertexOutput)->bool{
 if(spiderBody_cut(c.thing)==98.&&round(c.cloth.w)==6.){let d=distance(camera.at,c.at);let u=length(c.pixel.xy/camera.resolution-.5);return fract(dot(floor(c.pixel.xy),vec2f(.75488,.56984)))<smoothstep(.28,.97,d)*smoothstep(.013,.056,u+smoothstep(1.8,2.6,d));}
 if(round(c.cloth.w)==30.){let r=fract(vec2f(c.cloth.x*10.,c.cloth.y*9.+.23*cos(31.*c.cloth.x)));return min(r.x,r.y)<.052||fract(dot(floor(c.pixel.xy),vec2f(.5,.5)))<.25;}if(c.cloth.w<30.5){return true;}
 let q=fract(c.cloth.xy*65.);return min(q.x,q.y)<.14||fract(dot(floor(c.pixel.xy),vec2f(.5,.5)))<.25;
}
fn fragment(c:VertexOutput)->Lit{
 let tag=select(c.cloth.w,round(c.cloth.w),select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.)>=31.);var n=normalize(c.normal);let eye=normalize(camera.at-c.at);let rim=pow(1.-abs(dot(n,eye)),3.);
 if(spiderBody_cut(c.thing)==99.){let p=c.cloth.xyz;let f=round(tag);var col=select(vec3f(.013,.012,.024),vec3f(.76,.009,.025),f==1.&&p.y>.87||f==1.&&p.y<.41);if(f==5.||f==9.){col=vec3f(1.);}if(f==2.){col=vec3f(.039,.012,.018);}return Lit(col*select(.52,1.,n.y>-.2),c.at,n,.54,0.,.09*col);}
 let style=spiderBody_ink(c.thing);
 ${night}
 ${loom}
 ${flatSuit}
 ${alloy}
 if(select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.)>=101.){
 var col=vec3f(.009,.006,.021);let p=c.cloth.xyz;let l=dot(faceForward(n,-eye,n),normalize(vec3f(-.7,.8,-.3)));let edge=abs(dot(n,eye));
 if(tag==1.&&p.y>1.52&&p.z<-.06){col=vec3f(.68,.72,.89);}else if(tag==1.||tag==5.){col=vec3f(.94,.96,1.);}
 if(tag==4.){col=vec3f(.005,.54,.55);}
 if(tag==2.||tag==3.){let a=select(p.x+p.z*.67,atan2(p.x,p.z+.001)*.14,tag==3.);let u=a*22.+3.*p.y;let q=fract(vec2f(u,p.y*22.+.2*sin(fract(u)*3.14)));col=mix(vec3f(.94,.004,.17),vec3f(.04,.96,1.),1.-smoothstep(.022,.063,min(q.x,q.y)));}
 let code=select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.);
 if(code==105.&&tag==3.){col=vec3f(.033,.001,.022);}
 if(tag==6.){col=vec3f(.84,.45,.326);}if(tag==7.){col=vec3f(.89,.003,.14);}
 if(tag==8.||tag==12.||tag==16.){col=select(vec3f(.98,.69,.31),vec3f(.69,.38,.14),tag==12.);if(code==102.){col=mix(vec3f(.96,.123,.25),col,smoothstep(1.46,1.57,p.y));}}
 if(tag==9.){col=vec3f(.015,.21,.36);}if(tag==10.){col=vec3f(.15,.056,.022);}if(tag==11.){col=vec3f(.53,.084,.078);}
 if(tag==13.){let q=fract(p.xy*23.);col=vec3f(.026,.034,.068)+vec3f(.11,.12,.14)*step(min(q.x,q.y),.13);}
 if(tag==14.){col=vec3f(.24,.039,.36);}if(tag==15.||tag==17.){col=vec3f(.017,.27,.105)*select(1.,1.43,tag==17.);}if(tag==18.){col=vec3f(.56,.76,.96);}if(tag==19.&&fract(p.y*35.)<.27){col=vec3f(.92);}if(tag==20.){col=vec3f(.065,.034,.044);}
 if(code>=107.){return Lit(col,c.at,n,.68,0.,col*.14);}
 if(code>=104.&&edge<.13){col*=.09;}if((code==104.||code==105.)&&tag==0.){col+=vec3f(.11,.076,.23)*pow(max(0.,dot(reflect(-eye,n),normalize(vec3f(-.6,.8,.3)))),12.);}
 let dots=length(fract((c.pixel.xy+vec2f(c.pixel.y,-c.pixel.x)*.4)/4.)-.5);if(tag!=5.){col*=mix(vec3f(.48,.49,.72),vec3f(1.),smoothstep(-.24,-.15,l))*(1.-.16*step(dots,.24)*step(l,.32));if(edge<.21){col+=select(vec3f(.45,.01,.23),vec3f(.0,.32,.37),n.x>0.)*(1.-edge*4.7);} }
 return Lit(vec3f(0.),c.at,eye,1.,0.,col);}
 if(select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.)>=71.){return eighth(c,n,eye,tag,select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.));}
 if(select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.)>=61.){return seventh(c,n,eye,tag,select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.),style);}
 if(select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.)>=51.){return sixth(c,n,eye,tag,select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.),style);}
 if(select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.)>=41.){return fifth(c,n,eye,tag,select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.),style);}
 if(style>0.){let p=c.cloth.xyz;
 var col=vec3f(.003,.003,.007);let cut=select(spiderBody_cut(c.thing),0.,spiderBody_cut(c.thing)==99.);
 switch i32(round(tag)){
 case 4,10:{col=vec3f(.88,.021,.034);}
 case 5,9:{col=select(vec3f(.98,.985,1.),vec3f(1.,.92,.72),style==4.);}
 case 6:{col=vec3f(.009,.012,.024);}
 case 7:{col=vec3f(.83,.41,.235);}
 case 8:{col=vec3f(.089,.031,.018);}
 case 11:{col=select(vec3f(.026,.116,.71),vec3f(.01,.43,.85),style==2.);}
 case 12:{col=vec3f(.004,.19,.24);}
 case 13:{col=vec3f(.52,.86,1.);}
 case 15:{col=vec3f(.009,.015,.104);}
 case 16,17:{col=vec3f(.98,.57,.034);}
 case 18:{col=vec3f(.2,.072,.028);}
 case 19:{col=select(vec3f(.35,.42,.44),vec3f(.12,.16,.23),cut==25.);}
 case 20:{col=vec3f(.225,.008,.02);}
 case 27:{col=vec3f(.54,.009,.028);}
 case 14:{col=vec3f(.96,.449,.604);}case 21:{col=vec3f(.091,.062,.057)*select(1.,2.,fract(p.x*84.+p.z*34.)<.09);}case 30:{let r=fract(vec2f(p.x*10.,p.y*9.+.23*cos(31.*p.x)));col=select(vec3f(1.,.95,.59),vec3f(.014,.44,.83),min(r.x,r.y)<.052);}
 case 31:{let q=fract(p.xy*65.);col=select(vec3f(.49,.78,.94),vec3f(.09,.2,.38),min(q.x,q.y)<.13);}
 default:{} }
 let l=dot(faceForward(n,-eye,n),normalize(vec3f(-.82,.6,.27)));let edge=abs(dot(n,eye));var width=.24;
 if(style==1.){width=.139;let brush=sin(411.*p.y+sin(p.x*125.)+21.*p.z)*.04;col*=.43+.34*smoothstep(-.19,-.05,l)+.31*smoothstep(.48,.63,l)+brush;}
 if(style==2.){col*=select(vec3f(.39,.44,.6),vec3f(1.),l>-.03);if(tag==11.&&edge<.36&&sin(65.*p.y+27.*p.x)> .63){col*=.08;}}
 if(style==3.){width=.31;col*=select(.79,1.,l>-.48);}
 if(style==4.){width=.158;col*=select(.52,1.,l>0.);if(l>.945){col+=.11;}}
 if(cut==31.&&tag==10.){col=vec3f(.014,.016,.022)*select(.32,1.,l>0.);}
 if(style==5.){width=.137;if(tag!=30.){col*=select(.04,1.,l>-.21);if(edge<.37&&n.x<0.){col+=vec3f(.0,.32,.61);}}}
 if(style==6.){width=.153;col*=select(.009,1.,l>.01);if(tag==19.){col=vec3f(.81,.84,.92)*smoothstep(.05,.42,l)*(.59+.54*abs(n.x));}}
 if(style==7.){width=.113;let q=c.pixel.xy;let dots=length(fract(vec2f(q.x+.42*q.y,q.y-.42*q.x)/4.6)-.5);let hatch=step(.86,fract((q.x-q.y)*.153));col*=select(vec3f(.33,.32,.55),vec3f(1.),l>-.12);col*=1.-.44*(1.-smoothstep(.12,.37,dots))*(1.-smoothstep(.15,.65,abs(l)));if(l<-.25){col*=1.-.33*hatch;}if(edge<.36){col+=select(vec3f(.31,.01,.097),vec3f(.01,.23,.48),n.x>0.)*.73;}if(cut==36.&&tag==18.){col=vec3f(.74,.255,.39);}if(cut==37.&&tag==12.){col=vec3f(.01,.54,.74);}}
 if(tag==5.||cut==25.&&tag==9.){col=select(vec3f(1.),vec3f(1.,.94,.76),style==4.);}
 if(edge<width&&tag!=31.&&!(cut>=31.&&tag==5.)){col=vec3f(.002,.002,.005);}
 return Lit(vec3f(0.),c.at,eye,1.,0.,col);
 }
 if(tag>5.5){return parkerFabric(c,n,tag);}
 if(tag>4.5){let r=reflect(-eye,n);let value=.6+.22*r.y+.11*sin(15.*r.x+4.*r.z);return Lit(vec3f(.8,.87,.99)*value,c.at,n,.16,.22,vec3f(.28,.32,.4)*value);}
 if(tag>1.5){var a=vec3f(.078,.088,.102);if(tag>2.5){a=vec3f(.009,.011,.019);}if(tag>3.5){a=vec3f(.54,.019,.024);}return Lit(a,c.at,n,.32,.43,a*.09);}
 let p=c.cloth.xyz;let q=vec2f(p.x+p.z*.57,p.y-p.z*.24)*vec2f(267.,410.);let detail=1.-smoothstep(.15,.72,length(fwidth(q)));let cell=fract(q+vec2f(.5*floor(q.y),0.))-.5;let h=1.-smoothstep(.27,.53,length(cell));
 let red=smoothstep(.47,.53,tag);let base=mix(vec3f(.009,.03,.075),vec3f(.39,.012,.019),red)*(1.+detail*(h-.5)*.41);n=normalize(n+vec3f(cell,0.)*detail*h*.29);
 return Lit(base,c.at,n,.65+.12*h*detail,.045,base*.075+vec3f(.025,.044,.073)*rim);
}`
const {sin,cos,PI,abs,min,max}=Math,T=2*PI
export function mesh(m,lod,thing){let K=thing.spiderBody.cut===99?0:thing.spiderBody.cut;build(m,g=>{
 g.scale(.25,.25,.25);g.smooth(1.15)
 function grid(n,l,F){let last;for(let j=0;j<=l;j++){let row=[];for(let i=0;i<=n;i++){row.push(F(i/n,j/l));if(i*j){let A=last[i-1],B=last[i],C=row[i],D=row[i-1];if(K&&(A[4]!==B[4]||A[4]!==C[4]||A[4]!==D[4])){let t=F((i-.5)/n,(j-.5)/l)[4];g.quad(...[A,B,C,D].map(p=>[p[0],p[1],p[2],p[3],t]))}else g.quad(A,B,C,D)}}last=row}}
 let kit=K===98?cosmic(grid):K>=91&&K<=95?recut(K,grid):K===97?oneSave(grid):K===96?defense(grid):K&&K<101?sewing(K,grid):null
 // Hermite lofts through measured cross-sections: height, width, depth, sagittal offset, skin joint, x offset
 function loft(rows,x,N,material,ribs=0,step=.04,shape=null){let L=rows.length-1;kit?.shapeRows?.(rows,x);if(K>=101){ribs=0;let j=rows[0][4];if(j===0){N=112;rows=rows.map(([y,w,d,z,b])=>[y,w*(y<1?1:y<1.23?.69:.82),d*.78,z,b]);material=(y,s,c)=>y>1.27+.17*Math.abs(s)?1:Math.abs(s)>.88&&y>1.04?2:0}else if(j===2)material=()=>1;else if(j<9){rows=rows.map(([y,w,d,z,b])=>[y,w*.86,d*.85,z,b]);material=(y,s,c)=>y<.026||y<.056&&c>.7?1:y<.126?4:0}else if(j<15){rows=rows.map(([y,w,d,z,b])=>[y,w*.74,d*.74,z,b,-.023*Math.sign(x)]);material=y=>y<1.039?2:1}else x-=.023*Math.sign(x)
 if(K===105)material=y=>j<9&&j>2&&y<.06?7:j>=9&&y<.82?5:0
 if(K===102&&j===2)material=()=>6
 if(K===102&&j>=9&&j<15)material=y=>y>.88&&y<.92?0:y<1.039?2:1
 if(K===103||K>=106){material=(y,s,c)=>j===2?6:j===0?y>1.49?6:K===103&&c>.55&&y>1.295+.22*abs(s)?abs(s)<.071?0:18:K===107&&y>1?19:K===108&&y>1.365+.14*s*s?6:0:j<9?K===103&&y>.48?6:K===106&&y>.48?20:0:y<(K===108?1.107:.85)?6:K===107?1:K===106?15:0}
 }else if(K){[material,ribs]=kit.pattern(rows,material,ribs,x);if(K===96)N*=2}
 function point(a,t,e=0,col=null){let j=min(L-1,Math.floor(t)),u=t-j,r=rows[j],b=rows[j+1];function v(i){let A=r[i]||0,B=b[i]||0;return A+(B-A)*u*u*(3-2*u)+.5*u*(1-u)*((1-u)*(B-(rows[max(j-1,0)][i]||0))+u*(A-(rows[min(j+2,L)][i]||0)))}let y=v(0),h=v(1),d=v(2),s=sin(a),c=cos(a),k=K===97&&rows[0][4]===0?0:shape?shape(y,s,c):0;return [x+v(5)+(h+e+k)*s,y,v(3)-(d+e+k)*c,r[4]+(b[4]-r[4])*u,col===2&&K?(K===2?21:K===3?2:6):col??material(y,s,c)]}
 if(K===70&&rows[0][4]!==2&&N>=28){for(let j=0;j<L*4;j++){let a=j*2.399,t=(j+.5)/4,[x,y,z,b]=point(a,t,.005);grid(7,4,(u,v)=>[x+.006*cos(T*u)*sin(PI*v),y+.009*cos(PI*v),z+.006*sin(T*u)*sin(PI*v),b,24]);for(let d of [-1,1])for(let i of [-1,0,1])grid(2,1,(u,v)=>[x+.016*u*d*cos(a)+.007*sin(PI*u)*sin(a),y+i*(.003+.007*u)+.002*v,z+.016*u*d*sin(a)-.007*sin(PI*u)*cos(a),b,22])}}
 grid(N,L*(K===96?4:2),(u,t)=>point(T*u,t*L,K===70&&rows[0][4]!==2?.006*sin(135*u+773*t):0));if(ribs){let w=K>=91&&K<=95?(K===94?.0016:.00205):K===96?.00137:K>=75||K===63||K===64?.00103:K>=31?(K===33?.0022:.00117):K===27?.003:K===21?.0021:K>=22&&K!==28?.00184:K===17?.0035:K===16||K===18?.0021:K>=11?.0012:.00165,web=K===31||K===33?19:K===27?19:K===21?2:K===13?17:K===18?2:K>=11?22:2
 for(let i=0;i<ribs;i++){let a=i*T/ribs;for(let j=0;j<L;j++){let p=point(a,j+.5);if(K===3&&p[4]===7||K>=11&&p[4]!==10&&K!==13||p[4]<.5||rows[j][1]<.016)continue;grid(3,2,(q,t)=>point(a+(q*2-1)*w/rows[j][1],j+t,.0005+(K>=91&&K<=96?.00175:K>=75||K===63||K===64?0:K>=11?w*1.12:.002)*sin(PI*q),web))}}
 if(K===77)step*=1.32;if(K===50)step*=.57;let dy=rows[L][0]-rows[0][0],M=Math.round(abs(dy)/step);function along(y){let j=0;while(j<L-1&&(rows[j+1][0]-y)*dy<0)j++;return max(0,min(L,j+(y-rows[j][0])/(rows[j+1][0]-rows[j][0])))}
 for(let i=1;i<M;i++)for(let j=0;j<ribs;j++){let y=rows[0][0]+dy*i/M,a=T/ribs;if(K>=11&&K!==13&&point((j+.5)*a,along(y))[4]!==10||K===3&&point((j+.5)*a,along(y))[4]===7||point((j+.5)*a,along(y))[4]<.5)continue;grid(5,3,(t,q)=>point((j+t)*a,along(y+.004*sin(PI*t)+(q*2-1)*w),.0006+(K>=91&&K<=96?.00175:K>=75||K===63||K===64?0:K>=11?w*1.12:.002)*sin(PI*q),web))}
 }kit?.detail?.(rows,point,x);return point}
 let red=()=>1,blue=()=>0
 let body=loft([[.827,.044,.061,0,0],[.874,.133,.099,.014,0],[.94,.156,.11,.014,0],[1,.147,.103,.006,.12],[1.064,.146,.098,0,.36],[1.121,.152,.104,0,.61],[1.177,.165,.109,0,.85],[1.235,.183,.116,0,1],[1.27,.196,.12,0,1],[1.294,.205,.13,-.006,1],[1.345,.216,.133,-.006,1],[1.39,.22,.116,0,1],[1.427,.208,.093,0,1],[1.453,.155,.081,.005,1],[1.485,.086,.071,0,1.18],[1.526,.062,.062,-.01,1.53],[1.592,.062,.065,-.017,2]],0,64,(y,s,c)=>+(y>.984&& (y<1.05+.035*s*s||y>1.47||c>.62-.29*Math.max(0,(y-1.22)*5)+.22*Math.max(0,(1.22-y)*6))),24,.042,(y,s,c)=>c>0&&y>1.05&&y<1.4?.014*sin(PI*(y-1.05)/.35)*min(1,abs(s)*9)*max(0,c)*(.8+.45*cos((y-1.32)*98)):0)
 let face=loft([[1.548,.001,.001,-.091,2],[1.558,.043,.052,-.075,2],[1.578,.062,.075,-.052,2],[1.605,.075,.091,-.035,2],[1.636,.084,.103,-.029,2],[1.667,.088,.1,-.024,2],[1.701,.09,.102,-.021,2],[1.729,.085,.097,-.018,2],[1.755,.068,.08,-.017,2],[1.773,.041,.048,-.017,2],[1.78,.001,.001,-.017,2]],0,56,red,18,.027,(y,s,c)=>[1,3,4,5,22,36,92,93].includes(K)?sculpt(y,s,c):c>0?.012*Math.exp(-s*s*34-((y-1.642)/.022)**2):0)
 for(let S of [-1,1]){
 if(K===101||K===104||K===105){
 for(let [size,e,col] of [[1,.004,K===104?7:0],[.86,.008,5]])grid(25,10,(u,v)=>face(S*(.68+(u-.5)*1.16*size),4.61+1.45*u*u+size*(v-.5)*2.7*sin(PI*u)**.7,e,col))
 // hood: oval opening swept back into a soft crown
 for(let layer of [0,1])grid(45,24,(u,v)=>{let a=u*PI,c=cos(a),w=cos(v*PI*.5),f=(1-c)/2,R=w*(1-.035*layer);return [S*sin(a)*(.083+.111*f+.019*sin(v*PI))*R,1.635+c*.168*R-.002*f*w,-.176+.32*sin(v*PI*.5)+.111*f*w-.008*layer,25+2*f*w,K===105?0:layer?3:1]})
 for(let i=0;i<5;i++)grid(10,2,(u,v)=>[S*.088+(u-.5)*.054,.067+.009*i+.004*v,-.147+i*.019-.011*sin(PI*u),S===1?5:8,1])
 }
 if(!K||K===2||K===3&&S<0||K===6||K===7||K===9)
 // swept triangular mirrored glass on a double bevel
 for(let [scale,z,col] of [[1,.004,3],[.94,.006,2],[.88,.008,3],[.77,.009,5]])grid(24,10,(t,u)=>{let x=(t-.5)*scale+.5,a=(.103+1.06*x)*S,h=(.03+1.86*Math.pow(sin(t*PI),.77))*scale;if(K>=6)h*=1.19;if(K===3&&t>.26&&t<.66&&u<.61)u=.62;let p=face(a,4.68+x*.99+(u-.5)*h+.46*x*x,z+.004*sin(t*PI)*sin(u*PI),col);return p})
 // raised insignia conforming to the chest and scapulae
 for(let B of [0,1]){if(K>=11||[4,5,10].includes(K)||B&&(K===7||K===8))continue;let f=K===9?2.42:K===1?1.9:K===2?1.63:K===6||K===7?.62:B?1.42:1,C=K===1?10:K===2?21:K===9?17:B?4:3;function badge(x,y,e){return body(B*PI+S*x*f,9.8+y*f,e,C)}
 for(let [i,path] of [[[0,.16],[.14,.56],[.13,1.3],[.066,1.81]],[[.02,.11],[.24,.44],[.28,1.11],[.24,1.6]],[[0,0],[.28,-.18],[.32,-.85],[.27,-1.62]],[[0,0],[.17,-.35],[.18,-1.08],[.12,-2]]].entries())for(let j=0;j<3;j++){let [a,b]=path[j],[c,d]=path[j+1];grid(6,4,(t,q)=>{let w=(K===9?6:K===2?2:1)*(2*q-1)*(.009-.002*(j+t));return badge(a+(c-a)*t+w*(d-b)*2,b+(d-b)*t-w*(c-a)*27,.001+.004*sin(q*PI))})}
 grid(10,16,(u,v)=>badge(.063*u*Math.sqrt(sin(v*PI))*(.74+.26*cos(v*PI*3)),-.67+1.25*v,.002+.006*(1-u*u)*sin(PI*v))) }
 let l=S===1?3:6,x=.088*S
 loft([[.978,.035,.045,0,l],[.936,.077,.099,.008,l],[.879,.087,.108,.006,l],[.795,.085,.107,-.009,l],[.693,.079,.095,-.012,l],[.598,.069,.078,-.01,l],[.537,.058,.063,-.004,l+.15],[.507,.052,.061,-.006,l+.5],[.474,.05,.052,0,l+.87],[.41,.056,.066,.018,l+1],[.354,.061,.069,.023,l+1],[.31,.056,.062,.021,l+1],[.254,.047,.055,.017,l+1],[.16,.033,.042,.006,l+1],[.097,.035,.046,0,l+1.44],[.053,.04,.049,0,l+2]],x,32,(y,s,c)=>+(y<.344+.032*c),10,.037)
 loft([[.007,.044,.122,-.065,l+2],[.018,.051,.133,-.071,l+2],[.042,.052,.131,-.071,l+2],[.062,.048,.111,-.051,l+2],[.082,.041,.076,-.021,l+2],[.112,.033,.045,0,l+2]],x,28,y=>+(y>.02),12,.033)
 let a=S===1?9:12
 loft([[1.469,.0001,.0001,0,a,0],[1.45,.047,.057,0,a,-.004*S],[1.41,.069,.084,0,a],[1.348,.07,.081,0,a],[1.299,.058,.068,.004,a],[1.236,.059,.071,0,a],[1.174,.051,.061,0,a],[1.115,.042,.044,0,a+.5],[1.071,.046,.055,0,a+1],[1.024,.049,.058,-.006,a+1],[.983,.045,.051,-.005,a+1],[.91,.034,.04,0,a+1],[.848,.027,.034,0,a+1.5],[.80,.026,.045,0,a+2],[.766,.021,.042,0,a+2],[.752,.012,.032,0,a+2]],.204*S,32,(y,s,c)=>+(y>1.36||y<.992+.029*c||s*S>.12),10,.036)
 for(let i=0;i<5;i++){let b=(S===1?15:20)+i,y=i===4?.821:.774,r=i===4?.014:.011,d=i===4?.066:.096-.012*abs(i-1);loft([[y,r,r,(i===4?-.03:(i-1.5)*.021),b],[y-d*.4,r,r,(i===4?-.03:(i-1.5)*.021),b],[y-d*.82,r*.88,r*.86,(i===4?-.03:(i-1.5)*.021),b],[y-d,.004,.003,(i===4?-.03:(i-1.5)*.021),b]],S*(i===4?.18:.204),10,red,0,.03,null)}
 }
 if(K>101)tailor65(K,grid,face,body);kit?.trim(body,face)
 })}
function dot(a,x,y,z){return a[0]*x+a[1]*y+a[2]*z+a[3]}
function bone(P,x,y,z,u=0,v=0,w=0,X=0,Y=0,Z=0){let A=cos(u),B=sin(u),C=cos(v),D=sin(v),E=cos(w),F=sin(w),M=[[C*E+D*B*F,-C*F+D*B*E,D*A,0],[A*F,A*E,-B,0],[-D*E+C*B*F,D*F+C*B*E,C*A,0]];return P.map(p=>{let r=M[0].map((_,i)=>p[0]*M[0][i]+p[1]*M[1][i]+p[2]*M[2][i]);r[3]=dot(p,x+X,y+Y,z+Z)-dot(r,x,y,z);return r})}
const I=[[1,0,0,0],[0,1,0,0],[0,0,1,0]]
function animate(b,p,dt){let v=p?.voyage||{},g=p?.motion?.move||{},k=v.spPose||0,t=v.spPhase||0,h=sin(t*PI),r=T*t,speed=v.story>=11&&p.inquiry?p.inquiry.run||0:Math.hypot(g.x||0,g.z||0),stride=min(1,speed/5),run=b.stride=(b.stride??stride)+(stride-(b.stride??stride))*(1-Math.exp(-dt*17)),m=b.cycle=((b.cycle||0)+dt*(5+run*6+min(4,max(0,speed-6)*.54)))%T,q=sin(m),air=v.story>=11&&p.inquiry?p.inquiry.air:g.airborne,sw=g.swims,seat=v.seat,B=[],lift=0,tilt=0,spin=0,roll=0,bend=-.04-.22*run,twist=-.11+.2*q*run,look=.07,duck=k===25?1:k===9?h:0
 if(k===1||k===2){tilt=v.spLean??.35;bend=.13;twist=k===1?.33:-.33}
 if(k===3||k===10||k===19){tilt=-r;bend=-.57*h;lift=k===10?-.42*h:k===19?.49*h:0;roll=k===19?.65*h:0}
 if(k===4){tilt=-2.99;bend=-.08}
 if(k===5)tilt=-.55
 if(k===6||k===7){bend=-.14;twist=.17*sin(r);look=.42;roll=-(v.spPitch||0)}
 if(k===8){tilt=-.98*h;roll=.92*h}
 if(duck){bend=-1.08*duck;lift=-.525*duck;look=.65*duck}
 if(k>=11&&k<=16){let j=(k-11)%3;spin=j===1?r:0;twist=j===1?.22:-.85*h;tilt=j===2?.44*h:-.27*h;lift=j===2?.22*h:0}
 if(k===20){spin=2*r;roll=.65*sin(r);bend=-.34}
 if(k===22){tilt=T*min(1,t*2);lift=.64*sin(PI*min(1,t*2))}
 if(!k){lift=.007*sin(3*time.now)-run*.06*q*q;if(sw){tilt=-run*1.24;look=.72*run;lift=.26*run}if(air&&!sw)tilt=-.21}
 if(seat?.motorArt===8||seat?.motorArt===16){twist=spin=roll=0;look=.01}if(seat){tilt=0;lift=0;bend=.08}
 // Follow live joint targets at display cadence. Filter angles before building the
 // bone chain so a change in footing never stretches a limb or splits a wrist.
 const scoot=seat?.motorArt===26||seat?.motorArt===84,bar=scoot?seat.barYaw||0:0
 if(scoot){k=0;tilt=spin=roll=twist=lift=run=0;bend=-.25;look=.23}
 const gw=b.spiderBody.cut>=101&&!seat,solo=(t*3.72-.55),hop=min(1,t*6),idle=gw&&!k&&!air&&!sw&&speed<.1
 b.quiet=idle?(b.quiet||0)+dt:0;let pointe=b.quiet>12?sin(PI*min(1,(b.quiet-12)%14/2)):0
 if(gw&&air&&!k&&g.vy<3&&b.upGwen){b.spinStart=time.now;b.upGwen=false}if(gw&&g.vy>5)b.upGwen=true
 if(gw&&air&&!k&&time.now-b.spinStart<.55)spin=T*(time.now-b.spinStart)/.55
 if(gw){if(k===1||k===2){bend=.34;roll=.24;look=-.25}if(k===3||k===10||k===19){spin=r;tilt=0;roll=.19*h;bend=.13;lift=.11*h}if(k===4)tilt=-2.8;if(duck){lift=-.28*duck;bend=-.69*duck}if(k>=11&&k<=16){let j=(k-11)%3;spin=j===2?0:r;roll=.24*h;lift=[.09,-.28,.41][j]*h;bend=-.26*h}if(k===20){spin=T*hop;tilt=0;roll=.09*sin(solo*17);bend=-.24;lift=.69*sin(PI*hop)}if(k===22)tilt=lift=0;lift+=.11*pointe}
 const flow=gw?(b.spiderBody.gwenFlow.value||0):0,beat=time.now*2.7,arc=sin(beat),sail=k===1||k===2,bank=b.bank65=(b.bank65||0)+((b.turn65||0)-(b.bank65||0))*(1-Math.exp(-dt*6))
 if(gw){let w=flow*(1-run);if(!k&&!air&&!sw){roll+=.054*w*sin(beat*.56)-.085*flow*q*run;twist+=.12*w*arc+.17*flow*q*run;bend+=.035*w*cos(beat)+.05*run*sin(2*m);lift+=.038*run*flow*sin(m*2-.8)}if(sail||air&&!k){roll+=flow*(.21*arc-.42*bank);bend+=flow*(.18*cos(beat)+.18*(v.spLean||0));twist+=flow*.26*sin(beat-.64)}if(k===19||k===3||k===10)spin=r-.48*sin(r);if(k>=11&&k<=16)twist+=flow*.57*sin(r-.44);look+=flow*.048*sin(beat+.8);roll-=bank*flow*.21}
 const old=b.prev,current=b.prev=[],tight=k>=11&&k<=20,rate=tight?42:k===3||k===10||k===22?36:k===5||k===8?31:k?22:19
 b.lastPose=k
 function ease(list){if(scoot){current.push(...list);return list}return list.map(value=>{let i=current.length,last=old?.[i]??value,d=value-last,linear=i===6
 if(b.spiderBody.cut===29){let n=linear?value:Math.round(value*14)/14;current.push(n);return n}
 let delta=linear?d:Math.atan2(sin(d),cos(d)),limit=linear?6:i===0||i===1?24:32
 let move=delta*(1-Math.exp(-rate*dt/(1+flow*(tight?.11:.57)))),n=last+min(limit*dt,max(-limit*dt,move));current.push(n);return n})}
 if(k===26){lift=-(gw?.34:.48)*t;bend=-(gw?.51:.86)*t;twist=(gw?.75:-.38)*t;look=.56*t}
 if(k===29){bend=.18-.58*h;lift=-.13*h;twist=.12*(1-t)}
 if(k===27){bend=.16;twist=gw?-.45:.23;roll=gw?.23:-.12;look=.34}
 if(k===28){let u=t*t*(3-2*t);if(gw){spin=T*u;roll=.47*h;bend=.19*h;twist=-.36*h}else{tilt=-T*u;bend=-.85*h;look=-.32*h;roll=-.23*h}}
 const still=!air&&!seat&&!k&&p?.quiet
 if(still){let {q,r,w,b,l}=still;twist+=w*(gw?.45*r:-.37*q);look+=w*(gw?.23*r:-.46*q);roll+=w*.08*l;bend+=w*(.049*b-.16*q);lift-=w*.05*q}
 ;[tilt,spin,roll,bend,twist,look,lift]=ease([tilt,spin,roll,bend,twist,look,lift])
 let P=B[0]=bone(I,0,.94,0,tilt,spin,roll,0,lift),C=B[1]=bone(P,0,1.074,0,bend,twist,bar*.16);B[2]=bone(C,0,1.55,-.019,look+(k===24?.12*sin(27*t):0),scoot?bar*.68:k===23?.7*sin(18*t):-twist*.74,k===21?.19:0)
 for(let s of [1,-1]){let a=s===1?9:12,l=s===1?3:6,x=s*.204,U=-.23+s*q*run*.92,F=.37+.85*run,W=.19+.06*run,Y=0,L=.09-s*q*run*.91,K=-.15-run*max(0,s*cos(m))*1.22,H=.084,R=0,J=0,fist=.27,shot=false
 if(air&&!k){U=-.61+s*.61;W=.99;L=.61+s*.86;K=-1.09;H=.37}
 if(sw&&!k){U=.45+s*q;W=1.03;F=.7;L=.24-s*q*.44;K=-.63}
 if(k===1||k===2){let up=(k===1)===(s===1);U=up?2.93-tilt*.78:-1.03;F=up?.17:.48;W=up?.17:.88;L=up?-.33:1.65+.32*sin(r);K=up?-.4:-1.83;H=.34;fist=up?1.42:0}
 if(k===3||k===10||k===19||k===8){L=2.01*h+s*.28;K=-2.35*h;W=.58;U=1.14*h;F=.61}
 if(k===4){U=-.18;W=.32;F=.1;L=.08;K=-.17}
 if(k===5||k===17&&s===1||k===18&&s===-1){U=1.46+(v.spPitch||0)+(k===5?.49:0)-bend;W=.06;F=.16;R=-.44-.41*h;shot=true}
 if(k===6||k===7){let f=sin(r)*s;U=1.21+f*.91;F=1.36;W=.77;L=1.16-.73*f;K=-1.55+.56*f;H=.93;R=-.93}
 if(duck){L=2.24*duck;K=-2.48*duck;H=.89*duck;U=(s===1||k===25?1.32:-.31)*duck;W=.46;F=.17;R=-.35;fist=0}
 if(k>=11&&k<=16){let j=(k-11)%3;U=.61;F=1.63;fist=1.46;W=.36;if(j===1){W=1.19;L=s===1?1.78*h:.1;H=s===1?1.22*h:.13;K=-.24}else if(s===1){U=(j===2?1.97:1.49)*min(1,h*1.54);F=j===2?.48:1.42*(1-min(1,h*1.4));Y=.55;W=.08}if(k>13&&s===-1){L=1.38;K=-2.1}}
 if(k===20){U=1.57;W=1.33;F=.14;shot=true;L=.87+s*.97;K=-1.28;H=.46}
 if(k===21&&s===1){U=1.36;F=1.61;W=.77;R=.27*sin(26*t);fist=1.2}
 if(k===22){U=s===1?2.82:.33;F=.42;fist=1.47;L=1.76*lift;K=-2*lift}
 if(k===23){U=-.55;F=1.27;W=.7;J=-1.16*s}
 if(k===24){U=.75+.17*sin(25*t);F=.98;W=.31;fist=1.41}
 let toe=0
 if(gw){if(air&&!k||k===1||k===2||k===3||k===10||k===19||k===4){let up=(k===1||k===2)&&s===(k===1?1:-1);U=up?3.02-tilt*.8:-.17;F=.11;W=up?.19:k===4?.25:1.38+.26*s;L=k===4?.03:s===1?-.46:1.1;K=k===4||s===1?-.09:-1.78;H=.24;toe=1.15;fist=0}
 if(duck){L=1.45*duck;K=-1.72*duck;W=1.16;U=.24}
 if(k>=11&&k<=16){let j=(k-11)%3;W=1.33;U=.12;F=.17;H=j===2?1.45*h:.29;L=j===2?.22*h:s===(j===0?1:-1)?-1.72*h:j===1?.96*h:0;K=j===1&&s===1?-1.62*h:-.06;toe=1.1*h}
 if(k===20){U=.55+.47*s*sin(solo*25);F=.76+.42*s*sin(solo*25);W=.32;L=.53;K=-.89;H=.38;shot=false;fist=1.34}
 if(k===21&&s===1){U=1.24;F=1.85;W=.48;J=-.56}if(k===22){U=.65;W=.46;F=1.16;R=.68*sin(29*t);L=.1;K=-.15}if(k===23){U=.89;W=.18;F=.5;J=-s*1.52}if(k===24){U=.4;F=.85}if(pointe){toe=pointe;W+=pointe*1.27;if(s<0){L=pointe;K=-1.75*pointe}}
 }
 if(gw){if(!k&&!air&&!sw){U+=flow*(.1*sin(beat-.5*s)*(1-run)+run*.25*cos(m)*s);F+=flow*(.15*sin(beat-.6*s-.9)*(1-run)+run*.26*sin(m-.9)*s);W+=.08*flow*cos(beat+s);L+=.09*flow*s*(1-run);K-=.1*flow*(1-run)}
 if(sail||air&&!k){let held=sail&&s===(k===1?1:-1);if(!held){W+=flow*.38*sin(beat+s);U+=flow*.59*cos(beat+.5*s);F+=flow*.34*(1+sin(beat-.8))}L+=flow*.47*s*sin(beat-.22);K-=flow*.38*(.7+sin(beat-.92+s));H+=flow*.22*cos(beat+s);R+=flow*.26*sin(beat-1)}if(k===19||k===3||k===10)W+=flow*.93*sin(r-.45*s);if(k>=11&&k<=16){U+=flow*.69*s*sin(r-.81);F+=flow*.48*(1-h)}}
 if(seat?.modular){let d=s<0?seat.modular.foot:0;L=1.31-d+s*Math.sin(Math.PI*seat.modular.mount);K=-1.57+d*1.23;H=.29;U=.89;F=.46;W=.27;Y=R=J=0;shot=false;fist=1.22}else if(seat?.motorArt===24){L=1.33;K=-1.26;H=.33;U=.78;F=.65;W=.36;Y=R=J=0;shot=false;fist=1.22}else if(seat){L=1.43;K=-1.09;U=1.03;F=.82;W=.06;if(seat.motorArt===8||seat.motorArt===16){U=.64-s*.205*(seat.turnInput||0);F=1.46+s*.26*(seat.turnInput||0);W=-.013;Y=R=H=J=0;shot=false}fist=1.21}
 if(scoot){[U,Y,F]=reachBar(seat,s,1.044,-.25,.16*bar,.204,.324,.283,.331);W=R=J=0;L=1.206;K=-1.33;H=.095;shot=false;fist=1.39}
 if(k===26){L=(gw?1.12+s*.46:1.51+s*.22)*t;K=-(gw?1.91:2.14)*t;H=.18+.51*t;U=(gw?-1.03+s*.48:s>0?1.21:-.94)*t;W=.22+(gw?.83:.34)*t;F=.26;fist=.04}
 if(k===29){U=.61+1.11*h;W=.13;F=1.31*(1-h);L=.4*h;K=-.66*h;fist=0}
 if(k===26&&v.story>=11){U=.74;W=.11;F=.23;L=1.84+s*.43;K=-2.37;H=.49}
 if(k===27){U=gw?2.8:s>0?2.85:-.71;W=gw?.25:.49;L=s>0?.98:-.42;K=s>0?-1.27:-.34;F=.22;H=.21;fist=.08}
 if(k===28){U=gw?.33+s*.81*h:.38+.88*h;F=gw?.15:.42+.94*h;W=gw?1.42:.95-.71*h;L=gw?s*1.41*h:.46+1.78*h;K=gw?-.11:-.61-1.91*h;H=gw?.22+.28*h:.46;fist=.12;R=-.25}
 if(k===1||k===2){b.lastLine=time.now;b.lineSide=k===1?-1:1;[L,K,H,toe]=swingLeg(v,s,gw?1:0)}
 else if(air&&!sw&&!seat&&(!k||k===3)){let [th,sh,out,pt]=looseLeg(b,g,s,gw?1:0),fold=k===3?.69*h:0;L=th+(2.07-th)*fold;K=sh+(-2.26-sh)*fold;H=out;toe=pt}
 if(!seat&&(sail||air&&!sw&&(!k||k===3))){[U,F,W,Y,R,J]=arcArm(b,v,g,s,gw?1:0)}
 if(still){let {q,r,w,b,l,u}=still,up=s>0;U+=w*(.08*s*b+(gw?(up?-.36*q:.6*r):up?.99*q:.68*q));W+=w*(.05*l+(gw?(up?1.27*q:.72*r):.15*q));F+=w*(gw?.4*r:up?.88*q:1.04*q);Y+=w*s*(gw?.44*r:.91*q);R+=w*q*.42*Math.sin(9*u);K-=.28*q*w;L+=.17*q*w;fist=.12}
 ;[U,F,W,Y,L,K,H,R,J,fist]=ease([U,F,W,Y,L,K,H,R,J,fist])
 let leg=B[l]=bone(P,s*.088,.938,0,L,0,s*H),shin=B[l+1]=bone(leg,s*.088,.507,0,K);B[l+2]=bone(shin,s*.088,.097,0,-L-K-.14*run-toe,-s*.14)
 if(seat?.motorArt===44){let z=balance(seat);L=z.leg(s);K=z.knee(s);H=s<0?-.25:0;U=.14;F=.31;W=z.arm(s);Y=R=J=0}let joy=handsUp(seat,s);if(joy){U+=(2.88-U)*joy;F+=(.28-F)*joy;W+=(.35-W)*joy;Y*=1-joy;J*=1-joy;fist*=1-joy}
 let arm=B[a]=bone(C,x,1.398,0,U,Y,s*W),fore=B[a+1]=bone(arm,x,1.115,0,F,0,J),hand=B[a+2]=bone(fore,x,.848,0,R,shot?-s*1.42:0)
 for(let i=0;i<5;i++){let curl=shot?(i===1||i===2?1.66:.03):k===21&&i<2||k===24&&(i===0||i===4)?0:fist;B[(s===1?15:20)+i]=bone(hand,s*(i===4?.18:.204),i===4?.821:.774,(i===4?-.03:(i-1.5)*.021),0,0,-s*curl)}
 if(p)b[s===1?'rightCel':'leftCel']=hand.map(row=>dot(row,x,.844,0))
 }
 if(b.spiderBody.cut>=101){let f=b.gust=(b.gust||0)+(min(1,speed/17+(air?.31:0))-(b.gust||0))*(1-Math.exp(-dt*6));for(let j=0;j<3;j++)B[25+j]=bone(B[2],0,1.67,0,-j*f*.126,.043*j*f*sin(m),.027*j*sin(m))}
 if(b.spiderBody.cut===56){let wind=min(1,speed*.062+(air?.39:0));let f=b.stream=(b.stream||0)+(wind-(b.stream||0))*(1-Math.exp(-dt*7));for(let j=0;j<4;j++){let u=j/3;B[25+j]=bone(C,0,1.46,.139,-u*(.09+.94*f+.078*sin(m-j)),.095*u*cos(m-j),u*.14*sin(m-j))}}
 if(b.spiderBody.cut===22){let goal=min(1,speed*.075+(air?.34:0)),f=b.flutter=(b.flutter||0)+(goal-(b.flutter||0))*(1-Math.exp(-dt*6));for(let j=0;j<4;j++)B[25+j]=bone(C,0,1.45,.127,-j*(.091+.25*f+.042*sin(m-j)),0,.04*sin(m-j)*j)}
 if([32,36,37].includes(b.spiderBody.cut)){let u=b.spiderBody.cut===32,r=b.spiderBody.cut===36,f=b.flutter=(b.flutter||0)+(min(1,speed*.08+(air?.47:0))-(b.flutter||0))*(1-Math.exp(-dt*7));for(let j=0;j<4;j++)B[25+j]=bone(u?C:P,0,u?1.44:.99,.129,-j*(.026+(r?.17:.34)*f+.024*sin(m-j)),0,.032*sin(m-j)*j);if(!u&&!r)B[28]=bone(B[2],0,1.73,0,-.29*f+.051*sin(m),.096*cos(m),.046*sin(m))}
 if(b.spiderBody.cut===105)for(let j=0;j<4;j++)B[28+j]=bone(P,0,.97,-.136,-j*(.29+.41*b.gust),0,.22*j*sin(m-j))
 if(b.spiderBody.cut===98)veil(b,B,C,bone,dt,speed,k,air,seat,duck);else if(seat?.motorArt===8||seat?.motorArt===16)for(let i=25;i<B.length;i++)if(B[i]&&!(i===28&&b.spiderBody.cut===37))B[i]=bone(C,0,1.44,.13,-.12).map((r,j)=>r.map((v,d)=>d===1?v*.55:d===3?v+.648*r[1]:v));let rows=b.spiderBody.rows;for(let i=0;i<B.length;i++)for(let j=0;j<3;j++)rows[3*i+j]=B[i][j]
}
export function spawnSpider(at,turn,skin){let b=spawn({spiderBody:{gwenFlow:{value:1,min:0,max:1.6},poses1967:{value:8,min:4,max:24},ink:inkIndex(finishes,skin?.shaderProfile||skin?.visualOverride?.shaderProfile),cut:skin?.visualOverride?.cut||0},at,rotation:[0,turn,0],passable:true,size:[1,1,1]});animate(b,null,0);return b}
export function step(){
 for(let p of having('voyage','player','at')){
  let v=p.voyage,b=p.spSkin
  if((v.hero!==3&&v.hero!==14)||!v.inGame||!p.at.space||p.deck){if(b){destroy(b);p.spSkin=null}continue}
  let skin=equipped(p,v.hero===14?ghost:spider);if(b?.spiderBody)b.spiderBody.ink=inkIndex(finishes,skin.shaderProfile);if(b?.spiderBody&&b.spiderBody.cut!==(skin.visualOverride?.cut||0))b.spiderBody.cut=skin.visualOverride?.cut||0
  if(!b?.spiderBody){b=p.spSkin=spawnSpider([p.at.space,p.at.x,p.at.y-p.size.y*.5,p.at.z],p.rotation.y,skin);b.driver=p}
 }
 for(let b of having('spiderBody')){if(b.spiderBody.cut===72){if(!b.hellfire)b.hellfire=true}else if(b.hellfire)delete b.hellfire;if(b.driver&&!b.driver.voyage)destroy(b)}
}
on('frame',(now,elapsed)=>{
 const dt=min(.067,elapsed)*time.scale
 for(let b of having('spiderBody')){
  const p=b.driver,v=p?.voyage
  if(!v||(v.hero!==3&&v.hero!==14)||!p.at||!v.inGame||p.deck)continue
  const seat=v.seat,wall=v.spPose===6||v.spPose===7,goal=seat?0:wall?v.spYaw:p.rotation.y
  const diff=goal-b.rotation.y,turn=Math.atan2(sin(diff),cos(diff)),rate=v.spPose>=11&&v.spPose<=20?46:25
  b.rotation.y=seat||b.riding||p.crossing?goal:b.rotation.y+turn*(1-Math.exp(-rate*dt))
  b.turn65=max(-1,min(1,turn*2));b.riding=!!seat
  b.at=(seat?.motorArt===87||seat?.motorArt===86||seat?.motorArt===85)||seat?.batCar||seat?.wet||seat?.xrState||seat?.dbFive?[p,0,-.91,0]:seat?.modular?[p,0,-.9,0]:seat?.coupe?[p,0,-.54,0]:seat?.motorArt===44?[seat,-.11,.216,.08]:seat?.motorArt===40?[seat,0,.07,.16]:seat?.motorArt===26?[seat,0,-.03,.18]:seat?.motorArt===24?[seat,0,-.063,.18]:seat?.motorArt===16?[seat,-.347,-.071,.123]:seat?.motorArt===8?[seat,-.42,.064,.123]:seat?[seat,seat.motorArt===1?-.13:-.45,seat.motorArt===1?1.4:seat.taxi!==undefined?-.32:.02,seat.motorArt===1?3.45:.095]:[p.at.space,p.at.x,p.at.y-p.size.y*.5,p.at.z]
  if(v.story>=11&&p.inquiry?.stage==="live"&&p.inquiry.beat!==1){let a=b.at,u=b.glide;if(u&&u[0]===a.space){let h=1-Math.exp(-19*dt);a.x=u[1]+(a.x-u[1])*h;a.y=u[2]+(a.y-u[2])*h;a.z=u[3]+(a.z-u[3])*h}b.glide=[a.space,a.x,a.y,a.z]}else b.glide=null
  const retro=b.spiderBody.cut===29,hold=1/(b.spiderBody.poses1967.value||8),elapsedPose=(b.exposure||0)+dt
  const state=v.spPose+100*(+!!p.motion.move.airborne)+200*(+!!seat)
  if(!retro||state!==b.celState||elapsedPose>=hold){
   animate(b,p,retro?elapsedPose:dt);b.exposure=retro&&state===b.celState?elapsedPose%hold:0;b.celState=retro?state:null
  }else b.exposure=elapsedPose
  for(let side of [1,-1]){let [X,A,Z]=b[side===1?'rightCel':'leftCel'],y=b.rotation.y;p[side===1?'spRight':'spLeft']={x:b.at.x+X*cos(y)+Z*sin(y),y:b.at.y+A,z:b.at.z+Z*cos(y)-X*sin(y)}}
  if(p.player===me)threads(p)
 }
})

import {balance} from './balanceRC'
