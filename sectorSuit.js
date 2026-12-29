import {ferris} from "./ferris"
import {gaze} from "./steadyGaze"
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u16',shader=material({}, {},0,{fragment:`let suit=floor(sectorSuit(c.thing)/20.);if(suit==16.){
let id=sectorSuit(c.thing)%20.;let q=c.local;let x=abs(q.x);
if(id==1.||id>5.){
let chest=id==1.;let shoulder=id==7.;let leg=id==12.;let phase=select((q.x+q.z)*670.+sin(q.y*22.)*6.+q.y*91.,(q.y-.35*x+.009*sin(34.*x+q.y*16.))*1560.,chest);
let field=select(select(select(1.-smoothstep(-.34,-.24,q.y),.08,leg),smoothstep(-.15,.012,q.y),shoulder),1.-smoothstep(.08,.19,x-.14*q.y),chest);
let strength=select(field,1.,id==6.||id==9.||id==10.||id==11.||id==14.);
let wire=pow(.5+.5*cos(phase),6.)*(1.-smoothstep(.8,3.5,fwidth(phase)));let pulse=.5+.5*sin(camera.time*2.7+q.y*30.+x*8.);
if(length(s.emissive)<.1&&!(chest&&q.z<-.151&&length(vec2f(q.x,q.y-.334))<.079)){s.color=mix(vec3f(.004,.009,.013),vec3f(.005,.116,.058),strength)*(.62+wire*.62+.11*sin(phase*.32));s.emissive+=vec3f(.005,.14,.062)*wire*(.12+pulse)*strength;s.roughness=.39-wire*.19;s.metalness=.32;}
}else{s.color*=.96+.08*fract(sin(dot(q,vec3f(5432.,7391.,9911.)))*123.);}
}else if(suit>=17.){
let part=sectorSuit(c.thing)%20.;let p=c.local;let grit=fract(52.982*fract(dot(p,vec3f(57.321,913.631,344.223))))-.5;
let patina=sin(p.x*91.+sin(p.y*135.))*cos(p.y*82.+sin(75.*p.z))*sin(p.z*71.+p.y*40.);
let flesh=part==2.||part==5.;let cloth=suit==17.&&part!=3.&&part!=4.;
s.color*=1.+grit*select(.18,.065,flesh)+patina*select(.124,.035,flesh);if(cloth&&!flesh){s.color*=1.+.058*sin(p.y*1850.)*cos((p.x+p.z)*1450.);}if(!cloth&&s.metalness>.14){s.color+=vec3f(.08,.063,.045)*smoothstep(.94,1.34,patina+grit);}
}else if(suit==12.||suit==14.){let l=dot(s.normal,normalize(vec3f(-.45,.75,-.53)));let edge=abs(dot(s.normal,normalize(camera.at-c.at)));let base=s.color;s.color*=.23;s.emissive+=base*select(select(.29,.84,l>-.12),1.22,l>.64)+vec3f(.12,.22,.18)*select(0.,.65,edge<.29);if(edge<select(.145,.25,floor(sectorSuit(c.thing)/20.)==7.)){s.color*=.07;s.emissive*=.055;}}else{let grain=sin(c.local.y*840.)*sin(c.local.x*780.);s.color*=1.+.056*grain;if(suit==16.&&(sectorSuit(c.thing)%20.>5.||sectorSuit(c.thing)%20.==1.)){s.emissive+=s.color*.24*(1.+sin(camera.time*3.+c.local.y*215.));}if(suit==15.&&sectorSuit(c.thing)!=302.&&sectorSuit(c.thing)!=303.&&sectorSuit(c.thing)!=304.&&sectorSuit(c.thing)!=305.){s.metalness=.4;s.roughness=.37;}}`})
import {veteran} from "./veteran"
export function mesh(m,l,t){build(m,g=>{let style=Math.floor(t.sectorSuit/20),i=t.sectorSuit%20,S=Math.sin,C=Math.cos,G='#10bc50',B='#182032',W='#faffff',D='#08101a',F='#eb9962',H='#42241e';if(style===16)return ferris(g,i);if(i===4&&style>=17)return gaze(g,style);if(style>=17)return veteran(g,style===17,i);function col(c,r=.44){g.color(c).roughness(r)}function cut(c,p,w){if((style===13||style===15||style===16)&&((i===2&&(c===D||c==="#063923"||c==="#49312b"))||(i===1&&(c===D||c==="#004934"))||(i===7&&c===D)))return;col(c);g.tube(p,w,9)}function form(c,rows){col(c);g.parametric((u,v)=>{let a=6.283185*u,n=Math.round(v*(rows.length-1)),[y,w,d,z=0,h=0]=rows[n];return [w*S(a),y+h*Math.abs(S(a)),z-d*C(a)]},40,rows.length-1)}function oval(c,x,y,z,a,b,d){col(c);g.sphere([x,y,z],[a,b,d],24)}function badge(y,z,w){col(W);g.cylinder([0,y,z],[0,y,z-.009],w,w,40);col('#009d40');g.torus([0,y,z-.011],[0,0,1],w*.44,w*.113,36);for(let s of [-1,1])g.box([-w*.57,y+s*w*.58-.009,z-.017],[w*.57,y+s*w*.58+.009,z-.009],.002)}
let jade='#056437',coal='#171a1f';G=['#456d32','#a4dbb2','#a62624','#21794c','#057039','#191b20','#616333'][style-12];B=style===17?'#2a3544':coal;F=style===14?'#bb6968':style>=17?'#c98b65':'#da996e';let mask=style===13?G:style===15?'#09452a':style===16?'#00714a':F,glove=[D,W,i===15||i===17||i===18?'#6d8292':'#f2b533',W,G,F,D][style-12]
if(i===1){form(G,[[-.05,.124,.096,0,.13],[.12,.145,.1],[.23,.175,.115],[.345,.226,.127],[.416,.217,.106],[.477,.08,.083],[.52,.076,.073],[.52,0,0]]);for(let s of [-1,1]){oval(G,s*.102,.354,-.079,.117,.086,.077);cut(D,[[s*.007,.303,-.144],[s*.09,.278,-.121],[s*.177,.295,-.119],[s*.219,.36,-.07]],[.001,.004,.003,.0003]);for(let n=0;n<3;n++){let y=.228-.059*n;oval(G,.054*s,y,-.091+.005*n,.061,.044,.033);cut('#004934',[[.15*s,y+.028,-.05],[.108*s,y,-.098],[.089*s,y-.022,-.113]],[.0004,.004,.0003])}}if(style===7||style===6)badge(.36,-.157,.084);oval(F,0,.534,0,.069,.105,.068)}
if(i===2){form(F,[[.0,.026,.044,-.047],[.015,.048,.062,-.026],[.044,.071,.074,-.009],[.094,.078,.086],[.15,.081,.089],[.19,.07,.079],[.22,.043,.05],[.225,0,0]]);for(let s of [-1,1]){oval(F,s*.078,.097,0,.014,.032,.018);cut('#803729',[[s*.082,.115,-.01],[s*.083,.101,-.018],[s*.078,.085,-.016]],.002);cut(D,[[s*.067,.065,-.049],[s*.05,.038,-.074],[s*.027,.017,-.089]],[.0004,.0019,.0004]);if([13,15,16].includes(style)){col(mask,.18);let P=[[0,.126,-.099],[.036,.15,-.089],[.072,.165,-.055],[.08,.107,-.041],[.05,.081,-.082],[.014,.076,-.097],[0,.069,-.108]].map(([x,y,z])=>[x*s,y,z]);for(let n=0;n<P.length;n++)g.tri([s*.032,.112,-.098],P[n],P[(n+1)%P.length]);if(false)cut(D,P,[.002,.003,.002,.002,.001,.002,.001]);}
// Turn the center of the domino out over the bridge, with the alar wings visible below.
let rows=[[.122,.006,-.101,-.098],[.095,.009,-.112,-.098],[.076,.012,-.12,-.097],[.065,.013,-.123,-.1],[.061,.012,-.118,-.097],[.058,.006,-.106,-.093]]
col(style===8?F:mask,.25);g.parametric((u,v)=>{let [y,w,z,l]=rows[Math.round(v*5)];return [s*u*w,y+.005*u*v,z+(l-z)*u**1.6]},9,5)
cut(style===5||style===11||style===8?'#783e32':'#063923',[[0,.059,-.108],[s*.007,.062,-.116],[s*.014,.067,-.101],[s*.022,.077,-.093]],[.0006,.0014,.001,.0001]);oval('#cb7545',s*.01,.063,-.095,.007,.005,.009);cut('#592b23',[[s*.004,.059,-.103],[s*.011,.06,-.103],[s*.015,.062,-.1]],[.0001,.0015,.0002]);cut('#8b402c',[[s*.029,.041+s*.004,-.085],[s*.032,.045+s*.004,-.082],[s*.032,.05+s*.004,-.081]],[.0003,.0012,.0001])}
cut('#ae5939',[[-.013,.028,-.09],[.002,.025,-.092],[.015,.029,-.091]],[.0001,.0017,.0001])}
if(i===3&&style!==12&&style!==14){g.save();if(style===4)g.scale(1,1.14,1);if(style===11)g.scale(.99,.942,.99);
oval('#2c1818',0,.189,.013,.083,.049,.089);oval('#2c1818',0,.151,.048,.078,.083,.054)
// Contoured back comb, short graduated occipital layers taper to nape
for(let i=-9;i<=9;i++){
 let a=i/9,tip=.058+.044*a*a+.004*S(i*14),top=.226-.026*a*a
 function comb(u,v){let angle=a*1.31+u*.135+.17*(1-v)**2+.08*S(5*v+a),w=1-.39*v**6,theta=angle-u*.135*(1-w),y=top+(tip-top)*v+.001*u*u*v**5,r=Math.sqrt(Math.max(.02,1-((y-.149)/.101)**2)),ridge=.005*(1-u*u)*S(3.14*v);return [(.085*r+ridge)*S(theta),y,.022+(.091*r+ridge)*C(theta)]}
 col(['#361d19','#30191a','#41221b','#381c18'][(i+9)%4],.79);g.parametric((u,v)=>comb(u*2-1,v),8,20)
 if(i%3!==0){col('#653927');g.parametric((u,v)=>{let [x,y,z]=comb(.34+.14*u*S(v*3.14),.13+v*.55);return [x+.0005*a,y,z+.0006]},2,13)}
}
// leaf shaped locks along cubic sweeps with a broken copper crest
function lock(p,w,h,c,shine){function point(t,a){let q=1-t,r=Math.sqrt(t)*q*2.59*(1-.15*t),[x,y,z]=p[0].map((v,i)=>v*q*q*q+3*p[1][i]*t*q*q+3*p[2][i]*t*t*q+p[3][i]*t*t*t),k=C(a)*r*w,b=S(a)*r*h;return [x+k,y+b*S(3*t),z-b*C(3*t)]}
col(c,.63);g.parametric((u,t)=>point(t,u*6.283185),14,18);if(shine){col(shine);g.parametric((u,v)=>point(.11+.51*v,1.48+.36*v+u*.25*S(3.14*v)),2,11)}}
for(let s of [-1,1])for(let j=0;j<8;j++){
let y=.121+j*.008;lock([[s*(.075-j*.002),y,-.036-j*.004],[s*.092,y+.028,-.009],[s*(.095-j*.001),y+.022,.055],[s*(.043+j*.002),y-.045,.075]],.009,.014,j%2?H:'#301718',j%3?null:'#92502c')}
// Continuous swept crown, part on the right. Strands follow the curvature of the skull.
function crown(u,v,raise=0){let a=(u-.5)*3.22,b=v*2.94-.13,k=S(b),r=C(a),s=S(a),lift=.017*Math.exp(-((u-.41)**2*16+(v-.31)**2*31)),wave=.0014*S(55*u+v*3)+.001*S(89*u-v*5),z=.009-(.107+wave)*C(b)*(.57+.43*r);return [.088*s-.026*r*r*S(v*5),.161+(.082+wave+raise+lift)*r*k-.026*v**4+.009*r*C(b),z]}
col(style===4?'#143961':'#38211e',.64);g.parametric((u,v)=>crown(u,v),96,36)
for(let j=0;j<16;j++){let u=.046+j*.059;col(style===4?'#137389':['#4a2920','#39201a','#41221c'][j%3],.57);g.parametric((x,v)=>crown(u+.043*(x*2-1)+.013*S(6*v+j*.6),.06+.85*v,.009*S(3.14159*x)*S(3.14159*v)),9,23);col('#88502f');g.parametric((x,v)=>{let t=.19+.28*v+.04*S(j);return crown(u+.013*S(6*t+j*.6)+.005*x*S(v*3.14),.06+.85*t,.0096*S(3.14159*t))},2,13)}
lock([[.028,.169,-.087],[-.018,.252,-.124],[-.078,.222,-.051],[-.093,.18,-.031]],.017,.011,'#45241b','#955731')
lock([[.028,.169,-.087],[-.006,.231,-.131],[-.071,.207,-.075],[-.082,.161,-.053]],.009,.006,'#341917','#784125')
}
if(i===3&&style!==12&&style!==14)g.restore();
if(i===5&&[13,15,16].includes(style)){for(let s of [-1,1]){cut('#955340',[[0,.041,-.093],[s*.009,.042,-.092],[s*.022,.04,-.089],[s*.029,.038,-.084]],[.002,.0027,.0018,.0004]);cut('#b66b55',[[0,.036,-.093],[s*.014,.036,-.091],[s*.026,.038,-.086]],[.003,.0025,.0003])}}else if(i===5){function lip(u,v){let x=2*u-1,z=-.095+.011*x*x,y=.039+(style===7?.004:-.003)*x*x,w=(style===9||style===3?3:1)*(1-x*x);return [.031*x,y+w*v,z]}
for(let [c,low,hi] of [['#d98251',-.008,0],['#401c1d',-.003,.002],['#fff1dc',-.0013,.001]]){col(c);g.parametric((u,v)=>{let q=lip(u,low+(hi-low)*v);q[2]-=c==='#401c1d'?.001:c==='#fff1dc'?.0017:0;return q},24,2)}}
if(i===6)oval(B,0,0,0,.157,.118,.113)
if(i===7){form(B,[[.04,0,0],[0,.084,.081],[-.14,.068,.075],[-.24,.075,.08],[-.323,.046,.05],[-.34,0,0]]);oval(style===2?"#174636":G,0,0,0,.1,.103,.105);oval(B,0,-.182,-.028,.069,.107,.065);cut(D,[[0,-.105,-.096],[.053,-.179,-.071],[.046,-.254,-.053]],[.0001,.003,.0001])}
if(i===8||i===15){oval(B,0,0,0,.055,.064,.055);form(glove,[[.01,.068,.068],[-.02,.066,.068],[-.081,.071,.075],[-.164,.054,.056],[-.25,.037,.039]]);col('#9ebed4');g.torus([0,.009,0],[0,1,0],.067,.004)}
if(i===17)oval(glove,0,-.035,0,.038,.061,.053);if(i===18)cut(glove,[[0,.008,0],[0,-.023,0],[0,-.049,.004],[0,-.066,.009]],[.011,.012,.01,.006]);if(i===9)oval(glove,0,-.035,0,.038,.061,.053)
if(i===10||i===11){cut(glove,[[0,.008,0],[0,-.023,0],[0,-.049,.004],[0,-.066,.009]],[.011,.012,.01,.006]);if(i===11){col(G);g.torus([0,-.013,0],[0,1,0],.013,.004);g.emissive(style===14?'#ffdc19':style===10||style===3?W:'#27ff65',2);oval(G,.014,-.013,0,.009,.012,.012)}}
if(i===12){form(B,[[.058,.063,.063],[0,.088,.094],[-.135,.098,.113],[-.263,.086,.093],[-.391,.058,.067],[-.448,.054,.06]]);oval(B,0,-.416,-.017,.062,.071,.061);oval(B,.022,-.207,-.053,.066,.142,.057)}if(i===13){form(B,[[0,.06,.055],[-.12,.071,.081,.019],[-.28,.042,.048]]);form(style===8?"#02834a":style===2?D:G,[[-.082,.075,.087,.017,-.051],[-.129,.077,.085,.019],[-.276,.05,.056],[-.388,.041,.049]])}if(i===14){oval(style===8?"#02834a":style===2?D:G,0,0,-.042,.058,.064,.122);oval(B,0,-.043,-.046,.059,.026,.125);for(let k=0;k<8;k++)g.box([-.039,-.069,.025-.021*k],[.039,-.059,.035-.021*k],.002)}
if(style===18)mask='#343e2c';if(style===14)mask='#891522';let aged=style>=17,bomber=style===12,work=style===17,cy=style===14,arm=style===15||style===18,film=style===16,tv=style===13,cloth=work?'#78583b':'#416034',steel='#637888',gold='#efb337',glow=cy?'#ffe325':'#3afd76'
function band(y,r,c,w=.007){col(c);g.torus([0,y,0],[0,1,0],r,w,28)}
function pad(c,x,y,z,w,h,d){col(c);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],Math.min(.012,d*.7))}
if(i===1){
if(bomber||work){form(cloth,[[-.04,.173,.145],[.04,.18,.14],[.071,.17,.14],[.21,.2,.157],[.36,.236,.167],[.429,.215,.147],[.482,.098,.085]]);if(work)cut(D,[[0,.475,-.103],[0,.36,-.114],[0,.17,-.15]],[.071,.077,.01]);for(let s of [-1,1]){cut(cloth,[[s*.093,.503,0],[s*.145,.45,-.081],[s*.098,.363,-.162],[0,.16,-.159]],[.035,.048,.024,.003]);cut('#362c24',[[s*.11,.433,-.116],[s*.063,.314,-.167],[0,.18,-.165],[0,-.039,-.149]],.005);pad(cloth,s*.114,.138,-.124,.051,.064,.022);pad('#46382a',s*.114,.194,-.145,.051,.01,.006);for(let n=0;n<5;n++)cut('#584731',[[s*.03,.07+n*.016,-.145],[s*.12,.038+n*.017,-.108],[s*.178,.06+n*.014,-.037]],[.001,.004,.001]);if(bomber){for(let j=0;j<23;j++)oval('#d5bf88',s*(.08+.004*j),.485-.002*j+.007*S(j*3),-.005-.005*j,.024,.029,.026);cut(D,[[s*.18,.438,-.096],[s*.144,.36,-.153],[s*.074,.08,-.139]],[.021,.023,.019]);pad('#dca74c',s*.07,.328,-.167,.042,.014,.009)}}for(let j=0;j<4;j++)oval('#ac8752',.012,.018+j*.044,-.156,.008,.008,.007)}
if(arm||cy){for(let s of [-1,1]){for(let n=0;n<5;n++){let y=.08+n*.055;cut(n%2?G:mask,[[0,y,-.106],[s*.088,y+.023,-.097],[s*.159,y+.041,-.045]],[.035,.042,.018])}cut(G,[[0,.348,-.112],[s*.117,.36,-.089],[s*.205,.395,-.039]],[.077,.093,.062]);if(!aged)g.emissive(glow,.58);cut(aged?'#343d29':glow,[[0,.35,-.194],[s*.123,.384,-.182],[s*.201,.43,-.1]],.004);g.emissive(D,0)} }
if(!work&&!bomber){let z=arm||cy?-.207:-.165;col(aged?'#535f38':D);g.cylinder([0,.353,z+.06],[0,.353,z],.085,.087,40);if(!aged&&!tv)g.emissive(glow,.95);col(aged?'#9aa365':tv?W:glow);g.torus([0,.353,z-.004],[0,0,1],.067,.008);if(cy)oval(gold,0,.353,z,.06,.06,.021);else {g.torus([0,.353,z-.006],[0,0,1],.033,.007);for(let s of [-1,1])pad(aged?'#bbc38a':W,0,.353+s*.044,z-.006,.042,.006,.006)}g.emissive(D,0)}
if(film)for(let n=0;n<19;n++)for(let s of [-1,1])cut(n%4?jade:'#52d88c',[[s*.018,.23+.009*n,-.142],[s*.101,.265+.008*n,-.157],[s*.186,.32+.006*n,-.131]],[.001,.002,.001]);if(tv)for(let n=0;n<5;n++)band(.473+n*.009,.082,G,.005)
}
if(i===3&&bomber){oval(G,0,.163,.013,.109,.096,.12);for(let s of [-1,1]){oval(D,s*.1,.115,.01,.032,.056,.046);oval(G,s*.113,.115,.009,.026,.046,.039);oval(D,s*.044,.109,-.095,.05,.039,.024);oval('#acc9a8',s*.044,.109,-.103,.041,.031,.021);cut(D,[[s*.084,.119,-.033],[s*.065,.052,-.058],[s*.03,0,-.086]],.009)}}
if(i===2){if(cy){col(steel);g.metalness(.64);g.parametric((u,v)=>{let a=u*3.14,b=v*3.14;return [-.085*S(a)*S(b),.122+.116*C(b),-.096*C(a)*S(b)]},24,22);g.metalness(0);for(let n=0;n<10;n++)cut('#732e39',[[.009,.065+.012*n,-.087],[.043,.05+.013*n,-.077],[.061,.072+.01*n,-.055]],.002)}
for(let s of [-1,1]){if(tv)cut('#562c1d',[[0,.052,-.102],[s*.019,.05,-.097],[s*.038,.04,-.086]],[.006,.008,.003]);if(aged){for(let n=0;n<78;n++){let x=.002+n%13*.004,y=.008+.004*Math.floor(n/13)+x*x*5;cut(n%2?'#615044':'#b8afa2',[[s*x,y,-.093+x*x*4],[s*(x+.001),y+.005,-.093+x*x*4]],.001)}for(let j=0;j<3;j++)cut('#955839',[[s*.044,.092-j*.004,-.077],[s*.061,.089-j*.003,-.058]],.0009)}if(!bomber)cut('#49312b',[[s*.012,.121,-.101],[s*.041,.134,-.093],[s*.062,.125,-.069]],[.003,.006,.001])}}
if(i===4&&!bomber)gaze(g,style)
if(i===3&&aged)for(let n=-11;n<12;n++){let x=.006*n;cut(n%3?'#716960':'#b2a79c',[[x,.159,-.087+x*x*6],[x-.011,.208+.012*S(n*3),-.086],[x+.013,.244-.028*(n/11)**2,-.016],[x+.03,.224,.04]],[.001,.011,.009,.001])}
if(i===7){if(arm||cy){for(let n=0;n<3;n++)oval(n===1?mask:G,0,.046-.039*n,0,.124-.006*n,.076,.119-.004*n);if(style===15){g.emissive(glow,1);band(.014,.121,glow,.004)}}if(work||bomber){oval(cloth,0,-.136,0,.096,.19,.101);if(bomber)oval('#b9a83a',0,-.1,-.093,.034,.041,.011)}}
if(i===8||i===15){if(cy||arm||work||bomber){let c=cy?i===8?gold:steel:arm?glove:cloth;for(let n=0;n<7;n++)band(-.027-n*.032,.071-.004*n,c,work||bomber?.009:.013);if(cy||arm)oval(c,0,-.114,-.045,.063,.123,.043)}}
if(i===6&&tv)form(G,[[-.105,.068,.085,0,.054],[0,.164,.129],[.062,.148,.118]])
if(i===12&&aged){oval(B,0,-.392,-.036,.074,.089,.066);for(let s of [-1,1])cut(work?'#475066':'#333829',[[s*.081,0,0],[s*.098,-.156,0],[s*.069,-.37,0]],.005)}

})}
