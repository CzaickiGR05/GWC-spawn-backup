import {cut} from './batCuts'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',surfaces={hide:'cdn/texture-leather.png.pbr.json',armor:'cdn/texture-iron.png.pbr.json',cloth:'cdn/texture-canvas.png.pbr.json'},shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
let era=floor((saga(c.thing)-1.)/23.);
if(era==1. || era==3. || era==9.){
 let nl=dot(s.normal,normalize(vec3f(-.43,.79,.42)));
 let edge=abs(dot(s.normal,normalize(camera.at-c.at)));
 let shade=select(select(.31,.67,nl>-.2),1.,nl>.45);
 s.emissive+=s.color*shade*.72*select(.08,1.,edge>.14);s.color*=.23;
 if(era==1.){s.emissive+=vec3f(.03,.085,.13)*select(0.,1.,edge<.23);}
} else if(era==4.){s.emissive=vec3f(dot(s.color,vec3f(.3,.6,.1))*(.44+.25*s.normal.y));s.color=vec3f(0.);s.metalness=0.;}
`})
export function mesh(m,l,t){build(m,g=>{let k=t.saga,{sin,cos,PI}=Math
function skin(c='#242631',s='hide'){g.surface(s,.26).color(c).roughness(s==='armor'?.36:.67).metalness(s==='armor'?.56:0).emissive('#000',0)}
let steel=(c='#545866')=>skin(c,'armor'),ball=(x,y,z,a,b,c)=>g.sphere([x,y,z],[a,b,c],20),box=(x,y,z,a,b,c)=>g.box([x-a,y-b,z-c],[x+a,y+b,z+c],.004),line=(a,b,r=.002)=>g.cylinder(a,b,r,r,9),both=f=>{for(let s of [-1,1]){g.save();g.scale(s,1,1);f(s);g.restore()}},form=rows=>{for(let i=1;i<rows.length;i++)g.parametric((u,v)=>{let [y,x,z,d=0]=rows[i].map((n,j)=>n*v+(rows[i-1][j]||0)*(1-v));return [sin(u*PI*2)*x,y,cos(u*PI*2)*z+d]},32,1)},plate=(xy,z,h)=>{g.save();g.translate(0,0,z);g.extrude(xy,h,.002);g.restore()}
if((k-1)%23===0){
 const era=(k-1)/23,span=era===2?.406:era===9?.379:[3,4,5].includes(era)?.303:.343
 g.save();skin(['#191a24','#142132','#274458','#0b0920','#252525','#20203e','#21232b','#1e1f29','#465876','#0b1122','#1d2026'][era],[1,3,9].includes(era)?null:[6,7,8,10].includes(era)?'hide':'cloth');g.roughness([5,7,8].includes(era)?.31:.67)
 // From the collar seam over the deltoids and down into the moving cape pleats.
 let mantle=(u,v)=>{let a=(u*2-1)*2.47,b=Math.abs(a),x=sin(a)*(.081+(span-.081)*v),back=Math.max(0,cos(a)),side=Math.abs(sin(a)),t=Math.max(0,Math.min(1,(1.58-b)*1.23)),f=.009*sin(18*a)*v;
 return [x,.595-.04*v-.031*side*v-.102*v**6-.062*t*v**3+.039*sin(v*PI)+f,.004+cos(a)*(.094+(.061+.105*back)*v)+.037*t*v+.019*sin(a*13)*t*v]}
 g.parametric(mantle,104,24);g.tube(Array.from({length:105},(_,j)=>mantle(j/104,1)),.004,8);g.restore()
}
if(k>23){let n=Math.floor((k-1)/23);k-=n*23;if(k!==23)return cut(g,n,k,{form,ball,box,plate,both,line,skin})}
skin()
if(k===1){skin('#30323a','cloth');form([[-.08,.104,.088],[.04,.155,.105],[.22,.143,.098],[.395,.227,.124],[.49,.219,.108],[.546,.09,.074],[.61,.075,.08]])
both(()=>{steel();plate([[.003,.344],[.127,.309],[.201,.371],[.175,.464],[.103,.495],[.003,.473]],-.119,.049);steel('#393c46');for(let i=0;i<4;i++){let h=.346-i*.057;plate([[0,h],[.149-i*.008,h-.041],[.115,h-.102],[0,h-.061]],-.112+i*.004,.026)}steel('#14151a');plate([[0,.435],[.022,.421],[.087,.449],[.163,.41],[.107,.415],[.091,.39],[.051,.401],[0,.379]],-.151,.01);steel();for(let x of [.04,.11])ball(x,.419,-.159,.004,.004,.003);skin();for(let i=0;i<4;i++)line([.038,.51+i*.015,0],[.24,.487,.028+i*.018],.022);for(let i=0;i<3;i++){let x=.058+i*.051;box(x,.057,-.124+i*.015,.024,.057,.03);box(x,.078,-.151+i*.015,.026,.026,.008);steel();ball(x,.061,-.16+i*.015,.005,.005,.004);skin()}});both(()=>{skin('#24252c');for(let n=0;n<6;n++)g.tube([[.066,.562+n*.012,-.063],[.107+n*.009,.543+n*.004,-.067],[.179+n*.012,.507,-.055],[.233+n*.009,.478,.01],[.241,.421,.092]],.012,9);steel('#454856');for(let n=0;n<3;n++){let y=.302-n*.064;plate([[.095,y-.02],[.162-n*.009,y+.032],[.154-n*.009,y-.029],[.11,y-.071]],-.089,.041)}});skin();form([[.015,.174,.126],[.096,.174,.126]]);steel();box(0,.056,-.14,.04,.032,.011);skin();box(0,.056,-.153,.028,.022,.004);form([[.49,.116,.106],[.573,.096,.096],[.643,.121,.11]])}
if(k===2){g.scale(1.1,1.04,1.09);form([[-.262,.079,.078,.01],[-.157,.078,.08,.013],[-.09,.075,.075,.021],[.02,.091,.097,.012]])
g.save();skin('#b78c78',null);g.smooth();function face(u,v){
 let a=(u-.5)*PI*1.33,t=Math.max(0,(v-.52)/.48),W=.082-.011*v-.041*t**1.6-.024*t**12,x=W*sin(a),y=-.049-.089*v,E=(a,b)=>Math.exp(-a*a-b*b),l=v-.347-.046*(x/.031)**2
 let sculpt=.004*E(x/.029,(l+.059)/.048)+.005*E(x/.025,(l-.037)/.058)-.002*E(x/.032,l/.015)+.006*E(x/.025,(v-.786)/.14)-.002*E(x/.004,(v-.78)/.094)-.003*E(x/.019,(v-.54)/.084)
 return [x,y,-.021-.024*t-.002*v-(.085-.027*t-.009*t**9+sculpt)*cos(a)]
}
g.parametric(face,80,64)
for(let i of [-1,1,0]){skin(i<0?'#915f55':i?'#ac7366':'#512f30',null);g.parametric((u,v)=>{let a=2*u-1,w=1-a*a,h=.347+.046*a*a,lip=i<0?-.063*w*(1-.36*Math.exp(-a*a*46)):i?.071*w:.014*w,b=h+(i?v:v-.5)*lip,p=face(.5+a*.096,b);p[2]-=.0006+w*(i?.0013:.002);return p},40,6)}g.restore();skin('#202128');form([[-.057,.084,.111],[-.038,.093,.114],[-.012,.094,.108],[.035,.094,.112],[.075,.087,.098],[.106,.07,.081],[.123,.048,.056],[.13,0,0]])
both(()=>{g.hull([[.057,.084,-.034],[.094,.035,-.035],[.09,.044,.048],[.056,.085,.056],[.089,.198,.004]]);skin('#101015');ball(.034,-.009,-.102,.031,.023,.014);skin('#24252b');g.tube([[.004,.002,-.112],[.023,.012,-.114],[.041,.018,-.108],[.061,.015,-.088],[.076,.009,-.064]],[.006,.009,.01,.009,.005],14);line([.063,.016,-.083],[.078,.073,-.038],.0014);g.tube([[.014,-.016,-.114],[.037,-.022,-.113],[.055,-.02,-.106],[.067,-.01,-.081]],.003,10);skin('#323139');line([.008,-.007,-.115],[.024,-.055,-.114],.001);skin('#202128')});g.hull([[-.026,-.057,-.11],[.026,-.057,-.11],[-.008,-.058,-.134],[.008,-.058,-.134],[0,.01,-.116],[-.017,-.008,-.108],[.017,-.008,-.108]])}
if(k===3){g.scale(1.1,1.04,1.09);both(()=>{
function lid(u,v){let w=sin(u*PI)**.78;return [.021+u*.026,.002*(u-.5)+w*(.0027-.0063*v-.00075*cos(PI*u)),-.1164-.0022*w]}
skin('#8a8077',null);g.emissive('#736863',.054);g.parametric(lid,32,6)
for(let upper of [true,false]){skin(upper?'#241b1a':'#43302a',null);g.parametric((u,v)=>{let [x,y,z]=lid(u,upper?0:1);return [x,y+(upper?1:-1)*.0024*v*sin(PI*u),z-.00045-.00055*sin(PI*v)]},32,5)}
for(let [r,c,z] of [[.0056,'#191719',-.119],[.0047,'#433e36',-.1193],[.0029,'#100f10',-.1196]]){skin(c,null);g.parametric((u,v)=>{let x=r*(u*2-1),h=Math.sqrt(Math.max(0,r*r-x*x));let lo=lid(.5+x/.026,1)[1],hi=lid(.5+x/.026,0)[1];return [.034+x,Math.max(lo,-h)*(1-v)+Math.min(hi,h)*v,z]},24,4)}
skin('#afa59b',null);g.emissive('#c1c3c4',.12);ball(.0325,.0009,-.120,.00058,.00043,.00036)})}
if(k===4){form([[.061,.02,.02],[0,.082,.088],[-.125,.07,.077],[-.294,.048,.054]]);steel('#42454f');ball(0,-.016,0,.095,.095,.098);both(()=>{for(let i=0;i<3;i++){steel(i%2?'#343640':'#464851');g.parametric((u,v)=>{let angle=u*2.7-1.35,r=.098-i*.003+v*.006;return [r*sin(angle),.032-i*.045-v*.057-.02*Math.abs(sin(angle)),-r*cos(angle)]},18,3)}steel('#888893');ball(.05,-.086,-.087,.005,.005,.005)});skin();for(let n=0;n<5;n++)g.torus([0,-.184-n*.019,0],[0,1,0],.062-n*.002,.008,18)}
if(k===5){form([[0,.063,.067],[-.06,.072,.074],[-.26,.045,.048]]);both(()=>{for(let i=-2;i<=2;i++){steel(i%2?'#898c94':'#42434c');line([.067,-.03,i*.022],[.048,-.236,i*.018],.009)}});skin();for(let y of [-.064,-.153,-.214])g.torus([0,y,0],[0,1,0],.078+y*.09,.011,22)}
if(k===6){skin();ball(0,-.04,0,.035,.056,.052);steel();box(0,-.054,0,.036,.015,.043);for(let i=-1;i<=1;i++)ball(0,-.073,.023*i,.041,.021,.016)}if(k===7){line([0,0,0],[0,-.036,0],.012);line([0,-.036,0],[0,-.065,.013],.011)}
if(k===8||k===20){skin('#393b42','cloth');form([[.05,.072,.082],[-.08,.102,.115],[-.24,.087,.092],[-.41,.069,.073]]);skin();for(let y of [-.15,-.258])g.torus([0,y,0],[0,1,0],.112+y*.067,.014,26);if(k===20){box(.093,-.205,0,.035,.098,.062);box(.13,-.157,0,.008,.042,.061)}}
if(k===9){form([[.05,.068,.073],[-.152,.077,.088],[-.369,.058,.062]]);steel();ball(0,-.014,-.066,.074,.091,.039);steel("#383a41");plate([[-.055,.04],[0,.059],[.055,.04],[.05,-.05],[0,-.084],[-.05,-.05]],-.102,.019);skin();form([[-.204,.081,.089],[-.23,.083,.089],[-.31,.069,.078],[-.406,.075,.092]]);ball(0,-.403,-.051,.073,.064,.147);box(0,-.461,-.05,.073,.021,.146);steel("#605e62");for(let i=0;i<9;i++)for(let s of [-1,1])line([s*.033,-.26-i*.013,-.079],[-s*.033,-.274-i*.013,-.086],.004)}
if(k>=10&&k<=17){skin('#191a24','cloth');g.parametric((u,v)=>{let a=u*2-1,f=(k-10+v)/8;let tuck=k===10?(1-v)**2:0;return [a*(.27+.144*f)*(1-.32*tuck),-.192*v,.052*cos(a*17+f)-.14*a*a*(1-f)+.14*f-.103*tuck*(1-a*a)]},48,5)}
if(k===23){
// Each bay spans two reinforced fingers. A swept spar silhouettes the leading edge.
const wing=(u,v)=>{let a=Math.abs(u*2-1),b=Math.min(2,Math.floor(a*3)),h=a*3-b,arc=Math.pow(4*h*(1-h),.72),tip=[1.76,1.41,1.13,.54],front=.55*a*a-.14*sin(PI*a),rear=tip[b]+(tip[b+1]-tip[b])*h-[.36,.34,.37][b]*arc;
return [(u*2-1)*2.05,-(front*(1-v)+rear*v),.052*sin(PI*a*2)-.23*a**4+.13*sin(PI*v)*(1-a*a)+.05*arc*v+.015*cos(12*PI*a)*(1-a)]}
skin(({2:'#274458',3:'#100e27',4:'#252525',5:'#20203e',8:'#212d48',9:'#0b1122'})[Math.floor((t.saga-1)/23)]||'#181b26','cloth');g.parametric(wing,120,24);
skin('#303342');for(let n=0;n<7;n++)g.tube(Array.from({length:17},(_,i)=>wing(n/6,i/16)),.008,7);
for(let v of [0,1])g.tube(Array.from({length:121},(_,i)=>wing(i/120,v)),v?.007:.018,8)
}
if(k===21){steel();both(()=>plate([[0,.026],[.105,.048],[.18,-.021],[.096,.006],[.06,-.025],[0,-.045]],0,.009))}
if(k===22){skin();box(0,0,0,.24,.16,.024);box(0,-.16,.14,.24,.018,.16);for(let i=-8;i<=8;i++)for(let j=0;j<6;j++){steel();box(i*.025,-.136,.048+j*.032,.01,.005,.011)}for(let i=-1;i<=1;i++){skin('#142734',null);g.emissive(i?'#a42623':'#17788f',.7);box(.14*i,0,.026,.067,.122,.003);for(let n=0;n<11;n++){g.emissive('#80f4ff',1);box(.14*i,-.105+n*.005,.031,.04+.018*sin(n),.001,.001)}g.torus([.14*i,.027,.033],[0,0,1],.05,.002,32)}}
})}
