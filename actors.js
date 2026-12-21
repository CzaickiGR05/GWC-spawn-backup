import {expression} from './reactions'
import {byId} from './fleet'
import {hand} from 'lib/hands'
import {bodies} from 'lib/bodies'
import {pose,motion,play,stop} from 'lib/motion'
const jeans={kind:'legs',matter:'denim',tone:'#34435a',fit:.29,hem:'floor'}
const boots={kind:'shoes',like:'work boot',tone:'#513627',trim:'#a78a63',tone2:'#241f1c',matter:'leather'}
const brody=JSON.stringify({name:'Chief Martin Brody',move:{style:'neutral',jiggle:0},
 body:{head:.96,wide:.94,bulk:.87,waist:.56,legs:1.04,torso:.97,arms:1.01},skin:{tone:'#bd8062'},
 head:{wide:.93,long:1.07,nose:.91,brow:.65,chin:.77,jaw:.69,cheeks:.19,ears:.48},
 face:{kind:'man',age:43,eyes:{shape:'almond',iris:'#422d22',lid:.28,size:.78,wide:1.09},brows:{tone:'#32241f',thick:.62,arch:.28,high:-.22,tilt:-.36},mouth:{curve:-.2,wide:.71,lips:.15},glasses:{shape:'aviator',tone:'#dbd5c9',matter:'metal',size:1.1,clear:.91}},
 hair:{like:'side part',tone:'#2b211e',long:.53,bangs:.22},
 wear:[{...jeans,tone:'#20202c'},boots,
 {kind:'top',name:'Charcoal crew',tone:'#201f22',neck:'crew',sleeve:.325,fit:.16,cuff:'turned',tone2:'#161519'},
 {kind:'top',name:'Salt washed windbreaker',tone:'#a6a5ad',lining:'#73717c',neck:'v',open:1.26,collar:'stand',collarTone:'#b4b2ba',sleeve:.264,fit:.4,hem:'hip',seams:'yoke',seamTone:'#777680',close:'zip',closeTone:'#ccc9bf',pockets:['chest','slant'],pocketTone:'#9898a2',edge:'hem',edgeTone:'#898993'},
 {kind:'gloves',name:'Deck gloves',matter:'leather',tone:'#a38a5e',top:'wrist',edge:'rib',edgeWide:2.3,edgeTone:'#312528',tone2:'#493238'}],
 also:[{name:'Cigarette',on:'head',matter:'paper',tone:'#eee6d3',blend:0,shapes:[{shape:'tube',at:[.014,-.056,.073],to:[.022,-.087,.155],r:[.004,.004]},{shape:'tube',at:[.022,-.087,.155],to:[.023,-.089,.16],r:[.004,.004],tone:'#a45836'}]}]})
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
 if(!b||b.portraitBody!==true||b.castRig!==r||b.outfitVersion!==r.person){
 b=spawn({portraitBody:true,passable:true,avatar:{person:r.person},at:[p.at.space,p.at.x,p.at.y+(r.height-p.size.y)*.5,p.at.z],size:[r.width,r.height,r.width],rotation:[0,p.rotation.y,0]})
 b.castRig=r;b.outfitVersion=r.person;b.driver=p;p.performer=b
 }
 return b
}
export function actor(p){return dress(p,p.voyage.hero)}
export function syncActors(){
 for(const p of having('voyage','player','at')){
 if(!p.voyage.inGame&&p.voyage.mode!==3){p.performer=null;continue}
 const b=actor(p);if(p.deck){b.at=[2,0,-2000,0];continue}expression(p,b);let seat=p.voyage?.seat;if(seat||b.riding){
 const u=seat?(p.climb??1):0, f=u*u*(3-2*u),w=seat?1:0,turn=seat?.turnInput||0,boat=byId.get(seat?.motorArt)?.sea,lift=Math.sin(Math.PI*f);b.riding=!!seat
 for(let bone of ['hips','spine','chest'])pose(b,bone,bone==='chest'?.08:0,0,turn*.03,w)
 pose(b,'head',-.055,-turn*.28,0,w)
 for(let side of ['left','right']){let d=side==='left'?-1:1
 pose(b,side+'UpperLeg',1.54*f+d*.51*lift,-d*.105,0,w);pose(b,side+'LowerLeg',-1.13*f-.6*lift,0,0,w)
 pose(b,side+'UpperArm',1.05-d*turn*.32,0,-d*.68,w)
 pose(b,side+'LowerArm',1.06,d*.04,0,w)
 pose(b,side+'Hand',-.25,0,0,w)
 if(b[side+'Rim']){hand(b,side,null);b[side+'Rim']=null}
 }
 if(seat&&u>.86){const rig=bodies.rest(b)?.rig;if(rig){if(!b.drivingClip){const H=b.size.y;b.drivingClip=motion(rig,boat?'helm reach':'driver reach',1,(m,t,k)=>{for(let d of [-1,1]){let name=d===1?'rightHand':'leftHand',a=d*.29-(k*2-1)*.56,r=boat?.32:.20;m.ik(name,d*r*Math.cos(a),((boat?.07:.335)+d*r*Math.sin(a))/H,boat?-.55:-.435);m.pole(name,d*.32,.02,-.15)}},{loop:true,keys:2,blends:9})}
 play(b,b.drivingClip,{blend:(turn+1)*.5,fade:.09,here:true})}}
 else if(b.drivingClip){stop(b,b.drivingClip,.08);b.drivingClip=null}
 if(seat){b.avatar.grounded=false;b.at=[seat,boat?-1.96*(1-f):-.45-1.13*(1-f),boat?2.29+2.11*f+.48*lift:.91+.145*f+.86*lift,boat?3.45-1.66*f:.095];b.rotation=[-.27*lift,-1.48*(1-f),.15*lift];continue}}b.rotation.x=b.rotation.z=0;b.at=[p.at.space,p.at.x,p.at.y+(b.size.y-p.size.y)*.5+(p.motion.move.swims&&!p.fallState?b.floatLift||0:0),p.at.z];b.rotation.y=p.rotation.y;b.avatar.grounded=p.motion.move.stands&&!p.motion.move.swims
 }
 for(const g of having("rimPoint"))destroy(g)
 for(const b of having('portraitBody'))if(!b.driver?.voyage||b.driver.performer!==b)destroy(b)
}
