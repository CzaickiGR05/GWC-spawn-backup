// Local presentation only; the event owner supplies all timing and outcomes.
const tones=['','#64f4ff','#ffbe54','#ff695e'], names=['','Street mugging','Police chase','Bank robbery'],results=['','Street crime stopped','Pursuit ended','Heist foiled']
const abs='position:absolute;',flex='display:flex;align-items:center;justify-content:center;',pass='pointer-events:none;',hide='display:none;',face='font:800 12px Arial;color:#f2fbff;white-space:nowrap;letter-spacing:.05em;',glass='background:linear-gradient(115deg,#162d42f5,#060d19ec 74%,#171829eb);border:1px solid #a2d9ee99;border-bottom-color:#b0a2e8aa;border-radius:9px;box-shadow:inset 0 1px #ffffff19,0 3px 12px #01051666;'
function box(style,text='',children=[],button=false){return spawn({style,text,children,...(button?{press:{}}:{})})}
function crest(t,w=18){let c=tones[t];return box(`display:flex;flex-direction:column;gap:1px;filter:drop-shadow(0 0 4px ${c}77);`,'',Array.from({length:t},()=>box(`width:${w}px;height:${Math.round(w*.42)}px;background:${c};clip-path:polygon(0 0,50% 43%,100% 0,100% 49%,50% 100%,0 49%);`)))}
function badge(t,pulse=false){let c=tones[t];return box(flex+`position:relative;width:32px;height:32px;border-radius:50%;background:#071320;border:1px solid ${c};box-shadow:0 0 10px ${c}44;`,'',[crest(t,16),...(pulse&&!me.reduceMotion?[box(abs+`inset:-1px;border:1px solid ${c};border-radius:50%;animation:dispatchRing 1.85s ease-out infinite;@keyframes dispatchRing{from{opacity:.92;transform:scale(1)}to{opacity:0;transform:scale(1.95)}}`)]:[])])}
function meter(title,color){let fill=box(''),row=box('display:flex;align-items:center;gap:7px;font:800 10px Arial;letter-spacing:.09em;','',[box('width:76px;',title),box('width:90px;height:5px;background:#a8cdea35;border-radius:2px;overflow:hidden;','',[fill])]);return {row,set(n){row.style=n>0?'display:flex;align-items:center;gap:7px;font:800 10px Arial;letter-spacing:.09em;':hide;if(n>0)fill.style=`background:${color};height:100%;width:${Math.ceil(n*100)}%;`}}}
let ui
function make(e,mobile,pad){let t=e.tier,c=tones[t],head=box(`font:800 10px Arial;color:${c};letter-spacing:.14em;`),title=box('font:900 14px Arial;letter-spacing:.035em;'),boss=meter('ENFORCER',tones[3]),motor=meter(t===3?'VAN':'GETAWAY',tones[2]),read=box('display:flex;flex-direction:column;gap:4px;','',[head,title,boss.row,motor.row]),
 notice=box(hide,'',[badge(t),read]),distance=box(`background:#050f1bd9;border:1px solid ${c}88;border-radius:8px;padding:2px 6px;`),pip=box(hide,'',[distance,crest(t,16+t*2)]),
 marker=box(hide,'',[badge(t,true)]),label=box(''),key=()=>box(`padding:3px 6px;border:1px solid #a3c5df;border-radius:5px;color:${pad?'#76ffe0':'white'};font-size:${pad?17:13}px;`,pad?'△':'E'),
 control=box(hide,'',[crest(t,15),label,...mobile?[]:[key()]],true),act=box(hide,'',[...mobile?[crest(1,15)]:[key()],box('','INTERVENE')],true)
 return {e,mobile,pad,head,title,notice,boss,motor,distance,pip,marker,label,control,act}}
// The same orthographic pan, height sample, orbit and zoom as the OWLs.
export function dispatchPlot(project,sample,cx,cz,L,u,b,d,W,H){if(!ui)return
 let {marker,e}=ui,[x,y]=canvas.safeArea,[px,py]=project((e.x-cx)/L,(e.z-cz)/L,sample(21,e.x,e.z)),a=u+d*px,h=b+d*py
 marker.style=!e.cleared&&a>=0&&a<=W&&h>=0&&h<=H?abs+pass+`z-index:56;left:${x+a-16}px;top:${y+canvas.safeArea[3]*.16+h-16}px;`:hide
}
function beacon(e){let cam=mainCamera;if(!cam||cam.at.space!==21||!cam.camera)return hide
 let r=cam.rotation,dx=e.x-cam.at.x,dy=e.y+3.25-cam.at.y,dz=e.z-cam.at.z,
 lateral=Math.cos(r.y)*dx-Math.sin(r.y)*dz,flat=-Math.sin(r.y)*dx-Math.cos(r.y)*dz,up=Math.cos(r.x)*dy-Math.sin(r.x)*flat,depth=Math.cos(r.x)*flat+Math.sin(r.x)*dy
 if(depth<1)return hide
 let f=canvas.height*.5/Math.tan(cam.camera*.5)/depth,x=canvas.width*.5+f*(Math.cos(r.z)*lateral+Math.sin(r.z)*up),y=canvas.height*.5-f*(Math.cos(r.z)*up-Math.sin(r.z)*lateral)
 if(x<24||y<54||x>canvas.width-24||y>canvas.height)return hide
 return abs+face+pass+flex+`left:${Math.round(x)}px;top:${Math.round(y)}px;flex-direction:column;gap:3px;transform:translate(-50%,-100%);filter:drop-shadow(0 1px 2px #000);opacity:${Math.min(1,(e.distance-4)/10)};`
}
export function scanner(p,e){let v=p.voyage,mobile=pointer.touch,pad=!!v.padCheck.label
 if(!e||v.mode!==3&&v.mode!==5||v.story||v.destination!==10||p.showroom||p.fittingRoom)e=null
 if(ui&&(e!==ui.e||mobile!==ui.mobile||pad!==ui.pad)){for(let key of ['notice','marker','pip','control','act'])destroy(ui[key]);ui=null}
 if(!e)return false
 if(!ui)ui=make(e,mobile,pad)
 let a=ui,[x,y,w,h]=canvas.safeArea,t=e.tier,c=tones[t],m=Math.round(e.distance)+' m',done=e.cleared,busy=e.engaged&&!done,button=abs+glass+face+flex+`gap:9px;border-color:${c}bb;cursor:pointer;&:active{background:#1b4b63;}`
 if(v.mode===5&&!done){a.pip.style=a.act.style=a.notice.style=hide
  if(v.use.pressed||a.control.press.pressed)e.pinned=!e.pinned
  let tall=w<h,W=tall?Math.min(264,w*.89):Math.max(154,w*.255)
  a.label.text=(e.pinned?'HIDE':'SHOW')+' BEACON'
  a.control.style=button+`z-index:58;right:${canvas.width-x-w+w*(tall?.06:.045)}px;top:${y+(tall?h*.16:h*.205-54)}px;width:${W}px;height:48px;`
  return false
 }
 a.marker.style=a.control.style=hide
 if(v.mode!==3){a.pip.style=a.act.style=a.notice.style=hide;return false}
 let use=t===1&&e.canUse&&!busy&&!done
 a.act.style=use?button+`z-index:49;left:${x+w*.5}px;top:${y+h*(mobile?(w<h?.488:.51):.69)}px;transform:translateX(-50%);height:48px;padding:0 13px;`+(mobile?'':pass):hide
 a.distance.text=m;a.pip.style=e.pinned&&!done&&!use&&e.distance>4?beacon(e):hide
 let age=done?e.clearAge:e.age,opacity=busy?1:Math.max(0,Math.min(1,age*7,((done?3:4)-age)*2))
 if(opacity>0){a.boss.set(busy&&t===3?e.bossHP:0);a.motor.set(busy?e.motorHP:0)
 a.head.text=done?'GCPD   /   ALL CLEAR':busy?'GCPD   /   '+e.remaining+' ACTIVE':'GCPD   /   '+m+(mobile?'':'    ·    '+(pad?'Touchpad':'M')+' MAP')
 a.title.text=(done?results[t]:names[t]).toUpperCase()
 a.notice.style=abs+glass+pass+face+flex+`z-index:6;${mobile&&v.seat?.batCar?`left:${x+7}px;top:${y+110}px;transform-origin:top left;transform:scale(${Math.min(.94,(w-158)/268)});`:`right:${canvas.width-x-w+14}px;top:${y+(mobile?69:56)}px;`}gap:11px;padding:9px 16px 9px 11px;border-left:3px solid ${c};opacity:${opacity};`
 }else a.notice.style=hide
 return !!(use&&mobile&&a.act.press.pressed)
}
