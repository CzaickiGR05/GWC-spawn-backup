import {inkIndex} from './finishMap'
import {logan} from './logan'
import {equipped} from './outfits'
import {cheer} from './airtime'
import {mutation} from './mutant'
import {scents} from './wildSense'
const {sin,cos,min,max,hypot,abs,PI}=Math,clamp=n=>min(1,max(0,n))
const finishes=['pbr_realistic','cel_comic_80s','cel_comic_modern','cel_comic_90s_bold','cel_comic_cosmic_painterly','cel_anime_tokon','cel_comic_mcfarlane','cel_rivals_stylized']
function wear(o,skin){o.finish=skin?.shaderProfile||'pbr_realistic';o.cut=skin?.visualOverride?.howlettCut||0}
export function brawler(at,r,skin=logan.skins[0]){let o=spawn({at,rotation:[0,r,0],passable:true,fitting:true});o.bits=[];wear(o,skin);pose(o,null,0);return o}
// A root at the soles, pelvis at 78 cm. Alternate support feet; torso leads the cut.
function pose(o,p,dt){
 let v=p?.voyage,t=time.now,j=p?.feral||{},m=p?.motion.move,seat=v?.seat,sw=m?.swims&&!seat,air=m?.airborne&&!sw&&!seat,down=p?.fallState||v?.hp<=0
 let attack=j.end>t,hot=j.hot>t,phase=hot?clamp((t+3-j.hot)/3):0,cross=hot&&phase<.24,spin=hot&&phase>=.24&&phase<.79,brand=hot&&phase>=.79
 let leap=j.leap>t,grip=j.grip>t,drop=!!p?.plunge||!!j.dive,land=clamp(((j.land||0)-t)*4),aim=p?.shoulder,em=j.emEnd>t?j.em:-1,idle=j.idleEnd>t?j.idle:0
 let speed=!seat&&!sw&&!air&&m?hypot(m.x,m.z):0,run=min(1,speed/5),q=clamp(1-((j.end||0)-t)/(j.len||.36)),c=j.combo||0
 let stroke=attack?sin(PI*q):0,sweep=spin?sin(t*25):cos(PI*q),sniff=idle===2?sin((j.idleEnd-t)*9):0,laugh=em===3?sin(t*21):0,shrug=idle===3?cos((j.idleEnd-t)*6.28):0
 let breathe=p?.player ? .012*sin(t*3.7):0
 o.at.y=p&&seat?.motorArt===8?-.784:p?-.9:o.at.y
 o.step=(o.step||0)+dt*(5+min(10,speed*1.39));let step=sin(o.step)*run,wave=sin(t*6)
 let out=!p?1:seat?0:j.out?1:max(0,(o.out||0)-dt*4.7);o.out=out
 let heat=hot?min(1,phase*6,(1-phase)*10):0,hp=v?.hp??100
 const ink=inkIndex(finishes,o.finish),cut=o.cut||0
 function part(parent,k,x,y,z,a=0,b=0,d=0){let u=o.bits[k];if(!u){u=o.bits[k]=spawn({adamant:{part:k,ink,cut,hp,heat,out},at:[parent,x,y,z],rotation:[a,b,d],passable:true})}else{u.at=[parent,x,y,z];u.rotation=[a,b,d];let h=u.adamant;if(h.cut!==cut)h.cut=cut;if(h.ink!==ink)h.ink=ink;if(h.hp!==hp)h.hp=hp;if(h.heat!==heat)h.heat=heat;if(h.out!==out)h.out=out}return u}
 let bent=leap||drop||grip,guard=aim||attack||j.surge>t||hot
 let py=.777+abs(step)*.039-(seat?.075:down?.19:sw?.16:bent?.097:run*.034+land*.19+(guard?.049:0)),bend=down?1.46:sw?-1.12:leap?-.77:drop?-.69:grip?-.38:seat?.085:-.047-run*.21-land*.43+sniff*.046+.037*laugh+.04*shrug+breathe-.16*stroke-(guard?.108:0)
 let yaw=spin?sweep*.7:attack?(c===2?.14:c===0?1:-1)*sweep*.72:idle===1?-.32:em===2?.33:!p?.17:step*.16
 if(cut===25&&hp<85&&time.now>(o.weld||0)){o.weld=time.now+.09+hp*.002;let a=o.bits[[0,1,4,5,8,10,11][Math.floor(time.now*13)%7]];if(a)spawn({at:[a,0,a.adamant.part===0?.31:a.adamant.part===1?.14:-.1,-.07],size:[.17,.17,.17],rend:{kind:3,life:.21,heat:true},ends:time.now+.21,passable:true})}
 let skate=seat?.motorArt===44?balance(seat):null;if(seat?.modular){py=.897;bend=-.31}if(skate){py=.78;bend=skate.bend}let hip=part(o,12,0,py,0,down?1.35:sw?-.95:0,seat?0:-step*.14)
 let trunk=part(o,0,0,py,0,bend,yaw,skate?skate.lean:down?.44:sw?wave*.26:em===2?-.1:step*.045)
 let head=part(trunk,1,0,.54,0,sw?.94:leap?.74:drop?-.3:aim?.14+mainCamera.rotation.x*.62:cross?.37:em===0?.13*wave:idle===1?-.31:sniff*.15+.02-.05*wave*!!p,-yaw*.86+(idle===1?-.3:idle===2?.49*wave:em===2?.31*wave:0),em===3?.11:0)
 for(let i=0;i<2;i++){
  let s=i?1:-1,S=s*step,st=sw?sin(t*8)*s:0,a=.11-S*.84,b=-s*.1,d=s*(.21+run*.04),e=.18+run*.68,f=0,g=0,wrist=0
  if(!p){a=-.12+s*.085;e=.34;b=-s*.31;d=s*.245;g=s*.08}
  else if(down){a=-.77;d=s*.94;e=.28}
  else if(skate){a=.15;d=skate.arm(s);e=.29}else if(seat){a=.97;d=s*.03;e=.8;b=s*.15}
  else if(sw){a=1.37+1.33*st;d=s*(1-st)*.65;e=.36}
  else if(grip){a=2.15;e=.34;wrist=-1.35}
  else if(drop||land){a=1.03-land*.63;e=.37;wrist=-.88;d=s*.3}
  else if(leap){a=2.14;d=s*.11;e=.19;wrist=-.17}
  else if(cross||brand){let open=brand?clamp((phase-.8)*9):0;a=1.33-.42*open;d=s*(.17+open*.78);b=s*(.46-.99*open);e=1.35-.64*open;g=s*(-1.08+open*1.31);wrist=.15}
  else if(spin||attack&&(cut===19||c===2||i===(c===0?1:0))){let X=c===2&&!spin;a=X?1.91-.8*q:spin?1.52+s*.54*sweep:c===1?.72+q*1.52:1.42+.26*stroke;b=X?s*(.13-sweep*.91):spin?s*sweep*1.33:-s*sweep*1.36;d=X?s*.09:s*.28;e=.24+.42*(1-stroke);wrist=-.23}
  else if(em===1||em===0&&i||idle===1&&i){a=em===1?2.49+.23*wave:idle===1?.56:1.44;d=s*(em===1?.55:em===0?.28*wave:.07);b=s*.3;e=em===1?.38:idle===1?2.02:1.14;g=-s*.36;f=idle===1?.32*wave:0}
  else if(guard||air||em===2){a=air?.05+s*.46:.42-S*.7;d=s*(air?.78:.39);e=air?.58:em===2?1.62:1.06;b=s*.38;g=-s*.28}
  if(cut===19&&i){for(let n of [7,5,3])if(o.bits[n]){destroy(o.bits[n]);o.bits[n]=null}}else{
  let arm=part(trunk,2+i,s*.246,.46+shrug*.034,0,a,b,d),fore=part(arm,4+i,0,-.29,0,e,f,g)
  part(fore,6+i,0,-.26,0,wrist,0,0);if(seat)cheer(seat,s,arm,fore)}
  let knee=seat?1.32:sw?.25:air||grip?1.2+s*.48:land*1.25+.13+(guard?.51:0)+run*max(0,-cos(o.step)*s)*1.02
  let thigh=part(hip,8+i,s*.114,0,0,skate?skate.leg(s):seat?.modular?1.32+s*sin(3.14*seat.modular.mount)-(s<0?seat.modular.foot:0):seat?1.46:sw?st*.42:air||grip?.84+s*.72:S*.73+knee*.54-.02,seat?0:-s*.14,s*(seat?.105:guard?.27:.149))
  part(thigh,10+i,0,-.37,0,skate?skate.knee(s):-knee)
 }
}
// Relay pose windows, not per-frame joints. Remote players rebuild the pose locally.
const clocks=['blades','surge','hot','end','leap','land','emEnd','idleEnd','grip']
function relay(p,j){let v=p.voyage,own=p.player===me
 for(let i=0;i<9;i++){if(own){if(v.clawTimes[i]!== (j[clocks[i]]||0))v.clawTimes[i]=j[clocks[i]]||0}else j[clocks[i]]=v.clawTimes[i]}
 if(own){v.clawCue=(j.combo||0)+4*(j.em||0)+16*(j.idle||0)+64*(j.out?1:0)+128*(p.plunge?1:0);v.clawLen=j.len||0}
 else{let x=v.clawCue;j.combo=x&3;j.em=(x>>2)&3;j.idle=(x>>4)&3;j.out=x&64;j.len=v.clawLen;j.dive=x&128}}
export function step(dt){for(let p of having('player','voyage')){
 let v=p.voyage,o=p.loganRig
 if(v.hero!==20||!v.inGame||p.crossing||v.seat?.motorArt===42){if(o){for(let u of o.bits)if(u)destroy(u);destroy(o);p.loganRig=null;if(p.player===me)scents(p,false)}if(v.hero!==20||!v.inGame)p.feral=null;continue}
 if(!o)o=p.loganRig=brawler([p,0,-.9,0],0)
 wear(o,equipped(p,logan))
 if(p.player===me)mutation(p,dt)
 relay(p,p.feral??={});pose(o,p,dt)
}}

import {balance} from './balanceRC'
