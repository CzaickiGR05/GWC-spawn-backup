export function portraitGrid(w,h){
 const tall=w<h,cols=tall?4:w/h>1.42?6:5,rows=tall?2:4,gap=Math.min(w*.006,h*.009),cell=Math.floor(Math.min(tall?w*.193:w*.425/cols-gap,tall?h*.125:h*.166))
 return {cols,rows,gap,cell,height:cell*.88}
}
export function portraitFace(src,selected){return `position:absolute;inset:0;pointer-events:none;background:linear-gradient(transparent 72%,#03142769),radial-gradient(ellipse at 50% 44%,transparent 47%,#03142888 103%),url("${src}") center/contain no-repeat,#10263a;box-shadow:inset 0 -2px ${selected?'#a6f0ff':'#91ccef24'};`}
