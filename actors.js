import {cheer,handsUp} from './airtime'
import {forgeBody} from "./heroForge"
import {heir} from './heir'
import {grip} from './scooterPose'
import {soldier} from "./ssr"
import {edition} from './printRun'
import {leader} from './leader'
import {equipped,costume} from './outfits'
import {loftOf} from './loft'
import {cast} from './catalog'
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
const quint=JSON.stringify({name:'Sam Quint',move:{style:'masculine',jiggle:0},body:{head:1.015,wide:1.045,bulk:1.02,muscle:.24,waist:.72,legs:.99,torso:1.035,arms:1.025,hands:1.055},
 skin:{tone:'#b77554'},head:{wide:1.015,long:1.045,jaw:.82,chin:.76,brow:.89,cheeks:.26,nose:1.045,ears:.55},
 face:{kind:'man',age:55,eyes:{shape:'almond',size:.845,wide:1.065,lid:.28,iris:'#829ba3',inner:'#4a5e62',lash:.08},brows:{tone:'#432f25',tilt:.43,thick:.96,arch:.19,high:-.49},mouth:{wide:.83,curve:-.13,lips:.14}},
 hair:{like:'side part',tone:'#332a25',long:.68,bangs:.08},beard:{like:'mutton chops',tone:'#382c25',length:.008,wide:.12,moustache:.63},
 wear:[{...jeans,tone:'#282729'},boots,
 {kind:'top',name:'Chambray',tone:'#7085a5',matter:'denim',fit:.23,sleeve:.52,neck:'v',open:0,collar:'shirt',collarTone:'#8094af',close:'buttons',closeTone:'#ccc8b2',cuff:'band'},
 {kind:'belt',tone:'#483424',matter:'leather',tie:'buckle'},
 {kind:'top',name:'Surplus field coat',tone:'#524f3f',matter:'cloth',lining:'#423f32',neck:'v',open:.77,fit:.51,sleeve:.483,hem:'hip',trim:'#504d39',collar:'shirt',collarTone:'#696550',close:'snaps',closeTone:'#766748',cuff:'band',seams:'yoke',seamTone:'#534f3d',pockets:['chest','flap'],pocketTone:'#5e5a45',edge:'hem',edgeTone:'#575340'}],
 marks:[{on:'chest',of:'Surplus field coat',at:[-.63,.54],side:'front',size:.098,shapes:[{d:'M1 35 L99 35 L99 65 L1 65 Z',fill:'#ab9877'},{d:'M10 41H23V59H10Z M18 54L26 62 M30 41V59H42V41 M49 41V59 M56 59V41L69 59V41 M75 41H92 M83 41V59',line:'#433429',width:3}]}],
 also:[{like:'cap' ,name:'Sun bleached deck cap',on:'crown',tone:'#3b312d',tone2:'#302823',tone3:'#897769',matter:'cloth',size:.97}]})
// Each playable entry must supply its own proportions, height and motion cues.
export const rigs=[
 {person:brody,height:1.82,width:.59,grip:-.047,swings:['slash','stab','chop']},
 {person:quint,height:1.76,width:.65,grip:-.057,swings:['chop','slash','stab']}
]
rigs[13]=heir;rigs[6]=leader;rigs[7]=soldier
export function rigOf(p){return rigs[p.voyage.hero]}
import {rig,animate} from './wings'
export function dress(p,hero){if(hero>=8&&hero!==13||hero>=3&&hero<6){p.performer=null;return null}if(hero===2)return rig(p)
 const r=rigs[hero],look=equipped(p,cast[hero]),person=costume(rigs,hero,look,!!p.voyage.seat)
 let b=p.performer
 if(!b||!b.heroForge||b.portraitBody!==true||b.castRig!==r||b.heroForge!==forgeBody(hero,look)||b.outfitVersion!==person){
 b=spawn({...(loftOf(look)?{loft:loftOf(look)}:{}),brine:!!look.visualOverride?.drenched,portraitBody:true,heroForge:forgeBody(hero,look),passable:true,printRun:edition(look),avatar:{person},at:[p.at.space,p.at.x,p.at.y+(r.height-p.size.y)*.5,p.at.z],size:[r.width,r.height,r.width],rotation:[0,p.rotation.y,0]})
 b.opticLens=look.visualOverride?.opticCut===8;b.castRig=r;b.outfitVersion=person;b.driver=p;p.performer=b
 }
 return b
}
export function actor(p){return dress(p,p.voyage.hero)}
export function syncActors(){
 for(const p of having('voyage','player','at')){
 if(!p.voyage.inGame&&p.voyage.mode!==3){p.performer=null;continue}
 if(p.voyage.hero>=8&&p.voyage.hero!==13||p.voyage.hero>=3&&p.voyage.hero<6){p.performer=null;continue}
 if(p.voyage.hero===2){animate(p);continue}
 if(p.performer?.wisp)delete p.performer.wisp
 const b=actor(p);if(b.leaveHunt&&p.voyage.story!==4)b.leaveHunt();if(p.deck){b.at=[2,0,-2000,0];continue}expression(p,b);let seat=p.voyage?.seat;if(seat||b.riding){
 const u=seat?(p.climb??1):0, f=u*u*(3-2*u),w=seat?1:0,turn=seat?.turnInput||0,scoot=seat?.motorArt===26||seat?.motorArt===84,bar=scoot?seat.barYaw||0:0,bike=seat?.motorArt===24||seat?.motorArt===80,ford=seat?.motorArt===16,boat=byId.get(seat?.motorArt)?.sea,lift=Math.sin(Math.PI*f);b.riding=!!seat
 for(let bone of ['hips','spine','chest'])pose(b,bone,bone==='chest'?(scoot?-.17:.08):0,0,scoot?bar*.055:turn*.03,w)
 pose(b,'head',scoot?.145:-.055,scoot?bar*.59:-turn*.28,0,w)
 for(let side of ['left','right']){let d=side==='left'?-1:1
 pose(b,side+'UpperLeg',(scoot?1.27:1.54)*f+d*.51*lift,-d*.105,0,w);pose(b,side+'LowerLeg',(scoot?-1.38:-1.13)*f-.6*lift,0,0,w)
 let joy=handsUp(seat,d);pose(b,side+'UpperArm',scoot?.78-d*bar*.47:1.05-d*turn*.36+1.73*joy,0,scoot?-d*.29:-d*(.61-.31*joy),w)
 pose(b,side+'LowerArm',scoot?.66+d*bar*.72:1.06-.74*joy,d*.04,0,w)
 pose(b,side+'Hand',-.25,0,0,w)
 if(scoot&&u>.86){if(!b[side+'Rim']){hand(b,side,{index:[.9,1],middle:[1,1],ring:[1,1],little:[1,1]});b[side+'Rim']=true}}
 else if(b[side+'Rim']){hand(b,side,null);b[side+'Rim']=null}
 }
 if(seat?.motorArt===44){let z=balance(seat);pose(b,'spine',z.bend,0,z.lean,1);pose(b,'head',-z.bend*.7,0,-z.lean*.7,1);for(let side of ['left','right']){let d=side==='left'?-1:1;pose(b,side+'UpperLeg',z.leg(d),0,d<0?-.24:0,1);pose(b,side+'LowerLeg',z.knee(d),0,0,1);pose(b,side+'UpperArm',.14,0,z.arm(d),1);pose(b,side+'LowerArm',.32,0,0,1)}}
 if(seat?.modular){pose(b,"chest",-.32,0,0,1);for(let d of [-1,1]){let n=d<0?"left":"right",q=d<0?seat.modular.foot:0;pose(b,n+"UpperLeg",1.34-q+.96*lift*d,-d*.38,d*.25,1);pose(b,n+"LowerLeg",-1.63+1.31*q,0,0,1);pose(b,n+"UpperArm",.82,0,-d*.27,1);pose(b,n+"LowerArm",.48,0,0,1)}}if(seat&&!seat.modular&&seat.motorArt!==44&&!seat.coaster&&u>.86){const rig=bodies.rest(b)?.rig;if(rig){if(scoot&&b.reachRig!==rig){if(b.drivingClip)stop(b,b.drivingClip,0);b.drivingClip=null;b.reachRig=rig}if(!b.drivingClip){const H=b.size.y;b.drivingClip=motion(rig,scoot?'scooter grips':boat?'helm reach':'driver reach',1,(m,t,k)=>{for(let d of [-1,1]){let name=d===1?'rightHand':'leftHand',a=d*.29-(k*2-1)*.56,r=boat?.32:.20;if(scoot){let [x,z]=grip((2*k-1)*.75,d),foot=d===1?'rightFoot':'leftFoot';m.ik(name,x/H,.14/H,(z-.118)/H);m.pole(name,d*.53/H,.05,-.1);m.ik(foot,d*.13/H,-.54/H,-.31/H);m.pole(foot,d*.14/H,-.04,-.34);continue}if(seat.batCar){let ang=(k*2-1)*.61;m.ik(name,d*.19*Math.cos(ang)/H,(.35-d*.18*Math.sin(ang))/H,-.51/H);m.pole(name,d*.38,.02,-.17);continue}if(bike){m.ik(name,d*.355,.255/H,-.51);m.pole(name,d*.48,.01,-.22);let foot=d===1?'rightFoot':'leftFoot';m.ik(foot,d*.21,-.49/H,-.29);m.pole(foot,d*.38,-.14,-.5);continue}m.ik(name,d*r*Math.cos(a),((boat?.07:ford?.28:.335)+d*r*Math.sin(a))/H,boat?-.55:ford?-.46:-.435);m.pole(name,d*.37,.02,-.15)}},{loop:true,keys:2,blends:9})}
 play(b,b.drivingClip,{blend:scoot?Math.max(0,Math.min(1,.5+bar/1.5)):(turn+1)*.5,fade:.09,here:true})}}
 else if(b.drivingClip){stop(b,b.drivingClip,p.fallState?.bail?0:.08);b.drivingClip=null}
 if(seat){b.avatar.grounded=false;b.at=(seat.motorArt===87||seat.motorArt===86||seat.motorArt===85)?[p,0,0,0]:seat.batCar?[p,0,0,0]:seat.modular?[p,0,0,0]:seat.wet?[p,0,0,0]:seat.xrState||seat.dbFive?[p,0,.045,0]:seat.coupe?[p,0,.02,0]:seat.motorArt===44?[seat,-.11,1.13,.1]:seat.motorArt===40?[seat,0,1.005+.38*lift,.18]:seat.motorArt===84?[seat,-.74*(1-f),.99+.31*lift,.586]:scoot?[seat,-.74*(1-f),.895+.36*lift,.18]:bike?[seat,-.74*(1-f),.86+.36*lift,.18]:[seat,boat?-1.96*(1-f):(ford?-.347:-.45)-1.13*(1-f),boat?2.29+2.11*f+.48*lift:ford?.91-.07*f+.62*lift:seat.taxi!==undefined?.91-.38*f+.21*lift:.91+.145*f+.86*lift,boat?3.45-1.66*f:.095];b.rotation=[-.27*lift,-1.48*(1-f),.15*lift];continue}}
 const fall=p.fallState
 if(fall?.bail&&(!fall.free||b.bracing)){
  const w=fall.free?0:1;b.bracing=!!w
  pose(b,'chest',.27,.33,-.32,w)
  for(let d of [-1,1]){let side=d===1?'right':'left'
   pose(b,side+'UpperLeg',.13+d*.49,-d*.16,d*.19,w);pose(b,side+'LowerLeg',-.44+d*.26,0,0,w)
   pose(b,side+'UpperArm',.39-d*.63,0,-d*.22,w);pose(b,side+'LowerArm',.34+d*.2,0,0,w)
  }
 }
 b.rotation.x=b.rotation.z=0;b.at=[p.at.space,p.at.x,p.at.y-(p.pullUnder||0)+(b.size.y-p.size.y)*.5+(p.motion.move.swims&&!p.fallState?b.floatLift||0:0),p.at.z];b.rotation.y=p.rotation.y;b.avatar.grounded=p.motion.move.stands&&!p.motion.move.swims
 let sitting=p.voyage.story===2&&p.inquiry?.stage==='intro';if(sitting||b.onSandChair){b.onSandChair=sitting;let w=sitting?1:0;if(sitting){b.at=[17,230,p.inquiry.chair.at.y+.245,263.05];b.avatar.grounded=false;b.rotation.y=Math.PI}for(let side of ['left','right']){let d=side==='left'?-1:1;pose(b,side+'UpperLeg',1.54,-d*.12,0,w);pose(b,side+'LowerLeg',-1.5,0,0,w);pose(b,side+'UpperArm',.32,0,-d*.18,w);pose(b,side+'LowerArm',.92,0,0,w)}}
 }
 for(const b of having('drake'))if(b.drake===0&&b.driver?.performer!==b){for(let o of b.bits||[])destroy(o);destroy(b)}
 for(const g of having("rimPoint"))destroy(g)
 for(const b of having('portraitBody'))if(!b.driver?.voyage||b.driver.performer!==b){for(let bit of b.bits||[])destroy(bit);destroy(b)}
}

import {balance} from './balanceRC'
