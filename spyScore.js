import {context as c,groups,output} from 'lib/sound/core'
import {sound} from 'lib/sound'
import {zoneAt} from './atlas007'
const beds={
 scotland:'cdn/sfx-scottish-moor-heather-rustling-wind-loch-rippling-water-distant-curlew-loop.mp3',
 alps:'cdn/sfx-alpine-mountain-breeze-whistling-through-firs-distant-waterfall-loop.mp3',
 riviera:'cdn/sfx-mediterranean-marina-gentle-surf-wavelets-distant-gulls-boat-rigging-clinks-loop.mp3',
 istanbul:'cdn/sfx-busy-covered-bazaar-market-crowd-murmur-shuffling-steps-occasional-metal-clinks-loop.mp3',
 udaipur:'cdn/sfx-indian-lakeside-market-distant-crowd-chatter-splashing-water-sparrows-loop.mp3',
 saigon:'cdn/sfx-busy-vietnam-riverfront-market-motor-scooter-traffic-distant-boat-horns-loop.mp3',
 jungle:'cdn/sfx-tropical-rainforest-ambience-cicadas-leaves-rustle-tropical-bird-calls-loop.mp3',
 ocean:'cdn/sfx-open-ocean-rolling-waves-swishing-salt-spray-sea-wind-loop.mp3'
}
const stroll='cdn/goldeneye-watch-pause-music-remake-264sc96x.mp3'
const chase='cdn/music-cinematic-espionage-action-percussion-stem-intense-snare-timpani-rolling-drums-syncopated-orchestral-brass-stabs-100bpm-no-melody-loop.mp3'
function gain(to,n=0){let g=c.createGain();g.gain.value=n;g.connect(to);return g}
function fade(param,n,s){param.setTargetAtTime(n,c.currentTime,s)}
function filter(to,hz){let f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=hz;f.Q.value=-4;f.connect(to);return f}
// A short, rolled minor-major ninth under a stereo surge of air & water.
let preview,watch
export function watchLoop(){return watch?.of}
export function hoverSpy(active){
 if(active&&!watch?.of?.sound?.loop)watch=sound(stroll,null,{loop:true,gain:.29,group:"music"})
 if(!active&&watch){watch.stop(.21);watch=null}
 if(active===!!preview)return
 if(!active){fade(preview.gain,0,.048);preview=null;return}
 const mix=preview=gain(groups.music?.node||output,.038),t=c.currentTime+.01
 mix.music=true
 for(const [i,n] of [40,47,55,63,66,71].entries()){
  let a=t+.041*i,v=gain(mix),osc=c.createOscillator();osc.type=i>2?'triangle':'sawtooth'
  osc.frequency.value=440*Math.pow(2,(n-69)/12);osc.detune.setValueAtTime(-18,a) // pitch scoop
  osc.detune.linearRampToValueAtTime(0,a+.053)
  let f=filter(v,2100);fade(f.frequency,670,.34);osc.connect(f);v.gain.setValueAtTime(0,a);v.gain.linearRampToValueAtTime(.23,a+.016);v.gain.exponentialRampToValueAtTime(.0001,a+3.4);osc.start(a);osc.stop(a+3.45)
 }
 let b=c.createBuffer(2,56000,16000),seed=5432
 for(let ch=0;ch<2;ch++){let d=b.getChannelData(ch),wave=0;for(let j=0;j<d.length;j++){let h=j/d.length;wave=wave*.956+.12*((seed=seed*16807%2147483647)/1073741824-1);d[j]=wave*Math.sin(h*Math.PI)**2*(.75+.25*Math.sin(h*17+ch))}}
 let src=c.createBufferSource();src.buffer=b;src.connect(mix);src.start(t)
}
// Pre-delay, RT60, wall absorption cutoff, exterior cutoff, wet send.
const rooms=[[/casin|royal/i, .028,1.42,4600,780,.14],[/mi6|dock|branch/i,.041,2.08,3200,480,.2],[/klinik|hoff|clinic/i,.016,.88,5900,960,.11],[/auric|found/i,.062,2.65,3600,560,.24],[/atlant|dome/i,.076,3.17,2350,295,.26],[/./,.023,1.79,5100,690,.18]]
function stage(){
 const bus=groups.sfx?.node||output,air=gain(bus,1),outside=filter(air,18600)
 return {song:stroll,air,outside,bus,room:null,region:null,score:sound(stroll,null,{loop:true,gain:.29,group:'music'}),action:null,mix:0,until:0}
}
// Stereo diffuse tail with two angled early returns. Send only this
// world's effects; music, dialogue and their ducking remain untouched.
function roomTone(s,key){
 if(s.room===key)return
 s.room=key
 if(s.wet){let {verb,send}=s.wet;fade(send.gain,0,.065);s.bus.disconnect(verb);s.wet=null}
 const [,predelay,rt,cut,lp,level]=rooms.find(r=>r[0].test(key||''))||[]
 fade(s.outside.frequency,lp||18600,.085);fade(s.air.gain,key?.28:1,.14)
 if(!key||s.bus===output)return
 const verb=c.createConvolver(),rate=c.sampleRate,b=c.createBuffer(2,Math.ceil((rt*.72+predelay)*rate),rate)
 let seed=1001
 for(let ch=0;ch<2;ch++){
  const d=b.getChannelData(ch),off=Math.floor(predelay*rate)
  let env=1,k=Math.exp(-6.91/(rt*rate))
  for(let i=off;i<d.length;i++){d[i]=env*((seed=seed*16807%2147483647)/1073741824-1);env*=k}
  d[off+ch*113]=13;d[off+997-ch*263]=-8
 }
 verb.buffer=b;const send=gain(output);verb.connect(filter(send,cut));s.bus.connect(verb);fade(send.gain,level,.145);s.wet={verb,send}
}
let current
async function region(s,key){
 s.region=key;s.retry=Infinity
 try{
  const bytes=await files.bytes(beds[key]);if(current!==s||key!==s.region)return
  const b=await c.decodeAudioData(new Uint8Array(bytes).buffer);if(current!==s||key!==s.region)return
  const a=b.getChannelData(0);let e=0
  for(let i=0;i<a.length;i+=17)e+=a[i]*a[i]
  endBed(s,1.5)
  let src=c.createBufferSource(),fader=gain(s.outside);src.buffer=b;src.loop=true;src.connect(fader);src.start();fade(fader.gain,Math.min(.48,.013/Math.max(.001,Math.sqrt(e*17/a.length))),.39);s.bed={src,fader}
 }catch{if(key===s.region)s.retry=time.now+8}
}
function endBed(s,t){if(s.bed){fade(s.bed.fader.gain,0,t/6);s.bed.src.stop(c.currentTime+t);s.bed=null}}
function leave(){if(!current)return;roomTone(current,null);endBed(current,.25);current.score?.stop(.3);current.action?.stop(.25);current=null}
export function step(dt){
 for(let p of having('player','voyage'))if(p.player===me){
  let v=p.voyage,a=v.seat?.at||p.deck?.boat?.at||p.at
  if(!v.inGame||a.space!==15||v.mode===2||p.lboScore||p.crossing)break
  if(current&&current.song!==stroll)leave()
  const s=current??=stage(),key=zoneAt(a.x,a.z)||'ocean'
  if(key!==s.region||time.now>=s.retry)region(s,key)
  roomTone(s,p.bondRoom||null)
  if(v.mode===3&&(v.hit>.05||v.fire.held||v.fight.held||v.ultimate.pressed||p.effortTap>time.now-.2||p.lineDesk?.alert>time.now-.2))s.until=time.now+5
  let fight=time.now<s.until
  if(fight&&!s.action)s.action=sound(chase,null,{loop:true,gain:0,group:'music'})
  if(s.action){s.mix+=((fight?1:0)-s.mix)*(1-Math.exp(-dt*(fight?5:1.4)));s.score.gain=.29-.145*s.mix;s.action.gain=.32*s.mix;if(!fight&&s.mix<.008){s.action.stop(.15);s.action=null;s.score.gain=.29}}
  return
 }
 leave()
}
