const scale=pointer.touch&&Math.min(canvas.width,canvas.height)<600&&detail<.95?.5:1
export function printSurface(w,h){return new OffscreenCanvas(w*scale,h*scale)}
export function fitPrint(ctx){ctx.scale(scale,scale)}
