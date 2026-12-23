// Quint's cast record owns the body, head and movement. Only wardrobe cuts live here.
function skin(key,name,price,description){
 const base=key==='default'
 return {id:'quint_'+key,name,categoryId:'default',subcategoryLabel:null,isDefault:base,isGwcogOriginal:false,
  firstAppearance:'Jaws (1975)',description,gannoidsValue:price,isUnlocked:true,unlockCondition:null,thumbnailAsset:null,
  shaderProfile:'pbr_realistic',visualOverride:{shaderProfile:'pbr_realistic',modelRef:'quint',cut:base?null:key,materialOverrides:null,accessoryToggles:null}}
}
export const orcaWardrobe={id:'quint',activeSkinId:'quint_default',skinCategories:[{id:'default',label:'Standalone',sortOrder:1}],skins:[
 skin('default','Iconic',0,"Quint's salt-stained Orca hunting gear—weathered cap, open field jacket, and a shark hunter's glare."),
 skin('bandana','Bandanaed Killer',1000,'Cap off, bandana tied, and leather gloves on—Quint stripped down for serious business on the open deck.'),
 skin('cozy','Cozy Sweater',850,"Heavy marled wool and a salt-scuffed work apron worn down at Quint's shack while boiling shark jaws and rigging gear."),
 skin('town','Town Hall Meeting',500,"Landlubber jacket and cap for crashing Amity's emergency town meeting—chalkboard scratch sold separately.")
]}
const band='Folded kerchief',navy='#131a25',pearl='#dcdccf'
function kerchief(){return {on:'head',name:band,matter:'cloth',blend:0,tone:navy,shapes:[
 {shape:'lathe',at:[0,.045,-.006],flat:1.14,profile:[[.083,-.018],[.098,-.0195],[.101,-.017],[.100,-.012],[.102,-.006],[.101,-.001],[.099,.007],[.1,.015],[.098,.019],[.082,.018]],turn:[-4,0,-1]},
 {shape:'ball',at:[-.018,.036,-.122],r:[.025,.016,.018],turn:[-16,2,22],tone:'#1e2531'},
 {shape:'curve',points:[[-.023,.041,-.125],[-.063,.026,-.14],[-.103,-.008,-.15],[-.15,-.041,-.159]],r:[.006,.008,.007,.0015],flat:2.4,twist:58},
 {shape:'curve',points:[[-.009,.04,-.124],[.002,.008,-.139],[-.01,-.025,-.143],[-.023,-.06,-.132]],r:[.007,.006,.005,.0016],flat:2.1,twist:42,tone:'#202833'}
]}}
function paisley(side){return {on:'head',of:band,at:[0,.37],side,size:.16,matter:'cloth',shapes:[
 {d:'M0 59Q7 51 6 45Q3 36 13 37Q21 39 18 46Q15 50 12 47Q11 44 14 43 M6 60Q25 44 26 60 M18 37Q24 50 38 50Q47 50 45 41Q44 36 38 38Q32 42 39 45 M22 34Q31 51 39 49 M36 61Q35 55 48 52Q59 50 54 37 M42 60Q50 53 51 60 M60 36Q58 54 66 53Q73 51 69 46Q65 43 65 49 M71 36Q86 50 80 57Q75 64 69 58 M82 35Q76 41 84 48Q93 53 94 44Q93 38 87 43 M84 59Q100 48 101 60',line:pearl,width:1.35},
 {d:'M1 40H4 M17 54H20 M30 54H33 M48 44H51 M58 56H61 M72 42H75 M88 54H91 M96 37H99',line:'#e4e5dc',width:1.7}
]}}
function flap(side){return {on:'chest',of:'Olive duck',at:[side*.688,.136],size:.091,turn:side*7,shapes:[{d:'M4 37H96L95 55L51 69L5 55Z',line:'#383927',fill:'#5b6042',width:2},{d:'M9 40V53L51 65L91 53V40',line:'#878564',width:1.3,dash:[3,2]},{d:'M46 52Q50 45 55 52Q54 61 46 56Z',fill:'#393622',matter:'metal'}]}}
function deckCoat(a,land){
 const shirt={kind:'top',name:'Chambray',tone:land?'#687e96':'#496788',matter:'denim',fit:.22,sleeve:.443,neck:'crew',open:0,collar:'shirt',collarTone:land?'#8192a7':'#617f9f',close:'buttons',closeTone:'#c9be9b',cuff:'band',hem:.98,ruche:.31}
 a.wear.push(shirt,{kind:'belt',name:'Oiled hide',tone:'#392b21',matter:'leather',wide:.04,tie:'buckle',trim:'#958367',dirt:.17},land?
 {kind:'top',name:'Shore leave',tone:'#191a20',matter:'cloth',fabric:'canvas',lining:'#101118',neck:'v',open:.71,fit:.49,sleeve:.495,hem:.941,collar:'shirt',collarTone:'#202126',close:'zip',closeTone:'#655949',cuff:'band',tone2:'#111218',edge:'hem',edgeTone:'#19191a',seams:'yoke',seamTone:'#242528',pockets:['slant'],pocketTone:'#1e1f21',ruche:.41}:
 {kind:'top',name:'Olive duck',tone:'#515538',matter:'cloth',fabric:'canvas',lining:'#383e2c',neck:'v',open:1.07,fit:.52,sleeve:.484,hem:'hip',collar:'shirt',collarTone:'#656846',close:'snaps',closeTone:'#725f3d',tone2:'#494d36',cuff:'band',edge:'hem',edgeTone:'#5a5c3c',ruche:.425,pockets:['chest','flap'],pocketTone:'#585a3b',seams:'yoke',seamTone:'#595c40',dirt:.055})
 if(land)return
 a.hair={...a.hair,tone:'#493c31',streaks:'#9c9382',long:.49,bangs:.2}
 a.also=[kerchief()]
 a.marks=[flap(-1),flap(1),{name:'Stencil',on:'chest',of:'Olive duck',side:'front',at:[-.7,.47],size:.091,shapes:[{d:'M2 35H98V65H2Z',fill:'#a4997c',line:'#796d4c',width:1.6},{d:'M8 42H21V58H8Z M16 54L25 62 M29 41V58H41V41 M47 42H55 M51 42V58 M47 58H55 M60 59V41L73 59V41 M78 42H94 M86 42V59',line:'#373429',width:3.1}]}]
 a.wear.push({kind:'gloves',name:'Work gloves',matter:'leather',tone:'#412c22',top:'wrist',edge:'band',edgeTone:'#503626',edgeWide:1.45,trim:'#543a29',tone2:'#34231b',dirt:.32})
}
function shack(a){
 const slate='#252b31',cord='#d9d4bc'
 a.also.push({name:'Woven neck ties',on:'chest',matter:'cloth',tone:cord,shapes:[{shape:'curve',mirror:true,points:[[.108,.031,.131],[.097,.091,.125],[.084,.143,.095],[.076,.16,.062],[.071,.168,.03],[.068,.167,-.012],[.066,.142,-.043]],r:[.0036,.0035]},{shape:'ring',turn:[90,0,0],at:[.108,.031,.131],thick:.002,r:.006,matter:'metal',tone:'#84796b',mirror:true}]})
 a.wear.push({kind:'top',name:'Blue cuffs',fit:.095,neck:'crew',tone:'#17263b',sleeve:.486,cuff:'band',hem:.99},{kind:'top',name:'Guernsey',neck:'mock',collar:'stand',collarTone:'#5a5754',sleeve:.461,matter:'knit',fabric:'wool',tone:'#615e5c',fit:.31,hem:.945,cuff:'rib',tone2:'#1c2534',edge:'rib',edgeTone:'#524f4b',ruche:.36},
 {kind:'top',name:'Boiling bib',neck:'tube',sleeve:'none',back:1,top:1.313,fit:.505,hem:1.003,matter:'rubber',tone:slate,ruche:.32,dirt:.08},
 {kind:'skirt',name:'Oilskin',matter:'rubber',tone:slate,top:1.018,hem:.58,flare:.075,slit:{at:'back',to:'waist'},edge:'hem',edgeTone:'#191d24',dirt:.28},
 {kind:'belt',name:'Apron strings',matter:'cloth',tone:cord,edge:'cord',edgeTone:'#bcb69d',at:1.015,wide:.009,tie:'none'})
}
export function orcaCut(a,cut){
 const sea=cut==='cozy',land=cut==='town'
 a.marks=[]
 a.wear=[{kind:'legs',name:'Work pants',tone:sea?'#232533':land?'#212126':'#222022',matter:'cloth',fabric:'canvas',fit:.29,hem:sea?.17:'floor',seams:'knees',seamTone:'#272625',pockets:['back','slant'],dirt:.18},
 sea?{kind:'shoes',like:'rain boot',name:'Sea boots',matter:'rubber',tone:'#211f1e',tone2:'#292621',trim:'#604938',cuff:'turned',top:'calf',dirt:.31}:
 {kind:'shoes',like:'work boot',name:'Deck boots',matter:'leather',tone:land?'#302521':'#422d22',tone2:land?'#231f1f':'#c6b28a',trim:'#917955',close:'laces',closeTone:'#634e3a',sole:.029,dirt:.31}]
 if(sea)shack(a);else deckCoat(a,land)
}
