// Calibrated from the same signed speed the drivetrain integrates.
let cluster=null
const hidden='display:none',abs='position:absolute;',center='display:flex;justify-content:center;align-items:center;'
function build(id){
 const ford=id==='deuce',web=id==='web',boat=id==='pilot',ink=boat?'#132e38':'#fff1cf',metal=id==='wla'?'#dbcc99':ford?'#f6cc74':web?'#1ccaff':boat?'#c99c54':'#abb4b8',max=boat?30:100,start=boat?-125:-120,arc=-2*start,parts=[]
 function add(style,text=''){let item=spawn({style:abs+style,text});parts.push(item);return item}
 function label(x,y,size,text,extra=''){return add(`left:${x-45}px;top:${y-10}px;width:90px;height:20px;${center}font:bold ${size}px ${boat?'Georgia':'Arial'};color:${ink};${extra}`,text)}
 function disk(r,bg,extra=''){add(`inset:${100-r}px;border-radius:50%;background:${bg};${extra}`)}
 disk(99,'linear-gradient(140deg,#252324,#080c0f 74%,#59544d)','box-shadow:0 4px 14px #0008;')
 disk(96,`linear-gradient(150deg,${metal},#fffae0 15%,#544635 35%,${metal} 60%,#fff4d3 72%,#43392c)`)
 disk(boat?87:92,id==='wla'?'radial-gradient(#515639,#191e14 72%)':ford?'radial-gradient(#66252a,#280f13 76%)':web?'repeating-radial-gradient(circle,#0e3755 0 13px,#27597c 14px 15px)':boat?'radial-gradient(#fffbdf,#eedeb6 66%,#987447)':'radial-gradient(#283034,#101519 72%)',`border:3px solid #0d1014;box-shadow:inset 0 3px 8px #0007;`)
 for(let i=0;i<4;i++){let a=.7854+i*1.5708,r=boat?91:85;add(`left:${97+Math.sin(a)*r}px;top:${97-Math.cos(a)*r}px;width:6px;height:6px;border-radius:50%;background:linear-gradient(${45+i*70}deg,${metal} 36%,#241e13 40% 56%,${metal} 60%);box-shadow:0 1px 2px black;`)}
 const count=boat?30:50
 for(let i=0;i<=count;i++){
 let major=i%5===0,angle=start+arc*i/count,a=angle*Math.PI/180,r=boat?79:84,d=boat?58:61,w=major?3:1.25
 add(`left:${100-w/2}px;top:${100-r}px;width:${w}px;height:${major?11:5}px;transform-origin:50% ${r}px;transform:rotate(${angle}deg);background:${!boat&&i>=40?'#ff7847':ink};`)
 if(major)label(100+Math.sin(a)*d,100-Math.cos(a)*d,boat?17:14,''+Math.round(max*i/count))
 }
 label(100,76,10,id==='wla'?'★ WLA 42':ford?'DEUCE V8':web?'SPIDER 74':boat?'ORCA':'AMITY PD','letter-spacing:1px;')
 label(100,121,10,boat?'KNOTS':'MPH','letter-spacing:2px;')
 let status=label(100,boat?158:155,13,'',`left:64px;width:72px;background:${boat?'#193745':'#050909'};border:1px solid ${metal};border-radius:${boat?10:2}px;color:${boat?'#ffedc4':'#ffba60'};letter-spacing:1px;`)
 let needle=add(''),base=abs+`left:98px;top:24px;width:4px;height:94px;transform-origin:50% 76px;border-radius:60% 60% 2px 2px;background:${web?'#ff244c':boat?'#b42c20':'#ff5931'};box-shadow:1px 2px 2px #0009;`
 disk(10,`linear-gradient(120deg,#fff7d9,${metal},#594f41)`);disk(6,'#152127');disk(85,'linear-gradient(158deg,#ffffff25,transparent 43%)')
 const arrows=boat?[]:[label(52,126,17,'◀'),label(148,126,17,'▶')]
 const root=spawn({style:hidden,children:parts})
 return {arrows,root,id,needle,status,base,max,start,arc}
}
export function parkDial(){if(cluster)cluster.root.style=hidden}
export function instrument(id,speed,t,water,dt){
 if(cluster?.id!==id||!cluster.arrows){if(cluster)destroy(cluster.root);cluster=build(id)}
 let c=cluster,boat=id==='pilot',value=Math.abs(speed)*(boat?1.943844:2.236936)
 let [x,y,w,h]=canvas.safeArea,s=Math.max(.58,Math.min(1.32,h/820,w/540))
 c.root.style=abs+`left:${x+w-216*s}px;top:${y+h-216*s}px;width:200px;height:200px;transform-origin:0 0;transform:scale(${s});pointer-events:none;`
 c.needle.style=c.base+`transform:rotate(${c.start+c.arc*Math.min(1,value/c.max)}deg);`
 for(let i=0;i<c.arrows.length;i++){
 let light=t.blink===i*2-1
 c.arrows[i].style=abs+`top:116px;left:${42+96*i}px;width:20px;height:20px;${center}font:bold 17px Arial;color:${light?'#78ff91;text-shadow:0 0 6px #2dff70':'#29453a'};`
 }
 c.status.text=speed<-.18?(boat?'ASTERN':'R'):boat?(value<.2?'STOP':'AHEAD'):'D'+((t.gear||0)+1)
 return t.fuse?'FIRE · EXIT':t.flood>.04?'FLOODING':t.flatCount?(t.flatCount===1?'FLAT TIRE':t.flatCount+' FLAT TIRES'):t.harm>35?'DAMAGED':water>.05?'WADING':''
}
