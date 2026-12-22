import {soldier} from './ssr'
const serviceLooks=new Map()
export function service(k){let prior=serviceLooks.get(k);if(prior&&prior.cut===buildService&&prior.base===soldier.person)return prior.person;let person=buildService(k);serviceLooks.set(k,{cut:buildService,base:soldier.person,person});return person}
function buildService(k){
let a=JSON.parse(soldier.person),[pants,shirt,,boot,belt,glove]=a.wear,[cap,clip,bags,mask]=a.also,stage=k===1,retro=k===3,stealth=k===4,age=k===5,nomad=k===6,mail=k===7,time=k===8,elder=k===9,cowl=stage||retro,open=stealth||nomad||k>=8
let blue=['','#143e86','#172336','#154878','#1b3245','#182d49','#1b2029','#182841','#20212a','#242f43','#947853'][k],red=nomad?'#39383b':age||cowl||time?'#ac2334':'#602231',cream=stage?'#fff0ce':nomad?'#595659':'#cdcac4',silver=stage?cream:'#d5d9df',dark='#101621',leather=stealth?'#242731':stage?'#942237':retro?'#773c29':'#462d25'
a.also=[];a.marks=[];let w=a.wear=[pants,shirt];pants.tone=shirt.tone=shirt.collarTone=blue;shirt.seamTone=dark
if(open){a.hair={like:k===10?'side part':nomad?'swept undercut':'side part',tone:elder?'#e2ddd6':nomad?'#664733':k===10?'#55392c':'#ac8259',long:k===10?.51:nomad?1.16:elder?.96:.72,bangs:k===10?.48:.28};if(nomad)a.beard={like:'full beard',length:.035,tone:'#563726'};if(elder){a.face.age=94;a.face.brows.tone='#998678';a.face.mouth.curve=.12;a.skin.tone='#ce997e'}}else{
cap.shapes.splice(3,1);cap.shapes.push({shape:'ball',at:[0,-.014,.079],r:[.081,.031,.039],tone:blue});for(let i=0;i<3;i++)mask.shapes[8+i].at[0]=.113;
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
if(cowl){shirt.sleeve=.34;shirt.panel={at:'sleeves',tone:stage?cream:'#aeb6c1',edgeTone:blue};glove.cuffs=false;glove.edge='band';glove.edgeWide=6;if(retro){band('wrist',red,.047);pants.panel={at:'racing',tone:'#74849c'}}else{boot.edge='band';boot.edgeTone='#b03549'}}else{pants.seams='knees';pants.panel={at:'knees',tone:dark,edgeTone:age?red:blue};if(nomad){shirt.sleeve=.342;shirt.cuff='turned'}else if(!time)band('arm',stealth||age?silver:red,age?.073:.038);band('wrist',age?red:time?silver:leather,.065);if(age)band('thigh',red,.02)}
let bib=[],fill=(d,fill,matter='leather')=>bib.push({d,fill,matter}),line=(d,line,width,matter='leather')=>bib.push({d,line,width,matter});a.marks.push({on:'chest',size:.49,at:[0,-.45],shapes:bib});let back=[];a.marks.push({on:'back',size:.46,shapes:back})
if(time){shirt.sleeve=.34;shirt.panel={at:'sleeves',tone:silver,edgeTone:red};shirt.collarTone=red;pants.panel={at:'sides',tone:silver,edgeTone:red};boot.tone=silver;boot.like='armored boot';glove.tone=silver;glove.top='forearm';fill('M8 7H92L87 37L55 60H45L13 37Z','#e4e4e6','metal');line('M10 36L44 61H56L90 36M15 9L50 19L85 9',red,3,'metal');line('M13 59L45 74H55L87 59','#aab1bc',6);line('M56 38L63 24L65 39M59 34H68',dark,1.8);back.push(...bib.slice(0,3))}
else{
if(!stealth){let d='M16 52L50 56L84 52L77 100H23Z';fill(d,cream,'knit');back.push({d,fill:cream});for(let x of [30,50,70]){let path=cowl?`M${x} 54V99`:`M${x} 53l-2 12 3 12 -2 12 1 10`;line(path,red,cowl?10:8);back.push({d:path,line:red,width:8})}}
if(!cowl){for(let y of [65,79,92])line(`M23 ${y}L41 ${y+2}L50 ${y-1}L59 ${y+2}L77 ${y}`,stealth?dark:'#463e41',.8);back.push({d:'M23 4L50 47L77 4M50 47V100',line:leather,width:7})}
if(mail){bags.shapes.splice(3,3);let rows='';for(let y=18;y<51;y+=4)rows+='M20 '+y+'l'+ '3 2 3 -2 '.repeat(10);line(rows,'#587395',.63,'metal');shirt.panel={at:'shoulders',tone:'#344560',edgeTone:red}}
if(stealth)line('M9 29H38M10 39H38M62 29H91M62 39H90',silver,5,'metal');else if(!stage)line('M12 17L50 36L88 17',age?red:retro?silver:dark,retro?3:1.8)
let star=stage?'M50 12L56 27H73L59 37L64 53L50 43L36 53L41 37L27 27H44Z':'M50 19L54 30L66 30L56 37L60 49L50 42L40 49L44 37L34 30L46 30Z';line(star,age?red:stage?blue:dark,4);fill(star,nomad?'#101117':silver,stage||nomad?'knit':'metal');if(nomad)line('M27 26L40 31M61 42L74 49M32 51L42 41','#736b60',.7);else if(!stage)fill('M50 34V19L54 30ZM50 34L66 30L56 37ZM50 34L60 49L50 42ZM50 34L40 49L44 37ZM50 34L34 30L46 30Z','#8d97a4','metal')
if(!cowl){let d='M26 4L21 48M74 4L79 48';line(d,dark,9);line(d,leather,7);line(d,stealth?'#414752':'#755448',.7);line('M19 21H28V26H19ZM72 21H81V26H72Z','#969597',1.1,'metal')}
if(age||mail)for(let on of ['leftArm','rightArm'])a.marks.push({on,size:.105,side:'outside',shapes:[{d:'M50 7A43 43 0 1 1 49 7Z',fill:red,line:silver,width:4},{d:'M24 80L60 20V80M37 59H75',line:silver,width:10}]})
}}
return JSON.stringify(a,(key,value)=>key==='mirror'&&!value?undefined:value)}
