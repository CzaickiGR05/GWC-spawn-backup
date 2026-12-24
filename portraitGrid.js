export function portraitGrid(w,h){
 const tall=w<h,cols=tall?4:w/h>1.42?6:5,rows=tall?2:4,gap=Math.min(w*.006,h*.009),cell=Math.floor(Math.min(tall?w*.193:w*.425/cols-gap,tall?h*.125:h*.166))
 return {cols,rows,gap,cell,height:cell*.88}
}
