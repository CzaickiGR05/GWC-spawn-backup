let held=null
function syncPause(){
 let p
 for(let t of having('voyage','player'))if(t.player===me)p=t
 const v=p?.voyage,go=p?.motion?.move
 if(v?.inGame&&(v.mode===4||v.mode===5)&&!p.crossing&&go){
  time.scale=0
  const a=p.at,r=p.rotation
  if(!held)held={p,space:a.space,x:a.x,y:a.y,z:a.z,rx:r.x,ry:r.y,rz:r.z,vx:go.x,vz:go.z,vy:go.vy,seat:v.seat,hero:v.hero}
  const h=held
  if(a.space===h.space){a.x=h.x;a.y=h.y;a.z=h.z;r.x=h.rx;r.y=h.ry;r.z=h.rz}
  go.x=go.z=go.vy=0
 }else if(held){
  const h=held;held=null;time.scale=1
  if(p===h.p&&v.mode===3&&v.hero===h.hero&&v.seat===h.seat&&p.at.space===h.space&&Math.hypot(p.at.x-h.x,p.at.y-h.y,p.at.z-h.z)<.5){go.x=h.vx;go.z=h.vz;go.vy=h.vy}
 }
}
on('frame',syncPause)
