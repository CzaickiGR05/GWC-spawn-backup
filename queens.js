// Coordinates relative to mask seam. Each point belongs to the original head joint.
const {sin,cos,PI,abs,exp,max,min,sqrt}=Math
function gauss(x,y){return exp(-x*x-y*y)}
export function sculpt(y,s,c){if(c<=0)return 0
 let x=abs(s)*.086
 return c*(.007*gauss(x/.027,(y-1.576)/.016)+.006*gauss((x-.048)/.027,(y-1.641)/.021)-.005*gauss((x-.034)/.021,(y-1.666)/.011)+.007*gauss((x-.032)/.03,(y-1.682)/.01)+.013*gauss(x/.009,(y-1.65)/.032)+.012*gauss(x/.014,(y-1.633)/.011)+.004*gauss(x/.034,(y-1.607)/.018))}
export function features(k,grid,ball,cord){let older=k===4,fringe=k===5,torn=k===3,human=k===1
 for(let S of [-1,1]){
 let X=.034*S
 // almond lids with a shallow upper fold, limbal ring and catchlight
 function eye(t,u,col){let w=(t-.5)*.035,h=sin(PI*t)**.73;return [X+w*S,1.666+.001*t+h*(u-.44)*.0105,-.126+.014*(t-.5)-.004*h*sin(PI*u),2,col]}
 grid(24,8,(t,u)=>eye(t,u,9));for(let v of [0,1,1.49])cord(Array.from({length:18},(_,i)=>eye(i/17,v,7).slice(0,3)),v===1?.0011:.00065,v===1?8:20,2,.0003)
 ball(X,1.667,-.130,.0057,.0051,.0014,15);ball(X,1.667,-.131,.0046,.0046,.001,12);ball(X,1.667,-.132,.0026,.003,.0007,22);ball(X+.0018,1.669,-.133,.0011,.0011,.0004,9)
 for(let i=0;i<6;i++)cord([[S*.013,1.678+i*.00074,-.132],[S*.032,1.683+i*.00074,-.128],[S*.046,1.684+i*.00068,-.12],[S*.058,1.68+i*.00038,-.111]],.00085,older?24:8,2,.00035)
 if(human)continue
 ball(S*.011,1.628,-.139,.007,.005,.008,7);ball(S*.009,1.625,-.145,.0038,.0015,.0019,8)
 if(!torn||S>0){ball(S*.084,1.644,-.015,.011,.027,.017,7);ball(S*.091,1.646,-.023,.004,.016,.007,20);ball(S*.092,1.643,-.027,.004,.011,.006,7)}
 for(let j=0;j<2;j++)grid(22,6,(t,v)=>{let d=1-t*t,h=j?.005*(1-t):-.005*d;return [S*t*.028,1.601+.001*t+h*v+.0013*sin(t*PI*2)*(1-j),-.138+.012*t*t-.002*sin(v*PI),2,26]})
 cord([[0,1.601,-.139],[S*.011,1.602,-.137],[S*.026,1.601,-.129]],.0008,8,2,.0003)
 }
 if(human)return
 let hair=older?24:8
 // swept crown, temples and tapered locks
 grid(56,16,(t,u)=>{let a=t*PI*2,c=cos(a),v=u*(1.75-.58*c+.028*sin(12*a));return [.097*sin(a)*sin(v),1.676+.113*cos(v),-.016-.114*c*sin(v),2,hair]})
 for(let j=0;j<54;j++){let t=j/53,x=(t-.5)*.17,z=-.112+.059*(2*t-1)**2,y=1.742+.014*sin(t*PI)-.019*(2*t-1)**2,dx=t<.72?-.024:.019
 let tip=fringe?.024+.046*sin(PI*t)**2:torn?.018+.042*t*(.6+.4*sin(j*7)):.011
 let path=[[x*.42+.023,1.76,.026],[x*.66+.007,1.79-.028*(2*t-1)**2,-.036],[x*.81+.009,1.771-.031*abs(2*t-1),z+.01],[x,y,z-.008],[x*.87+(fringe?-.022:dx*.54),y-tip,z-.019]]
 cord(path,.009,j%6===0&&!older?24:hair,2,.0007)
 }
}
