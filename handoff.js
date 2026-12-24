// One clock per screen, independent of portrait refreshes, cursor moves and searches.
// Edge feather across all cameras, above HUD but transparent to input.
const edgeFeather=spawn({style:'position:absolute;pointer-events:none;top:-2px;left:0;right:0;height:17px;z-index:25000;background:linear-gradient(to bottom,#030610 0px,#030610 5px,rgba(3,6,16,0) 17px);'})
let route='',layer=null,base='',elapsed=1,veil=null,strength=0,span=.45,lead=0,lastMode=-1
const smooth=x=>x*x*(3-2*x)
function shade(a){
 if(a<.003){if(veil)destroy(veil);veil=null;return}
 if(!veil)veil=spawn({style:''})
 veil.style=`position:absolute;inset:0;pointer-events:none;z-index:18000;background:radial-gradient(ellipse at 50% 48%,#12283c,#040d19 78%);opacity:${a};`
}
function change(name,soft){
 if(name===route)return
 const was=route;route=name;layer=null;elapsed=0
 span=me.reduceMotion?.21:soft?.3:.46
 strength=Math.max(lead,was?(soft?.13:me.reduceFlashing?.38:.73):0);lead=0
 shade(strength)
}
function drawLayer(){if(!layer?.style)return;let u=smooth(Math.min(1,elapsed/span));layer.style=base+(u===1?'':`;opacity:${u};translate:0 ${me.reduceMotion?0:9*(1-u)}px;`)}
export function present(name,node,soft=false){if(layer===node&&route===name)return;change(name,soft||route.endsWith('/search'));layer=node;base=node.style;drawLayer()}
export function approach(amount){lead=.98*smooth(Math.min(1,Math.max(0,amount)));shade(lead)}
export function leaveGlass(b){if(!b)return;b.style+=';pointer-events:none;animation:glassOut .23s ease-in forwards;@keyframes glassOut{to{opacity:0}}';b.ends=time.now+.25}
on('frame',(_,dt)=>{
 const p=mainCamera?.eye?.own;if(!p?.voyage)return
 const m=p.voyage.mode
 if(m!==lastMode){lastMode=m;let name=['title','cast','world','play','pause','map','missions'][m];if(name&&route.split('/')[0]!==name&&!p.fittingRoom&&!p.showroom)change(name,false)}
 if(m===3&&!p.showroom&&route==='fleet')change('play',false)
 if(lead&&m!==0&&m!==2){lead=0;shade(0)}
 if(elapsed>=span)return
 elapsed=Math.min(span,elapsed+Math.min(.05,dt));drawLayer();if(!lead)shade(strength*(1-smooth(elapsed/span)))
})
