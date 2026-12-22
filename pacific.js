const {sin:s,cos:c,abs:abs}=Math
function ease(t){t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
export function routeZ(x){let t=Math.min(1,Math.max(0,(-x-4510)/1330));return -200+405*(1-c(Math.PI*t))}
export function west(x,z){let d=z-routeZ(x),a=abs(d),t=-x-4510
if(t<0)return a>21?null:.21
let ripple=26*s(.015*x+.01*z)+13*c(.032*z-.017*x)+5*s(x*.064+.08*z)
let edge=Math.min(x+6760+23*s(z*.014),Math.max(420+82*s(t*.005)+125*ease((t-520)/510)-a,Math.min(625-abs(x+6170),740-abs(z-310)))+ripple)
let point=ease((-x-6520)/146)
let shore=6880+49*s(z*.017)+22*c(z*.038)+9*s(z*.133)-.00127*(z-500)**2
edge+=point*(Math.min(x+shore,880-z+26*s(x*.041),z+290+48*s(x*.02))-edge)
if(edge< -100)return -32
let y=.21+35*ease(t/1040)+.012*d*s(t*.006)*ease(t/240)*ease((1310-t)/240),rug=1+.26*s(x*.018+z*.021)+.22*c(z*.035-x*.017)+.12*s(x*.082+z*.067)
let ridge=ease(t/350)*ease((a-24)/170)*(1-ease((t-1020)/210)*ease((z-240)/150))
y+=ridge*rug*(16+70*ease((t-550)/490))+ease((a-120)/210)*ease(t/350)*(1-ease((z-170)/210))*rug*62
y+=ease((a-52)/39)*ease((t-1270)/200)*ease((550-z)/71)*ease((Math.min(abs(x+6310),abs(x+6550))-12)/56)*rug*12
let campus=ease((205-abs(x+6020))/51)*ease((217-abs(z-540))/56)
y+=(35.21-y)*campus
x-=400;z+=240
if(z>900){let beach=2.2-.046*(z-1040)+.35*s(x*.064),lip=959+6*s(x*.042)+3*c(x*.14)+ease((abs(x+6720)-180)/140)*22*s(x*.023);let cut=ease((z-lip)/48),road=ease((56-abs(x+6580))/38);y+=(beach-y)*(cut+(ease((z-900)/144)-cut)*road)}
if(z<670)y+=(35.21-y)*ease((50-abs(x+6240))/33)*ease((z-435)/58)
if(abs(x+6750)<5&&z>=944&&z<1037)y=Math.min(y,35.14-(z-944)*.362);let mx=x+6840,mz=z-964;if(abs(mx)<65&&mz> -24&&mz<60){let lip=26-.002*mx*mx+1.9*s(mx*.4)+2*c(mx*.23);let ledge=35.21-33*ease((mz-lip)/25);y+=(ledge-y)*ease((65-abs(mx))/10)*ease((mz+24)/13)*(1-ease((mz-51)/9));if(mx> -41&&mx<23&&mz> -11&&mz<34||mx>20&&mx<33&&mz> -5&&mz<35||abs(mx)<18&&mz>=34&&mz<42)y=Math.min(y,26.35)}if(mx> -65&&mx< -43&&mz>6&&mz<32)y=Math.min(y,32);if(mz>19&&abs(mx)<171){let flank=mx<0?ease((-mx-65)/99):ease((mx-37)/101),toe=43-.0016*mx*mx+2*s(mx*.4)+1.8*c(mx*.23)+flank*72,drop=1-ease((mz-toe+6)/13);let face=-14+49*drop;y=Math.min(y,y+(face-y)*(1-flank)*ease((mz-19)/15))}let rr=Math.hypot(x+7050,z-773),inland=x< -7050?rr:abs(z-773)
y+=point*(35.21-y)*ease((z-505)/120)*(1-ease((z-888)/64));y+=point*rug*(27*ease((74-inland)/55)+51*ease((inland-112)/106))*ease((956-z)/76)
return Math.max(-32,Math.min(y,edge*(.29+.31*point)))}
