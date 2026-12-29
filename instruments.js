// Calibrated from the same signed speed the drivetrain integrates.
let cluster=null
const hidden='display:none',abs='position:absolute;',center='display:flex;justify-content:center;align-items:center;'
function build(id){
 if(id==='primavera')return primavera()
 const ford=id==='deuce',web=id==='web',boat=id==='pilot',ink=boat?'#132e38':'#fff1cf',metal=id==='pink'?'#ff91bb':id==='rail'?'#75ede0':id==='broadcast'?'#e4a63d':id==='devtech'?'#83eeff':id==='wla'?'#dbcc99':ford?'#f6cc74':web?'#1ccaff':boat?'#c99c54':'#abb4b8',max=boat?30:id==='rail'?60:100,start=boat?-125:-120,arc=-2*start,parts=[]
 function add(style,text=''){let item=spawn({style:abs+style,text});parts.push(item);return item}
 function label(x,y,size,text,extra=''){return add(`left:${x-45}px;top:${y-10}px;width:90px;height:20px;${center}font:bold ${size}px ${boat?'Georgia':'Arial'};color:${ink};${extra}`,text)}
 function disk(r,bg,extra=''){add(`inset:${100-r}px;border-radius:50%;background:${bg};${extra}`)}
 disk(99,'linear-gradient(140deg,#252324,#080c0f 74%,#59544d)','box-shadow:0 4px 14px #0008;')
 disk(96,`linear-gradient(150deg,${metal},#fffae0 15%,#544635 35%,${metal} 60%,#fff4d3 72%,#43392c)`)
 disk(boat?87:92,id==='xr7'?'repeating-linear-gradient(6deg,#512d1f 0px,#774531 3px,#472719 5px)':id==='pink'?'radial-gradient(#781347,#221025)':id==='rail'?'repeating-linear-gradient(0deg,#18212b 0 9px,#202b36 9px 18px)':id==='broadcast'?'radial-gradient(#18523f,#061823)':id==='devtech'?'radial-gradient(#65141e,#110d19 72%)':id==='wla'?'radial-gradient(#515639,#191e14 72%)':ford?'radial-gradient(#66252a,#280f13 76%)':web?'repeating-radial-gradient(circle,#0e3755 0 13px,#27597c 14px 15px)':boat?'radial-gradient(#fffbdf,#eedeb6 66%,#987447)':'radial-gradient(#283034,#101519 72%)',`border:3px solid #0d1014;box-shadow:inset 0 3px 8px #0007;`)
 for(let i=0;i<4;i++){let a=.7854+i*1.5708,r=boat?91:85;add(`left:${97+Math.sin(a)*r}px;top:${97-Math.cos(a)*r}px;width:6px;height:6px;border-radius:50%;background:linear-gradient(${45+i*70}deg,${metal} 36%,#241e13 40% 56%,${metal} 60%);box-shadow:0 1px 2px black;`)}
 const count=boat?30:50
 for(let i=0;i<=count;i++){
 let major=i%5===0,angle=start+arc*i/count,a=angle*Math.PI/180,r=boat?79:84,d=boat?58:61,w=major?3:1.25
 add(`left:${100-w/2}px;top:${100-r}px;width:${w}px;height:${major?11:5}px;transform-origin:50% ${r}px;transform:rotate(${angle}deg);background:${!boat&&i>=40?'#ff7847':ink};`)
 if(major)label(100+Math.sin(a)*d,100-Math.cos(a)*d,boat?17:14,''+Math.round(max*i/count))
 }
 label(100,76,10,id==='pink'?'RC • 84':id==='rail'?'MINECART':id==='broadcast'?'ON AIR V8':id==='devtech'?'DEVTECH':id==='wla'?'★ WLA 42':ford?'DEUCE V8':web?'SPIDER 74':boat?'ORCA':id==='veglia'?'VEGLIA':id==='xr7'?'XR-7':id==='smiths'?'SMITHS':id==='hero'?'INCREDIBILE':'AMITY PD','letter-spacing:1px;')
 label(100,121,10,boat?'KNOTS':'MPH','letter-spacing:2px;')
 let status=label(100,boat?158:155,13,'',`left:64px;width:72px;background:${boat?'#193745':'#050909'};border:1px solid ${metal};border-radius:${boat?10:2}px;color:${boat?'#ffedc4':'#ffba60'};letter-spacing:1px;`)
 let needle=add(''),base=abs+`left:98px;top:24px;width:4px;height:94px;transform-origin:50% 76px;border-radius:60% 60% 2px 2px;background:${web?'#ff244c':boat?'#b42c20':'#ff5931'};box-shadow:1px 2px 2px #0009;`
 disk(10,`linear-gradient(120deg,#fff7d9,${metal},#594f41)`);disk(6,'#152127');disk(85,'linear-gradient(158deg,#ffffff25,transparent 43%)')
 const arrows=boat?[]:[label(52,126,17,'◀'),label(148,126,17,'▶')]
 const root=spawn({style:hidden,children:parts})
 return {arrows,root,id,needle,status,base,max,start,arc}
}
export function parkDial(){glow73.style='display:none';if(cluster)cluster.root.style=hidden}
export function instrument(id,speed,t,water,dt){if(id==='comet'){parkDial();return cometMeters(t,speed)}glow73.style='display:none';
 if(cluster?.id!==id||!cluster.arrows){if(cluster)destroy(cluster.root);cluster=build(id)}
 let c=cluster,boat=id==='pilot',value=Math.abs(speed)*(boat?1.943844:2.236936)
 let [x,y,w,h]=canvas.safeArea,s=Math.max(.58,Math.min(1.32,h/820,w/540))
 c.root.style=abs+`left:${x+w-216*s}px;top:${y+h-216*s}px;width:200px;height:200px;transform-origin:0 0;transform:scale(${s});pointer-events:none;`
 c.needle.style=c.base+`transform:rotate(${c.start+c.arc*Math.min(1,value/c.max)}deg);`
 for(let i=0;i<c.arrows.length;i++){
 let light=t.blink===i*2-1
 c.arrows[i].style=abs+`top:${id==='primavera'?135:116}px;left:${id==='primavera'?31+118*i:42+96*i}px;width:20px;height:20px;${center}font:bold 17px Arial;color:${light?'#78ff91;text-shadow:0 0 6px #2dff70':'#29453a'};`
 }
 if(id==='primavera')c.status.text=(speed<-.18?'R ':'CVT ')+Math.round(value).toString().padStart(2,'0')
 else if(id==='devtech')c.status.text=speed<-.18?'R':Math.round(value)+' MPH'
 else c.status.text=speed<-.18?(boat?'ASTERN':'R'):boat?(value<.2?'STOP':'AHEAD'):'D'+((t.gear||0)+1)
 return t.fuse?'FIRE · EXIT':t.flood>.04?'FLOODING':t.flatCount?(t.flatCount===1?'FLAT TIRE':t.flatCount+' FLAT TIRES'):t.harm>35?'DAMAGED':water>.05?'WADING':''
}

// Enamel scooter nacelle, spun chrome bezel and a recessed LCD under the hub.
function primavera(){
 const parts=[],ink='#102f40',red='#c31530',chrome='linear-gradient(144deg,#647b89,#fcffff 19%,#92aab3 30%,#46566a 43%,#dafbff 54%,white 66%,#81919c 84%,#284359)'
 function panel(style,text=''){const b=spawn({style:abs+style,text});parts.push(b);return b}
 function ring(inset,bg,extra=''){panel(`inset:${inset}px;border-radius:50%;background:${bg};${extra}`)}
 function print(x,y,size,text,color=ink,extra=''){return panel(`left:${x-30}px;top:${y-10}px;width:60px;height:20px;${center}font:900 ${size}px Arial;color:${color};${extra}`,text)}
 ring(0,'linear-gradient(145deg,#ffad96,#e81932 24%,#7b071a 69%,#fa3b41)','border:2px solid #43101b;box-shadow:0 5px 14px #0009,inset 1px 2px #ffffff70;')
 ring(7,chrome,'border:1px solid #460818;')
 ring(13,'radial-gradient(circle,#fffdf2 44%,#ecead9 72%)','border:2px solid #172833;box-shadow:inset 0 4px 6px #24374888;')
 ring(49,'linear-gradient(#fffef5,#eee8d6)','border:1px solid #b2b6ac;')
 const start=-114,arc=228,max=60
 for(let i=0;i<=30;i++){
  const angle=start+i*arc/30,a=angle*Math.PI/180,major=i%5===0,col=i>=24?red:ink,w=major?4:1.6
  panel(`left:${100-w/2}px;top:19px;width:${w}px;height:${major?10:6}px;border-radius:1px;transform-origin:50% 81px;transform:rotate(${angle}deg);background:${col};`)
  if(major)print(100+Math.sin(a)*60,100-Math.cos(a)*60,16,''+(i*2),col)
 }
 // Small tricolore inlay above the spindle.
 panel('left:84px;top:68px;width:32px;height:5px;border:1px solid #84786a80;background:linear-gradient(90deg,#008260 33%,white 33% 67%,#dd1426 67%);border-radius:4px;')
 print(100,82,11,'MPH',ink,'letter-spacing:2px;padding-left:2px;')
 panel('left:52px;top:133px;width:96px;height:34px;border-radius:9px 9px 18px 18px;background:#142c37;border:2px solid #93a7a9;box-shadow:0 2px white;')
 const status=print(100,150,15,'','#b7f4e3','font:bold 17px monospace;white-space:pre;letter-spacing:1px;')
 const arrows=[panel('','◀'),panel('','▶')]
 const needle=panel(''),base=abs+'left:98px;top:22px;width:4px;height:102px;transform-origin:50% 78px;background:linear-gradient(90deg,#e30e1a,#ff4531 60%,#9d0d21);border-radius:60% 60% 3px 3px;box-shadow:1px 2px 2px #240c0a55;'
 ring(89,chrome,'box-shadow:0 2px 3px #0b1c2955;');ring(92,ink);ring(96,red)
 ring(15,'linear-gradient(155deg,#ffffff36,transparent 42%,#ffffff15 43%,transparent 68%)')
 return {id:'primavera',root:spawn({style:hidden,children:parts}),start,arc,max,status,needle,base,arrows}
}
const glow73=spawn({style:'display:none'}),dial73=[]
function cometMeters(t,speed){if(!dial73.length){let kids=[];for(let i=0;i<2;i++){let ticks=[];for(let j=0;j<=8;j++){let a=(j-4)*.55;ticks.push(spawn({text:String(j*(i?1:15)),style:`position:absolute;left:${44+35*Math.sin(a)}px;top:${44-35*Math.cos(a)}px;transform:translate(-50%,-50%);font:bold 9px Arial;color:#ffcf80;`}))}let needle=spawn({style:'display:none'}),read=spawn({style:'position:absolute;bottom:10px;width:100%;text-align:center;font:bold 10px monospace;color:#ffe7ad'});dial73.push({needle,read});kids.push(spawn({style:`position:relative;width:96px;height:96px;background:radial-gradient(#352117,#140e0d);border:4px ridge #bc9977;border-radius:50%;box-shadow:inset 0 0 9px #c4732a`,children:[...ticks,needle,read]}))}glow73.children=kids}
glow73.style=`position:absolute;left:12px;top:${pointer.touch?96:62}px;display:flex;gap:5px;background:#251714;padding:6px;border:2px solid #876751;border-radius:16px;box-shadow:0 3px 8px #231102;transform-origin:top left;transform:scale(${canvas.width<650?.74:1})`
let mph=Math.abs(speed)*2.237,rpm=Math.min(7.8,.86+Math.abs(speed)/[11,19,46][t.gear||0]*5.5);dial73.forEach(({needle,read},i)=>{needle.style=`position:absolute;left:43px;bottom:44px;width:2px;height:31px;transform-origin:bottom;transform:rotate(${(Math.min(8,i?rpm:mph/15)-4)*.55}rad);background:#ff9339;box-shadow:0 0 6px #f73`;read.text=i?'RPM ×1K':(speed<-.2?'R':1+(t.gear||0))+' · MPH'})}
