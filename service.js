import {soldier} from './ssr'
const serviceLooks=new Map()
export function service(k){let prior=serviceLooks.get(k+101);if(prior&&prior.cut===buildService&&prior.base===soldier.person)return prior.person;let person=buildService(k);serviceLooks.set(k+101,{cut:buildService,base:soldier.person,person});return person}
function buildService(k){if(k>=11&&k<=20)return soldier.person;if(k>=31)return fourthCut(k-31);if(k>=21)return legend(k-21)
let a=JSON.parse(soldier.person),[pants,shirt,,boot,belt,glove]=a.wear,[cap,clip,bags,mask]=a.also,stage=k===1,retro=k===3,stealth=k===4,age=k===5,nomad=k===6,mail=k===7,time=k===8,elder=k===9,cowl=stage||retro,open=stealth||nomad||k>=8
let blue=['','#143e86','#172336','#154878','#1b3245','#182d49','#1b2029','#182841','#20212a','#242f43','#947853'][k],red=nomad?'#39383b':age||cowl||time?'#ac2334':'#602231',cream=stage?'#fff0ce':nomad?'#595659':'#cdcac4',silver=stage?cream:'#d5d9df',dark='#101621',leather=stealth?'#242731':stage?'#942237':retro?'#773c29':'#462d25'
a.also=[];a.marks=[];let w=a.wear=[pants,shirt];pants.tone=shirt.tone=shirt.collarTone=blue;shirt.seamTone=dark
if(open){a.hair={like:k===10?'side part':nomad?'swept undercut':'side part',tone:elder?'#e2ddd6':nomad?'#664733':k===10?'#55392c':'#ac8259',long:k===10?.51:nomad?1.16:elder?.96:.72,bangs:k===10?.48:.28};if(nomad)a.beard={like:'full beard',length:.035,tone:'#563726'};if(elder){a.face.age=94;a.face.brows.tone='#998678';a.face.mouth.curve=.12;a.skin.tone='#ce997e'}}else{
cap.shapes.splice(3,1);cap.shapes.push({shape:'ball',at:[0,-.014,.079],r:[.081,.031,.039],tone:blue});for(let i=0;i<3;i++)if(mask.shapes[8+i]?.at)mask.shapes[8+i].at[0]=.113;
if(!cowl){cap.shapes[2].r=[.012,.034,.05];mask.shapes.splice(13,1)}if(cowl){mask.shapes=mask.shapes.slice(0,12);cap.matter=mask.matter='knit';w.push({kind:'band',on:'neck',tone:blue,wide:.097,matter:'knit'})}else{a.also.push(clip);a.head.ears=.77}
for(let q of [cap,mask])for(let s of q.shapes){if(['#1f3044','#2d4054'].includes(s.tone))s.tone=blue;if(s.tone==='#d0cbc1')s.tone=stage?'#f7dd95':silver}
a.also.push(cap,mask)}
if(k===10){
// Loose damp forelock tapers across the brow, with two finer strands separating from it.
a.hair.part='right';let shapes=[];a.also.push({on:'head',matter:'hair',blend:0,shapes})
function lock(points,tone){shapes.push({shape:'curve',tone,points:points.map(([x,y,z])=>[x/1000,y/1000,z/1000]),r:points.map(p=>p[3]/1000)})}
lock([[-52,87,58,12],[-36,78,87,14],[-10,56,103,9],[15,45,111,6],[24,25,115,4],[18,4,119,2]],'#38241b')
lock([[-43,94,68,10],[-23,78,97,10],[7,56,109,5],[26,39,111,4],[30,20,112,2]],'#493023')
lock([[-38,81,78,8],[-18,52,99,4],[6,42,111,3],[17,27,117,2],[15,17,118,2]],'#452c22')
a.wear=[{kind:'legs',hem:'ankle',fit:.32,crease:true,tone:'#a18a66',matter:'cloth'},{kind:'top',hem:.99,fit:.01,sleeve:.157,neck:'crew',tone:'#eadfca',matter:'knit',edge:'rib',edgeTone:'#d5c6ad'}]}
else if(elder){a.wear=[{...pants,fit:.26,hem:'ankle'},{kind:'top',collar:'shirt',tone:'#e4e6ed',collarTone:'#c4cadb',neck:'crew',sleeve:'long',matter:'cloth'},{kind:'top',fit:.17,open:.24,sleeve:'long',collar:'stand',tone:blue,close:'zip',closeTone:silver,matter:'knit'},{kind:'top',fit:.37,hem:.92,open:1.38,collar:'stand',cuff:'rib',sleeve:'long',close:'zip',closeTone:'#776045',tone:'#c3ab83',matter:'cloth'},{kind:'shoes',like:'dress shoes',tone:leather,matter:'leather'}];let grid='';for(let i=0;i<101;i+=9)grid+=`M${i} 0V100M0 ${i}H100`;a.marks.push({on:'chest',size:.12,at:[0,.45],shapes:[{d:grid,line:'#495369',width:1.5}]})}
else{
boot.tone=leather;glove.tone=age||nomad||cowl?leather:dark;glove.fingerless=age||nomad;glove.top=cowl?'forearm':'wrist';glove.edgeTone=stage||age?red:dark;w.push(boot,glove)
if(!stage&&!time){belt.tone=leather;w.push(belt);for(let s of bags.shapes)if(stealth)s.tone=dark;a.also.push(bags)}
function band(on,tone,wide){w.push({kind:'band',on,tone,wide,matter:'leather'})}
if(cowl){shirt.sleeve=.34;shirt.panel={at:'sleeves',tone:stage?cream:'#aeb6c1',edgeTone:blue};glove.cuffs=false;glove.edge='band';glove.edgeWide=3;if(retro){band('wrist',red,.047);pants.panel={at:'racing',tone:'#74849c'}}else{boot.edge='band';boot.edgeTone='#b03549'}}else{pants.seams='knees';pants.panel={at:'knees',tone:dark,edgeTone:age?red:blue};if(nomad){shirt.sleeve=.342;shirt.cuff='turned'}else if(!time)band('arm',stealth||age?silver:red,age?.073:.038);band('wrist',age?red:time?silver:leather,.065);if(age)band('thigh',red,.02)}
let bib=[],fill=(d,fill,matter='leather')=>bib.push({d,fill,matter}),line=(d,line,width,matter='leather')=>bib.push({d,line,width,matter});a.marks.push({on:'chest',size:.49,at:[0,-.45],shapes:bib});let back=[];a.marks.push({on:'back',size:.46,shapes:back})
if(time){shirt.sleeve=.34;shirt.panel={at:'sleeves',tone:silver,edgeTone:red};shirt.collarTone=red;pants.panel={at:'sides',tone:silver,edgeTone:red};boot.tone=silver;boot.like='armored boot';glove.tone=silver;glove.top='forearm';fill('M8 7H92L87 37L55 60H45L13 37Z','#e4e4e6','metal');line('M10 36L44 61H56L90 36M15 9L50 19L85 9',red,3,'metal');line('M13 59L45 74H55L87 59','#aab1bc',6);line('M56 38L63 24L65 39M59 34H68',dark,1.8);back.push(...bib.slice(0,3))}
else{
if(!stealth){let d='M16 52L50 56L84 52L77 100H23Z';fill(d,cream,'knit');back.push({d,fill:cream});for(let x of [30,50,70]){let path=cowl?`M${x} 54V99`:`M${x} 53l-2 12 3 12 -2 12 1 10`;line(path,red,cowl?10:8);back.push({d:path,line:red,width:8})}}
if(!cowl){for(let y of [65,79,92])line(`M23 ${y}L41 ${y+2}L50 ${y-1}L59 ${y+2}L77 ${y}`,stealth?dark:'#463e41',.8);back.push({d:'M23 4L50 47L77 4M50 47V100',line:leather,width:7})}
if(mail){bags.shapes.splice(3,3);let rows='';for(let y=18;y<51;y+=4)rows+='M20 '+y+'l'+ '3 2 3 -2 '.repeat(10);line(rows,'#587395',.63,'metal');shirt.panel={at:'shoulders',tone:'#344560',edgeTone:red}}
if(stealth)line('M9 29H38M10 39H38M62 29H91M62 39H90',silver,5,'metal');else if(!stage)line('M12 17L50 36L88 17',age?red:retro?silver:dark,retro?3:1.8)
let star=stage?'M50 12L56 27H73L59 37L64 53L50 43L36 53L41 37L27 27H44Z':'M50 19L54 30L66 30L56 37L60 49L50 42L40 49L44 37L34 30L46 30Z';line(star,age?red:stage?blue:dark,4);fill(star,nomad?'#101117':silver,stage||nomad?'knit':'metal');if(nomad)line('M27 26L40 31M61 42L74 49M32 51L42 41','#736b60',.7);else if(!stage)fill('M50 34V19L54 30ZM50 34L66 30L56 37ZM50 34L60 49L50 42ZM50 34L40 49L44 37ZM50 34L34 30L46 30Z','#8d97a4','metal')
if(!cowl){let d='M26 4L21 48M74 4L79 48';line(d,dark,9);line(d,leather,7);line(d,stealth?'#414752':'#755448',.7);line('M19 21H28V26H19ZM72 21H81V26H72Z','#969597',1.1,'metal')}
if(age||mail)for(let on of ['leftArm','rightArm'])a.marks.push({on,size:.105,side:on==='leftArm'?'left':'right',shapes:[{d:'M50 7A43 43 0 1 1 49 7Z',fill:red,line:silver,width:4},{d:'M24 80L60 20V80M37 59H75',line:silver,width:10}]})
}}
return JSON.stringify(a,(key,value)=>key==='mirror'&&!value?undefined:value)}
function legend(n){let a=JSON.parse(buildService([1,3,2,2,6,8,7,2,7,6][n])),[legs,top,boots,belt,hands]=a.wear
let blue=['#344b73','#3059ce','#235184','#202537','#495326','#143771','#5286ac','#231d31','#168bc4','#374760'][n],iron='#262434',steel='#b6c6d4',red='#b12436',gold='#aa7944',cyan='#67f7ff',green='#55ff37',white='#efe9da',lit=n===7?green:cyan,helm=n!==4&&n!==9
let parts={},mm=v=>v.map(x=>x*.001)
function add(on,shape){if(!parts[on]){parts[on]=[];a.also.push({on,blend:0,matter:'metal',shapes:parts[on]})}parts[on].push(shape)}
function ball(on,x,y,z,u,v,w,tone,matter='metal'){add(on,{shape:'ball',at:mm([x,y,z]),r:mm([u,v,w]),tone,matter})}
function spike(on,p,q,r,tone,end=2,matter='metal'){add(on,{shape:'tube',at:mm(p),to:mm(q),r:[r*.001,end*.001],tone,matter})}
let bill=a.marks[0].shapes,H='head';a.marks=a.marks.slice(0,2);top.tone=top.collarTone=blue;legs.tone=n===4?'#815837':n===5||n===8?iron:blue;boots.tone=n<2||n===8?red:n===2?steel:n===9?gold:iron;hands.tone=n===0||n===8?red:n===2?steel:iron;hands.edgeWide=3
if(n===5){let base=JSON.parse(buildService(2));a.also=base.also;a.hair=null}if(helm)for(let q of a.also)if(q.on===H){q.matter=n?'metal':'rubber';for(let s of q.shapes){if(['#172336','#143e86','#154878','#182841','#20212a','#1f3044','#2d4054'].includes(s.tone))s.tone=blue;if(s.tone==='#d0cbc1'||s.tone==='#f7dd95'){s.tone=n===7?green:white;if(n===7||n===5)s.matter='glow'}}}
let line=(d,line,width,matter='metal')=>bill.push({d,line,width,matter}),fill=(d,fill,matter='metal')=>bill.push({d,fill,matter})
if(n>=2&&n!==3){bill.length=0;a.marks[1].shapes=[{d:'M15 13L50 46L85 13M50 46V99',line:iron,width:6}];let star='M50 15L55 28H70L58 37L63 51L50 42L37 51L42 37L30 28H45Z';fill('M12 42L50 53L88 42L78 100H22Z',n===2?steel:n===4?'#65643e':iron);for(let y=58;y<99;y+=12){line(`M23 ${y}l27 5 27 -5`,n===2?iron:'#454553',3);if(n===2)line(`M43 ${y}h14`,cyan,5,'glow')}
if(n===6||n===9)for(let y=14;y<50;y+=6)line(`M13 ${y}l`+'4 3 4 -3 '.repeat(9),n===6?'#9ac7de':'#596581',1.7)
line('M10 20L50 39L90 20M13 42L50 54L87 42',n===4?'#242614':iron,5);line('M10 20L50 39L90 20',n===5?steel:blue,2)
if(n!==9){line(star,iron,5);fill(star,n===4?'#292815':n===7?green:white,n===5||n===7?'glow':'metal');if(n===7)line('M50 15L63 51L30 28H70L37 51Z','#cfff72',2,'glow');else if(n!==5&&n!==4)fill('M50 33V15L55 28ZM50 33L70 28L58 37ZM50 33L37 51L42 37Z',steel)}
if(n===5){line('M23 52L31 98M77 52L69 98',red,4);line('M21 12L29 16M71 16L79 12M17 43L29 49M71 49L83 43',cyan,2,'glow')}}
if(n===0){hands.edgeTone=red;top.panel.tone=white;belt.tone=iron}
if(n===1){top.sleeve=.57;delete top.panel;line('M19 4L25 46M81 4L75 46',iron,7);a.wear.push({kind:'band',on:'thigh',tone:iron,wide:.05})}
if(n===2){ball(H,0,-62,81,78,66,51,'#8392a1');ball(H,0,-80,125,37,4,6,iron);top.panel={at:'sleeves',tone:steel};top.matter='metal'}
if(n===3){a.skin.tone='#72908e';a.head.cheeks=.05;ball(H,0,-72,108,48,43,22,'#290f17');ball(H,0,-39,125,14,14,9,'#161119');for(let i=-4;i<=4;i++)for(let y of [-52,-93])ball(H,i*9,y,130-i*i*.47,4,7,4,'#bfa77e','bone');line('M23 11L38 34L29 30L38 47M76 52L70 70L63 67','#57232a',4,'cloth');top.sleeve=.15}
if(n===4){a.move.jiggle=.45;a.wear.push({kind:'cape',hem:.58,front:.05,flare:.22,tone:'#0b563c',edge:'band',edgeTone:gold,matter:'cloth'});line('M77 11L22 64',gold,2);ball('rightArm',0,-14,0,107,102,124,gold);ball('rightArm',0,-24,112,16,39,10,'#e0b778')}
if(n===6){a.beard={like:'full beard',tone:'#573427',length:.038};top.sleeve=.09;delete top.panel}
if(n===7){a.skin.tone='#b9a3ae';for(let i=0;i<8;i++)for(let s of [-1,1])ball('chest',s*(85+i*17),80+i*9,116-i*6,13,i%2?8:14,9,'#524861')}
if(n===9){a.hair={like:'parted waves',tone:'#d5a761',long:.85};delete a.beard;legs.hem='thigh';legs.tone='#482c29';boots.like='sandals';boots.top='ankle';top.sleeve=.12;top.panel={at:'sleeves',tone:red};for(let i=-2;i<=2;i++)spike('hips',[38*i,10,142],[44*i,-202+Math.abs(i)*30,164],23,'#562e26',21,'leather');ball('hips',0,27,154,69,47,17,gold)}
for(let s of [-1,1]){let side=s===1?'left':'right',arm=side+'Arm',wrist=side+'Forearm',shin=side+'Shin';if([1,2,3,5,7].includes(n))ball(H,34*s,1,117,25,n===1?14:7,12,n===3?'#ffe65a':lit,'glow');if([0,6,7,8].includes(n))for(let j=0;j<3;j++)spike(H,[88*s,9-12*j,4],[s*((n===6||n===7?162:131)-9*j),(n===6||n===7?182:73)-23*j,-45],15,n===6?blue:n===7?iron:white)
if(n===6)spike(H,[85*s,-30,52],[70*s,-181,59],21,blue,6)
if(n===3&&s<0)spike(arm,[0,-39,0],[0,-302,0],79,blue,55,'cloth')
if(n===0){spike(H,[94*s,10,0],[149*s,88,-36],17,white);continue}if(n===3||n===4)continue
let trim=n===9?gold:n===7?iron:steel
ball(arm,0,-36,0,106,97,119,trim);ball(arm,0,-19,0,109,99,120,n===9&&s<0?gold:blue)
if(n===6||n===9){ball(arm,0,-39,115,53,53,18,trim);for(let j=0;j<8;j++)ball(arm,34*Math.cos(j*.785),-39+34*Math.sin(j*.785),131,7,7,5,iron)}
if(n===9&&s<0){for(let j of [-1,1]){spike(arm,[j*48,43,53],[j*115,137,26],33,gold);ball(arm,j*34,-16,121,22,14,12,iron)}ball(arm,0,-58,120,39,47,22,gold)}
if(n===7)for(let j=0;j<3;j++){spike(arm,[s*52,18,j*47-41],[s*(161-j*24),101+j*27,j*65-41],32,iron);ball(arm,40*s,-6,j*31+50,12,13,14,green,'glow');spike(shin,[35*s,-110+j*58,25],[96*s,-71+j*58,46],17,iron)}
spike(wrist,[0,-76,0],[0,-238,0],76,n===8?red:n===2?steel:blue,54);for(let j=0;j<2;j++)ball(wrist,0,-100-j*89,0,77-j*8,21,77-j*8,n===1?white:trim)
if(n===8){ball(wrist,0,-147,61,49,49,21,steel);ball(wrist,0,-147,79,37,37,10,cyan,'glow')}
ball(shin,0,-126,46,64,149,49,n===9||n===2?trim:blue);ball(shin,0,-17,81,61,66,28,trim);if([2,5,7].includes(n))ball(shin,0,-20,109,39,9,7,lit,'glow')}
for(let q of a.also){if(q.on==='hips'&&q.shapes.length>6)q.shapes.length=3
if([0,6,8].includes(n)&&q.on==='head'&&q.shapes[0]?.shape==='ball'&&q.shapes[0].at[1]===.041)q.shapes=q.shapes.filter(v=>v.at[2]<.07);if(q.on==='head'&&q.shapes[0]?.shape==='curve'){q.shapes=q.shapes.slice(0,12);for(let v of q.shapes)if(v.points)for(let p of v.points)p[1]+=.055}
for(let v of q.shapes)if(v.matter===q.matter)delete v.matter}
let pack=()=>JSON.stringify(a,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v)
if(pack().length>8100){a.also=a.also.filter(q=>q.on!=='hips'||n===9);a.marks.length=1}
if(pack().length>8100){for(let q of a.also)if(q.on==='chest'||q.on.endsWith('Arm')&&q.shapes.length>7)q.shapes.length=6}
if(pack().length>8100)a.also=a.also.filter(q=>!q.on.endsWith('Forearm'))
if(pack().length>8100)a.also=a.also.filter(q=>!q.on.endsWith('Shin'))
return pack()}
function fourthCut(i){let a=JSON.parse(legend(0)),[legs,top,boots,belt,hands]=a.wear,b=a.marks[0].shapes,blue=['#166394','#292929','#326bdb','#2967ab','#48566c','#303079','#121424','#354930','#207ec3'][i],red='#b02234',steel='#c4d2df',black='#141523',gold='#b19954',green='#7dff2a',white='#fbfbff',shade=i===4?'#48473c':i===2?'#53397d':i===0?black:blue
legs.tone=shade;top.tone=top.collarTone=blue;top.sleeve=.57;delete top.panel;hands.tone=boots.tone=[0,3,5,8].includes(i)?red:blue;hands.edgeTone=hands.tone;belt.tone=black;a.marks.length=1;a.also=a.also.filter(q=>q.on==='head'&&q.shapes.length>2&&i!==3);for(let q of a.also){q.matter=i===1?'knit':'metal';for(let v of q.shapes){v.tone=v.tone==='#efe9da'||v.tone==='#f7dd95'?i===7?green:white:blue;if(v.tone===green)v.matter='glow'}}
let mm=p=>p.map(x=>x/1000),parts={};function add(on,v){if(!parts[on]){parts[on]=[];a.also.push({on,matter:'metal',blend:0,shapes:parts[on]})}parts[on].push(v)}function oval(on,p,r,tone,matter='metal'){add(on,{shape:'ball',at:mm(p),r:mm(r),tone,matter})}function blade(on,p,q,r,tone){add(on,{shape:'tube',at:mm(p),to:mm(q),r:mm([r,3]),tone})}
let H='head',star='M50 13L56 28H72L59 38L64 53L50 43L36 53L41 38L28 28H44Z',fill=(d,fill,matter='metal')=>b.push({d,fill,matter}),line=(d,line,width)=>b.push({d,line,width})
if(i!==8&&i!==3){b.length=0;fill('M12 39L50 55L88 39V100H12Z',i===1?blue:shade);if(i!==1)for(let y=59;y<99;y+=12)line(`M20 ${y}l30 7 30 -7`,i===7?gold:black,2);if(i===6)fill('M18 22L41 28L45 20L50 28L55 20L59 28L82 22L70 45L61 40L50 54L39 40L30 45Z',white);else if(i===2){fill('M8 10L50 23L92 10L80 43L50 61L20 43Z',steel);line('M22 39L28 28L32 39M68 39L72 28L78 39',red,3)}else{line(star,i===0?red:black,3);fill(star,i===7?green:white,i===7?'glow':'knit')}}
if(i===1){a.skin.tone='#bfbfbf';return JSON.stringify(a)}
if(i===2){oval(H,[0,0,95],[105,29,41],'#ffb234','glow');oval(H,[0,85,14],[106,62,112],steel)}
if(i===3){a.hair={like:'fade',long:.7,tone:'#76462b'};oval(H,[51,2,37],[55,121,85],'#3a4759');oval(H,[41,-7,120],[30,19,13],black);oval(H,[41,-7,133],[21,10,6],'#ff1331','glow');for(let j=0;j<5;j++)oval(H,[65,-47-j*12,72],[29,6,26],steel)}
if(i===4||i===8){top.panel={at:'sleeves',tone:shade};for(let c of [black,i===4?'#75654b':red])line('M22 5L31 96M78 5L69 96',c,c===black?9:5)}
if(i===6){a.move.jiggle=.5;a.wear.push({kind:'cape',hem:.29,flare:.28,tone:'#22263b',front:.08,matter:'cloth'});oval(H,[0,-59,82],[80,63,54],black)}
if(i===0||i===5)oval(H,[0,-51,81],[78,77,62],steel)
for(let s of [-1,1]){let side=s>0?'left':'right',arm=side+'Arm',shin=side+'Shin',wrist=side+'Forearm';if(i===0||i===2){blade(H,[88*s,14,0],[s*161,i?88:208,-40],32,white);blade(H,[95*s,13,7],[s*149,i?77:181,-18],25,blue)}if([0,5,6,7].includes(i))oval(H,[36*s,0,119],[32,10,10],i===6?'#ff9e13':i===7?green:black,i===6||i===7?'glow':'metal')
if(i===5){blade('chest',[s*119,94,-99],[s*479,359,-202],87,blue);blade('chest',[s*112,126,-95],[s*438,331,-162],32,steel)}
if(i===6)blade(arm,[s*27,0,0],[s*147,154,-13],54,black)
if(i===3&&s<0)continue
oval(arm,[0,-41,0],[i===2?147:108,93,124],i===7?gold:i===4?shade:blue);oval(arm,[0,-92,0],[104,25,112],i===7?blue:i===6?black:steel)
if(i===2||i===8)a.marks.push({on:side+'Arm',size:.15,side:s>0?'left':'right',shapes:[{d:star,fill:white}]})
oval(wrist,[0,-139,0],[76,113,79],i===2&&s>0?'#fa6425':hands.tone);oval(shin,[0,-24,68],[77,87,46],i===0||i===5?red:blue);if(i===0||i===5||i===2)oval(shin,[0,-186,40],[79,158,65],i===2?steel:red)
if(i===3||i===7)for(let j=0;j<4;j++)oval(arm,[0,-113-j*23,0],[79,12,86],j%2?black:i===7?gold:steel)}
return JSON.stringify(a)}
