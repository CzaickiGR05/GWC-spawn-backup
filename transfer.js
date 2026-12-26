import {sound} from './heroMix'
export const schema={phase:'f32',height:'f32'},local=true
export function begin(t,sea){t.transfer={phase:.001,height:sea?9.7:t.hologram===42?7.4:t.hologram===26?1.37:2.64};t.color=[.85,.14,210];sound('cdn/sfx-glassy-sparkle-ethereal-sci-fi-surge-whoosh.mp3',null,{gain:.58})}
export function advance(t,dt){let u=t.transfer.phase=Math.min(1,(t.transfer.phase||.001)+(dt||0)/.98),b=t.at
 if(u<1)return false
 sound('cdn/sfx-sci-fi-orchestral-metallic-portal-bass-impact-shimmering-glass-chime.mp3',null,{gain:.48,rate:1.32})
 for(let i=0;i<52;i++){let a=i*2.4,c=Math.cos(a),s=Math.sin(a);let spark=spawn({at:[b.space,b.x+c,b.y+.4+Math.random()*1.7,b.z+s],passable:true,rotation:[a,0,a],color:[.91,.14,i%2?207:298],size:[.027,.028,.19],strikeFX:{shape:1,life:.58,speed:[c*4,2+Math.random()*4,s*4]},ends:time.now+.58});if(i<4)spark.vuFlash=[.86,.15,i%2?207:298]}
 return true}
