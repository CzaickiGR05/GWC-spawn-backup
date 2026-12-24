// Compact, content-sized shortcut clusters. Only the primary action carries a moving arrow.
export function commands(v,entries,register,position='left:0;right:0;bottom:0;height:10%;',width=canvas.safeArea[2]){
 let pad=!!v.padCheck.label,small=width<680,touch=pointer.touch,sz=Math.max(10,Math.min(18,width/(touch?42:64),canvas.height*.017)),kids=[]
 for(let item of entries){if(!item)continue
 let [id,label,key,controller,hot]=item,g=pad?controller:key,parts=[]
 if(g&&!touch&&(!small||entries.length<5))parts.push(spawn({text:g,style:`font:600 .87em Arial;color:${hot?'#a3edff':'#a5bfd4'};border:1px solid #b8d9ee66;border-bottom-width:2px;border-radius:3px;padding:.16em .34em;min-width:1.55em;text-align:center;`}))
 parts.push(spawn({text:label,style:'letter-spacing:.055em;'}));if(hot&&!small)parts.push(spawn({text:'⟶',style:'font:400 1.6em Arial;color:#96ebff;transition:transform .18s;',class:'advance'}))
 let b=spawn({style:`display:flex;align-items:center;gap:.6em;height:100%;white-space:nowrap;padding:0 ${small?'.36':'1'}em;${hot?'margin-left:auto;color:#c4f6ff;font-weight:700;background:linear-gradient(transparent,#68cdff18);box-shadow:inset 0 2px #8ae5ff;':'color:#bccedf;'}${id!=null?'cursor:pointer;transition:background .18s,color .18s;&:hover{background:#9cdfff1c;color:white;}&:hover .advance{transform:translateX(.3em)}&:active{background:#9cdfff38;}':''}`,children:parts,...(id!=null?{press:{}}:{})});kids.push(b);if(id!=null)register(id,b)
 }
 return spawn({style:`position:absolute;${position}display:flex;align-items:center;padding:0 ${small?2:4}%;gap:${small?'.12':'1'}em;background:linear-gradient(90deg,#06101eab,#06101e55,#06101eab);border-top:1px solid #a9dcff36;font:500 ${sz}px Arial;`,children:kids})
}
