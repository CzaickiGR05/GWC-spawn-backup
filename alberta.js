import {west,routeZ} from './pacific'
const {sin:s,cos:c,abs:A,max:M,min:N,hypot:H}=Math
export function fade(t){t=M(0,N(1,t));return t*t*(3-2*t)}
// Tangent to the outside westbound lane, easing into the pass.
export function lane(z){let t=-z-100,q=M(0,N(120,208+z));return -5000+120-Math.sqrt(14400-q*q)+14*fade((t-1160)/140)+fade((t-175)/240)*fade((1230-t)/185)*(45*s(t*.009)+17*s(t*.016))}
export function ramp(x,z){return z> -208?A(H(x+4880,z+208)-120):A(x-lane(z))}
export function north(x,z,base=west(x,z)??-32){
 let u=x+5000,v=z+1510,d=ramp(x,z),t=-z-100,r=H(u*.78,v),gap=routeZ(x)-z
 if(A(u)<23&&A(v)<15)return 88
 let blend=fade((315-u)/145)*fade((760+u)/130)*fade((z+2270)/100)*fade((gap-21)/240)*fade((-z-80)/330)
 let cut=fade((70-d)/53)*fade((x+5250)/60)*fade((-x-4820)/40)*fade((gap-14)/25)*fade((v+180)/85)
 if(!blend&&!cut)return base
 let e=M(295+50*s(t*.01)-A(u)-M(0,-v),580-r)+23*s(x*.03+z*.02)+13*c(z*.061)
 let rock=1+.29*s(.038*x+.018*z)+.21*c(.057*z)+.13*s(.074*x-.078*z)+.08*c(.17*z+.13*x)
 let l=H((u+163)*.68,v-6)+5*c(z*.12)+4*s(x*.15)
 let road=.21+35*fade((-x-4510)/1040)+.012*(z-routeZ(x))*s((-x-4510)*.006)
 road+=(100.21-road)*fade((t-40)/1125)
 let y=road+fade((d-10)/82)*fade(t/300)*fade((r-64)/90)*rock*(19+140*fade((r-170)/235)*fade((t-670)/650))
 y+=(90+N(12,M(-6,(l-64)*.31))-y)*fade((118-l)/40)
 let h=base+(M(base,N(e*.47,y))-base)*blend
 return h+(y-h)*cut
}
