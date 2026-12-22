// One local rider; three phase-locked recordings synthesized at different crank speeds.
let motor
export function exhaust(c){
 const out=c.createGain(),filter=c.createBiquadFilter(),layers=[],start=c.currentTime+.012
 filter.type='lowpass';filter.frequency.value=860;filter.connect(out);out.gain.value=.87
 for(let rpm of [840,1800,3360]){
  const sr=25200,N=sr*120*14/rpm,b=c.createBuffer(1,N,sr),d=b.getChannelData(0)
  let seed=7123,rand=()=> (seed=seed*16807%2147483647)/2147483647-.5
  for(let j=0;j<28;j++){
   let at=Math.floor((Math.floor(j/2)+(j%2)*.4375+rand()*.021)*N/14),amp=(1+rand()*.24)*(j%2?.84:1),low=0
   for(let i=0;i<4800;i++){
    let t=i/sr,n=rand()*2;low+=.14*(n-low)
    let a=6.283*(t*(62+rpm*.006)+.7*(1-Math.exp(-85*t)))
    let thump=(.53*Math.sin(a)+.2*Math.sin(a*2.07)+.17*low)*Math.exp(-t*(26+.006*rpm))
    let bark=(.39*Math.sin(1360*t)+.32*n+.72*low)*Math.exp(-t*111)
    let tick=t>.013?.11*(n+Math.sin(t*5120))*Math.exp(-310*(t-.013)):0
    d[(at+i+N)%N]+=amp*(thump+bark+tick)*Math.min(1,i/9)
   }
  }
  let src=c.createBufferSource(),vol=c.createGain();src.buffer=b;src.loop=true;src.playbackRate.value=840/rpm;vol.gain.value=rpm===840?1:0;src.connect(vol);vol.connect(filter);src.start(start);layers.push({src,vol,rpm})
 }
 motor={layers,c,filter};return out
}
export function rev(t,speed,gas,dt){
 const m=Math.abs(speed),cut=t.shift>0,load=cut?0:Math.max(0,gas),idle=840+21*Math.sin(time.now*9)+14*Math.sin(time.now*16)
 let target=Math.min(4200,Math.max(idle,m*[355,204,132][t.gear])+load*(220+640*Math.max(0,1-m/6)))
 let rpm=t.crankRPM=(t.crankRPM||840)+(target-(t.crankRPM||840))*(1-Math.exp(-dt*(cut?24:12)))
 if(motor){let {layers,c,filter}=motor,now=c.currentTime
 for(let {src,vol,rpm:base} of layers){let blend=base===840?(1800-rpm)/960:base===3360?(rpm-1800)/1560:Math.min((rpm-840)/960,(3360-rpm)/1560)
 src.playbackRate.setTargetAtTime(rpm/base,now,.028);vol.gain.setTargetAtTime(Math.sqrt(Math.max(0,Math.min(1,blend))),now,.024)}
 filter.frequency.setTargetAtTime(490+rpm*.37+load*3100,now,.042)}
 return cut?.23:.43+load*.52+rpm*.000039
}
