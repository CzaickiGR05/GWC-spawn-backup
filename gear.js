// Hand props. Cross sections follow local -Z from the stock toward the tip.
export function gear(g,n){
 const steel=[.36,.019,231],rubber=[.205,.012,252],brass=[.76,.116,78],nickel=[.71,.021,230],red=[.58,.21,32],ash=[.52,.093,57]
 function lathe(c,profile,x=0,y=0,scale=1){g.save();if(c===ash)g.surface('cratePine',.49);else{g.color(...c);g.metalness(c===rubber?.04:.73);g.roughness(c===rubber?.69:.31)}let prev
 for(let [z,r,v=0] of profile){let ring=Array.from({length:24},(_,i)=>{let a=i*Math.PI/12;return [x+r*Math.cos(a),y+v+r*Math.sin(a)*scale,-z]});if(prev)for(let i=0;i<24;i++){let j=(i+1)%24;g.quad(prev[i],prev[j],ring[j],ring[i])}prev=ring}g.restore()}
 function band(c,z,len,r,x=0,y=0){let f=Math.min(len*.18,r*.13);lathe(c,[[z,0],[z,r-f],[z+f,r],[z+len-f,r],[z+len,r-f],[z+len,0]],x,y)}
 function dart(y){band(nickel,.13,.74,.009,0,y);band(brass,.796,.036,.015,0,y);lathe(steel,[[.83,.017],[.92,0]],0,y);for(let s of [-1,1]){let a=[0,y,-.89],b=[s*.039,y,-.787],c=[s*.009,y,-.817];g.color(...nickel);g.tri(a,b,c);g.tri(a,b,[0,y+.014,-.842])}}
 if(n===16){dart(0);return}
 if(n===17){band(red,-.1,.224,.025);band(nickel,.115,.033,.027);for(let d of [-.072,.081])band(brass,d,.01,.026);g.emissive(1,.2,39,11);lathe(red,[[.147,.021],[.18,.033],[.223,.012],[.269,0]]);return}
 if(n===13||n===18){lathe(n===13?ash:rubber,[[-.123,0],[-.12,.029],[-.099,.031],[-.09,.02],[.113,.02],[.14,.026],[.35,n===13?.045:.024],[.505,n===13?.048:.024],[.545,.019],[.55,0]]);for(let i=0;i<16;i++)band(rubber,-.089+i*.013,.009,.022);band(brass,.137,.012,.027);if(n===13){for(let z of [.31,.425])band(steel,z,.019,.049)}return}
 if(n!==6)return
 lathe(ash,[[-.437,0,-.048],[-.434,.039,-.047],[-.36,.036,-.041],[-.166,.027,-.006],[-.092,.021],[.01,.025],[.086,.032],[.34,.025],[.45,.018],[.454,0]],0,.034,1.66)
 lathe(rubber,[[-.456,0],[-.455,.036],[-.443,.041],[-.433,.04]],0,-.014,1.7)
 band(steel,-.064,.241,.04,0,.067);band(steel,.165,.55,.025,0,.081);band(rubber,.697,.032,.031,0,.081)
 for(let z of [.174,.348,.488,.679])band(brass,z,.013,.029,0,.081)
 for(let s of [-1,1])band(nickel,.09,.61,.004,.025*s,.103)
 dart(.123)
 g.save();g.translate(.051,.047,-.26);g.rotate(0,-1.571,0);band(brass,-.025,.054,.054);for(let i=0;i<8;i++)band([.82,.06,82],-.02+i*.005,.004,.057);for(let j of [-.028,.023])band(steel,j,.007,.068);band(brass,.03,.013,.02);band(nickel,.04,.019,.007,.043);g.restore()
}
