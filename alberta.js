import {west,routeZ} from './pacific'
const {sin:s,cos:c,abs:A,max:M,min:N,hypot:H}=Math
export function fade(t){t=M(0,N(1,t));return t*t*(3-2*t)}
export function lane(z){let t=-z-100;return -5000+14*fade((t-1160)/140)+fade(t/200)*fade((1230-t)/185)*(45*s(t*.009)+17*s(t*.016))}
export function north(x,z){let u=x+5000,v=z+1510,d=A(x-lane(z)),t=-z-100,b=west(x,z)??-32,f=fade((routeZ(x)-z-8)/32),w=fade((d-10)/75),a=fade((t-55)/1110),r=H(u*.78,v),e=M(295+50*s(t*.01)-A(u)-M(0,-v),580-r)+23*s(x*.03+z*.02)+13*c(z*.061);let rock=1+.29*s(.038*x+.018*z)+.21*c(.057*z)+.13*s(.074*x-.078*z)+.08*c(.17*z+.13*x);let l=H((u+163)*.68,v-6)+5*c(z*.12)+4*s(x*.15);let y= .21+35*fade((-x-4510)/1040)*(1-fade(t/400))+100*a+w*fade(t/300)*fade((r-64)/90)*rock*(19+140*fade((r-170)/235)*fade((t-670)/650));y+=(90+N(12,M(-6,(l-64)*.31))-y)*fade((118-l)/40);let h=b+(M(b,N(e*.47,y))-b)*f;h+=(y-h)*f*(1-w)*fade((t+127)/32)*fade((v+180)/85);if(A(u)<23&&A(v)<15)return 88;return h}
