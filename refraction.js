export const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export function basis(q){let s=Math.sin(q.yaw),c=Math.cos(q.yaw),n=q.n;return [[c,0,-s],[-s*n[1],Math.hypot(n[0],n[2]),-c*n[1]],n]}
export function carry(a,b,v){let [x,y,z]=basis(a).map(r=>dot3(r,v)),[r,u,n]=basis(b);return n.map((k,i)=>-x*r[i]+y*u[i]-z*k)}
