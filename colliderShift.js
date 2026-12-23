// Two halves of the collider open from a hot seam. Independent of paused game time.
let live=null
export function reveal(cx=canvas.width*.5,preview=false){
 if(live)destroy(live.root)
 const span=Math.min(canvas.width,canvas.height*(preview?.61:.91)),bits=[]
 const layer=(css)=>{let b=spawn({style:'position:absolute;pointer-events:none;'+css});bits.push(b);return b}
 for(let sign of [-1,1]){
 let dir=sign>0?'right':'left',key=sign>0?'left':'right',ink=sign>0?'#ff9361':'#47edff'
 layer(`${key}:49.6%;top:0;height:100%;width:51%;background:linear-gradient(to ${dir},#fffde3 0%,${ink} 3%,#13374a 12%,#071627fa 62%,transparent);animation:split${dir} ${preview?.25:.46}s cubic-bezier(.32,.05,.16,1) both;@keyframes split${dir}{0%,10%{transform:translateX(0);opacity:1}100%{transform:translateX(${sign*108}%);opacity:0}}`)
 for(let i=0;i<9;i++)layer(`${key}:50%;top:${12+i*9+(i*7%5)}%;height:${i%3+1}px;width:${13+i*7%21}%;background:linear-gradient(to ${dir},transparent,${ink},white);box-shadow:0 0 9px ${ink};animation:dash${dir} ${preview?.29:.53}s ${i%4*.019}s ease-out both;@keyframes dash${dir}{from{transform:translateX(0);opacity:1}to{transform:translateX(${sign*193}%);opacity:0}}`)
 }
 layer(`left:50%;top:50%;width:56%;aspect-ratio:1;border:3px solid #ffe7aa;border-left-color:#58e6ef;border-right-color:#ff8251;border-radius:50%;box-shadow:0 0 18px #56ffff80,inset 0 0 15px #ffb96766;animation:pulseShift ${preview?.31:.52}s ease-out both;@keyframes pulseShift{from{transform:translate(-50%,-50%) scale(.28);opacity:1}to{transform:translate(-50%,-50%) scale(2.1);opacity:0}}`)
 live={left:preview?.4:.68,root:spawn({style:`position:absolute;pointer-events:none;z-index:110;left:${cx-span*.5}px;width:${span}px;top:0;bottom:0;transform:skewX(-7deg);overflow:hidden;mask-image:radial-gradient(ellipse closest-side,black 58%,transparent 100%);`,children:bits})}
}
on('frame',(_,dt)=>{if(live&&(live.left-=dt)<=0){destroy(live.root);live=null}})
