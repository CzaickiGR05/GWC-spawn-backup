// Detail pass for the front arc. All dimensions in tabletop units.
export function closeup(g,i){
 const {cos,sin,PI}=Math,Q=2*PI,cream='#fff1cc',snow='#e3f6ff',iron='#263446',wood='#874228',sun='#ffc05b',red='#c9322e',mint='#76fcdd',pine='#154843',gold='#e79129',sides=[-1,1]
 const paint=(c,e=.23)=>g.color(c).emissive(c,e),box=(c,x,y,z,w,h,d,e)=>{paint(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])},line=(c,a,b,w,e)=>{paint(c,e);g.cylinder(a,b,w,w,6)},dot=(c,x,y,z,r,e)=>{paint(c,e);g.sphere([x,y,z],r,7)},ring=(c,x,y,z,r,w,e)=>{paint(c,e);g.torus([x,y,z],[0,1,0],r,w,24)},post=(c,x,y,z,h,w)=>line(c,[x,y,z],[x,y+h,z],w)
 function wake(x,z,w,d){for(let j=0;j<23;j++){let a=j*2.4;box(j%3?'#82dcec':snow,x+w*sin(a),.032,z+d*cos(a),.03+.047*(j%4)/3,.006,.012,.45)}}
 function lamp(x,z,y=.144){post(iron,x,y,z,.18,.009);box(sun,x,y+.18,z,.049,.064,.049,1.6);box(iron,x,y+.245,z,.068,.016,.068);dot(gold,x,y+.27,z,.014)}
 function rail(x,z,y,w,n){for(let j=0;j<=n;j++)post(wood,x+w*j/n,y,z,.105,.009);box(cream,x+w/2,y+.093,z,w,.017,.017)}
 function skiff(x,z){dot(cream,x,.066,z,[.133,.044,.055]);post(wood,x,.074,z,.27,.006);paint(snow);g.tri([x,.35,z],[x-.107,.131,z],[x,.131,z]);paint(red);g.tri([x+.012,.298,z],[x+.098,.131,z],[x+.012,.131,z]);wake(x,z,.164,.073)}
 if(i===0){
 for(let j=0;j<14;j++){let a=Q*j/14;post(iron,-.615+.246*cos(a),1.53,.015+.246*sin(a),.102,.008)}ring(iron,-.615,1.632,.015,.246,.01);ring(cream,-.615,1.59,.015,.246,.005)
 for(let j=0;j<4;j++){let y=.43+.274*j;box(iron,-.615,y,.25-.017*j,.074,.126,.019);box(sun,-.615,y+.014,.261-.017*j,.046,.091,.012,1)}
 box(wood,-.615,.16,.265,.132,.205,.023);dot(sun,-.57,.255,.284,.012);rail(-.41,.209,.15,.75,8)
 for(let j=0;j<3;j++){let x=.004+j*.385;for(let k=0;k<7;k++)box(k%2?cream:red,x+.038*(k-3),.344,.009,.038,.034,.098);box(wood,x,.165,.062,.1,.018,.107)}
 for(let j=0;j<4;j++){let x=.32+j*.169,z=.306+.039*(j%2);post(wood,x,.14,z,.161,.008);paint(j%2?red:'#1a9bbd');g.cylinder([x,.28,z],[x,.343,z],.097,.012,10)}
 for(let k=0;k<6;k++){let x=-.239+k*.055;box(cream,x,.293,.984,.009,.108,.01)}
 line(cream,[-.079,.93,.85],[-.49,.196,.847],.005);line(iron,[-.08,.776,.85],[.104,.776,.85],.01);dot(red,-.08,1.017,.85,.023,1);for(let j=0;j<3;j++)post(cream,-.36+j*.067,.201,.949,.105,.007);rail(-.377,.951,.207,.154,3);wake(-.1,.848,.526,.211);wake(-.825,.602,.22,.094);skiff(.99,-.6);lamp(.759,.974,.197)
 for(let j=0;j<4;j++){let x=.026+j*.13,y=1.22+.17*sin(j*4);for(let s of sides)line(cream,[x,y,-.35],[x+s*.061,y+.035,-.36],.009)}
 }
 if(i===1){
 for(let j=-2;j<=2;j++){let x=j*.414,h=[.93,1.267,1.69,1.267,.93][j+2],z=-.56+Math.abs(j)*.205;for(let k=1;k<=3;k++)ring('#a653d5',x,h+.166+.111*k,z,.294-.056*k,.012);for(let k=0;k<10;k++){let a=Q*k/10;box('#ffdc87',x+.228*cos(a),h+.132,z+.228*sin(a),.058,.09,.056)}dot(sun,x,h-.135,z+.235,[.029,.073,.018],1.25)}
 for(let s of sides){for(let j=0;j<5;j++){let x=s*(.45+j*.108);dot('#6fde54',x,.218,.42+.086*sin(j),.091);for(let k=0;k<3;k++)dot(k%2?'#f796ff':'#ffe55c',x+.044*cos(k*2),.308,.42+.086*sin(j)+.044*sin(k*2),.026)}
 for(let j=0;j<5;j++){let x=s*(.56+.076*j);dot('#9affff',x,.098,.657+.02*cos(j),[.067,.032,.079],.61);dot(cream,x,.362+.057*sin(j*6),.639,.021)}
 for(let j=0;j<4;j++){let x=s*(.41+.113*j),z=.742-.045*j;paint(['#f73578','#45fadb','#ffbf12','#8858ff'][j]);g.cylinder([x,.19,z],[x,.269,z],.022,.059,5);g.cylinder([x,.269,z],[x,.298,z],.059,.026,5)}
 }
 for(let j=0;j<34;j++){let a=j*2.4,r=.203*Math.sqrt(j/34);dot(j%2?mint:cream,r*cos(a),.515+r*sin(a),.203,.009+j*.00039,1.5)}
 for(let j=0;j<8;j++)box('#fee197',-.513+j*.145,.94,.023,.074,.144,.079)
 }
 if(i===2||i===5){let x=i===2?.792:0,z=i===2?.54:.24,L=i===2?.785:.84
 for(let j=-7;j<=7;j++){let a=j/15;box(cream,x+L*a,.265,z,.022,.005,.008);for(let s of sides)post('#98b3cb',x+L*a,.28,z+.077*s,.066+.203*(1-Math.abs(Math.abs(a)-.27)/.27),.004)}
 for(let j=0;j<3;j++){let u=x+(j-1)*.178,v=z+.032*(j%2?1:-1);box(j===1?red:sun,u,.269,v,.087,.026,.043);box(iron,u,.295,v,.049,.019,.04);box(cream,u+.043,.281,v,.007,.01,.036,1)}
 }
 if(i===2){
 for(let j=0;j<13;j++){let a=j*.46;dot('#5feaff',.15+.346*cos(a),1.774,.346*sin(a),.011,1.9)}ring(cream,.15,1.775,0,.217,.006)
 for(let j=-3;j<=3;j++)line('#60d6ae',[-.955,.825,.57],[-.955+.19*sin(j*.45),.825+.153*cos(j*.45),.57],.009)
 for(let j=0;j<3;j++){let x=-1.031+(j-1)*.161;for(let k=0;k<(j===1?6:3);k++)box('#a5ff64',x,.301+k*.143,-.358,.029,.073,.014,1.5)}
 for(let k=-1;k<=1;k++)for(let j=-2;j<=2;j++){let x=k*.29,z=j*.31;if((!k&&!j)||k===-1&&j===1)continue;for(let n=-1;n<=1;n++)box('#26384b',x+n*.063,.144,z+.118,.011,.172,.009)}
 skiff(.72,.979);skiff(-.694,.965);for(let j=0;j<4;j++)lamp(-.374+j*.193,1.062)
 // Harbor ferry with two decks and radar
 wake(.056,1.246,.334,.085);dot('#183651',.056,.076,1.246,[.286,.069,.098]);for(let k=0;k<2;k++){box(cream,.034,.116+k*.071,1.246,.391-k*.085,.071,.151);for(let j=-3;j<=3;j++)box('#328cbc',.034+j*.038,.131+k*.071,1.324,.029,.039,.01)}post(red,0,.249,1.246,.104,.025);post(iron,.089,.249,1.246,.145,.008)
 }
 if(i===3){
 for(let j=0;j<8;j++){let y=.155+j*.071;for(let s of sides)line('#834830',[.19+s*.39,y,-.66],[.19+s*.39,y,-.013],.038)}
 for(let s of sides){box(wood,.19+s*.308,.14,.069,.036,.649,.039);rail(.19+s*.258-.088,.103,.168,.176,3)}
 for(let j=0;j<5;j++)box('#824c35',.19,.765+j*.043,-.023,.673-j*.136,.046,.026)
 lamp(.071,.866,.207);paint(red);g.torus([.358,.302,.777],[0,0,1],.092,.021,16);line(wood,[-.391,.238,.514],[-.08,.183,.958],.012);dot(wood,-.08,.183,.958,[.052,.014,.082]);wake(-.281,.735,.174,.478)
 for(let j=0;j<20;j++){let a=j*2.4;dot(j%2?sun:'#ff7422',.7+.081*sin(a),.225+j*.021,.35+.064*cos(a),.018-j*.0006,1.6)}
 for(let j=0;j<3;j++){let a=j*2.1,x=.698+.21*cos(a),z=.351+.217*sin(a);line(wood,[x-.093*sin(a),.206,z+.093*cos(a)],[x+.093*sin(a),.206,z-.093*cos(a)],.046)}
 for(let j=0;j<5;j++){let x=-.93+.058*j;post('#768233',x,.105,.59,.225+.066*cos(j),.007);post(wood,x,.318+.066*cos(j),.59,.086,.014)}rail(-.71,-.509,1.645,.45,6)
 }
 if(i===4){
 for(let j=0;j<7;j++)box('#ac7236',-.372,.326+j*.081,.714,.615,.015,.018)
 box('#693e20',-.371,.287,.789,.148,.356,.038);box(sun,-.326,.42,.812,.024,.025,.018);box('#d7aa68',-.372,.286,.885,.239,.058,.146)
 for(let j=0;j<5;j++){let x=.526+.117*j;for(let k=0;k<4;k++){let z=.108+k*.119;box('#683824',x,.29,z,.112,.038,.116);for(let n=-1;n<=1;n++)box((j+k)%2?'#ffc947':'#a0cc36',x+n*.032,.328,z,.022,.066+.061*Math.abs(sin(j*9+k)),.064)}}
 for(let j=0;j<4;j++){let x=.497+j*.188;box(wood,x,.28,.619,.044,.236,.044);box(sun,x,.524,.619,.046,.062,.046,1.5)}box('#996439',.78,.383,.618,.602,.028,.026)
 for(let j=0;j<24;j++){let x=.508+.257*cos(j*2.4);box('#ef69ff',x,.682+.78*Math.abs(sin(j)), -.254-.074*sin(j*3),.028,.028,.028,1.2)}
 for(let j=0;j<13;j++){let x=-1.168+.045*j,z=.304+.119*sin(j*2);box('#30a341',x,.286,z,.022,.098,.026);box(j%2?red:cream,x,.38,z,.051,.048,.049)}
 for(let j=0;j<9;j++){let x=.238+.06*cos(j*2.4);box('#75defb',x,.04,j*.134,.083,.014,.04,.55)}
 }
 if(i===5){
 for(let j=0;j<4;j++){let x=-1.24+j*.258,z=j===0?.1:.48;box('#452623',x,.142,z+.119,.06,.137,.022);for(let k=0;k<7;k++)box(k%2?red:snow,x+(k-3)*.03,.292,z+.151,.03,.028,.085);for(let k=0;k<6;k++)dot(k%2?sun:'#ff5548',x+(k-2.5)*.037,.318,z+.193,.009,1.6);box(snow,x,.15,z+.168,.129,.022,.06)}
 for(let j=0;j<13;j++){let a=j*Q/12;dot(iron,-.83+.086*sin(a),.866+.086*cos(a),-.017,.008)}
 for(let j=0;j<7;j++){let x=.73+.054*(j-3);for(let k=0;k<11;k++)box((k*13+j*17)%5<2?sun:'#427d90',x,.24+k*.089,.09,.034,.046,.014,.76)}
 for(let j=0;j<3;j++){let x=-.584+.11*j,z=.388;box([red,pine,gold][j],x,.145,z,.097,.091,.087);box(cream,x,.14,z,.015,.099,.091);box(cream,x,.233,z,.1,.012,.016)}
 for(let j=0;j<4;j++)lamp(.419+j*.163,.616);for(let j=0;j<9;j++){let x=-.99+j*.075;dot(snow,x,.122,.695,[.08,.066,.091])}
 }
}
