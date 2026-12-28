export function dress(g,id,match,{mat,dot,line,loft,seq}){
const skin='#ac613e',G='#e9ae51',F='#ffdb8e',L='#462114',T='#bb8150',K='#ffdcad',S=Math.sin,C=Math.cos,A=[-1,1],gold=(c=G)=>mat(c,.28,.74),cloth=c=>g.surface('silk',.11).color(c).roughness(.74).metalness(0).smooth()
function band(y,r,d,h,c){cloth(c);loft([[y,r,d],[y+h,r,d]])}
if(id===1){mat(skin);loft([[match?-.03:.061,.172,.14],[.14,.212,.153],[.24,.222,.179],[.35,.24,.172],[.46,.276,.18],[.54,.277,.151],[.592,.216,.114],[.635,.107,.092],[.711,.092,.087]]);if(match){for(let s of A){mat(skin);dot(.113*s,.446,-.102,.146,.088,.083);mat('#844127');dot(.158*s,.412,-.176,.009,.008,.004)}gold(F);loft([[-.136,.07,.1],[-.08,.16,.14],[0,.213,.164],[.098,.213,.161]]);mat(L,.42);loft([[.002,.221,.17],[.146,.222,.172]]);gold();for(let s of A){for(let j=0;j<3;j++){g.save();g.rotate(0,s*(.8+j*.38),0);g.translate(0,.073,-.206);g.box([-.029,-.052,-.009],[.029,.052,.009],.009);g.torus([0,0,-.012],[0,0,1],.021,.004);g.restore()}}
mat('#e1e0db',.23,.82);g.box([-.131,-.033,-.199],[.131,.178,-.161],.039);gold();dot(0,.073,-.202,.101,.089,.015);mat('#f3efeb',.24,.8);g.torus([0,.073,-.218],[0,0,1],.067,.007);gold(F);for(let i=0;i<14;i++)dot(.078*S(i*.449),.073+.078*C(i*.449),-.214,.006);line([[-.039,.09,-.222],[-.022,.049,-.223],[.022,.049,-.223],[.039,.09,-.222],[.015,.072,-.223],[0,.104,-.223],[-.015,.072,-.223],[-.039,.09,-.222]],.006)
for(let s of A){function pt(u,v){return [s*(.354*u),.536+.082*u+.071*v-.056*u**5,-.211+.21*u**3+.065*v]}gold('#ae7129');g.parametric(pt,42,12);gold(F);for(let v of [0,1])line(seq(34,u=>pt(u,v)),.009);for(let j=0;j<8;j++){line(seq(29,u=>{let q=pt((j+.5+.45*C(u*6.28))/8,.5+.37*S(u*6.28));q[2]-=.008;return q}),.004);dot(...pt((j+.5)/8,.5),.012)}line([[s*.34,.573,-.035],[s*.302,.593,.097],[s*.223,.55,.165]],.047)}}else{
cloth(T);loft([[-.115,.078,.089],[-.072,.176,.142],[0,.218,.162],[.055,.215,.16]]);let surface=(u,v)=>{let a=6.283*u,r=.211+.073*v**3+.015*S(v*3),d=.156+.042*S(v*2.6),y=.04+.439*v+.016*S(3.14*u)**2;return [r*S(a),y,d*C(a),u,v]};cloth(K);g.parametric(surface,80,25);cloth('#e7bf8f');for(let j=0;j<28;j++)line(seq(225,u=>{let [x,y,z]=surface(u,j/28);return [x*1.009,y+.004*C(u*452+j*3.14),z*1.009]}),.0038);band(.001,.219,.166,.057,T);band(.044,.22,.168,.009,L)
// Knit from the crochet boundary continuously over the shoulders to the nape.
function yoke(u,v,lift=0){
 let a=Math.PI*2*u,s=S(a),c=C(a),front=Math.max(0,-c),notch=front**3*(1-Math.abs(s)),
 [x,y,z]=surface(u,1),h=1-v,b=h*h,d=2*v*h,e=v*v,
 rx=b*.289+d*.339+e*.118,rz=b*.183+d*.16+e*.102,
 height=b*(y-.004)+d*(.612+.018*c*c)+e*.644
 // Drop the throat and keep the V edges flush to the chest.
 return [s*(rx+lift),height-notch*(.129*e+.056*d)+lift*v,c*(rz+notch*(.07*e+.025*d)+lift),u,v]
}
cloth('#c9905c');g.parametric(yoke,160,22)
cloth('#dca672');for(let j=0;j<144;j++)line(seq(15,v=>yoke(j/144,v,.001)),.0021)
cloth(L);line(seq(161,u=>yoke(u,.012,.002)),.005)
// Folded welt with parallel raised edges, mitered at the V.
cloth('#b77a47');g.parametric((u,v)=>yoke(u,.885+.115*v,.004+.003*S(Math.PI*v)),160,6)
cloth('#e0ab74');for(let v of [.887,.947,1])line(seq(161,u=>yoke(u,v,v===.947?.007:.004)),.0027)
}}
if(id===6){mat(skin);loft([[.09,0,0],[.073,.064,.061],[.026,.095,.098],[-.05,.096,.099],[-.141,.082,.092],[-.22,.083,.085],[-.315,.063,.069],[-.342,.044,.048]]);if(!match){cloth(K);loft([[.103,0,0],[.079,.08,.086],[.014,.104,.106],[-.174,.102,.109]]);band(-.193,.102,.109,.025,T);band(-.173,.103,.11,.009,L)}}
if(id===7||id===17){mat(skin);loft([[.055,.03,.04],[0,.067,.068],[-.075,.078,.071],[-.173,.055,.058],[-.286,.04,.046]]);if(match){gold();loft([[-.272,.051,.053],[-.133,.068,.067]]);gold(F);for(let j=0;j<6;j++)g.torus([0,-.26+j*.022,0],[0,1,0],.052+.0026*j,.004)}}
if(id===10||id===11){if(match)gold('#ffdb98');else cloth(T);if(id===10)loft([[.082,.063,.088],[.012,.112,.128],[-.107,.117,.131],[-.22,.099,.112],[-.38,.083,.084],[-.444,.069,.063]]);else loft([[.058,.062,.061],[0,.084,.088],[-.117,.09,.093],[-.27,.069,.07],[-.39,match?.054:.083,match?.054:.09]]);if(!match)line([[0,0,id===10?-.128:-.088],[0,-.19,id===10?-.118:-.085],[0,-.39,-.086]],.003);else if(id===11){gold();dot(0,0,-.062,.077,.092,.048);loft([[-.118,.094,.097],[-.15,.089,.094],[-.31,.064,.072],[-.383,.07,.071],[-.436,.062,.068]]);mat('#fff2cf');for(let i=0;i<11;i++){let y=-.16-i*.022,z=-.092+i*.0024;for(let s of A)line([[s*.034,y,z],[0,y-.01,z-.008],[-s*.034,y-.02,z]],.003)}}}
if(id===12){if(match)gold();else mat(L,.31);dot(0,.015,-.054,.074,.069,.148);dot(0,.054,0,.064,.069,.081);mat(match?'#fffbed':'#271711');dot(0,-.038,-.055,.076,.019,.154)}
if(id>=21){let shape=(u,v)=>{let t=(id-21+v)/9;return [(u-.5)*(.65+.56*t),-.166*v,.046*C(36*u+.68*t)+.065*S(3.14*u)+.04*t]};gold('#ebbc68');g.parametric(shape,72,7);gold(F);for(let u of [0,1])line([shape(u,0),shape(u,1)],.008);if(id===29)line(seq(72,u=>shape(u,1)),.01)}
}
