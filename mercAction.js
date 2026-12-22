// One owner of the whole pose. Timers for a cancelled action must not bring it back.
export function cancel(j){
 j.aim=j.load=j.em=j.idle=j.roll=j.vault=j.drop=j.want=j.lunge=j.contact=j.queue=j.super=j.blinkPose=0
 j.slash=-10;j.shot=-10;j.pitch=0;j.released=false
}
export function state(p,j,t){
 let m=p.motion.move
 if(p.voyage.seat)return 'ride'
 if(p.fallState||p.voyage.hp<=0)return 'hurt'
 if(j.super>t)return 'cosmic'
 if(j.blinkPose>t)return 'blink'
 if(j.slash>t)return 'slash'
 if(j.load>t)return 'load'
 if(j.aim>t||p.shoulder)return 'gun'
 if(m.swims)return 'swim'
 if(j.vault>t)return 'vault'
 if(m.airborne)return 'air'
 if(j.roll>t)return 'roll'
 if(Math.hypot(m.x,m.z)>.35)return 'stride'
 if(j.em>t)return 'emote'
 return j.idle>12?'aside':'rest'
}
