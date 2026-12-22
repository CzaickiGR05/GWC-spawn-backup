let firing
// Reed-valve single. One firing per revolution. Slight irregularity, port resonance and flywheel whine.
// A single looping source per ignition so releasing the seat also releases the motor.
export function single(c){
 const hz=24000,b=c.createBuffer(1,2*hz,hz),wave=b.getChannelData(0)
 let state=2179,rand=()=> (state=state*16807%2147483647)/2147483647-.5
 for(let j=0;j<100;j++){
  let amp=.86+rand()*.28,at=Math.round((j+rand()*.043)*480),air=0
  for(let k=0;k<1200;k++){
   let t=k/hz,n=rand();air+=.34*(n-air)
   let p=6.283*(t*105+.18*(1-Math.exp(-325*t)))
   let puff=(.55*Math.sin(p)+.24*Math.sin(1.46*p)+.16*air)*Math.exp(-88*t)
   let reed=(.2*Math.sin(6.283*t*572)+.12*Math.sin(6.283*t*790)+.19*air)*Math.exp(-160*t)
   let tap=t>.009?(.13*Math.sin(t*5300)+.09*n)*Math.exp(-400*(t-.009)):0
   wave[(at+k+wave.length)%wave.length]+=amp*(puff+reed+tap)*Math.min(1,k/14)
  }
 }
 for(let i=0;i<wave.length;i++){let p=Math.PI*100*i/hz;wave[i]=Math.tanh(1.6*wave[i]+.082*Math.sin(3*p)+.038*Math.sin(9*p)+.022*Math.sin(13*p+.46*Math.sin(p/10)))}
 let s=c.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=.55;s.start();firing={s,c};return s
}
export function burble(t,e,speed,gas,dt){
 const v=Math.abs(speed),load=gas*speed<-.1?0:Math.abs(gas),rpm=Math.max(1630+46*Math.sin(time.now*11),Math.min(7900,1380+v*246+load*(3170-99*Math.min(21,v))+600*load*Math.sin(Math.min(1,v/16)*3.14)))
 t.crankRPM+=(rpm-t.crankRPM)*(1-Math.exp(-dt*(load?8:5)))
 if(firing)firing.s.playbackRate.setTargetAtTime(t.crankRPM/3000,firing.c.currentTime,.025);e.gain=.29+.21*load+.09*Math.min(v/15,1)
}
export function beep(c){
 const rate=24000,b=c.createBuffer(1,rate*.48,rate),wave=b.getChannelData(0)
 for(let j=0;j<2;j++)for(let i=0;i<rate*.233;i++){
  const t=i/rate,stop=j?.172:.111,env=Math.min(1,t/.009)*Math.exp(-Math.max(0,t-stop)*81)
  const a=2*Math.PI*((j?519:508)*t-.7*(1-Math.exp(-101*t))-Math.max(0,t-stop)*18)
  wave[i+j*4320]+=env*(.36*Math.sin(a)+.255*Math.sin(2*a)+.18*Math.sin(3*a+.14)+.092*Math.sin(5*a)+.102*Math.sin(1.019*a))
 }
 let s=c.createBufferSource();s.buffer=b;s.start();return s
}
