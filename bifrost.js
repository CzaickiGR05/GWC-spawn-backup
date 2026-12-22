import {heir} from './heir'
import {vanaheimHair} from './nineRealms'
const black='#111220',silver='#d4e7f6',red='#d11b2a',gold='#ffbf36',blue='#1542a5',sky='#74caf7',ice='#59f3ff',yellow='#ffdb24'
function make(k){
 const a=JSON.parse(heir.person),[legs,boots,mail,armor,belt,cuff,rim]=a.wear
 const add=(name,on,shapes,matter='metal')=>a.also.push({name,on,shapes,matter,blend:0}),ball=(tone,at,r,mirror=true)=>({shape:'ball',at,r,tone,mirror}),bar=(tone,at,size,z=0,mirror=true)=>({shape:'box',at,size,tone,turn:[0,0,z],mirror}),wire=(tone,points,r,mirror=true)=>({shape:'curve',tone,points,r:[r,r],mirror})
 let earth=k===11,gym=k===12,guard=k===13,royal=k===14,party=k===16,king=k===17,mad=k===18,classic=k===19,simon=k===20,comic=k>=19,helmet=royal||k>=17
 a.also=[];a.hair=helmet?{}:vanaheimHair
 if(earth||gym){Object.assign(a.body,{bulk:1.21,wide:1.18,belly:gym?.82:.55,waist:.12,muscle:.65});a.beard={like:'long beard',length:gym?.16:.084,tone:'#765030',moustache:.92}}
 if(party||classic){a.beard=null;a.face.age=26;a.face.mouth.curve=.34}
 if(gym){a.wear=[{...legs,tone:'#434351',fit:.63},{kind:'shoes',tone:black,trim:'#deded9'},{kind:'top',neck:'scoop',strap:.057,sleeve:"none",fit:.32,tone:'#a6a5aa',ruche:.23},{...cuff,wide:.071,tone:red,matter:'knit'}];a.also.push({name:'Trucker',on:'crown',like:'cap',tone:red,tone2:'#ffffff',size:1.14});add('Patch','crown',[bar('#fffef3',[0,-.019,.131],[.084,.041,.007],0,false)],'cloth');a.marks=['STRONGEST','AVENGER'].map((text,i)=>({text,on:'crown',of:'Patch',size:.149,bold:true,at:[0,-.005-.027*i],tone:i?blue:red}))}
 else if(guard){a.wear=[legs,{...boots,tone:'#573627',trim:'#956747',closeTone:'#ae8562'},belt,{kind:'top',name:'Tour',sleeve:'cap',tone:'#fff6dc'},{kind:'top',tone:'#862e20',trim:'#bb6044',collar:'peak',matter:'leather',sleeve:0,open:1.48,fit:.32,close:'snaps',closeTone:gold}];a.marks=[{on:'chest',of:'Tour',size:.205,shapes:[{d:'M8 49 A42 42 0 1 1 92 49Z',fill:red},{d:'M0 74L32 34L50 58L62 36L100 74Z',fill:'#229490'},{d:'M50 15L36 50H49L43 86L66 42H54L62 15Z',fill:yellow}]}]}
 else if(k===15){a.wear=[{kind:'legs',hem:'thigh',tone:black},{kind:'top',neck:'one',strap:.114,sleeve:0,tone:'#10627b',ruche:.86},{kind:'skirt',tone:'#422470',hem:'thigh',flare:.34,trim:'#8065a3'},{kind:'belt',tone:'#31295a',wide:.128,tie:'none'}];add('Drape','chest',[wire('#622d87',[[.125,.152,-.1],[.139,.16,.041],[.09,.069,.143],[-.031,-.037,.155],[-.149,-.137,.067]],.047,false)],'cloth')}
 else {
 let trim=earth?'#565968':classic?yellow:mad?'#536a94':simon?sky:gold,base=royal||simon?blue:black
 Object.assign(armor,{tone:base,seamTone:trim,collarTone:base,matter:royal||simon?'metal':'leather'});legs.tone=classic?'#146dce':simon?gold:black;boots.trim=trim;belt.tone=trim;rim.tone=trim;boots.tone=classic?yellow:simon?gold:base
 a.wear=[legs,boots,armor,belt,cuff,rim]
 if(earth){a.wear.splice(2,0,{...mail,print:{kind:'scales',size:.022,tone:'#71727a'}});add('Plait','head',[{shape:'coil',tone:'#a17643',at:[0,-.222,.135],up:.118,out:[.009,.021],r:.013,turns:3,mirror:true},bar('#c09952',[0,-.213,.136],[.023,.009,.022],0,false)],'hair')}
 if(royal||party){a.wear.push({kind:'plate',on:'shins',tone:base,trim},{kind:'plate',on:'forearms',tone:base,trim});add('Gates','chest',[wire(trim,[[.146,.136,.091],[.049,.062,.18],[.009,-.014,.177],[.065,-.091,.164],[.031,-.16,.124]],.013),bar(red,[.148,.14,.013],[.075,.019,.126])])}
 if(king){Object.assign(armor,{collar:'ruff',collarTone:'#687e9a',sleeve:'long',cuff:'lace',tone2:'#70839f',close:'buttons',closeTone:gold,puff:.31});a.wear=[legs,boots,armor,belt];add('Ruff','neck',[{...ball('#72869e',[0,-.031,.119],[.028,.055,.053],false),repeat:{n:20,about:'y',middle:[0,0,0]}}],'cloth')}
 if(mad){a.beard={like:'full beard',length:.052,tone:'#492e28'};a.face.eyes.iris=ice;armor.sleeve='long';a.marks=['leftArm','rightArm','leftLeg','rightLeg','leftShin','rightShin'].map(on=>({on,round:true,size:.235,at:[0,-.16],shapes:[{d:'M0 0L100 100M0 100L100 0M0 50L50 0L100 50L50 100Z',line:ice,width:3,matter:'glow'}]}))}
 if(comic){cuff.tone=red;rim.tone=black;boots.close='none';for(let on of ['leftShin','rightShin'])add('Jackboot',on,[{shape:'tube',tone:black,at:[0,.052,0],to:[0,-.067,0],r:[.142,.103]},{shape:'ring',at:[0,-.104,0],r:.085,thick:.01,tone:black,repeat:{n:7,step:[0,-.04,0],grow:.96}}]);if(classic)add('Wings','hips',[bar(yellow,[.058,.08,.126],[.069,.014,.021],24),ball(gold,[0,.07,.139],[.04,.04,.02],false)])}
 if(simon){let print={kind:'scales',tone:sky,size:.042};armor.print=print;a.beard={like:'full beard',length:.059,tone:yellow};a.wear=[legs,boots,{...mail,tone:gold,print:{kind:'stripes',tone:'#8d480f',size:.022}},armor,{kind:'skirt',hem:'thigh',flare:.42,tone:blue,print,trim:sky},belt,{kind:'gloves',tone:gold}];add('Vambrace','rightForearm',[{shape:'tube',at:[0,-.048,0],to:[0,-.244,0],r:[.119,.065],tone:silver,ridges:{n:9,deep:.012}}])}
 let discs=[];for(let [x,y,z,r] of [[.12,.076,.174,king||simon?.068:.053],[.096,-.026,.174,.043],[.08,-.132,.168,.038]].slice(0,king||simon?1:party?2:3)){
 let c=mad?ice:classic?sky:simon?silver:earth?'#474956':royal?black:gold
 discs.push(ball(earth?black:trim,[x,y,z],[r,r,.018]),{...ball(c,[x,y,z+.012],[r*.85,r*.85,.014]),matter:mad?'glow':'metal'})}
 add('Medals','chest',discs)
 }
 if(helmet){let metal=classic?silver:mad?'#232038':gold,cap=royal?blue:mad?black:king?silver:metal,hair=comic?yellow:'#ce9b5a'
 let parts=[ball(cap,[0,-.037,-.012],[.126,.104,.139],false),wire(metal,[[0,-.088,.132],[.065,-.065,.123],[.116,-.08,.07]],.014),wire(metal,[[.011,-.072,.136],[.038,.012,.114],[.074,.043,.032]],.01)]
 if(!classic)parts.push(bar(metal,[.096,-.142,.072],[.017,.081,.047],-14),bar(metal,[0,-.102,.134],[.014,.046,.015],0,false))
 if(royal||simon)parts.push(wire(metal,[[.003,-.143,.144],[.073,-.144,.12],[.11,-.118,.076]],.011))
 for(let i=0;i<4;i++)parts.push({shape:'slab',mirror:true,at:[.122+i*.017,-.005-i*.026,-.008-i*.023],size:[.107,.274-i*.033],tone:comic?silver:i%2?cap:metal,turn:[-19,27,-16],thick:.016,d:mad?'M0 100L38 54L21 33L95 0L67 68L90 53L49 99Z':royal?'M0 98Q60 50 98 0Q77 83 29 100Z':'M3 100Q0 40 97 0Q77 78 30 100Z'})
 add('Winged helm','crown',parts);add('Mane','head',[ball(hair,[0,-.122,-.09],[.112,.166,.06],false),wire(hair,[[.083,-.064,-.046],[.13,-.153,.05],[.126,-.241,.115],[.158,-.285,.142]],.034)],"hair")}
 return JSON.stringify(a)
}
export const bifrost=['Battle of Earth','Strongest Avenger','Guardian of the Galaxy','New Asgard Protector','Omnipotence City','Party Prince','1602','Mad Viking','Classic','Battle Armor'].map((name,i)=>{let k=i+11,category=k<16?'MCU':k<19?'What If':'Comics',shaderProfile=k<16?'pbr_realistic':k<19?'cel_animated':'cel_comic';return {name,category,categoryId:category,slot:k+1,id:'thor_'+category.replace(' ','').toLowerCase()+'_'+name.toLowerCase().replaceAll(' ','_'),isUnlocked:true,isDefault:false,shaderProfile,weaponLoadout:k<16?'stormbreaker':'mjolnir',visualOverride:{thorCut:k,modelRef:make(k),shaderProfile},description:['Final stand','Training montage','Ravager','New Asgard','Olympian disguise','Only child','King of England','Cosmic thunder','Silver Age','Simonson'][i]+' • '+(k<16?'Stormbreaker':'Mjolnir'),firstAppearance:['2019','2022','2022','2022','2022','2021','2023','2024','1962','1987'][i]}})
