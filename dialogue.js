import {delivery} from './delivery'
import {speaker} from 'lib/sound'
import {sound} from './heroMix'
import {shapeSpeech,speechBus,level} from './speechMix'
import {raycast} from 'lib/ray'
// A large enclosed space with overhead rock and long return paths.
function chamber(w){
 let a=w.at,origin=[a.space,a.x,a.y+w.size.y*.4,a.z],roof=raycast(origin,[0,1,0],55,w)
 if(!roof||roof.distance<4)return false
 let walls=0,long=0
 for(let j=0;j<8;j++){
  const h=raycast(origin,[Math.cos(j*.785398),.18,Math.sin(j*.785398)],48,w)
  if(h){walls++;if(h.distance>6)long++}
 }
 return walls>=7&&long>=5
}
const buffers=new Map()
// Ease unevenly through vowels, swallow the consonants and let the last word sag.
const drawls=new Map()
function drawl(a,b,line){
 if(drawls.has(line))return drawls.get(line)
 const hz=b.sampleRate,src=b.getChannelData(0),out=new Float32Array(Math.ceil(src.length*1.3));let i=0,j=0,warm=0,seed=src.length%19
 while(i<src.length-1&&j<out.length){
  let k=Math.floor(i),x=src[k]+(src[k+1]-src[k])*(i-k),t=i/hz,tail=Math.max(0,1-(b.duration-t)/.64)
  warm+=(x-warm)*(1-Math.exp(-15000/hz));out[j++]=(.72*warm+.28*x)*(.92-.23*tail)
  i+=.939+.036*Math.sin(8*t+seed)+.018*Math.sin(14*t)-.069*tail
 }
 const result=a.createBuffer(1,j,hz);result.getChannelData(0).set(out.subarray(0,j));drawls.set(line,result);return result
}
export function dialogue(line,w,mouth,rough=false){
 const a=speaker(),voice={ready:false,stopped:false,stop(t){this.stopped=true;if(this.src){this.vol.gain.setTargetAtTime(0,a.currentTime,.009);this.src.stop(a.currentTime+t)}this.echo?.stop(t)}}
 if(chamber(w)){speechBus('cavern');voice.echo=sound(line,null,{group:'cavern',gain:1.1*level(),rate:delivery(rough?1:0)});voice.ready=true;return voice}
 if(!buffers.has(line))buffers.set(line,files.bytes(line).then(b=>a.decodeAudioData(new Uint8Array(b).buffer)))
 buffers.get(line).then(buffer=>{
  if(voice.stopped)return
  const pace=delivery(rough?1:0)
  const src=voice.src=a.createBufferSource(),pan=voice.pan=a.createStereoPanner(),vol=voice.vol=a.createGain()
  if(voice.onBeat){let samples=buffer.getChannelData(0),step=Math.round(buffer.sampleRate*pace/25),c='';for(let j=0;j<samples.length;j+=step){let e=0;for(let k=j;k<Math.min(samples.length,j+step);k+=4)e+=samples[k]**2;c+=Math.min(9,Math.round(Math.sqrt(e*4/step)*53))}voice.onBeat(c+'00')}
  src.playbackRate.value=pace;src.buffer=buffer;src.voice=true;vol.voice=true;vol.gain.value=.75*level()
  pan.channelCount=1;pan.channelCountMode="explicit";src.connect(pan);const releaseEQ=shapeSpeech(a,pan,vol);vol.connect(a.destination)
  src.onended=()=>{src.disconnect();releaseEQ();pan.disconnect();vol.disconnect()}
  aimVoice(voice,w);src.start();voice.ready=true
 }).catch(()=>{if(!voice.stopped){voice.echo=sound(line,null,{group:'voice',rate:delivery(rough?1:0)});voice.ready=true}})
 return voice
}
export function aimVoice(v,w){
 // Local performer only. A shoulder camera must not pan the player's speech.
 if(!v.pan)return
 v.pan.pan.value=0
 v.vol.gain.value=.76*level()
}
