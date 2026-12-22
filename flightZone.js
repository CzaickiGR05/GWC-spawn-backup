export const cx=-3130,cz=752,deck=780
export function runway(x,z){let u=x-cx,v=z-cz;return Math.abs(v)<=176&&Math.abs(u)<=50-Math.max(0,(-134-v)/42)*(u<0?14:19)-Math.max(0,(v-140)/36)*(u<0?19:7)}
