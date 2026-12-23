const shaderProfile='pbr_realistic'
export const universeSkin={name:'Jason Universe',id:'jason_universe',slot:14,firstAppearance:'Jason Universe',category:'Standalone',categoryId:'Standalone',subcategory:'Standalone',isDefault:false,isUnlocked:true,gannoidsValue:1313,shaderProfile,visualTag:'PBR Realistic',visualOverride:{jCut:13,shaderProfile},description:'A modern, weathered incarnation of the Crystal Lake killer clad in a tattered olive work shirt, grimy tee, and a redesigned, blood-marked hockey mask.'}
export const weather=`if(hockey(c.thing)>=208.&&hockey(c.thing)<214.){
 let mar=sin(q.x*83.+sin(q.y*61.)*2.)*sin(q.y*110.+sin(q.z*81.)*3.);
 let grit=fract(sin(dot(floor(q*790.),vec3f(47.,17.,93.)))*1571.);
 let mottled=stain*.31+mar*.21+grit*.38;
 if(hockey(c.thing)==209.){
 color*=clamp(.78+mottled,.21,1.19);
 if(q.z<-.108){let soot=1.-smoothstep(.016,.096,length((q.xy+vec2f(0.,.084))*vec2f(1.38,.71)));color*=1.-soot*clamp(.76-.36*mottled,.13,.86);}
 }else{
 let hem=select(-.29,.018,hockey(c.thing)==208.);
 let soil=1.-smoothstep(hem-.07,hem+.13,q.y+.018*sin(q.x*37.+q.z*19.));
 color*=.98+.054*mar+.075*(grit-.5)+.072*sin(q.y*12.+q.x*18.+sin(q.z*24.))-.21*soil;
 }
 }`
const {sin,cos,abs,sqrt,max,min}=Math
export function ward(g,k,e,p,b){
 const coat=[.436,.036,99],edge=[.52,.038,92],tee=[.566,.046,69],dirt=[.331,.044,64],pants=[.307,.029,62],hide=[.267,.038,52],skin=[.573,.077,43],blood=[.322,.095,27],black=[.104,.006,40],rim=[.244,.023,51],metal=[.606,.015,77],mask=[.851,.041,87],red=[.405,.134,27],ss=[-1,1]
 function cloth(c,rows,n=40,fold=.004){g.color(...c);let prev;for(let [y,w,d,z=0] of rows){let row=[];for(let i=0;i<=n;i++){let a=6.283185*i/n,r=fold*(sin(a*8+4*y)+.6*sin(a*13-y*10));row.push([(w+r)*sin(a),y,z-(d+r)*cos(a)]);if(prev&&i)g.quad(prev[i-1],prev[i],row[i],row[i-1])}prev=row}}
 function scar(x,y,z){p(blood,[[x,y,z],[x+.008,y-.014,z-.002],[x+.005,y-.027,z]],[.003,.002,.0006])}
 if(k===1){
 e(skin,0,.003,.022,.117,.155,.12);e(dirt,0,.038,.043,.119,.127,.105);p(skin,[[0,-.173,.037],[0,-.085,.028]],[.091,.106]);
 for(let s of ss){e(skin,s*.114,-.002,.018,.019,.036,.022);e(blood,s*.123,-.004,.011,.011,.02,.012);scar(.058*s,-.123,-.049)}
 e(rim,0,.023,.022,.128,.021,.131);p(rim,[[0,.146,-.092],[0,.166,-.014],[0,.16,.081],[0,.024,.152]],.016)
 // tailored shell sections, chin to crown. Raised nasal ridge blends into cheeks.
 let rows=[[-.16,.017,-.089],[-.143,.046,-.082],[-.105,.076,-.073],[-.048,.101,-.061],[.02,.118,-.046],[.084,.112,-.041],[.128,.085,-.046],[.151,.038,-.06],[.155,.007,-.061]]
 function profile(y){let i=1;while(i<rows.length-1&&y>rows[i][0])i++;let [a,w,z]=rows[i-1],[b,W,Z]=rows[i],r=(y-a)/(b-a);return [w+(W-w)*r,z+(Z-z)*r]}
 function face(x,y,d=0){let [w,z]=profile(y);return [x,y,z-.102*sqrt(max(0,1-(x/w)**2))+.028*((y+.02)/.17)**2-.028*Math.exp(-((x/.025)**2+((y+.037)/.046)**2))-d]}
 g.roughness(.59);g.color(...mask);let prev
 for(let j=0;j<=80;j++){let y=-.16+.315*j/80,w=profile(y)[0],row=[];for(let i=0;i<=64;i++){let x=w*sin((i/64-.5)*3.141592);row.push(face(x,y));if(prev&&i){let X=abs(x)-.048,Y=y-.019-X*.16;if((X/.031)**2+(Y/.02)**2>1)g.quad(prev[i-1],prev[i],row[i],row[i-1])}}prev=row}
 for(let s of ss){
 e(black,.048*s,.018,-.106,.045,.029,.02);e([.21,.028,65],.045*s,.014,-.126,.012,.006,.003);e(black,.045*s,.014,-.129,.005,.006,.002)
 let loop=[];for(let i=0;i<=32;i++){let a=i*6.283/32;loop.push(face((.045+.032*cos(a))*s,.021+.021*sin(a)+.005*cos(a),.002))}p(rim,loop,.004)
 for(let [x,y] of [[.046,.09],[.046,.068],[.034,-.078],[.018,-.089],[.018,-.108],[.009,-.129],[.041,-.096],[.022,-.057]])e(black,...face(x*s,y,.002),.005,.0056,.004)
 for(let i=0;i<18;i++){let t=i/18;for(let brow of [true,false]){let x=s*(brow?.066*t:.034+.039*t),y=brow?.044+.014*t:-.017-.041*t,w=brow?.008*(1-t)+.0008:.003+.007*t;if(i!==13)p(red,[face(x,y,.0024),face(x+s*.003,y+(brow?.001:-.003),.0026)],w)}}
 b(rim,.108*s,.036,-.073,.012,.016,.04);g.metalness(.6);e(metal,.106*s,.036,-.112,.008,.008,.005);g.metalness(0)}
 b(rim,0,.139,-.137,.016,.025,.006);e(metal,0,.134,-.145,.008,.008,.004);return}
 g.roughness(.94)
 if(!k){e(pants,0,.012,0,.198,.131,.146);p(skin,[[0,.54,0],[0,.756,-.045]],[.119,.095]);scar(-.044,.678,-.126)
 cloth(tee,[[.002,.186,.153],[.035,.201,.163],[.058,.198,.157],[.074,.2,.164],[.22,.184,.157],[.41,.217,.174],[.54,.224,.156],[.597,.142,.131],[.619,.098,.108]])
 g.color(...dirt);g.torus([0,.596,0],[0,1,0],.127,.011,38)
 for(let s of ss){e(coat,.177*s,.514,0,.137,.118,.148);let prev,hem=[];g.color(...coat)
 for(let j=0;j<=27;j++){let t=j/27,y=-.057+.68*t,w=.223+.037*t+.026*cos(t*6.28)-.103*t**14,r=[];for(let i=0;i<=38;i++){let a=.412+.104*t+.048*sin(t*6+s)+(2.799-.104*t-.048*sin(t*6+s))*i/38,h=.009*sin(a*16+sin(y*12))+.005*sin(a*27-y*6);r.push([s*(w+h)*sin(a),y+(!j?.013*sin(i*17+s):0),-(.201+h-.042*t**9)*cos(a)]);if(prev&&i)g.quad(prev[i-1],prev[i],r[i],r[i-1])}if(!j)for(let i=0;i<23;i++){let [x,Y,z]=r[i];p(edge,[r[i],[x+.004,Y-.02-.014*sin(i*24),z]],.0016)}g.color(...coat);prev=r;hem.push(r[0])}
 p(edge,hem,.004);for(let i=3;i<22;i+=4){let [x,y,z]=hem[i];e(s>0?rim:dirt,x,y,z-.003,.009,.009,.005)}
 g.color(...edge);g.quad([.073*s,.651,-.105],[.201*s,.57,-.135],[.137*s,.447,-.193],[.102*s,.53,-.192]);}
 for(let j=0;j<12;j++){let x=.014*j-.077;p(tee,[[x,.022,-.153],[x+.004,-.009-.011*sin(j*7),-.15]],.003)}return}
 if(k<=3){let f=k===3,w=f?.09:.104;e(coat,0,0,0,w,w,w);cloth(coat,[[.023,w,w],[-.08,w+.007,w+.012],[-.146,w,w],[-.171,w+.006,w+.011],[-.185,w-.005,w],[-.217,w+.005,w+.003],[-.254,w-.009,w-.008],[-.266,w,w],[-.29,w-.012,w-.012],[-.302,w-.011,w-.009]],32,.005);
 if(f){e(skin,0,-.341,0,.055,.075,.064);for(let i=0;i<4;i++){let z=i*.029-.05;e(skin,.011,-.389,z,.042,.043,.018);e(blood,.046,-.388,z,.008,.012,.009)}e(skin,-.042,-.35,-.044,.023,.052,.026);scar(.018,-.319,-.058)}return}
 let shin=k===5,w=shin?.093:.108;e(pants,0,0,0,w,w,w);cloth(pants,[[0,w,w],[-.132,w,w+.003],[-.25,w-.006,w-.007],[-.285,w,w],[-.302,w-.008,w-.011],[-.329,w+.001,w],[-.357,w-.007,w-.006],[-.379,w,w]])
 if(!shin){e(pants,0,-.372,0,.094,.083,.099);return}
 g.roughness(.64);b(hide,0,-.409,-.066,.093,.057,.17,.041);e(hide,0,-.371,-.035,.09,.085,.107);b(rim,0,-.463,-.065,.096,.021,.176,.014);for(let j=0;j<8;j++)b(black,0,-.482,.078-.041*j,.092,.008,.012)
 for(let i=0;i<5;i++)for(let s of ss){let z=-.093-.017*i,y=-.309-.01*i;p(dirt,[[-.049*s,y,z],[.049*s,y-.01,z-.018]],.004);e(metal,.049*s,y,z,.005,.005,.005)}
}
