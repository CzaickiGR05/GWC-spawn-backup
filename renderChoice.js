const classes=['desktopLook','tabletLook','phoneLook']
function device(){return !pointer.touch?0:Math.min(canvas.width,canvas.height)>=650?1:2}
export function preference(){return classes[device()]}
export function tier(v){const d=device(),n=me.builds&&v?.[classes[d]];return n?n-1:d}
