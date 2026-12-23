// The off-hand knee leads. Stagger the second knee and let the heel lag the hip.
export function swingLeg(v,s,style){
 const heavy=style===2,dance=style===1,lead=(v.spPose===1?1:-1)!==s
 const amount=mainCamera?.eye?.legSwing?.value??1
 const t=v.spPhase+(lead?.048:-.052)-(heavy?.044:0)
 const pulse=(c,w)=>Math.exp(-(((t-c)/w)**2))
 const gather=pulse(.49,heavy?.19:.157),heel=pulse(.56,.16),kick=pulse(.765,.175),trail=pulse(.24,.18)
 const hip=lead?.32:-.23
 let lift=heavy?1.53:dance?1.17:1.62
 const thigh=hip+amount*(lift*gather+(lead?1.16:dance?-.89:heavy?.65:-.54)*kick-.55*trail)
 const shin=-.22-amount*((dance?1.18:1.69)*heel+(lead?.21:.74)*trail+(lead?.02:heavy?.59:.36)*kick)
 const spread=(heavy?.36:.16)+amount*((dance?.73:heavy?.53:.31)*gather+(dance?.7:.18)*kick+.15*trail)
 return [Math.min(2.24,thigh),Math.max(-2.49,shin),spread,dance?.82+.37*kick:.14+.37*trail+.21*kick]
}
