import {cloth8,gear8} from './eighth'
import {gear7,cloth7} from './seventh'
import {gear6,cloth6} from './sixth'
import {cloth5,gear5} from './fifth'
import {fabric,tailor} from './fourth'
import {gear,panels} from './panels'
import {second,detailCut} from './secondCut'
import {features} from './queens'
const {sin,cos,abs,PI,max,min}=Math
// cloth, skin and hardware swatches in linear light
const ink=[[.012,.016,.024],[.55,.31,.205],[.064,.028,.013],[.86,.85,.77],[.53,.008,.019],[.012,.055,.24],[.085,.16,.265],[.07,.06,.038],[.133,.19,.163],[.009,.022,.052],[.9,.48,.024],[.61,.343,.066],[.34,.18,.074],[.36,.42,.48],[.21,.045,.036],[.032,.038,.05],[.004,.005,.009],[.016,.04,.13],[.135,.068,.027],[.012,.038,.18]]
export const finish=`
fn parkerFabric(c:VertexOutput,n:vec3f,tag:f32)->Lit{
 let palette=array<vec3f,20>(${ink.map(a=>'vec3f('+a.join(',')+')').join(',')});let i=clamp(i32(round(tag))-6,0,19);var col=palette[i];let p=c.cloth.xyz;let cut=spiderBody_cut(c.thing);
 let uv=vec2f(p.x+p.z*.83,p.y-.16*p.z);let q=uv*294.;let f=1.-smoothstep(.25,1.,length(fwidth(q)));let grain=sin(q.x*6.28)*cos(q.y*6.28)*f;
 if(i==19){let r=abs(fract(uv*14.)-.5);col=mix(vec3f(.008,.013,.025),vec3f(.055,.079,.142),.5*dot(step(r,vec2f(.23)),vec2f(1.)));col+=vec3f(.35)*max(1.-smoothstep(.026,.046,r.x),1.-smoothstep(.026,.046,r.y));}
 if(cut==8.&&i==4&&p.y>1.365&&p.y<1.54){col*=1.-.6*smoothstep(.025,.077,p.z)*(1.-smoothstep(.118,.175,p.z+abs(p.x)*.57))*(1.-smoothstep(1.504,1.54,p.y));}
 if(cut==1.&&i==4&&p.y>1.05&&p.y<1.46&&abs(p.x)<.207){col*=.12+.88*smoothstep(.08,.24,length(vec2f(p.x,(p.y-1.32)*.9)));}
 if(cut==2.&&i==16){col*=2.8+grain*.92;}if(cut==3.&&i!=1){let b=sin(61.*p.x+sin(103.*p.y))*cos(p.y*41.+19.*p.z);col*=.47+.41*b;if(p.y<1.43&&b>.84) {col=vec3f(.32,.125,.066);}}
 if(cut>=11.){
 let view=normalize(camera.at-c.at);let edge=pow(clamp(1.-abs(dot(n,view)),0.,1.),2.);
 let cells=uv*select(238.,159.,cut==19.);let st=fract(cells+vec2f(.5*floor(cells.y),0.))-.5;
 let res=1.-smoothstep(.44,1.35,length(fwidth(cells)));let bump=(.4-smoothstep(.29,.5,length(st)))*res;
 var rough=.64;var met=.035;var glow=.06;
 if(cut==11.&&i==15){col*=.41;}
 if(i==4){col=select(vec3f(.59,.008,.024),vec3f(.39,.006,.015),cut>=18.);}
 if(i==5){col=select(vec3f(.009,.062,.32),vec3f(.018,.24,.53),cut==16.);met=.39;rough=.31;col+=edge*vec3f(.04,.23,.39);}
 if(cut==19.&&i==4){rough=.36;}
 if(i==11||i==13){rough=.25;met=.72;glow=select(.17,.46,cut==13.);}
 if(i==16){rough=.24;met=.28;}
 if(i==15&&cut==19.){col=vec3f(.9,.4,.032)*(.74+.26*sin(reflect(-view,n).y*9.));met=.64;rough=.14;glow=.32;}
 if(cut==20.&&i==7){col*=.85+.1*sin(110.*p.y)+.11*grain;}
 if((cut==20.&&i==15||cut==11.&&i==0)&&p.y>1.54){col*=.8+.25*sin(120.*atan2(p.x,p.z));}
 if(cut==21.&&i==8){col=vec3f(.005,.19,.172)*(.86+.14*sin(86.*atan2(p.x,p.z)));}
 if(cut==21.&&i==14){col=vec3f(.43,.073,.018);rough=.43;}
 if(cut>=27.&&i==4){col=vec3f(.68,.013,.026);}
 if(cut>=27.&&i==5){col=vec3f(.012,.057,.45);met=.04;rough=.61;}
 if(cut==28.&&i==15){rough=.1;met=.81;col+=vec3f(.17,.21,.27)*smoothstep(.44,.55,reflect(-view,n).y);}
 if(i==11||i==13||i==5){let refl=reflect(-view,n);col*=.62+.35*smoothstep(.15,.55,refl.y)+.61*pow(abs(refl.x),14.);}
 if(cut==38.){if(i==3){col=vec3f(.98);rough=.29;met=.19;}if(i==5){col=vec3f(.026,.068,.144);}if(i==4){col=vec3f(.78,.041,.014);}}
 if(cut==39.){if(i==3){col=vec3f(.45,.42,.396);if(p.z<-.077&&abs(p.x)<.161){let uvSeal=vec2f(.5-p.x/.281,.5-(p.y-1.29)/.281);col=mix(col,vec3f(.146,.014,.011),collegeSeal(uvSeal).a*(.81+.16*grain));}}if(i==9){col=vec3f(.027,.039,.058)*(1.+.45*sin(p.y*16.)+.23*grain);}if(i==12){col=vec3f(.44,.352,.26);}}
 if(cut==40.){if(i==14){col=vec3f(.64,.002,.017);glow=.32;rough=.12;met=.74;col+=vec3f(.45,.08,.1)*pow(abs(reflect(-view,n).x),9.);}else{col*=.49;rough=select(.62,.29,i==15);}}
 col*=1.+grain*.17+bump*select(.2,.59,cut==19.);
 return Lit(col,c.at,normalize(n+vec3f(st*res*.14,grain*.08)),rough,met,col*glow);
 }
 if(tag>25.5){col=vec3f(.36,.104,.081);}
 if(i==1){let x=abs(p.x);let y=p.y-1.667;let shade=exp(-pow(abs(x-.034)*46.,2.)-y*y*4000.)*.48+exp(-x*x*1600.-pow(abs(y+.043)*138.,2.))*.28;col=vec3f(.56,.30,.206)*(1.-shade);col*=.82+.18*smoothstep(1.54,1.61,p.y);col+=vec3f(.042,-.012,0.)*exp(-pow(abs(y+.032)*44.,2.));}
 let metal=i==11||i==13||cut==9.&&(i==4||i==9);let satin=i==15||i==16;
 let norm=normalize(n+vec3f(grain*.08,0.,grain*.035));col*=1.+grain*.18;
 return Lit(col,c.at,norm,select(select(.73,.38,satin),.31,metal),select(.022,.74,metal),col*.063);
}`
export function sewing(k,grid){
 let human=k===1,black=k===2,torn=k===3,old=k===4,suit=k===5,stark=k===6||k===7,school=k===7,home=k===8,iron=k===9,ven=k===10,civ=old||suit||ven,jacket=school||old||suit,loose=civ||home||human
 let coat=old?13:suit?6:ven?25:school?16:10,pants=old?15:suit?6:ven?18:home?12:11
 function pattern(rows,mat,ribs){let b=rows[0][4],body=b===0,head=b===2,leg=b===3||b===6,foot=b===5||b===8,arm=b===9||b===12
 if(k>=71)return cloth8(k,b,rows,ribs);if(k>=61)return cloth7(k,b,rows,ribs);if(k>=51)return cloth6(k,b,rows,ribs);if(k>=41)return cloth5(k,b,rows,ribs);if(k>=31)return fabric(k,b,rows,mat,ribs);if(k>=21)return panels(k,b,rows,mat,ribs);if(k>=11)return second(k,b,rows,mat,ribs)
 let tailored=body||arm?loose||school:leg&&loose
 if(tailored)for(let r of rows){let y=r[0];if(body&&(y>1.48||y<.86)||arm&&y<(ven?1.05:.867))continue;let w=(body?.021:leg?.016:.012)*(1+.21*sin(120*y));if(body&&y<1.18)w+=.025;r[1]+=w;r[2]+=w}
 let cloth=(y,s,c)=>{
 if(head){if(civ||human&&c>.58&&y>1.646&&y<1.699||torn&&(s>.13+.08*sin(y*245)&&c>-.34||y<1.635&&c>.06))return 7;return black?22:10}
 if(body&&y>1.47&&(civ||school))return school?10:7
 if(foot&&loose)return y<.027?(suit?22:9):home||human?10:suit?22:6
 if(leg&&loose)return home&&y<.315?10:pants
 if(arm&&tailored&&y>(ven?1.045:.864))return home?12:coat
 if(!body&&!leg&&!foot&&!head){if(civ||home&&b>=15)return 7;if(human)return b>=15?9:10}
 if(body&&(jacket||human||ven||home)){if(y<.925)return school?11:pants;if(jacket&&c>0&&abs(s)<.17+.52*(y-.91))return old?14:suit?21:10;return coat}
 if(black)return 22
 if(stark||iron){if(arm&&(abs(y-1.294)<.019||abs(y-.99-.026*c)<.014)||leg&&abs(y-.343-.03*c)<.014||body&&abs(y-1.008)<.019)return iron?17:6;return mat(y,s,c)?10:iron?15:11}
 return mat(y,s,c)?10:15}
 if(stark&&leg)ribs=0;return [cloth,(head?(civ||home||human):body?(civ||home||school):arm?tailored:loose)?0:ribs]}
 function ball(x,y,z,w,h,d,C,b=2){grid(16,10,(u,v)=>[x+w*sin(2*PI*u)*sin(PI*v),y+h*cos(PI*v),z+d*cos(2*PI*u)*sin(PI*v),b,C])}
 function cord(P,r,C,b=2,end=r){let prev;for(let j=1;j<P.length;j++){let A=P[j-1],D=P[j],l=Math.hypot(...A.map((a,i)=>D[i]-a))||1;let [x,y,z]=A.map((a,i)=>(D[i]-a)/l),m=Math.hypot(x,y)||1;if(!x&&!y)x=1;grid(9,1,(u,v)=>{let a=u*PI*2,w=r+(end-r)*(j-1+v)/(P.length-1),f=w*cos(a)/m,g=w*sin(a)/m;return [A[0]+l*x*v-y*f-x*z*g,A[1]+l*y*v+x*f-y*z*g,A[2]+l*z*v+m*m*g,b,C]})}}
 function trim(body,face){if(k>=71)return gear8(k,grid,body,face,ball,cord);if(k>=61)return gear7(k,grid,body,face,ball,cord);if(k>=51)return gear6(k,grid,body,face,ball,cord);if(k>=41)return gear5(k,grid,body,face,ball,cord);if(k>=31)return tailor(k,grid,body,face,ball,cord);if(k>=21)return gear(k,grid,body,face,ball,cord);if(k>=11)return detailCut(k,grid,body,face,ball,cord);if(human||torn||old||suit)features(k,grid,ball,cord)
 if(ven){ball(0,1.637,-.144,.012,.014,.012,7);ball(0,1.648,-.139,.008,.027,.01,7);ball(0,1.602,-.128,.026,.005,.005,20);ball(0,1.596,-.128,.02,.004,.004,7)}
 if(ven){let hair=old?24:8;ball(0,1.745,-.009,.096,.054,.106,hair);ball(0,1.701,.03,.092,.085,.064,hair)
 for(let j=0;j<34;j++){let u=j/33,x=(u-.5)*.168,y=1.745+.01*sin(j*5),z=-.11+.045*(2*u-1)**2;cord([[x*.7,1.776,-.059],[x,y+.02,z],[x*.91,y,z-.012],[x*.89+(suit?.041:torn?.021:.008),y-(suit?.061+.023*cos(u*5):torn?.069*u:ven?.032:.019),z-.017]],.012,hair,2,.001)}}
 for(let S of [-1,1]){let X=S*.204,a=S>0?9:12
 if(ven){let x=S*.034;ball(x,1.667,-.119,.021,.008,.005,9);ball(x,1.667,-.124,.006,.006,.002,ven?8:15);ball(x,1.667,-.126,.003,.004,.001,22);ball(x+.002,1.67,-.127,.0014,.0014,.001,9);cord([[S*.012,1.683,-.128],[S*.042,1.69,-.117],[S*.063,1.684,-.102]],.004,8,2,.002);if(civ)ball(.086*S,1.643,-.011,.012,.027,.018,7)}
 if(torn){cord([[.06,1.65,-.112],[.04,1.639,-.129],[.032,1.635,-.132]],.002,20);cord([[-.02,1.685,-.14],[-.04,1.667,-.139],[-.036,1.648,-.14]],.002,22)}
 if(home||ven){let x=S*.04;for(let [r,d,C] of [[.046,-.117,ven?17:6],[.041,-.122,ven?23:21],[.032,-.13,ven?17:22],[.027,-.135,ven?6:5]])ball(x,1.666,d,r,r*(ven?.67:1),.012,C);if(ven){ball(x,1.667,-.147,.021,.009,.004,9);ball(x,1.667,-.151,.006,.007,.002,8)}}
 if(school){ball(.092*S,1.65,-.012,.023,.05,.045,6);ball(.109*S,1.65,-.012,.009,.036,.032,21);cord([[.1*S,1.67,-.016],[.09*S,1.736,-.016],[.055*S,1.78,-.016],[0,1.79,-.016]],.009,6)}
 if(school)ball(X,.87,0,.045,.026,.055,12,a+1);if(jacket){grid(8,10,(u,v)=>body(S*(.19+.31*v+u*(.25+.1*sin(v*PI))),6.8+v*6.5-u*.61,.01+.009*sin(PI*u),suit?21:coat));for(let i=0;i<3;i++)ball(X+S*.048,.894+.023*i,-.024,.006,.006,.006,6,a+1)}
 if(home){cord([[S*.043,1.46,-.1],[S*.049,1.383,-.162],[S*.041,1.29,-.18]],.003,6,1);grid(4,8,(u,v)=>body(S*(.71-.35*v+.03*u),3.25+2*v,.005,20))}
 if(ven){cord([[S*.115,1.35,.153],[S*.147,1.472,.022],[S*.162,1.419,-.112],[S*.17,1.225,-.126],[S*.184,1.161,.008]],.019,6,1)}
 if(stark||iron||home||ven||human){let n=home?4:1;for(let j=0;j<n;j++){let y=.875+j*.029,w=.042+j*.006;ball(X,y,0,w,.024,w+.008,iron?17:6,a+1);ball(X,y,-w-.006,.027,.016,.011,home||human?19:iron?17:21,a+1)}}
 if(stark&&!school||iron)for(let j=0;j<5;j++)grid(5,4,(u,v)=>body(S*(.64+.24*j+.14*u),2.8+.59*v,.01,iron?17:6))
 }
 if(human)for(let B of [0,PI])for(let i=-5;i<=5;i++){
 grid(2,16,(u,v)=>body(B+i*.224+.014*u,2.4+11*v,.004,10));grid(32,2,(u,v)=>body(B+(u-.5)*2.24,8+i+.18*cos(20*PI*u)+.05*v,.004,10))}
 if(home){
 // A single collapsed hood. Sweep from the left collar round the nape to the right,
 // then over the rolled opening and down the bag to the centre back seam.
 const profile=[// radius, back depth, shoulder height, central fall
 [.068,.048,1.465,0],[.08,.077,1.51,-.006],[.09,.101,1.51,.014],[.097,.124,1.485,.063],[.107,.142,1.469,.084],[.119,.159,1.492,.079],[.125,.17,1.504,.078],[.134,.184,1.502,.084],[.141,.19,1.49,.092],[.147,.184,1.478,.105],[.153,.173,1.472,.122],[.158,.189,1.464,.135],[.16,.195,1.452,.146],[.157,.186,1.439,.166],[.147,.174,1.425,.18],[.134,.161,1.414,.19],[.12,.137,1.406,.198],[.105,.088,1.395,.19]]
 function fold(u,t,extra,mat){let j=min(profile.length-2,Math.floor(t)),f=t-j,[w,d,y,drop]=profile[j].map((v,i)=>v+(profile[j+1][i]-v)*f)
 let a=(u-.5)*4.62,s=sin(a),c=cos(a),h=max(0,c),fall=h**1.65,wrinkle=.005*sin(6*a+t*.31)*h+.004*cos(11*a-t*.41)*h
 let taper=min(1,(1.02+c)*1.35),front=min(1,(1+c)*1.7)
 return [s*(w*taper+extra),1.42+(y-drop*fall+wrinkle-1.42)*front+min(0,c)*.012,c*(c<0?.12:d+extra+wrinkle)+.008,1,mat]}
 grid(64,34,(u,v)=>fold(u,17*v,0,10))
 grid(64,6,(u,v)=>fold(u,7.5+.55*v,.002*sin(v*PI),20))
 grid(4,20,(u,v)=>fold(.5+(u-.5)*.005,8+8*v,.002*sin(v*PI),20))
 }
 if(home)grid(2,24,(u,v)=>body(.031*(u-.5),2.5+11*v,.006,6))
 if(suit||old)grid(42,2,(u,v)=>body(PI*2*u,1.65+.46*v,.013,22))
 if(iron)for(let S of [-1,1])for(let B of [0,PI])for(let i of [-1,1]){
 for(let [w,c,e] of [[.14,17,.01],[.09,15,.012]])grid(8,26,(u,v)=>body(B+S*(v*1.35+.04),9.6+i*(v<.54?v*2:1.08+(v-.54)*4)+(u-.5)*w*6,e,c))}
 if(school){ball(-.128,1.329,-.144,.038,.038,.009,17,1);ball(-.128,1.329,-.149,.034,.034,.009,23,1);for(let j=0;j<3;j++)cord(Array.from({length:19},(_,i)=>{let x=.027*cos(i*PI/9),y=.009*sin(i*PI/9);return [-.128+x*cos(j)-y*sin(j),1.329+x*sin(j)+y*cos(j),-.16]}),.0014,17,1)}
 if(ven){grid(32,6,(u,v)=>body(2*PI*u,1.55+v*1.6,.029*(1-v)+.003,25));ball(0,1.25,.173,.165,.225,.09,6,1);ball(0,1.2,.229,.138,.134,.06,21,1);for(let j of [-1,0,1]){let P=Array.from({length:16},(_,i)=>{let t=i/15;return [j*(.049+.112*t),1.686+.09*t+(.087-.028*abs(j))*sin(t*PI),-.141+.084*t]});cord(P,.035,17,2,.004);cord(P.map(([x,y,z])=>[x,y,z-.005]),.033,23,2,.002);ball(...P[15],.009,.009,.009,17)}}
 if(home||suit||ven)for(let i=0;i<7;i++)ball(...body(0,5+i,.007).slice(0,3),.005,.005,.005,home?19:21,1)
 }
 return {pattern,trim}
}
