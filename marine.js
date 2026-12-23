// Six uneven firings per two revolutions, with a wet exhaust and valve chatter.
let bank,current
export function diesel(c){
 const hz=24000
 if(!bank){bank=c.createBuffer(1,hz*2,hz);const a=bank.getChannelData(0);let seed=937,rand=()=>((seed=seed*16807%2147483647)/2147483647-.5)
 for(let j=0;j<72;j++){
 let start=Math.round(a.length*j/72+rand()*22),amp=[1,.82,.93,.74,.98,.84][j%6]+rand()*.11,air=0
 for(let i=0;i<3100;i++){let t=i/hz,n=rand();air+=.19*(n-air);let f=6.283185*t
 let bark=Math.sin(f*(67+38*Math.exp(-t*85)))+.44*Math.sin(f*115)+1.8*air
 let tick=(n+.23*Math.sin(f*647))*Math.exp(-320*t)
 a[(start+i+a.length)%a.length]+=amp*(.46*bark*Math.exp(-39*t)+.34*tick)
 }} }
 let src=c.createBufferSource();src.buffer=bank;src.loop=true;src.start();current={src,c};return src
}
export function revBoat(t,motor,v,gas,dt){
 let speed=Math.min(1,Math.abs(v)/13),load=Math.abs(gas),rpm=t.dieselRPM||660
 let target=665+speed*545+load*(430+speed*175)+Math.sin(time.now*7)*6
 t.dieselRPM=rpm+(target-rpm)*(1-Math.exp(-dt*(target>rpm?3.8:1.9)))
 if(current)current.src.playbackRate.setTargetAtTime(t.dieselRPM/720,current.c.currentTime,.042)
 motor.gain=.34+.12*speed+.29*load
}
