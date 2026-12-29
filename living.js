const {sin,cos,hypot:H,abs:A,min,max}=Math
export const vents=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]
export function cut(x,z){return min(A(H(x,z)-17)-3,Math.max(A(z)-2.6,A(x)-22+0)+100,Math.max(A(z)-24,19-A(z),A(x)-22))}
export function height([a,b,c]){let x=a*112,z=c*112,d=H(x,z),n=sin(x*.16+b*9)*cos(z*.17)+.4*sin(z*.49+x*.23)+.22*sin(55*b+z*.7),h=3*n+2*sin(x*.08+z*.1)+2
 if(b>.78){if(d<32)return (d<10||min(A(x),A(z))<2.9?112:106+max(0,d-25)*.8);h+=22*Math.exp(-((z+40)**2+x*x*.32)/150);h*=min(1,(d-32)/7)}
 if(b<-.73){h=.18*n-3*min(1,max(0,.5-cut(x,z)))+max(0,1-A(d-51)/13)*(9+4*n)}
 if(A(c)>.7)h=max(-2,h-35*(A(c)-.7));return 112+h}
