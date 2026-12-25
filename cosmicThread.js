export const night=`
if(spiderBody_cut(c.thing)==98.){
 let p=c.cloth.xyz;let r=reflect(-eye,n);let t=dot(p,vec3f(1.,.45,.65));
 let wave=.5+.5*sin(43.*t+sin(p.y*117.)+4.*r.x);
 if(tag==6.){let u=dot(p,select(vec3f(1.,.035,.45),vec3f(.22,1.,.24),p.y>1.38&&p.z<.105));let grain=sin(1280.*u+sin(t*113.)+sin(774.*u));let col=mix(vec3f(.022,.006,.016),vec3f(.07,.025,.079),wave)*(.84+.32*grain);return Lit(col,c.at,n,.54,.13,col*.21+rim*vec3f(.065,.028,.043));}
 if(tag==7.){return Lit(vec3f(.46,.245,.075)*(.77+.26*wave),c.at,n,.34,.78,vec3f(.035,.016,.003));}
 if(tag==8.){return Lit(vec3f(.4,.96,1.),c.at,n,.16,.4,vec3f(.31,1.,1.4));}
 if(tag==2.||tag==22.){return Lit(vec3f(.72,.76,.86),c.at,n,.24,.65,vec3f(.22,.23,.26));}
 if(tag==3.){return Lit(vec3f(.037,.041,.054),c.at,n,.3,.68,vec3f(.003));}
 let cell=(p+r*.002)*94.;let h=hash(bitcast<u32>(i32(floor(cell.x)))+u32(300.*floor(cell.y+50.)),bitcast<u32>(i32(floor(cell.z))));let dotStar=1.-smoothstep(.022,.166,length(fract(cell)-.5));let spark=dotStar*step(.47,h.x)*(.9+.6*r.y);
 if(tag==5.){let a=mix(vec3f(.27,.21,.55),vec3f(.8,.9,1.),.46+.33*sin(136.*t+3.*r.y+wave*2.)+.2*r.x);return Lit(a,c.at,n,.16,.37,a*.45+vec3f(spark));}
 let fabric=tag==1.;let mesh=sin(1800.*t)*sin(p.y*1700.);let base=select(vec3f(.005,.005,.011)+vec3f(.005,.005,.016)*pow(wave,6.),vec3f(.014,.013,.018)*(.93+.24*mesh),fabric);
 return Lit(base,c.at,n,select(.236,.69,fabric),select(.36,.05,fabric),base*.29+vec3f(.69,.74,1.)*select(spark,0.,fabric)+vec3f(.034,.032,.061)*rim);
}`
const {sin,cos,PI,abs,pow}=Math,T=PI*2
export function cosmic(grid){
 function gem(x,y,z,w,h,d,b,m){grid(16,10,(u,v)=>[x+w*sin(T*u)*sin(PI*v),y+h*cos(PI*v),z+d*cos(T*u)*sin(PI*v),b,m])}
 return {pattern(rows,f,n){let j=rows[0][4],s=j>=12?-1:1;return [(y,a,c)=>j===2?10:j===0?abs(a)>.8?1:10:j<9?y<.019?7:a*(j<6?1:-1)<-.33?1:0:j>=15?1:y<.96||y>1.32?10:a*s<-.24?1:0,j===2?18:j===0?14:n]},
 detail(rows,p,x){let j=rows[0][4],s=Math.sign(x),l=rows.length-1
 if(j>=3&&j<15){for(let side of [-1,1])grid(4,l*4,(u,v)=>p(s*(PI/2+side*(.99+.38*sin(T*v)+.057*(2*u-1))),v*l,.002,22))}
 if(j===9||j===12){for(let i=0;i<3;i++)grid(40,5,(u,v)=>p(T*u,11.12+i*.43+.15*v+.14*cos(u*T*3+i),.004+.003*sin(v*PI),7));gem(x+s*.036,.889,0,.012,.036,.03,j+1,7);gem(x+s*.046,.89,0,.008,.016,.014,j+1,8);for(let k of [-1,1])grid(4,16,(u,v)=>p(s*(PI/2+k*(.42+.25*sin(v*PI))+.11*u),12+1.8*v,.005,7))}
 },trim(body,face){
 for(let s of [-1,1]){
 for(let [r,e,m] of [[1,.005,3],[.92,.008,22],[.85,.009,3],[.77,.011,5]])grid(32,14,(u,v)=>{let a=.57+r*(u-.5)*.99;return face(s*a,4.67+1.43*a*a+r*(v-.5)*2.67*pow(sin(PI*u),.68),e+.004*sin(PI*u)*sin(PI*v),m)})
 for(let i=0;i<4;i++){let up=i<2?1:-1;grid(6,22,(u,v)=>body(s*(.024+(.166+.102*(i%2))*sin(PI*v*.78)+.017*(2*u-1)*(1-.8*v)),9.8+up*(.2+v*(1.94-.42*(i%2)))+.3*sin(PI*v),.006+.004*sin(PI*u),22))}
 }
 gem(0,1.326,-.147,.016,.031,.009,1,22);gem(0,1.36,-.145,.011,.012,.011,1,22)
 grid(100,8,(u,v)=>body(u*T,2.42+.72*v+.27*sin(PI*2*u)**2,.008,7));for(let k of [-1,1])grid(160,5,(u,v)=>body(u*T,2.8+k*(.27+.085*cos(40*PI*u))+.09*v,.009+.004*sin(v*PI),7))
 gem(0,.982,-.112,.042,.039,.014,.09,7);gem(0,.982,-.124,.028,.025,.006,.09,3);for(let i=0;i<10;i++)gem(.031*cos(T*i/10),.982+.032*sin(T*i/10),-.128,.006,.006,.005,.09,7)
 // swept mantle
 for(let i=0;i<13;i++)grid(88,4,(u,v)=>{let a=T*u,c=cos(a),s=sin(a),f=(i+v)/13;return [(.204-.107*f)*s,1.458-.087*Math.max(0,c)**5+.056*f+.017*s,-(.15-.07*f)*c-.007,1,i===4||i===10?7:6]})
 for(let i=0;i<24;i++)grid(6,40,(u,v)=>{let x=(i+u)/12-1,a=x*PI*6+.55*sin(6*v+2*x);return [x*(.177+.154*v)+.027*sin(6*v+x)*v,1.463-v*(1.16+v**6*(.071*sin(i*17)+.05*cos(x*7)+.046*sin(PI*u))),.112+.126*v+.033*sin(PI*v)+.025*sin(a)+.01*cos(a*3)-.068*x*x*(1-v),25+5.98*v,6]})
 }}
}
export function veil(b,B,C,bone,dt,speed,k,air,seat,duck){let f=b.cosmicFlow??=Array(7).fill(0),target=seat?0:k===20||k===3||k===10||k===19?1:k===4?.21:Math.min(.94,.067*speed+(air?.35:0)+duck*.69),m=time.now
 for(let j=0;j<=6;j++){let u=j/6;f[j]+=((j?f[j-1]:target)-f[j])*(1-Math.exp(-dt*22));let w=f[j];let A=bone(C,0,1.46,.11,-u*(.072+w*1.35+.041*sin(m*3-j)),.14*u*sin(m*4-j),u*(.05*sin(m*2-j*.34)+w*.14*sin(m*6-j*.5)+.18*(b.turn65||0)));if(seat)A=A.map(r=>r.map((v,d)=>d===1?v*.32:d===3?v+.993*r[1]:v));B[25+j]=A}
}
