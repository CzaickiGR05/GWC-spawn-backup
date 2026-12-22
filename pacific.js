export function routeZ(x){let t=Math.min(1,Math.max(0,(-x-4510)/1730));return -200+525*(1-Math.cos(Math.PI*t))}
function ease(t){t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
export function west(x,z){let d=z-routeZ(x),a=Math.abs(d),s=Math.sin,c=Math.cos,t=-x-4510
if(t<0&&a>21)return null
if(t<0)return .21
let edge=Math.min(7100+x,Math.max(190+42*s(t*.008)-a,Math.min(470-Math.abs(x+6580),530-Math.abs(z-745)))+17*s(.02*z+.012*x))
if(edge< -90)return -32
let y=.21+35*ease(t/1150)+.014*d*s(t*.005)*ease(t/280)*ease((1700-t)/300),rug=1+.38*s(x*.028+z*.021)+.23*c(z*.052-x*.017)+.12*s(x*.115+z*.08)
let mountain=ease(t/150)*ease((a-25)/104)*(1-ease((t-1350)/230)*ease((z-540)/100))
y+=mountain*rug*(22+60*ease((t-650)/240))
if(x< -6100&&z>900){let beach=2.2-.046*(z-1040)+.35*s(x*.064),lip=959+6*s(x*.042)+3*c(x*.14);let cut=ease((z-lip)/48),road=ease((56-Math.abs(x+6580))/38);y+=(beach-y)*(cut+(ease((z-900)/144)-cut)*road)}
if(x< -6200&&x> -6270&&z<670){let u=ease((650-z)/180);y=35.21+u*(y-35.21)*ease((Math.abs(x+6240)-16)/17)}if(Math.abs(x+6750)<5&&z>=944&&z<1037)y=Math.min(y,35.14-(z-944)*.362);if(x>-6870&&x< -6808&&z>976&&z<1013)y=Math.min(y,26.65);return Math.max(-32,Math.min(y,edge*.34))}
