const tar=[.37,.018,246],stone=[.78,.03,83],iron=[.26,.022,228],metal=[.61,.026,213]
export function block(x,z,add,box,detail){
 let seed=(x*731+z*347+433)>>>0
 function roll(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 let tall=z<80?roll(5)>0:roll(8)===0,id=roll(5),brick=!tall||id===0
 let wall=brick?[[.47,.096,34],[.58,.084,48],[.74,.043,76],[.41,.045,26],[.69,.066,47],[.57,.021,216]][roll(6)]:[[.38,.035,210],[.45,.067,239],[.28,.014,251],[.64,.037,200],[.63,.066,72]][roll(5)]
 let trim=id%2?stone:metal,base=4.61+(brick?3.35:3.85)*(tall?6+roll(13):3+roll(6)),H=0,X=x,Z=z,W=40,D=40
 function tier(w,d,h,dx,dz){X+=dx;Z+=dz;W=w;D=d;add(X,H+h/2,Z,{highrise:brick?1:2,size:[w,h,d],color:wall,passable:false});H+=h;box(X,H,Z,w+.72,.51,d+.72,tar);box(X,H-.31,Z,w+.52,.3,d+.52,trim,0,false);H+=.51}
 tier(40,40,base,0,0);detail(x,z,brick?3:4)
 if(tall){for(let s of [-1,1])detail(x,z+s*20,15,s>0?0:3.14)
 if(id===0||id===2){tier(33,32,15.4,0,0);tier(25,24,11.55,0,0);tier(16,17,7.7,0,0)}
 else if(id===1)tier(22,36,3.85*(5+roll(9)),roll(2)?7:-7,0)
 else if(id===3)tier(36,21,3.85*(6+roll(7)),0,roll(2)?7:-7)
 if(id===4||id===0)for(let s of [-1,1])for(let q of [-16,-8,0,8,16])box(x+q,0,z+s*20,.61,base,.72,trim,0,false)
 if(id===3)for(let i=1;i<base/7.7;i++)box(x,i*7.7,z,40.4,.54,40.4,metal,0,false)
 }else{detail(x+(roll(2)?7:-7),z+20,13);if(id===2||id===3)tier(32,25,6.7,0,-5)
 if(id===1||id===4)for(let s of [-1,1]){box(x+s*16,0,z-14,2,base+3,2,wall);box(x+s*16,base+3,z-14,2.3,.38,2.3,stone)}
 for(let q of [-13,0,13])box(x+q,3.3,z+21,10,.38,2.1,[iron,[.4,.09,160],[.46,.13,21]][(id+3)%3],0,false)
 }
 let r=roll(6),side=roll(2)?1:-1
 if(r===0&&W>21){let size=.58+.45*roll(9)/8;add(X+side*W*.25,H,Z+roll(11)-5,{mainStreet:12,rotation:[0,roll(5),0],size:[size,size*(.87+roll(4)*.12),size],passable:true})}
 else if(r===1||r===2){for(let j=-1;j<=1;j++){box(X+j*4,H,Z,3.1,1.8,6,metal);for(let q of [-1,1])box(X+j*4,H+1.8,Z+q*1.48,2.52,.16,2.52,iron,7,false)}}
 else if(r===3){for(let i=-1;i<=1;i++)box(X+i*4,H,Z,3.35,.8,9,[.37,.05,233],0)}
 else{let h=2+roll(4);box(X,H,Z,W*.45,h,D*.36,trim);box(X,H+h,Z,W*.45+.44,.31,D*.36+.44,iron);if(tall)box(X,H+h,Z,.18,11,.18,iron,7,false)}
 if(roll(3)===1)detail(x-22,z,6)
}
