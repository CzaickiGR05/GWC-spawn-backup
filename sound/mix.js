export const groups={cavern:{late:1,spoken:true},voice:{late:0,spoken:true}}
// Single-channel tube set, band limited at both ends.
function receiver(c,k){let rate=22050,b=c.createBuffer(1,Math.floor(rate*[.68,1.7,6][k]),rate),d=b.getChannelData(0),seed=1009,r=()=> (seed=seed*16807%2147483647)/2147483647
let wind=0
if(k===1){for(let i=0;i<308;i++){let start=Math.floor((.05+r()*1.39)*rate),v=(.035+.16*r())*Math.sin(3.14*start/d.length),pitch=.22+.48*r();for(let j=0;j<1700;j++)d[start+j]+=v*(r()-.5+Math.sin(j*pitch)*.34)*Math.exp(-j/281)}}else for(let i=0;i<d.length;i++){let t=i/rate,n=r()-.5;wind=.976*wind+.024*n;let chirp=t%1.5;d[i]=k===0?Math.sin(Math.PI*t/.68)*(.47*Math.sin(6.283*(144*t-75*t*t))+.25*Math.sin(707*t))+n*.69*Math.exp(-13*t):wind*(.68+.25*Math.sin(3.14159*t))+.036*Math.sin(754*t)+.012*n+(chirp<.24?.024*Math.sin(13500*t+31*Math.sin(chirp*29))*Math.sin(13*chirp):0)}
let src=c.createBufferSource(),hi=c.createBiquadFilter(),lo=c.createBiquadFilter();hi.type='highpass';hi.frequency.value=k===0?55:178;lo.type='lowpass';lo.frequency.value=3800;src.buffer=b;src.loop=k===2;src.connect(hi);hi.connect(lo);src.start();return lo}
export const sounds={tubeSwitch:c=>receiver(c,0),studioClaps:c=>receiver(c,1),tubeTown:c=>receiver(c,2)}
