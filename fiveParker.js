import {features} from './queens'
const {sin,cos,PI,abs,max,min,sqrt}=Math,T=2*PI
export function recut(k,grid){
 const black=k===91,casual=k===92,civ=casual||k===93,tech=k===94,cel=k===95
 function bead(x,y,z,w,h,d,c,j=2){grid(16,10,(u,v)=>[x+w*sin(T*u)*sin(PI*v),y+h*cos(PI*v),z+d*cos(T*u)*sin(PI*v),j,c])}
 function line(path,r,c,j=2,end=r){for(let i=1;i<path.length;i++){let a=path[i-1],b=path[i],t=Math.atan2(b[1]-a[1],b[0]-a[0]);grid(7,1,(u,v)=>{let R=r+(end-r)*(i-1+v)/(path.length-1);return [a[0]+(b[0]-a[0])*v-R*sin(t)*cos(T*u),a[1]+(b[1]-a[1])*v+R*cos(t)*cos(T*u),a[2]+(b[2]-a[2])*v+R*sin(T*u),j,c]})}}
 function shapeRows(rows,x){let j=rows[0][4];for(let a of rows){let y=a[0],r=1
 if(j===0){r=civ?1.035:cel?(y<1.26?.91:1.04):tech?.96:1.025;if(cel&&y<1.07)r=1.06}
 else if(j===2){r=cel?.92:1;if(civ&&y<1.61)a[1]*=1.045}
 else if(j===3||j===6){if(cel&&y>.14||civ){a[1]+=(cel?.021:.009)+(y<.45?.012:0);a[2]+=(cel?.028:.013);if(civ&&y<.6&&y>.07){a[1]=max(a[1],.069);a[2]=max(a[2],.078)}if(cel&&y<.2){a[1]=.049;a[2]=.05}}else r=tech?.95:1}
 else if(j===5||j===8){if(cel){a[2]*=.8;a[0]*=.87}else if(civ)r=1.07}
 else if(j<15&&y>.86){r=civ?1.14:cel?.85:tech?.95:1.035}
 a[1]*=r;a[2]*=r}}
 function pattern(rows){let j=rows[0][4],arm=j>=9,leg=j>=3&&!arm,head=j===2
 if(civ)return [(y,s,c)=>head||arm&&y<.86||!j&&y>1.474-.012*max(c,0)?7:arm?11:leg?y<.022?3:y<.1?13:14:y<.98?14:12,0]
 if(cel)return [(y,s,c)=>leg?y<.146?7:18:head?10:arm?y>1.37||y<1.01||abs(s)>.94?10:17:y<1.02?18:y<1.083||y>1.39||c>.88-max(0,y-1.15)*1.5?10:17,leg||j>=15?0:head?14:arm?8:20]
 return [(y,s,c)=>leg&&y>.34||!j&&y<.99+.075*abs(s)?1:10,j>=15?0:head?16:arm||leg?10:20]}
 function detail(rows,P,x){let j=rows[0][4],L=rows.length-1
 function band(h,w,d,c){grid(40,6,(u,v)=>P(T*u,h+w*v,d*(.83+.17*sin(PI*v)),c))}
 if(civ){
 const C=casual
 if(!j){
 // jacket cut on independent stations; sleeve heads remain on the arm joints
 let stations=C?[[.93,.186,.136,.39],[.979,.185,.136,.415],[1.016,.195,.144,.42],[1.12,.192,.143,.43],[1.26,.21,.159,.48],[1.365,.224,.164,.49],[1.424,.212,.121,.49],[1.465,.14,.099,.51],[1.49,.091,.089,.64]]:[[.828,.206,.148,.45],[.874,.204,.146,.29],[.968,.196,.14,.21],[1.065,.177,.131,.19],[1.15,.179,.134,.205],[1.28,.213,.162,.39],[1.39,.234,.154,.52],[1.441,.21,.115,.55],[1.481,.093,.086,.59]]
 function at(y){let i=0;while(i<L-1&&rows[i+1][0]<y)i++;return i+max(0,min(1,(y-rows[i][0])/(rows[i+1][0]-rows[i][0])))}
 for(let S of [-1,1]){
 function panel(u,t,e=0,c=11){let i=min(7,Math.floor(t)),v=t-i,[y,w,d,h]=stations[i].map((x,j)=>x+(stations[i+1][j]-x)*v),a=h+u*(PI-h),fold=(C?.004:.0018)*sin(22*a+3*y)*sin(t*.57)+ (C?.004:.001)*sin(12*t+4*a)*max(0,1-abs(t-2)*.52),r=e+fold;return [S*(w+r)*sin(a),y,-(d+r)*cos(a)-.009*cos(a),P(0,at(y))[3],c]}
 grid(46,54,(u,v)=>panel(u,8*v));grid(4,40,(u,v)=>panel(.016*u,v*8,.003,16));grid(3,40,(u,v)=>panel(0,v*8,-.017*u,3));grid(36,4,(u,v)=>panel(u,0,-.02*v,3));
 grid(3,38,(u,v)=>panel(.375+.006*u,7.3*v,.0015,16))
 if(C){grid(40,5,(u,v)=>panel(u,.91*v,.003,27));grid(40,8,(u,v)=>panel(u,7.14+.86*v,.005,27));for(let i=0;i<67;i++)grid(2,2,(u,v)=>panel(.008*u,.114*i+.052*v,.005,15));grid(6,20,(u,v)=>panel(.117+.04*u+.121*v,1.5+1.97*v,.007,16));if(S>0)grid(5,7,(u,v)=>panel(.03*u,1.32+.48*v,.009,15))}
 else{
 // separate gorge, return and collar leaf
 grid(15,32,(u,v)=>panel(u*(.012+.149*v),3.85+2.35*v+.27*u*v,.007+.005*sin(PI*u),16));grid(12,12,(u,v)=>panel(.148*u*(1-.75*v),6.18+1.82*v+.49*u,.009,16));
 grid(16,7,(u,v)=>panel(.108+.222*u,2.31+.36*v-.075*u,.009,16));if(S<0)grid(14,3,(u,v)=>panel(.09+.15*u,5.45+.102*v+.112*u,.005,16));
 if(S>0)for(let t of [2.32,3.53]){let [x,y,z,b]=panel(.034,t,.006);bead(x,y,z,.009,.009,.004,15,b)}
 grid(12,12,(u,v)=>P(S*(.033+.49*u+.168*(1-v)),12.35+1.93*v+.87*u*(1-v),.014+.004*sin(PI*u),16))
 }}
 if(C){grid(56,6,(u,v)=>P(T*u,13.72+.29*v-.68*max(0,cos(T*u)),.005,27));for(let i=0;i<2;i++)grid(26,6,(u,v)=>P(u*1.44-.72,3.29+i*.4+.28*v+.26*sin(u*4+i),.002*sin(PI*v),12))}
 else{grid(4,30,(u,v)=>P(.09*(u-.5),3+9.9*v,.002,16));for(let i=4;i<13;i+=1.36){let [x,y,z,b]=P(0,i,.004);bead(x,y,z,.005,.005,.003,15,b)}band(2.53,.54,.007,3);grid(8,4,(u,v)=>P((u-.5)*.32,2.57+.44*v,.009,15))}}
 if(j===9||j===12){grid(36,74,(u,v)=>{let t=1.12+10.42*v,a=T*u;return P(a,t,(C?.014:.009)+(.0005+(C?.004:.002)*max(0,1-abs(t-7)*.51))*sin(5*t+2*cos(a)+sin(a*3)+sin(t*3)),11)});band(11.4,.75,.006,C?27:16);if(!C)for(let i=0;i<3;i++){let [X,Y,Z,B]=P(Math.sign(x)*1.35,10.65+i*.32,.012);bead(X,Y,Z,.004,.005,.005,15,B)}}
 if(j===3||j===6){grid(40,85,(u,v)=>{let a=T*u,t=1.28+13.01*v,r=.006+.003*sin(5*t+3*cos(a)+sin(a*2))*max(0,1-abs(t-7)*.44)+.003*sin(7*t+sin(a)*3)*max(0,t-12)*.5;return P(a,t,r+(C?0:.004*Math.pow(abs(cos(a)),48)),14)});band(13.86,.46,.009,14);grid(3,42,(u,v)=>P(Math.sign(x)*1.57+.034*u,1.7+12.5*v,.01,16))}
 if(j===5||j===8){band(.56,.55,.003,C?15:3);for(let i=0;i<5;i++)grid(14,3,(u,v)=>P((u-.5)*1.53,2.65+i*.36+.079*v,.003,C?15:16));grid(22,3,(u,v)=>P((u-.5)*2.48,1.72+.063*v+.55*cos(u*PI*2),.002,16))}
 }
 if(cel){if(!j){band(2.9,.96,.011,19);band(3.6,.28,.015,18)}if(j===3||j===6){band(12.55,.61,.004,19);for(let i of [5,7,9,11,12])grid(24,5,(u,v)=>P(4*u-2,i+.52*v+.33*sin(3*u+i),.009*sin(PI*v),19));for(let i=-2;i<=2;i++)bead(x+i*.018,.023,-.163+.004*abs(i),.011,.016,.028-i*.003*Math.sign(x),7,j+2)}}
 if(tech&&j<15&&L>6){for(let i=0;i<24;i++){let a=T*i/24,h=.8+((i*7)%5)*.51;for(let m=0;m<3;m++)grid(2,20,(u,v)=>P(a+.025*m+.012*u+.086*min(1,max(0,(v-.36)*13))-.06*min(1,max(0,(v-.78)*15)),h+(L-h-.85)*v,.0016,m?21:20))}
 if(j===9){for(let [h,d] of [[8,.015],[8.45,.021],[9,.019],[11.24,.014],[11.72,.012]])band(h,.4,d,23);grid(28,18,(u,v)=>P(1.54+(u-.5)*(2.9-1.6*v),8.6+3*v,.019-.006*v,23));for(let i=0;i<3;i++)grid(10,10,(u,v)=>P(1.22+i*.32+.075*u,9.3+1.8*v,.021,3))}}
 }
 function trim(body,face){if(civ){features(casual?4:5,grid,bead,line);for(let i=0;i<21;i++){let f=i/20;line([[.032,1.77,-.063],[.02-.066*f,1.786-.022*f,-.082],[.013-.084*f,1.753-.018*f,-.13+.04*f*f],[-.024-.059*f,(casual?1.733:1.667)+.036*f,-.142+.057*f*f]],.0055,casual?24:8,2,.0006)}return}
 for(let s of [-1,1]){
 for(let [w,d,c] of [[1,.004,3],[.87,.007,black?6:3],[black?.78:.72,.01,5]])grid(30,12,(u,v)=>{let t=.5+(u-.5)*w,H=sin(PI*u)**(black?.87:.63);return face(s*(.102+t*(cel?1.25:1.075)),4.62+1.53*t*t+(v-.5)*H*w*(black?2.12:cel?3.22:2.47),d+.005*H*sin(PI*v),c)})
 for(let B=0;B<=(black?1:0);B++){let scale=black?B?1.44:1:tech?.69:.57,c=black?6:tech?23:3
 let badge=(x,y,e)=>body(B*PI+s*x*scale,9.87+y*scale,e,c)
 grid(10,15,(u,v)=>badge((tech?.126:.081)*u*sin(PI*v)**(tech?.32:.74),1.31*v-.78,.007+.004*(1-u*u)))
 for(let path of [[[.025,.32],[.19,.7],[.31,.67],[.39,1.38]],[[.03,.21],[.23,.42],[.34,.3],[.39,.87]],[[.04,.09],[.26,.17],[.33,-.49],[.21,-1.93]],[[.04,.03],[.2,-.18],[.21,-.97],[.11,-2.53]]])for(let i=0;i<3;i++)grid(7,4,(u,v)=>{let [x,y]=path[i],[X,Y]=path[i+1],a=Math.atan2((Y-y)*.2,X-x),w=(tech?.037:.016)*(2*v-1)*(i===2?1-u:1);return badge(x+(X-x)*u-w*sin(a),(y+(Y-y)*u+5*w*cos(a))*(tech?.68:1),.005+.001*sin(v*PI))})}
 }}return {shapeRows,pattern,detail,trim}}
export const loom=`
 let suitCode=spiderBody_cut(c.thing);
 if(suitCode>=91.&&suitCode<=95.){
 let p=c.cloth.xyz;let m=round(tag);let tex=vec2f(p.x+.61*p.z,p.y-.23*p.z)*vec2f(285.,335.);let fade=1.-smoothstep(.32,1.45,length(fwidth(tex)));let cell=abs(fract(tex+vec2f(.5*floor(tex.y),0.))-.5);let weave=fade*smoothstep(.36,.48,max(cell.x,dot(cell,vec2f(.5,.866))));
 if(suitCode==95.){var col=vec3f(.78,.009,.036);if(m==17.){col=vec3f(.009,.026,.21);}if(m==18.||m==19.){col=vec3f(.26,.266,.32)*select(1.,.68,m==19.);col*=.94+.06*sin(p.y*89.+p.x*43.+sin(camera.time*2.+p.z*31.));}if(m==7.){col=vec3f(.87,.41,.27);}if(m==5.){col=vec3f(.99,.98,.91);}let light=dot(n,normalize(vec3f(-.47,.78,-.43)));let dots=length(fract((c.pixel.xy+vec2f(c.pixel.y,-c.pixel.x)*.33)*.225)-.5);col*=select(.37,.84,light>-.04)+select(0.,.21,light>.63);if(light<.15&&dots<.25){col*=.66;}if(m==6.||m==22.||m==3.||abs(dot(n,eye))<.146){col=vec3f(.004,.002,.013);}return Lit(col*.14,c.at,n,1.,0.,col*.88);}
 if(suitCode==91.||suitCode==94.){let gold=suitCode==94.;if(m==5.){return Lit(vec3f(.79,.83,.91),c.at,n,.16,.29,vec3f(.23));}if(m==3.){return Lit(vec3f(.008),c.at,n,.25,.42,vec3f(0.));}if(m==6.||m>=20.){let col=select(vec3f(.32,.35,.39),select(vec3f(.52,.218,.063),vec3f(.83,.49,.115),m!=21.),gold);return Lit(col,c.at,n,.28,.78,col*select(.08,.18,m==23.));}return Lit(vec3f(.017,.017,.024)*(1.-.46*weave),c.at,n,select(.36,.76,gold)+.088*weave,.12,vec3f(.001));}
 let older=suitCode==92.;var col=vec3f(.012,.014,.021);var rough=.81;
 if(m==7.){col=vec3f(.62,.306,.19);rough=.56;if(older&&p.y>1.54&&p.y<1.612&&p.z<-.079){col*=.64+.25*weave;}}
 if(m==8.||m==24.){col=select(vec3f(.024,.012,.008),vec3f(.083,.039,.022),older)*(.83+.17*sin(p.x*757.+p.y*366.));rough=.51;}
 if(m==9.){col=vec3f(.81,.74,.65);}if(m==20.||m==26.){col=vec3f(.31,.085,.058);}if(m==11.&&older){col=vec3f(.036,.026,.023);}if(m==12.){col=select(vec3f(.026,.027,.032),vec3f(.126,.145,.108),older);rough=select(.48,.92,older);}if(m==13.){rough=select(.19,.62,older);}if(m==16.){col=select(vec3f(.031,.035,.047),vec3f(.068,.059,.049),older);rough=.58;}if(m==15.){col=vec3f(.073,.084,.093);rough=.32;}
 if(m==27.){col=vec3f(.026,.019,.017)*(.91+.09*sin(1090.*(p.x+p.z)));}if(m==14.){col=select(vec3f(.015,.017,.025),vec3f(.021,.022,.027),older);}if(m==13.&&!older){col=vec3f(.008,.006,.007);rough=.145;}if(m==11.||m==12.||m==14.||m==16.){col*=.965+.035*sin(714.*(p.x+p.z)+sin(p.y*590.))*fade;}
 return Lit(col*(1.-.14*weave),c.at,n,rough,0.,vec3f(0.));}
`
