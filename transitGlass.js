const names=['','AMITY ISLAND','ARTISANS VALLEY','MARVEL EARTH-1205','CRYSTAL LAKE','THE OVERWORLD','KINGSTON FALLS & NYC','OBSESSION VALLEY','MUNICIBERG & NOMANISAN']
let trip
const box=(style,text='',children=[])=>spawn({style,text,children})
export function startGlass(p,id){
 if(!pointer.touch||!id||trip)return
 const sparks=[],nodes=[]
 for(let i=0;i<8;i++){
 const a=i*Math.PI/4,b=spawn({press:{},style:`position:absolute;left:${50+38*Math.cos(a)}%;top:${50+38*Math.sin(a)}%;width:24%;height:24%;transform:translate(-50%,-50%);display:grid;place-items:center;`,children:[box('width:53%;height:53%;transform:rotate(45deg);background:linear-gradient(135deg,#e1fffd,#53dfff 48%,#3e54c5 49%,#9480f7);box-shadow:0 0 20px #57aaff8c;')]})
 sparks.push(b);nodes.push(b)
 }
 const count=box('position:absolute;inset:40% 0;text-align:center;font-size:6vmin;','0')
 const wheel=box('position:relative;width:48vmin;height:48vmin;border-radius:50%;background:radial-gradient(circle,#102442 32%,#4165a7 37%,#9afaff 38%,#3057a4 39%,transparent 51%);animation:gwcOrbit 19s linear infinite;@keyframes gwcOrbit{to{transform:rotate(360deg)}}','',nodes)
 const close=spawn({press:{},style:'position:absolute;left:4%;top:5%;padding:14px;color:#b8d6ed;',text:'‹  TITLE'})
 const root=spawn({press:{},style:'position:absolute;inset:0;z-index:30000;background:radial-gradient(ellipse,#152d55,#070e22 60%,#020510);color:#daf8ff;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3vmin;font:700 clamp(11px,2vmin,22px) Arial;letter-spacing:.12em;',children:[box('color:#99ceea;','ENTERING'),box('font-size:1.45em;text-align:center;',names[id]),box('position:relative;','',[wheel,count]),box('color:#a1dfff;','TAP THE SHARDS'),close]})
 trip={p,root,close,sparks,count,score:0,frames:0,space:p.at.space};p.aligningGate=true
}
on('frame',()=>{if(!trip)return
 const {p,space}=trip
 if(mainCamera?.at?.space!==space||p.crossing||canvas.making||!canvas.painted)trip.frames=0
 else trip.frames++
})
export function gate(p){if(!trip||trip.p!==p)return false
 let quit=trip.close.press.pressed||p.voyage.pause.pressed
 if(quit||!p.voyage.inGame||trip.frames>=8&&!canvas.making&&canvas.painted){destroy(trip.root);trip=null;p.aligningGate=false
 if(quit){let v=p.voyage;v.mode=0;v.destination=0;v.inGame=false;p.at=[2,0,900,0]}
 return false}
 for(let b of trip.sparks){if(b.press.pressed&&!b.rest){b.rest=time.now+.85;b.style+='opacity:.09;';trip.count.text=String(++trip.score)}else if(b.rest&&time.now>b.rest){b.rest=0;b.style=b.style.replace('opacity:.09;','')}}
 return true
}
