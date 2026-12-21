import {exposing} from './stills'
import {raycast} from 'lib/ray'
import {surge} from './arrival'
let arm=3.45
on('frame',(now,dt)=>{for(const c of having('eye')){let p=c.eye.own,v=p?.voyage;if(!v||v.mode===0||v.mode===2||v.mode===7||(!v.destination&&v.mode===1)){let a=.19*Math.sin(now*.31);let d=(canvas.width<canvas.height?13:10)-surge*7;c.at=[2,d*Math.sin(a),1000+.42*Math.sin(now*.55),d*Math.cos(a)];c.rotation=[-.03*Math.sin(now*.55),a,0];continue}if(!p.at)continue;if(v.mode===1){if(!exposing(c,dt))c.at=[2,0,1000,10];continue}
 let a=c.eye.look.turn,t=Math.max(-1.22,Math.min(.99,c.eye.look.tilt-.18)),s=Math.sin(a),o=Math.cos(a),point=[1,p.at.x,p.at.y+.63,p.at.z],side=canvas.width<canvas.height?.52:.71,dir=[s*Math.cos(t)+side*o/3.45,-Math.sin(t),o*Math.cos(t)-side*s/3.45];let h=raycast(point,dir,3.86,p);let reach=h?Math.max(.26,h.distance-.29):3.45;arm=Math.min(reach,arm+dt*6);c.rotation=[t+.034*Math.max(0,1-(time.now-(p.shotAt??-5))/.145)**2+.017*v.hit*Math.sin(now*52),a,0];c.at=[1,point[1]+dir[0]*arm,Math.max(-1.04,point[2]+dir[1]*arm),point[3]+dir[2]*arm]}})
