export const backdrop='background:#101820;color:#fff4d7;font-family:Arial,sans-serif;'
export const coastUI='background:#102634;color:#fff1cf;font-family:Arial,sans-serif;'
export const glass='border-top:3px solid #e6b465;background:#091d2a;color:#fff0ce;'
export const pill='padding:.68em 1.45em;font-weight:900;letter-spacing:.06em;white-space:nowrap;border-bottom:3px solid #0007;&:hover{filter:brightness(1.2)}&:active{transform:scale(.96)}'
export const hudPlate='background:#0b2534f7;border-top:2px solid #f7db9b;border-bottom:3px solid #050f19;color:#fff2d2;box-shadow:3px 3px #04111888;'
export function film(){return spawn({style:'position:absolute;inset:0;pointer-events:none;',children:['top','bottom'].map(side=>spawn({style:`position:absolute;left:0;right:0;${side}:0;height:1.7vmin;background:repeating-linear-gradient(90deg,#10171c 0 1.1vmin,#ead7ab 1.1vmin 2.6vmin,#10171c 2.6vmin 3.7vmin);border-top:.35vmin solid #10171c;border-bottom:.35vmin solid #10171c;`}))})}
// Etched brass compass or collider rings. Decorative layer only.
export function dial(sea,place){const ink=sea?'#f9cc81':'#82efff',parts=[];const add=(style,text='')=>parts.push(spawn({style:'position:absolute;pointer-events:none;'+style,text}))
for(let i of [0,2,6,13,15,29,40])add(`inset:${i}%;border:${i===6?'3px dashed':'1px solid'} ${ink};border-radius:50%;`)
for(let i=0;i<48;i++)add(`left:49.9%;top:3%;width:${i%6?'.22':'.7'}%;height:${i%6?4:9}%;background:${ink};transform-origin:50% ${i%6?1175:522.22}%;transform:rotate(${i*7.5}deg);`)
if(sea){for(let i=0;i<8;i++)add(`left:48%;top:22%;width:4%;height:28%;border-radius:100% 0;background:linear-gradient(90deg,${ink} 50%,#62d3d4 51%);transform-origin:50% 100%;transform:rotate(${i*45}deg);`);['N','E','S','W'].forEach((t,i)=>add(`top:${48-38*Math.cos(i*1.571)}%;left:${48+38*Math.sin(i*1.571)}%;font:bold 2vmin Georgia;color:${ink};`,t))}
return spawn({style:`position:absolute;pointer-events:none;${place}`,children:parts})}
export function rim(sea){let color=sea?'#f1bc73':'#95ebff';return spawn({style:`position:absolute;inset:1.6vmin;pointer-events:none;border:1px solid ${color}70;box-shadow:0 0 0 4px #00162e55;`,children:[0,1,2,3].map(i=>spawn({style:`position:absolute;${i<2?'top':'bottom'}:-3px;${i%2?'right':'left'}:-3px;width:12vmin;height:6px;background:repeating-linear-gradient(115deg,${color} 0 9px,transparent 10px 14px);`}))})}
