let stopped=false
export function step(){
 let freeze=false
 for(let p of having('voyage','player'))if(p.player===me){let v=p.voyage;freeze=v.inGame&&(v.mode===4||v.mode===5)&&!p.crossing}
 if(freeze){time.scale=0;stopped=true}
 else if(stopped){time.scale=1;stopped=false}
}
