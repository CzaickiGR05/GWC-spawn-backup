import {sound} from './heroMix'
const ko=['cdn/sfx-male-knockout-low-groan.mp3','cdn/sfx-young-man-short-winded-oof-gasp.mp3','cdn/sfx-gruff-man-knocked-out-pained-ugh-grunt.mp3','cdn/sfx-man-dazed-descending-moan-short.mp3']
const hard=['cdn/sfx-man-heavy-last-breath-collapse.mp3','cdn/sfx-deep-hoarse-man-long-painful-groan.mp3','cdn/sfx-man-sharp-pained-cry-fading-breath.mp3','cdn/sfx-raspy-male-strained-final-exhale.mp3']
let last=[-1,-1],next=0
export function collapse(o,heavy){
 o.tumble=Math.floor(Math.random()*5);o.side=Math.random()<.5?-1:1;o.fallDurationSec=(heavy?.43:.58)+Math.random()*.31
 if(next>time.now)return
 next=time.now+.12
 let k=+heavy,i=last[k]=(last[k]+1+Math.floor(Math.random()*3))%4
 sound((heavy?hard:ko)[i],o,{gain:.67+Math.random()*.17,rate:.84+Math.random()*.31})
}
export function tumble(o,t){
 const k=o.tumble??0,s=o.side||1,u=Math.min(1,(t-o.fall)/(o.fallDurationSec||.6)),bend=k===3,side=k===2,front=k===1||bend
 const q=bend?Math.max(0,(u-.38)/.62):u,f=q*q*(2-q),wave=Math.sin(Math.PI*u),buck=bend?Math.min(1,u*3)*(1-f):0
 o.rotation.x=side?.04*f:(front?1:-1)*1.56*f
 o.rotation.z=side?s*1.56*f:k===4?s*.83*wave:s*.08*wave
 o.at.y=o.floorY+(side?.29:.196)*f+(k===4?.51:0)*wave+(o.airStart||0)*(1-u)
 o.parts[0].rotation.x=.47*buck;o.parts[0].rotation.y=0
 for(let i=0;i<2;i++){
 const j=1+i*4,a=i?1:-1,lead=a===s
 for(let b of [o.parts[0],o.parts[j],o.parts[j+2]])b.at.y=(b===o.parts[0]?0:b===o.parts[j]?1.404:.89)-.39*buck
 o.parts[j].rotation.x=(front?1.12:.54)*wave+(side?.49:0)*f
 o.parts[j].rotation.z=a*(side?.14: .3+(lead?.84:.27)*f+.45*wave)
 o.parts[j+1].rotation.x=1.23*(1-f)+(lead?.23:.04)*f
 o.parts[j+2].rotation.x=.98*buck+(lead?.54:.2)*wave
 o.parts[j+2].rotation.z=a*(side?.01:.19)*f
 o.parts[j+3].rotation.x=-1.96*buck-(lead?.65:.35)*wave
 }
}
