const jeans={kind:'legs',matter:'denim',tone:'#34435a',fit:.29,hem:'floor'}
const boots={kind:'shoes',like:'work boot',tone:'#513627',trim:'#a78a63',tone2:'#241f1c',matter:'leather'}
const brody=JSON.stringify({name:'Chief Martin Brody',move:{style:'neutral',jiggle:0},body:{wide:.95,bulk:.91,legs:1.04,torso:.97,arms:1.01},skin:{tone:'#cd906e'},head:{wide:.94,long:1.05,nose:.79,brow:.53,chin:.68,jaw:.62,cheeks:.33},face:{kind:'man',age:43,eyes:{shape:'almond',iris:'#534031',lid:.21,size:.87},brows:{tone:'#30241d',thick:.66,tilt:-.48},mouth:{curve:-.23,wide:.68},glasses:{shape:'square',tone:'#342621',size:1.06,clear:.77}},hair:{like:'side part',tone:'#35261f',long:.72},beard:{like:'stubble',tone:'#46362d',length:.004},wear:[jeans,boots,{kind:'top',name:'Grey work shirt',tone:'#8b9496',collar:'shirt',neck:'v',sleeve:.31,cuff:'turned',fit:.4,seams:'yoke',seamTone:'#686f72',close:'buttons',closeTone:'#d7d0b9',trim:'#788083'},{kind:'gloves',name:'Chumming gloves',matter:'rubber',tone:'#474438',top:'forearm',trim:'#84785e'}],also:[{name:'Cigarette',on:'head',matter:'paper',tone:'#ede5d1',blend:0,shapes:[{shape:'tube',at:[-.016,-.061,.083],to:[-.041,-.089,.175],r:[.005,.005]},{shape:'tube',at:[-.041,-.089,.175],to:[-.043,-.091,.182],r:[.005,.004],tone:'#a94a2e'}]}]})
const quint=JSON.stringify({name:'Sam Quint',move:{style:'masculine',jiggle:0},body:{wide:1.09,bulk:1.07,muscle:.32,legs:.96,torso:1.06,arms:1.04,hands:1.08},skin:{tone:'#c48461'},head:{jaw:.78,chin:.71,brow:.72,cheeks:.47,nose:.83},face:{kind:'man',age:52,eyes:{shape:'almond',size:.86,lid:.33,iris:'#75969d'},brows:{tone:'#504433',tilt:.04,thick:.84},mouth:{wide:.74,curve:.11}},hair:{like:'side part',tone:'#665649',long:.83},beard:{like:'moustache',tone:'#594634',wide:.88,moustache:.92},wear:[{...jeans,tone:'#242939'},boots,{kind:'top',tone:'#6787a2',matter:'denim',fit:.21,sleeve:'long',neck:'v',collar:'shirt',close:'buttons',closeTone:'#c6c4b4'},{kind:'belt',tone:'#483424',matter:'leather',tie:'buckle'},{kind:'top',name:'Army field jacket',tone:'#586044',lining:'#343c32',open:1.23,fit:.57,sleeve:'long',trim:'#434b36',collar:'shirt',close:'snaps',closeTone:'#827653',cuff:'band',seams:'yoke',seamTone:'#444a34'}],also:[{like:'cap',name:'Salt faded green cap',on:'crown',tone:'#455140',tone2:'#313d2e',matter:'cloth'}]})
// Each playable entry must supply its own proportions, height and motion cues.
export const rigs=[
 {person:brody,height:1.82,width:.59,grip:-.047,swings:['slash','stab','chop']},
 {person:quint,height:1.76,width:.65,grip:-.057,swings:['chop','slash','stab']}
]
export function rigOf(p){return rigs[p.voyage.hero]}
export function dress(p,hero){
 const r=rigs[hero]
 let b=p.performer
 if(!b||b.portraitBody!==true||b.castRig!==r){
 b=spawn({portraitBody:true,passable:true,avatar:{person:r.person},at:[p.at.space,p.at.x,p.at.y+(r.height-p.size.y)*.5,p.at.z],size:[r.width,r.height,r.width],rotation:[0,p.rotation.y,0]})
 b.castRig=r;b.driver=p;p.performer=b
 }
 return b
}
export function actor(p){return dress(p,p.voyage.hero)}
export function syncActors(){
 for(const p of having('voyage','player','at')){
 if(!p.voyage.inGame&&p.voyage.mode!==3){p.performer=null;continue}
 const b=actor(p);b.at=[p.at.space,p.at.x,p.at.y+(b.size.y-p.size.y)*.5,p.at.z];b.rotation.y=p.rotation.y;b.avatar.grounded=p.motion.move.stands&&!p.motion.move.swims
 }
 for(const b of having('portraitBody'))if(!b.driver?.voyage||b.driver.performer!==b)destroy(b)
}
