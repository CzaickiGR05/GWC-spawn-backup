// Scout's lightning gauge. Draw it in screen pixels beside the projected pack,
// so the wall itself never hides it. No sprite or camera-facing world geometry.
const {min,max,cos,sin,tan,round}=Math
let gauge
function make(){
 const layer=(style,children=[])=>spawn({style:'position:absolute;'+style,children})
 const ink='#14162b',bolt='clip-path:polygon(32% 0,95% 3%,65% 38%,97% 38%,22% 100%,36% 60%,0 60%);'
 const spark=layer('inset:0;'+bolt+'background:linear-gradient(129deg,#efff81,#c7ef21 63%);')
 const lightning=layer(`left:0;top:12%;height:76%;width:7.7%;filter:drop-shadow(1px 1px 0 ${ink}) drop-shadow(-1px -1px 0 ${ink});`,[spark])
 const charge=layer('inset:0;')
 const core=layer('inset:12% 1.5%;overflow:hidden;border-radius:.25em;background:#292941;', [charge])
 const rim=layer(`inset:7% 0 7% 9.7%;border:.105em solid #fffef2;outline:.105em solid ${ink};background:${ink};border-radius:.47em;box-shadow:0 .14em .1em #0e0e24a8,inset 0 0 0 .08em #33324b;`,[core])
 const root=layer('display:none',[lightning,rim]);return {root,charge,spark}
}
function hide(){if(gauge){destroy(gauge.root);gauge=null}}
export function step(){
 const c=mainCamera,p=c?.eye?.own,v=p?.voyage,j=p?.peak
 if(!v?.inGame||v.hero!==19||v.mode!==3||v.hp<=0||p.crossing||p.relay||p.showroom||p.fittingRoom||v.seat||p.deck||!j||!j.wall&&!(j.grip<4)&&!(j.fullUntil>time.now)){hide();return}
 const a=p.at,b=c.at,r=c.rotation,x=a.x-b.x,y=a.y+.14-b.y,z=a.z-b.z
 const f=-sin(r.y)*x-cos(r.y)*z,depth=cos(r.x)*f+sin(r.x)*y
 if(depth<.15){hide();return}
 const [l,t,w,h]=canvas.safeArea,scale=canvas.height/(2*tan(c.camera*.5)*depth)
 const cx=canvas.width*.5+scale*(cos(r.y)*x-sin(r.y)*z),cy=canvas.height*.5-scale*(cos(r.x)*y-sin(r.x)*f)
 const width=min(w*.325,max(145,min(250,canvas.height*.235))),height=width*.15,space=max(12,min(w*.11,scale*.48))
 let left=cx+space,top=cy-height*.5
 if(left+width>l+w-8){if(cx-space-width>l+8)left=cx-space-width;else{left=cx-width*.5;top=cy-scale*.91-height}}
 const ratio=max(0,min(1,(j.grip??4)/4)),low=j.wall&&ratio<.25,shiver=low?sin(time.now*38)*1.6:0
 const g=gauge??=make(),fade=ratio===1&&!j.wall?min(1,(j.fullUntil-time.now)*4):1
 g.root.style=`position:absolute;pointer-events:none;z-index:301;left:${round(max(l+6,min(l+w-width-6,left)))}px;top:${round(max(t+6,min(t+h-height-6,top+shiver)))}px;width:${width}px;height:${height}px;font-size:${width*.075}px;opacity:${fade};transform:rotate(-.45deg);`
 const paint=j.exhausted?'#ff6856':low?'#ffce37':'#c5f319'
 g.spark.style=`position:absolute;inset:0;clip-path:polygon(32% 0,95% 3%,65% 38%,97% 38%,22% 100%,36% 60%,0 60%);background:${paint};`
 g.charge.style=`position:absolute;inset:0 auto 0 0;width:${ratio*100}%;border-radius:.2em;background:repeating-linear-gradient(73deg,#ffffff0a 0 1px,transparent 1px 4px),repeating-linear-gradient(103deg,transparent 0 3px,#4155000d 3px 4px),linear-gradient(#fff7,transparent 16%,transparent 81%,#53630044),${paint};box-shadow:inset 0 0 .11em #ffffae;`
}
