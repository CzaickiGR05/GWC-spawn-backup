import {sound} from 'lib/sound'
const ko=['cdn/sfx-male-knockout-low-groan.mp3','cdn/sfx-young-man-short-winded-oof-gasp.mp3','cdn/sfx-gruff-man-knocked-out-pained-ugh-grunt.mp3','cdn/sfx-man-dazed-descending-moan-short.mp3']
const hard=['cdn/sfx-man-heavy-last-breath-collapse.mp3','cdn/sfx-deep-hoarse-man-long-painful-groan.mp3','cdn/sfx-man-sharp-pained-cry-fading-breath.mp3','cdn/sfx-raspy-male-strained-final-exhale.mp3']
let last=[-1,-1],next=0
export function collapse(o,heavy){
 o.tumble=Math.floor(Math.random()*5);o.side=Math.random()<.5?-1:1;o.span=(heavy?.43:.58)+Math.random()*.31
 if(next>time.now)return
 next=time.now+.12
 let k=+heavy,i=last[k]=(last[k]+1+Math.floor(Math.random()*3))%4
 sound((heavy?hard:ko)[i],o,{gain:.67+Math.random()*.17,rate:.84+Math.random()*.31})
}
