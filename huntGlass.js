const abs='position:absolute;box-sizing:border-box;color:#edfaff;font:700 clamp(11px,1.68vmin,19px) Arial;letter-spacing:.045em;text-align:center;',glass='background:linear-gradient(124deg,#162935f5,#08111deb 61%,#0d1924dd);border:1px solid #8eb9d577;border-top:1px solid #d8edffbf;border-radius:6px;box-shadow:0 4px 18px #02091444;',mid='left:50%;transform:translateX(-50%);',ice='#8df1ff',hot='#ff8974',pad='padding:.62em .9em;',hide='display:none;'
const show=(o,text,style)=>{o.style=abs+style;if(text!==null)o.text=text}
export function controls(s,v){let touch=pointer.touch,pad=!!v.padCheck.label,b=s.buttons,press=i=>b[i].press.pressed,held=i=>b[i].press.held
 if(press(3))s.tracking=!s.tracking
 return {labels:touch?['Use','Clear','CO₂','Aim','Fire','Swap']:pad?['△','□','○','L2','R2','L1']:['E','F','Shift','RMB','LMB','R'],use:v.use.pressed||press(0),hold:v.use.held||held(0),cut:v.fight.pressed||press(1),brace:v.spDodge.held||held(2),aim:v.focusGun.held||v.lt.held||touch&&s.tracking,shot:v.fire.pressed||press(4),fire:v.fire.held||held(4),swap:v.reload.pressed||press(5),pause:v.pause.pressed||s.pause.press.pressed}}
export function createGlass(s,add){s.ui=[];function box(btn=false){let o=add({style:hide,text:'',...btn?{press:{}}:{}});s.ui.push(o);return o}
 for(let k of ['frame','head','tip','message','caption','timer','sight','flare','rifle','hull','repel','marker','hit','readout'])s[k]=box();s.pause=box(true);s.options=[0,1,2,3].map(()=>box(true));s.buttons=[0,1,2,3,4,5].map(()=>box(true))}
export function blank(s){for(let o of s.ui)o.style=hide}
export function result(s,v){let win=s.stage==='win',options=['Retry Checkpoint','Restart Level','Return to LBO Menu','Quit to Free Roam'].slice(win?2:0)
 show(s.frame,'','inset:0;background:linear-gradient(120deg,#020915d9,#06101b8c);');show(s.head,win?'LEVEL COMPLETE    /    BREAK THE RADIO':'MISSION FAILED    /    '+s.reason,mid+glass+pad+'top:16%;width:min(90%,720px);color:'+(win?ice:hot)+';font-size:clamp(15px,2.6vmin,30px);')
 show(s.tip,win?'CREW SAFE    •    ORCA   '+Math.ceil(s.integrity)+'%    •    BRUCE REPELLED':'CHECKPOINT   0'+(s.beat+1),mid+'top:29%;width:90%;color:'+ice+';')
 if(v.up.pressed||v.down.pressed)s.idx=(s.idx+options.length+(v.up.pressed?-1:1))%options.length
 for(let [i,x] of options.entries()){let b=s.options[i];show(b,x,mid+glass+pad+'top:'+(39+12*i)+'%;width:min(80%,500px);cursor:pointer;'+(i===s.idx?'border-left:3px solid '+ice+';background:#244f69ee;':''));if(b.press.pressed||i===s.idx&&v.ok.pressed)return i+(win?2:0)}return -1}
export function hud(s,v,I){let K=I.labels,t=pointer.touch,tall=canvas.width<canvas.height,live=s.stage==='deck',small=canvas.height<510,y=tall?10:3,btn=glass+pad+'cursor:pointer;',c=s.charge>0?hot:ice
 if(!live){show(s.frame,'','inset:0;border-top:8vh solid #02050b;border-bottom:8vh solid #02050b;pointer-events:none;');show(s.buttons[0],t?'Skip':K[0]+'   Skip',btn+'right:9%;bottom:2%')}
 else{
 if(s.impact>.18)show(s.frame,'',`inset:0;pointer-events:none;box-shadow:inset 0 0 12vmin #ff5c3d77;opacity:${s.impact}`)
 let meter=(o,x,label,f,col)=>show(o,label,glass+`top:3%;left:${x}%;width:${tall?40:21}%;padding:.54em .15em .76em;background:linear-gradient(90deg,${col} ${f}%,#3b5468 ${f}%) bottom/100% 4px no-repeat,linear-gradient(115deg,#15283df5,#040d1ded);`)
 meter(s.hull,2,'ORCA   /   '+Math.ceil(s.integrity)+'%',s.integrity,s.integrity<36?hot:ice);meter(s.repel,tall?45:73,'REPEL   /   '+Math.round(s.stagger)+'%',s.stagger,c)
 show(s.head,'0'+(s.beat+1)+'    /    '+['REDLINING THE ORCA','BREAK THE RADIO','CHAOS IN THE SPRAY'][s.beat]+'\n'+s.goal,mid+glass+pad+`top:${y}%;width:${tall?92:42}%;line-height:1.42;white-space:pre-line;border-left:2px solid ${c};`)
 if(s.pin||s.charge>0)show(s.timer,[s.pin?`${s.pin.name.toUpperCase()}   ${Math.ceil(s.pin.left)}s`:'',s.charge>0?`${s.side}    ${Math.ceil(s.charge)}s`:''].filter(Boolean).join('   /   '),mid+glass+pad+`top:${tall?21:small?23:16}%;color:${hot};white-space:nowrap;`)
 for(let [i,o] of [s.flare,s.rifle].entries()){let n=i?s.rounds:s.flares;show(o,(i?'▰  RIFLE    ':'◈  FLARE    ')+String(n).padStart(2,'0'),glass+`padding:.5em .6em;${i?'right':'left'}:${t?5:3}%;${t?'top:'+(tall?17:14):'bottom:4'}%;color:${n?i===s.gun?ice:'#a6b6c9':hot};${i===s.gun?'border-bottom:2px solid '+ice+';':''}`)}
 if(!t)show(s.tip,s.hint||`${K[3]}   Aim     ${K[4]}   Fire     ${K[5]}   Swap     ${K[2]}   Brace`,mid+glass+pad+'bottom:3%;max-width:64%;')
 if(s.aiming)show(s.sight,s.tagged>s.t?'╳':'•',mid+`top:50%;transform:translate(-50%,-50%);color:${s.inRange?hot:ice};font-size:20px;border:1.5px solid currentColor;width:31px;height:31px;line-height:29px;border-radius:50%;box-shadow:0 0 6px #03142792;`)
 if(s.flash>s.t)show(s.message,s.note,mid+glass+pad+`bottom:${t?38:24}%;color:${ice};white-space:nowrap;`)
 if(s.target&&!s.aiming){let [x,y]=s.target;show(s.marker,'◆',`left:${x}%;top:${y}%;transform:translate(-50%,-50%);color:${ice};text-shadow:0 0 4px black,0 0 9px cyan;font-size:1.36em;`)}
 if(t){let w=Math.min(canvas.width*.164,canvas.height*.145,79),gap=w+5;let labels=[s.context||'Use','Clear',s.nearFire?'CO₂':'Brace',s.tracking?'Lower':'Aim','Fire','Swap'];for(let i=0;i<6;i++){let col=i%3,row=i<3?1:0;show(s.buttons[i],labels[i],glass+`bottom:${15+row*gap}px;right:${10+(2-col)*gap}px;width:${w}px;height:${w}px;line-height:${w-2}px;border-radius:33%;background:${i===3&&s.tracking?'#236578ee':i===4?'#943e38ec':'#10283fea'};`)}}
 }
 if(s.until>s.t&&!v.hideDialogue)show(s.caption,s.words,mid+`bottom:${!live?12:t?tall?31:36:14}%;max-width:85%;width:max-content;line-height:1.4;text-shadow:0 2px 2px black;background:#05101cd9;border-radius:3px;padding:.4em .9em;`)
 show(s.pause,'Ⅱ',btn+'right:1%;top:3%;')}
