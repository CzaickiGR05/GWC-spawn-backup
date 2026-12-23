// Offset the wrists by a fraction of a second. Weight falls off through the pullout.
export function handsUp(car,side){let r=car?.coaster;if(!r)return 0
 let x=r.s+side*.38,curve=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
 return curve((x-47)/6)*curve((86-x)/9)+curve((x-131)/7)*curve((159-x)/9)}
export function cheer(car,side,arm,fore){let w=handsUp(car,side);if(!w)return
 let r=arm.rotation;r.x+=(2.87+.075*Math.sin(time.now*7+side)-r.x)*w;r.y*=1-w;r.z+=(side*(.37+.05*Math.cos(time.now*5+side))-r.z)*w
 if(fore){let l=fore.rotation;l.x+=(.29+.08*Math.sin(time.now*9+side)-l.x)*w;l.y*=1-w;l.z*=1-w}}
