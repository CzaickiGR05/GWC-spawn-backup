import {leader} from './leader'
let cache={}
export function lookOf(k,seat){let key=k+(seat?20:0);if(cache[key])return cache[key];let a=JSON.parse(leader.person),B='#121326',Y='#ffc128',S='#afbacc',O='#cb5829',R='#ff1831',c=[B,'#112d60','#202027','#24395a','#20183d','#181723','#2251bc','#333a2d','#344663','#18181d',B][k],trim=[B,Y,B,'#deb05d','#ff9612','#714124',Y,'#ae3523',O,'#924925',Y][k],steel=k===6||k===10,cloth=steel?'metal':[2,5,9].includes(k)?'leather':'knit',w=a.wear=a.wear.slice(0,2),parts=a.also=[],m=a.marks=[]
for(let q of w){q.tone=c;q.matter=cloth}w[1].sleeve=k===9?.01:.57;w[1].close='zip';w[1].closeTone=c
function add(on,...shapes){parts.push({on,blend:0,shapes})}
function box(x,y,z,u,v,d,tone,ang=0,mirror=false,matter='metal'){return {shape:'box',at:[x,y,z],size:[u,v,d],turn:[0,0,ang],tone,mirror,matter}}
function disc(x,y,z,r,tone,mirror=false,matter='metal'){return {shape:'ball',at:[x,y,z],r:[r,r,.014],tone,mirror,matter}}
function mark(on,d,line,width,size=.34,matter='cloth'){m.push({on,side:'front',size,shapes:[{d,line,width,matter}]})}
let cuff=[1,6,7,8,10].includes(k)?trim:B
w.push({kind:'shoes',like:steel||k===8?'armored boot':'work boot',top:'calf',tone:cuff,trim,tone2:B,matter:steel?'metal':'leather',cuff:'turned'},{kind:'gloves',tone:k===8?c:cuff,fingerless:k===8||k===9,top:'forearm',matter:cloth,edge:'band',edgeTone:trim},{kind:'belt',wide:.074,tie:'buckle',tone:trim,trim:B},{kind:'band',on:'neck',wide:.07,tone:c})
if(k===8){delete a.head;a.hide=["head"];a.hair=null;a.face=null;add('head',{shape:'ball',at:[0,.028,0],r:[.127,.174,.129],tone:O},box(0,-.048,.1,.082,.058,.017,B),disc(0,.026,.126,.072,Y),disc(0,.026,.14,.057,B),disc(0,.026,.153,.042,R,false,'glow'));if(!seat)w.push({kind:'cape',tone:c,hem:'calf',flare:.32});for(let side of ['left','right'])add(side+'Shin',disc(0,0,.076,.058,O))}
else{let outer=k===2?'#383847':k===3||k===5?S:trim,wide=k===5?.054:.103,x=k===5?.041:0,h=k===9?.036:k===2?.015:.022
add('head',box(x,-.012,.105,wide,h,.014,outer),box(x,-.012,.121,wide*.96,h*.64,.004,B),box(x,-.012,.126,wide*.95,h*(k===9||k===3?.54:.28),.003,k===10?B:k===9?'#ff7308':k===5?'#ff217b':k===2?'#851324':R,0,false,k===10||k===2?'glass':'glow'),box(.097,-.012,.061,.009,h,.046,outer,0,true))}
if(k===1||k===6){alsoBelt();w.push({kind:'band',on:'thigh',wide:.042,tone:Y},{kind:'legs',hem:.83,fit:.02,tone:Y});add('chest',box(.069,-.075,.107,.018,.146,.01,Y,6),box(-.036,.079,.1,.118,.018,.009,Y,-17),disc(.068,.05,.124,.045,Y),disc(.068,.05,.139,.033,R),...[45,-45].map(q=>box(.068,.05,.151,.005,.03,.004,B,q)))}
function alsoBelt(){add('hips',box(.099,.047,.088,.033,.045,.03,Y,0,true),box(0,.047,.125,.043,.034,.012,R),box(0,.047,.14,.035,.005,.004,B,39,true))}
if(k===2){a.hair.like='side part';a.hair.long=.46;for(let on of ['leftArm','rightArm','leftForearm','rightForearm','leftLeg','rightLeg'])mark(on,'M0 15H100 M0 30H100 M0 45H100 M0 60H100 M0 75H100 M0 90H100','#41414a',6,.17);mark('chest','M0 20L50 50L100 20 M0 55L50 85L100 55','#43434b',3)}
if(k===3||k===8){mark('chest','M0 8L100 92 M100 8L0 92',k===8?'#ceffff':trim,k===3?23:13,.39,k===8?'glow':'cloth');if(k===3){a.hair={like:'tousled',tone:'#784d35',long:.46};a.face.age=24}}
if([4,6,8,10].includes(k))parts.push({like:'shoulder armor',tone:k===8?O:c,tone2:trim})
if(k===4){mark('chest','M0 0L50 86L100 0',trim,18,.36);w.push({kind:'band',on:'arm',tone:trim,wide:.062})}
if(k===5){a.hair={like:'shag',over:'left',long:1.2,tone:'#ab8043'};a.beard={like:'stubble',tone:'#553624'};w.push({kind:'top',tone:B,neck:'v',open:1,collar:'stand',sleeve:.55,hem:seat?'hip':'calf',fit:.29,matter:'leather'});add('chest',box(0,0,.136,.025,.212,.012,trim,-39))}
if(k===6){delete a.head;a.hide=['head'];a.skin.tone=Y;a.face=null;a.hair=null;add('head',{shape:'ball',at:[0,.041,0],r:[.116,.104,.117],tone:c},box(0,-.057,.067,.084,.062,.043,Y),box(.104,.105,0,.005,.081,.005,S));add('chest',disc(.115,-.06,.093,.023,R,true,'glow'));for(let on of ['leftArm','rightArm'])add(on,{shape:'curve',points:[[0,0,.09],[.062,-.146,.11],[0,-.31,.06]],r:[.02,.019],tone:Y})}
if(k===7){a.hair=null;a.face.paint={look:'zombie',tone:'#65664f'};a.skin.tone='#778066';parts.push({like:'beanie',tone:c,on:'crown'});for(let on of ['chest','leftLeg','rightArm','rightLeg'])mark(on,'M9 0L56 51L34 43L82 92 M91 29L59 12',trim,11,.18)}
if(k===9){for(let q of parts[0].shapes.slice(0,3))q.at[2]+=.022;a.hair=null;a.skin.tone='#c6c0bc';add('chest',...Array.from({length:7},(_,i)=>disc(.06+i*.012,-.08+i*.036,.114,.009,S,true)))}
if(k===10){a.hair={like:'spikes',tone:Y};a.skin.tone=Y;for(let on of ['face','chest','leftArm','rightArm','leftLeg','rightLeg'])mark(on,'M0 0H36V38L56 58V100 M20 0V46L41 67V100 M90 0V57H75V100 M100 22H59V0',on==='face'?B:Y,7,on==='face'?.15:on==='chest'?.32:.18)}
return cache[key]=JSON.stringify(a)}
