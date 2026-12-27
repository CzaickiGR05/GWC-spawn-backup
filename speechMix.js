import {context,groups,output} from 'lib/sound/core'

// My mix: trim speech about 4 dB, roll off rumble, leave consonants
// alone. No change to any performer's pitch, timing or lip sync.
export function level(){return mainCamera?.eye?.dialogueLevel?.value??.63}
export function shapeSpeech(a,input,destination){
 const low=a.createBiquadFilter(),body=a.createBiquadFilter()
 low.type='highpass';low.frequency.value=88;low.Q.value=-3
 body.type='lowshelf';body.frequency.value=260;body.gain.value=-5
 input.connect(low);low.connect(body);body.connect(destination)
 return ()=>{input.disconnect(low);low.disconnect();body.disconnect()}
}
// Filter only the output branch of the two game dialogue buses. The
// music detector still hears the original envelope, not the EQ return.
const shaped=new WeakSet()
export function speechBus(name){
 const node=groups[name]?.node
 if(!node||shaped.has(node))return
 node.disconnect(output)
 if(name==='fear'){let dist=context.createWaveShaper(),echo=context.createDelay(),wet=context.createGain();dist.curve=Float32Array.from({length:256},(_,i)=>Math.tanh((i-128)/37)*.57);echo.delayTime.value=.116;wet.gain.value=.42;node.connect(dist);dist.connect(output);dist.connect(echo);echo.connect(wet);wet.connect(output);wet.connect(echo);shaped.add(node);return}
 if(name==='forge'||name==='cyber'||name==='chitin'||name==='mineral'){let delay=context.createDelay(),ring=context.createGain();delay.delayTime.value=name==='cyber'?.011:name==='chitin'?.022:name==='mineral'?.098:.063;ring.gain.value=name==='cyber'?.27:.34;shapeSpeech(context,node,output);node.connect(delay);delay.connect(ring);ring.connect(delay);ring.connect(output);shaped.add(node);return}
 if(name==='hood'){
  const veil=context.createBiquadFilter(),seal=context.createBiquadFilter()
  veil.type='lowpass';veil.frequency.value=4750;veil.Q.value=-4
  seal.type='highshelf';seal.frequency.value=1950;seal.gain.value=-3
  shapeSpeech(context,node,seal);seal.connect(veil);veil.connect(output)
 }else shapeSpeech(context,node,output)
 shaped.add(node)
}
