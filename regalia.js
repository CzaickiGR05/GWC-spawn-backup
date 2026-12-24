import {royalFold} from "./royalFold"
// Local coordinates of the existing monarch skeleton
export function regalia(g,m,i){
const white=m===190,lord=m===191,ribbed=m===192,wild=m===193,iron=m===194,santa=m===195,pand=m===196,abs=m===197,plate=iron||pand||abs||white
const court=lord||ribbed,forest='#194133'
const cloth=['#dddeda',forest,forest,'#403334','#1b2535','#cd1727','#076243','#0c4838'][m-190],dark='#111622',gold='#cf9940',silver='#dae4ec',steel=white?'#aabacb':abs?'#495562':iron?'#8699b8':'#acb7c3',edge=court||pand||santa?gold:white?'#b2c2d1':abs?'#73828a':silver,fur=wild?'#483d3b':'#fffaf0',skin='#d6966c',light=iron?'#93faff':'#46ff99',leather='#332832',S=[-1,1],{cos,sin}=Math
function paint(c){let metal=[steel,gold,silver,edge].includes(c);g.color(c);g.metalness(metal?.79:0);g.roughness(metal?.34:.84);g.emissive(c,c===light?3:0)}
function ball(c,x,y,z,a,b=a,d=a){paint(c);g.sphere([x,y,z],[a,b,d],14)}
function line(c,p,r=.005){paint(c);g.tube(p,r,7)}
function box(c,x,y,z,a,b,d){paint(c);g.box([x-a,y-b,z-d],[x+a,y+b,z+d],Math.min(a,b,d)*.44)}
function ring(c,rows,n=32){paint(c);let prev;for(let [y,w,d,z=0,x=0] of rows){let q=Array.from({length:n},(_,j)=>[x+w*sin(j*6.283/n),y,z-d*cos(j*6.283/n)]);if(prev)for(let j=0;j<n;j++){let k=(j+1)%n;g.quad(prev[j],prev[k],q[k],q[j])}else for(let j=2;j<n;j++)g.tri(q[0],q[j-1],q[j]);prev=q}for(let j=2;j<n;j++)g.tri(prev[0],prev[j-1],prev[j])}
function coin(c,x,y,z,r,n=24){paint(c);g.cylinder([x,y,z+.015],[x,y,z-.01],r,r*.9,n)}
function tufts(x,y,z,w,h){for(let j=0;j<22;j++){let a=j*2.4;ball(fur,x+w*sin(a),y+h*cos(a)*.55,z+.033*cos(3*a),.037,h*(.45+.4*sin(j)**2),.04)}}
function panel(c,pts){paint(c);for(let j=2;j<pts.length;j++)g.tri(pts[0],pts[j-1],pts[j])}
if(!i){
ring(wild?skin:plate?steel:cloth,[[-.12,.194,.145],[.12,.166,.132],[.32,.211,.154],[.46,.258,.171],[.54,.25,.135],[.604,.132,.11],[.69,.088,.084]])
if(!iron&&!abs){ring(wild?leather:cloth,[[-.209,.25,.198],[-.14,.245,.188],[.108,.187,.154]])
 if(white||pand||wild){for(let s of S)line(wild?leather:edge,[[s*.102,.09,-.166],[s*.128,-.21,-.207],[s*.145,-.54,-.236],[0,-.594,-.24]],.009);panel(cloth,[[-.103,.09,-.166],[.103,.09,-.166],[.145,-.54,-.236],[0,-.594,-.24],[-.145,-.54,-.236]]);for(let j=0;j<10;j++){let y=.01-j*.052,z=-.194-j*.006;line(wild?leather:edge,[[-.072,y,z],[0,y-.026,z],[.072,y,z]],.004);if(white)for(let k=-2;k<=2;k++)line(steel,[[k*.022,y,z],[k*.022+.008,y+.012,z],[k*.022,y+.019,z]],.002)}}}
for(let s of S){
 if(plate){for(let j=0;j<6;j++){let y=.54-j*.07,w=.24-j*.013,z=-.202+j*.006;panel(j%2?steel:edge,[[0,y,z],[s*w,y+.044,-.096],[s*w*.92,y-.034,-.112],[0,y-.089,z-.002]]);line(pand?gold:white?edge:dark,[[0,y-.087,z-.006],[s*w*.64,y-.018,z+.027],[s*w*.92,y-.034,-.113]],.006);if((pand||abs)&&j>1)line(light,[[s*w*.73,y-.04,-.14],[s*w*.96,y,-.105]],.004)}
 if(pand)for(let j=0;j<4;j++)line(gold,Array.from({length:24},(_,k)=>[s*(.109+(.061-.002*k)*sin(k*.31)),.473-j*.036+.054*cos(k*.31),-.199+.019*sin(k*.31)]),.005)
 if(iron){coin(dark,s*.163,.501,-.168,.045);coin(light,s*.163,.501,-.18,.032)}
 }else if(wild){ball(skin,s*.12,.443,-.109,.138,.093,.084);for(let j=0;j<3;j++)ball(skin,s*.064,.332-j*.074,-.135,.068,.046,.043);line(leather,[[s*.168,.58,-.125],[s*.09,.438,-.212],[-s*.14,.182,-.17]],.021);for(let j=0;j<5;j++){let x=s*(.014+j*.03),y=.526+j*j*.003;paint('#ffebba');g.cylinder([x,y,-.213],[x*.9,y-.077+j*.007,-.224],.013,.001,9)}}
 if(court){box(cloth,s*.127,-.055,-.152,.056,.074,.017);box(cloth,s*.127,-.011,-.17,.061,.023,.012);for(let j=0;j<5;j++)ball(gold,s*.045,.43-j*.064,-.172+j*.007,.009);line(gold,[[s*.12,.58,-.127],[0,.419,-.175],[0,.16,-.147]],.005);if(ribbed)for(let j=1;j<13;j++){let x=j*.014;line('#234b3d',[[s*x,.18,-.15+x*x*2],[s*x,.458,-.174+x*x*1.45]],.003)}}
 if(!wild){line(santa?'#113f32':cloth,[[s*.084,.601,.075],[s*.24,.548,.024],[s*.186,.537,-.107]],.078);if(!santa&&(!ribbed||s>0)){coin(edge,s*.187,.543,-.18,.061);coin(steel,s*.187,.543,-.193,.05);coin(edge,s*.187,.543,-.205,.032,6)}}
 if(white||wild||santa)tufts(s*.213,.554,-.074,.131,.067)
 if(lord&&s<0)for(let j=0;j<3;j++)line(gold,Array.from({length:28},(_,k)=>[-.193+.085*sin(k*.233),.516-(.117+.021*j)*sin(k*.116),-.174+.034*sin(k*.233)]),.007)
}
if(court)for(let j=-13;j<=13;j++)ball(edge,j*.014,.46+.076*(j/13)**2,-.195,.01,.007,.008)
if(iron){coin(dark,0,.409,-.206,.082,6);coin(silver,0,.409,-.216,.068,6);coin(light,0,.409,-.23,.051,6)}
if(santa){for(let j=0;j<14;j++)ball(fur,0,.47-j*.048,-.184,.039);tufts(0,-.195,-.139,.205,.044)}
ring(court?gold:white?cloth:dark,[[.038,.206,.178],[.132,.199,.174]])
box(edge,0,.086,-.182,.072,.047,.016);box(court||white?gold:dark,0,.086,-.201,.058,.034,.006);if(!ribbed)line(white?silver:edge,[[0,.126,-.213],[.045,.086,-.213],[0,.047,-.213],[-.045,.086,-.213],[0,.126,-.213]],.006)
if(pand||abs)for(let s of S)for(let j=0;j<4;j++)ball(edge,s*(.089+j*.027),.087,-.167+.017*j,.008)
}
if(i===1){if(!white&&!court)ball(dark,0,0,0,.126,.161,.121)
if(!wild&&!santa){let rows=[[-.205,.194,.177,.117],[-.09,.16,.175,.095],[.032,.154,.18,.093],[.123,.145,.163,.075],[.182,.122,.143,.041],[.211,.095,.109,0],[.222,.063,.077,0],[.226,.028,.037,0],[.228,.001,.001,0]],prev;for(let [y,w,d,h] of rows){let a=Math.asin(h/w),q=Array.from({length:39},(_,j)=>{let r=a+(6.283-2*a)*j/38;let t=Math.min(1,d/.143);return [w*sin(r),y+.048*cos(r)*t,-.024*t-d*cos(r)-.048*t*Math.max(0,cos(r))**6+.032*t*Math.max(0,-cos(r))**2]});if(prev){paint(cloth);for(let j=0;j<38;j++)g.quad(prev[j],prev[j+1],q[j+1],q[j]);for(let j of [0,38])line(pand?gold:cloth,[prev[j],q[j]],.011)}prev=q}}
if(white||court)return
ring(steel,[[-.129,.066,.082,-.043],[-.094,.097,.104,-.029],[.046,.118,.126,-.013],[.118,.094,.1,-.013],[.146,.047,.05]])
for(let s of S){let pt=(x,y,z)=>[s*x,y,z];panel(steel,[pt(0,.04,-.154),pt(.094,.079,-.108),pt(.099,.115,-.059),pt(0,.139,-.11)]);panel(dark,[pt(.006,.039,-.156),pt(.097,.069,-.114),pt(.079,.009,-.134),pt(.014,.006,-.163)]);line(iron?light:abs?'#9ce5af':'#baa990',[pt(.025,.022,-.16),pt(.069,.034,-.142)],iron?.007:.003);panel(steel,[pt(.018,.006,-.16),pt(.095,.019,-.117),pt(.104,-.024,-.106),pt(.062,-.089,-.131)]);panel(steel,[pt(0,.049,-.154),pt(.021,-.032,-.154),pt(0,-.027,-.185)]);line(dark,[pt(.094,.016,-.128),pt(.061,-.035,-.145),pt(.055,-.096,-.132)],.004);for(let y of [.088,-.015,-.082])ball(edge,s*.078,y,-.116,.006)
 if(wild){line(leather,[pt(.09,0,-.087),pt(.132,0,0),pt(.08,0,.11),pt(.205,-.038,.22),pt(.32,-.022,.29)],.012)} }
box(steel,0,-.067,-.133,.056,.03,.012);box(iron?light:dark,0,-.065,-.148,.048,.006,.003);if(abs||pand)for(let j=-3;j<=3;j++)box(dark,j*.012,-.071,-.148,.003,.012,.003)
if(santa){ring(cloth,[[.101,.15,.152],[.171,.143,.14],[.236,.092,.088,0,.052],[.23,.043,.05,0,.153],[.152,.01,.01,0,.2]]);ball(fur,.2,.142,0,.056);for(let j=0;j<25;j++)ball(fur,.135*sin(j*.25),.11,.138*cos(j*.25),.04);for(let j=-6;j<=6;j++){let x=j*.016;ball(fur,x,-.151+Math.abs(x)*.59,-.144,.036,.119-Math.abs(x)*.71,.044);ball(fur,x,-.051-Math.abs(x)*.43,-.186,.025,.021,.03)}}}
if(i===2||i===4){let arm=i===2,w=arm?.088:.109,c=wild?skin:plate&&arm?steel:arm&&court?cloth:plate?steel:court?dark:cloth;ring(c,[[arm?-.34:-.443,w*.76,w*.8],[-.22,w,w],[0,w*1.04,w],[.071,w*.69,w*.75]])
 if(arm&&plate){ball(steel,0,.015,0,.128,.113,.143);for(let j=0;j<4;j++)ring(j?steel:edge,[[-.063-j*.054,.121-j*.009,.143-j*.013],[-.015-j*.054,.116-j*.009,.135-j*.013]])}
 if(!arm&&plate)for(let j=0;j<4;j++){let y=-.081-j*.079;ring(steel,[[y-.073,.105,.112],[y,.114,.123]]);line(abs?dark:edge,[[-.091,y,-.076],[0,y-.046,-.125],[.091,y,-.076]],.006)}
 if(!arm&&lord)for(let s of S)line(gold,[[s*.105,0,0],[s*.109,-.223,0],[s*.084,-.413,0]],.006)
 if(!arm&&(abs||wild))for(let j=0;j<3;j++)box(wild?leather:steel,0,-.07-j*.057,-.1,.097,.048,.021)
 if(arm&&pand)for(let s of S)line(gold,[[s*.073,.102,-.04],[s*.116,.036,-.059],[s*.122,-.032,-.058],[s*.074,-.091,-.114],[0,-.024,-.149]],.007)
 if(arm&&wild)tufts(0,.031,0,.094,.065)}
if(i===3||i===5){let hand=i===3,c=court?dark:wild?leather:steel,w=hand?.079:.102;ring(c,[[hand?-.258:-.446,w*.76,w*.83],[-.178,w,w],[-.056,w*1.04,w*1.07],[.018,w*.75,w*.77]])
 for(let j=0;j<4;j++){let y=-.057-j*(hand?.052:.085),r=w*(1.11-j*.079);ring(court&&hand?gold:plate&&j===0?edge:c,[[y,r,r],[y+.024,r*.97,r*.97]])}
 if(hand){if(wild||santa)tufts(0,-.212,0,.052,.039);ball(wild?skin:c,0,-.301,0,.069,.078,.071);for(let j=-2;j<=2;j++)ball(wild?skin:c,.023*j,-.343,-.031,.016,.044,.029);if(iron)coin(light,0,-.31,-.068,.033)}else{ball(c,0,-.423,-.058,.103,.071,.178);box(dark,0,-.474,-.064,.103,.019,.163);ball(c,0,0,-.081,.097,.094,.051);if(ribbed)for(let j=0;j<3;j++)box(gold,.047,-.081-j*.085,-.078,.019,.011,.008);if(pand)for(let s of S)line(gold,[[s*.071,0,-.125],[0,-.165,-.109],[s*.04,-.35,-.078]],.009)}}
if(i===6){let prev;for(let j=0;j<=24;j++){let v=j/24,q=Array.from({length:41},(_,k)=>{let u=k/20-1;return [u*(.318+.24*v),.59-v*(1.36+(wild?.145*sin(k*8):.033*cos(10*u))),royalFold(u,v,cos(15*u))]});if(prev)for(let k=0;k<40;k++){paint(pand&&(k===0||k===39||j===24)?gold:santa?'#10362b':abs?'#12382f':cloth);g.quad(prev[k],prev[k+1],q[k+1],q[k])}prev=q}}
if(i===7||i===8)ball(light,0,0,0,.038,.095,.038)
}
