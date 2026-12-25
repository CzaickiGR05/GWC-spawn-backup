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
 shapeSpeech(context,node,output)
 shaped.add(node)
}
