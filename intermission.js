let stopped=false
function syncPause(){
 let freeze=false
 for(let p of having('voyage','player'))if(p.player===me){let v=p.voyage;freeze=v.inGame&&(v.mode===4||v.mode===5)&&!p.crossing}
 if(freeze){time.scale=0;stopped=true}
 else if(stopped||time.scale===0){time.scale=1;stopped=false}
}
on('frame',syncPause)
