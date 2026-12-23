// Don't replay an entrance when the cursor or a cached portrait refreshes a panel.
export const touchFX=`;transition:scale .14s ease,filter .16s ease,translate .18s ease,background-color .16s;&:hover{scale:1.024;filter:brightness(1.16)}&:active{scale:.962}`
export const focusFX=`;animation:lockon .23s ease-out,gleam 2.8s ease-in-out infinite alternate;@keyframes lockon{from{scale:.965}65%{scale:1.012}}@keyframes gleam{from{filter:brightness(1)}to{filter:brightness(1.16)}}`
export function enter(i=0,dir=0){return `;animation:gwcIn .32s cubic-bezier(.16,.85,.23,1) ${Math.min(i,7)*.037}s backwards;@keyframes gwcIn{from{opacity:.25;translate:${dir*36}px ${dir?0:18}px;scale:.98}}`}
export const wheelFX=';animation:expandWheel .21s cubic-bezier(.16,.87,.3,1.24);@keyframes expandWheel{from{scale:.78;opacity:.35}}'
