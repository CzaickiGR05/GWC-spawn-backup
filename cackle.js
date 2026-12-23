// Synthesized Foley: breath, hollow throat resonances, and a descending chuckle.
let ctx
export function squeak(type){if(!ctx)ctx=new AudioContext();let c=ctx,t=c.currentTime
function pulse(at,len,f,to,g,noise=false){let src;if(noise){src=c.createBufferSource();let b=c.createBuffer(1,Math.ceil(len*c.sampleRate),c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.sin(i*i*3.56);src.buffer=b}else{src=c.createOscillator();src.type='triangle';src.frequency.setValueAtTime(f,at);src.frequency.exponentialRampToValueAtTime(to,at+len)}let v=c.createGain(),b=c.createBiquadFilter();b.type='bandpass';b.frequency.setValueAtTime(f*1.5,at);b.frequency.exponentialRampToValueAtTime(to*1.5,at+len);b.Q.value=.82;v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(g,at+.009);v.gain.exponentialRampToValueAtTime(.0001,at+len);src.connect(b);b.connect(v);v.connect(c.destination);src.start(at);src.stop(at+len)}
if(type===0)for(let i=0;i<25;i++)pulse(t+i*.009,.026,620+i*94,810+i*100,.11,true)
if(type===1)for(let i=0;i<7;i++){let f=740-i*42+93*Math.sin(i*2);for(let d=0;d<3;d++){let a=t+.122*i+d*.19,g=.33*.36**d;pulse(a,.21,f,f*.51,g);pulse(a,.12,f*2,f,g*.49,true)}}
if(type===2)for(let i=0;i<2;i++){let a=t+i*.18;pulse(a,.2,940,242,.68,true);pulse(a+.025,.16,336,145,.21)}
}
