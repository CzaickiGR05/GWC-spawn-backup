const pale='#98f1ff',coral='#ff806c',gold='#ffdc8b',base='position:absolute;box-sizing:border-box;color:#effbff;font:700 clamp(11px,1.68vmin,18px) Arial;letter-spacing:.055em;text-align:center;line-height:1.36;',glass='background:linear-gradient(117deg,#172b38f5,#07111eea 65%,#102437d9);border:1px solid #91cadd69;border-top-color:#e2fbffd6;border-radius:6px;box-shadow:0 4px 19px #05131d44;',center='left:50%;transform:translateX(-50%);',btn=glass+'cursor:pointer;padding:.65em 1em;'
function draw(o,text,css){o.style=base+css;if(o.text!==text)o.text=text}
export function makeHUD(s,add){s.ui=[];let box=(b=false)=>{let o=add({style:'display:none;',text:'',...b?{press:{}}:{}});s.ui.push(o);return o};for(let k of ['border','head','task','barA','barB','hint','note','line','dot','pip','scope','feed','mark','clock','shells','subtitle'])s[k]=box();s.pause=box(true);s.options=[0,1,2,3].map(()=>box(true));s.buttons=[0,1,2,3,4,5].map(()=>box(true))}
export function clearHUD(s){for(let o of s.ui)o.style='display:none;'}
export function read(s,p){let v=p.voyage,t=pointer.touch,b=s.buttons,tap=i=>b[i].press.pressed,hold=i=>b[i].press.held,aim=v.focusGun.held||v.lt.held
 if(tap(3))s.toggle=!s.toggle
 let look=mainCamera?.eye?.look,dx=0,dy=0
 if(look){let yaw=look.turn,tilt=look.tilt;if(s.view){let diff=yaw-s.view[0];dx=-Math.atan2(Math.sin(diff),Math.cos(diff));dy=s.view[1]-tilt} s.view=[yaw,tilt]
 // Relative pointer still works at the edge of the camera tilt range.
 if(!pointer.touch&&!v.padCheck.label){let k=1.74/canvas.height;if(!dx)dx=pointer.dx*k;if(!dy)dy=pointer.dy*k}
 if(pointer.touch&&pointer.down){if(s.finger){dx=(pointer.x-s.finger[0])*2/canvas.height;dy=(pointer.y-s.finger[1])*2/canvas.height}s.finger=[pointer.x,pointer.y]}else s.finger=null}
 return {K:t?['Take','Reload','Brace','Aim','Fire','Climb','Stick ↑','Drag']:v.padCheck.label?['△','□','○','L2','R2','✕','Left stick ↑','Right stick']:['E','F','Shift','RMB','LMB','Space','W','Mouse'],use:v.use.pressed||tap(0),alt:v.fight.pressed||tap(1)||v.reload.pressed,brace:v.spDodge.held||hold(2),aim:t?s.toggle:aim,shot:v.fire.pressed||tap(4),climb:p.walk.jump.held||hold(5),pause:v.pause.pressed||s.pause.press.pressed,dx,dy,ax:+v.right.held-v.left.held,ay:+v.down.held-v.up.held}}
export function summary(s,v){let win=s.stage==='win',list=['Retry Checkpoint','Restart Level','Return to LBO Menu','Quit to Free Roam'].slice(win?2:0)
 draw(s.border,'','inset:0;background:linear-gradient(140deg,#010812de,#06172896);');draw(s.head,win?'JAWS   /   CAMPAIGN COMPLETE':'MISSION FAILED',center+glass+'top:14%;padding:.63em;width:min(86%,660px);font-size:clamp(17px,3.4vmin,35px);color:'+(win?pale:coral));draw(s.task,win?'05   /   ONE SHOT     •     BRODY  +  HOOPER':'CP 0'+(s.beat+1)+'    /    '+s.reason,center+'top:30%;width:90%;text-shadow:0 2px 3px black;')
 if(v.up.pressed||v.down.pressed)s.idx=(s.idx+list.length+(v.up.pressed?-1:1))%list.length
 for(let [i,label] of list.entries()){let o=s.options[i];draw(o,label,center+btn+`top:${41+i*12}%;width:min(76%,460px);`+(i===s.idx?'border-left:3px solid #9bf6ff;background:#1a405de6;':''));if(o.press.pressed||s.idx===i&&v.ok.pressed)return i+(win?2:0)}return -1}
export function hud(s,v,I){let t=pointer.touch,{K}=I,live=s.stage==='live',b=s.beat,tall=canvas.width<canvas.height,short=canvas.height<530,top=tall?10:3,climb=b===1,boss=b===2,c=s.danger?coral:pale
 if(!live){draw(s.border,'','inset:0;pointer-events:none;border-top:7.5vh solid #010508;border-bottom:7.5vh solid #010508;');draw(s.buttons[0],t?'Skip':K[0]+'   Skip',btn+'bottom:2%;right:9%;')}
 else{
 const meter=(o,label,val,col,right)=>draw(o,label,glass+`top:3%;${right?'right:9':'left:2'}%;width:${tall?38:20}%;color:${col};padding:.5em .15em .79em;background:linear-gradient(90deg,${col} ${val}%,#35516f ${val}%) bottom/100% 4px no-repeat,linear-gradient(120deg,#112636f2,#061323ec);`)
 meter(s.barA,boss?'BRUCE   '+Math.ceil(s.hp)+'%':climb?'MAST    '+Math.floor(s.h/12*100)+'%':s.carry?'O₂    /    IN HAND':'O₂    /    CABIN',boss?s.hp:climb?s.h/12*100:s.carry?100:0,boss?coral:pale,false)
 meter(s.barB,boss?(s.tired?'RECOVER':'BREATH')+'    '+Math.ceil(s.breath*100)+'%':climb?'RAMS    '+s.rams+' / 2':'FLOOD    '+Math.floor(s.water*100)+'%',boss?s.breath*100:climb?s.rams*50:s.water*100,boss?s.tired?coral:pale:gold,true)
 draw(s.task,s.title+'\n'+s.goal,center+glass+`top:${t&&tall&&boss?'calc(3% + 6.42em)':top+'%'};width:${tall?91:39}%;border-left:3px solid ${c};padding:.54em .35em;white-space:pre-line;`)
 if(s.danger)draw(s.clock,s.danger,center+glass+`top:${t&&tall&&boss?'calc(3% + 11em)':(tall?19:short?20:15)+'%'};color:${coral};padding:.34em .9em;white-space:nowrap;`)
 if(s.impact>.05||s.final)draw(s.border,'',`inset:0;pointer-events:none;box-shadow:inset 0 0 14vmin #fd55395c;opacity:${Math.max(s.final?.53:0,s.impact)}`)
 if(s.marker&&!s.aim)draw(s.mark,'◇',`left:${s.marker.x*100}%;top:${s.marker.y*100}%;font:700 28px Arial;color:${gold};text-shadow:0 0 6px black,0 0 2px #010101;transform:translate(-50%,-50%);`)
 if(s.aim){let loc=`left:${100*s.ux}%;top:${100*s.uy}%;transform:translate(-50%,-50%);pointer-events:none;`,a=s.onTarget?coral:s.focus?gold:pale
 draw(s.scope,'',loc+`width:clamp(28px,5vmin,56px);aspect-ratio:1;border:1.5px solid ${a};border-radius:50%;box-shadow:0 0 3px 1px #061223, inset 0 0 3px #061223;`)
 draw(s.pip,s.t-s.tag<.24?'×':'',loc+`color:white;text-shadow:0 1px 3px black;font-size:28px;width:4px;height:4px;line-height:4px;border-radius:50%;background:${a};box-shadow:0 0 3px black;`)
 draw(s.line,'',loc+`width:clamp(48px,8vmin,84px);height:2px;background:linear-gradient(90deg,${a} 26%,transparent 26%,transparent 74%,${a} 74%);filter:drop-shadow(0 1px 2px #070e18);`)}
 if(boss)draw(s.shells,s.reload>0?'↻   RELOAD':'M1    '+('▮'.repeat(s.rounds)+'·'.repeat(8-s.rounds))+'   '+s.rounds,glass+`${t?'top:calc(3% + 3.45em);width:'+(tall?38:20)+'%;letter-spacing:.015em;':'bottom:4%;'}left:2%;padding:.48em .12em;color:${s.rounds?gold:coral};`)
 if(s.flash>s.t)draw(s.feed,s.msg,center+glass+`bottom:${t?35:21}%;padding:.4em .9em;color:${gold};width:max-content;max-width:75%;`)
 if(!t)draw(s.hint,s.help,center+glass+'bottom:3%;padding:.65em 1em;width:max-content;max-width:63%;')
 if(t){let d=Math.min(82,canvas.width*.168,canvas.height*.16),gap=d+6,keys=climb?[2,5]:boss?[1,2,3,4]:s.carry?[3,4]:[0],labels=['Take','Reload',boss?'Steady':'Brace',s.toggle?'Lower':'Aim',boss?'Fire':'Throw','Climb'];for(let i of keys){let row=i===1||i===2&&boss?1:0,col=i===3||i===1||i===2&&!boss?1:0;draw(s.buttons[i],labels[i],glass+`right:${12+gap*col}px;bottom:${18+gap*row}px;width:${d}px;height:${d}px;line-height:${d-2}px;border-radius:33%;background:${i===4?'#973e36ed':i===3&&s.toggle||i===2&&I.brace?'#196685e8':'#091c2feb'};`)}}
 }
 if(s.until>s.t&&!v.hideDialogue)draw(s.subtitle,s.words,center+`bottom:${!live?t?25:10:t?short?5:26:12}%;background:#040d19ce;text-shadow:0 1px 2px black;padding:.4em .75em;border-radius:4px;width:max-content;max-width:${t&&live?43:82}%;`)
 draw(s.pause,'Ⅱ',btn+'right:.6%;top:3%;padding:.58em .74em;')}
