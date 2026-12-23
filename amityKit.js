// Wardrobe cuts only. Body, facial geometry, motion and rig are always the deployed Brody's.
const tab='police_uniform',standard='default'
function entry(key,name,categoryId,gannoidsValue,description){
 const wet=key==='raft'
 return {id:'brody_'+key,headVersion:2,name,categoryId,subcategoryLabel:null,isDefault:key===standard,isGwcogOriginal:false,
 firstAppearance:wet?'Jaws 2 (1978)':'Jaws (1975)',description,
 shaderProfile:'pbr_realistic',visualOverride:{shaderProfile:'pbr_realistic',modelRef:'brody',materialOverrides:null,accessoryToggles:null,cut:key===standard?null:key,drenched:wet},
 thumbnailAsset:null,gannoidsValue,isUnlocked:true,unlockCondition:null}
}
export const chiefWardrobe={id:'brody',activeSkinId:'brody_default',skinCategories:[{id:standard,label:'Standard',sortOrder:1},{id:tab,label:'Police Uniform',sortOrder:2}],skins:[
 entry(standard,'Bigger Boat',standard,0,'Weathered Orca hunting gear worn out past the shallows—an open work shirt layered over a black crewneck for the open Atlantic.'),
 entry('beach','Beach Day',standard,500,'Off-duty beachwear for keeping a nervous eye on the Amity shoreline from the relative safety of dry sand.'),
 entry('raft','Raft Survivor',standard,1000,'A salt-streaked olive field jacket soaked through during a desperate showdown over Cable Junction.'),
 entry('patrol','Jacketed',tab,850,"Chief Brody's full Amity Island patrol uniform with his navy department windbreaker for brisk coastal mornings."),
 entry('summer','Jacketless',tab,750,"Summer patrol uniform stripped down to rolled sleeves and a chief's badge for frantic Fourth of July beach watches.")
]}
const gilt='#f4c65c',brass='#c29148',ivory='#eee9d8',blue='#264e92',ink='#18191d',chrome='#c5c7c2'
const badgePath='M50 3 Q66 14 85 10 L96 24 Q83 40 89 52 Q91 79 50 98 Q9 79 11 52 Q17 40 4 24 L15 10 Q34 14 50 3Z'
function patch(side,of){return {name:'Amity Police • '+side,on:side+'Arm',of,at:[0,.46],size:of==='Patrol shirt'?.087:.1,matter:'cloth',shapes:[
 {d:'M4 22Q50 -9 96 22L86 67Q79 84 50 98Q21 84 14 67Z',fill:'#1e2938'},
 {d:'M7 24Q50 -5 93 24L83 66Q78 82 50 94Q22 82 17 66Z',fill:blue,line:gilt,width:4},
 {d:'M21 40L23 26L29 23L32 35M22 34L30 31 M36 34L34 21L40 28L45 18L46 32 M51 18V32 M56 18L67 21 M62 20L60 33 M71 22L74 31L81 26M74 31L72 37',line:'#ffe37d',width:2.7},
 {d:'M21 57V44H28V50H21 M32 43H39V56H32ZM43 43V56H50 M54 43V56 M68 43H60V56H68 M79 44H72V57H79 M72 50H78',line:'#ffe692',width:2.5},
 {d:'M38 64H62L59 78L50 85L41 78ZM25 63L35 65L36 73L25 69ZM75 63L65 65L64 73L75 69Z',fill:gilt},
 {d:'M47 77L51 65L55 77Z',fill:blue}
]}}
function flap(side){return {on:'chest',of:'Patrol shirt',at:[side*.63,.167],size:.078,shapes:[{d:'M6 31H94V57L50 71L6 57Z',fill:'#b3a482',line:'#928567',width:1.7},{d:'M45 52L48 48H53L56 52V56L53 59H48L45 56Z',fill:'#73634c',matter:'metal'}]}}
const badge={name:'Chief shield',on:'chest',of:'Patrol shirt',at:[.54,.515],size:.054,matter:'metal',shapes:[
 {d:badgePath,fill:brass,line:'#594332',width:3},{d:'M50 9L82 16L90 24Q77 43 83 53Q84 73 50 92Q16 73 17 53Q23 43 10 24L18 16Z',fill:'#eabc62',line:'#fff4b2',width:3},
 {d:'M19 28Q50 12 81 28L75 38Q50 28 25 38Z M28 65Q50 78 72 65L69 75Q50 87 31 75Z',fill:'#6f4b29'},
 {d:'M50 35L55 46L69 47L58 56L61 69L50 61L39 69L42 56L31 47L45 46Z',fill:ivory,line:brass,width:2},{d:'M44 48H56V58H44Z',fill:blue}
]}
const box=(at,size,tone,matter,round=.004)=>({shape:'box',at,size,tone,matter,round})
const tube=(at,to,r,tone,matter='metal')=>({shape:'tube',at,to,r:[r,r],tone,matter})
const holster={name:'Duty leather',matter:'leather',on:'hips',blend:0,shapes:[
 box([-.13,.012,.049],[.034,.071,.031],'#241e1a','leather',.016),box([-.13,.047,.067],[.036,.031,.019],'#332b24','leather',.012),box([-.13,.027,.084],[.013,.027,.005],ink,'leather'),tube([-.13,.022,.085],[-.13,.022,.093],.006,brass)]}
const radio={name:'Clipped VHF',on:'hips',blend:0,shapes:[box([.124,.031,.058],[.034,.063,.026],ink,'plastic',.008),box([.124,.052,.087],[.035,.034,.007],'#28292b','plastic'),box([.124,.052,.096],[.026,.002,.002],ink,'rubber'),tube([.105,.091,.06],[.105,.11,.06],.009,'#1c1d21','plastic'),tube([.141,.09,.057],[.141,.202,.057],.0035,ink,'rubber'),box([.124,.004,.086],[.022,.006,.002],chrome,'metal'),...[-2,-1,1,2].map(i=>box([.124,.052+i*.009,.096],[.026,.002,.002],'#0b1014','plastic',.001))]}
const watch={name:'Deck watch',on:'leftForearm',at:[0,-.204,0],blend:0,shapes:[
 {shape:'ring',r:.032,thick:.009,tone:'#271f1c',matter:'leather'},tube([.027,0,0],[.04,0,0],.022,chrome),tube([.04,0,0],[.042,0,0],.0185,ivory,'cloth'),tube([.042,-.005,0],[.043,.011,.007],.0016,ink),tube([.042,0,0],[.043,.009,-.01],.0016,ink),tube([.035,0,.02],[.035,0,.024],.003,chrome)]}
function uniform(a,coat){
 const shirt={kind:'top',name:'Patrol shirt',tone:'#aa9d7f',matter:'cloth',fit:.275,neck:coat?'crew':'v',hem:.977,collar:'shirt',collarTone:'#b7aa8a',sleeve:.189,cuff:'turned',tone2:'#c9bd9f',ruche:.43,seams:'yoke',seamTone:'#998d70',close:'buttons',closeTone:'#786549',pockets:coat?[]:['chest'],pocketTone:'#b0a282'}
 a.wear=[{kind:'legs',tone:'#928365',matter:'cloth',fit:.26,hem:'floor',crease:true,pockets:['back','slant']},{kind:'shoes',like:'dress shoe',matter:'leather',tone:'#241f1c',trim:'#373537',tone2:'#141416'},{kind:'top',name:'Undershirt',neck:'scoop',sleeve:.094,hem:.99,fit:.04,tone:'#dfdacc',edge:'band',edgeWide:.45,edgeTone:'#ded9c9'},shirt]
 if(coat)a.wear.push({kind:'top',name:'Amity patrol shell',matter:'cloth',fit:.49,tone:'#161c29',lining:'#212434',collar:'stand',collarTone:'#171f2e',neck:'v',sleeve:.49,cuff:'rib',tone2:'#111c2e',hem:.986,ruche:.48,close:'zip',closeTone:'#7c7056',seams:'yoke',seamTone:'#202532',pockets:['slant'],pocketTone:'#142031',edge:'rib',edgeTone:'#131e31'})
 a.wear.push({kind:'belt',name:'Duty belt',tone:'#211e1c',matter:'leather',wide:.049,at:.978,tie:'buckle',trim:chrome})
 a.also=coat?[holster]:[holster,radio];a.marks=coat?[patch('left','Amity patrol shell'),patch('right','Amity patrol shell')]:[patch('left',shirt.name),flap(1),flap(-1),badge]
}
function deck(a,wet){
 a.wear=[{kind:'legs',matter:'cloth',tone:wet?'#e5e0c9':'#a28964',fit:wet?.4:.36,hem:wet?.697:.649,pockets:['back','slant'],edge:'hem',edgeTone:wet?'#b5b39e':'#ae976d',wet:wet?.74:0},{kind:'shoes',like:'sneaker',matter:'cloth',tone:wet?'#676963':'#8f8370',trim:'#eee3ce',tone2:'#f2ecdd',dirt:.22,wet:wet?.68:0}]
 if(wet){delete a.face.glasses
 a.wear.push({kind:'top',name:'Cable Junction shell',fit:.59,hang:'loose',neck:'crew',collar:'stand',collarTone:'#527063',matter:'cloth',tone:'#637c6f',lining:'#454f47',sleeve:.404,cuff:'turned',tone2:'#698071',hem:.866,close:'zip',closeTone:'#495b4e',seams:'yoke',seamTone:'#536056',pockets:['slant'],pocketTone:'#687262',edge:'hem',edgeTone:'#596459',ruche:1.85,wet:.68},
 {kind:'belt',name:'Salvage line',at:.996,wide:.016,tone:'#ddd6bf',edge:'cord',edgeTone:'#cfc5a9',tie:'knot',matter:'cloth'})
 }else{a.wear.push({kind:'top',name:'Raglan',tone:'#25273a',matter:'cloth',neck:'crew',sleeve:.153,fit:.41,hem:.975,ruche:.58,panel:{at:'sleeves',tone:'#222538',edgeTone:'#313347'},edge:'band',edgeWide:.57,edgeTone:'#1d2031',tone2:'#27293d'},
 {kind:'belt',name:'Saddle leather',at:.98,wide:.019,tone:'#6b432c',matter:'leather',tie:'buckle',buckle:.82});a.also=[watch]}
}
// Keep Bigger Boat’s hair in every costume, even at Cable Junction.
export function tailor(a,cut){if(cut!=='raft')a.face.glasses={...a.face.glasses,tone:'#665246',size:1,clear:.95};a.also=[];a.marks=[];if(cut==='patrol'||cut==='summer')uniform(a,cut==='patrol');else deck(a,cut==='raft')}
