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

// Legs trade the lead as the loose web falls away. The lower leg follows late.
export function looseLeg(body,m,s,style){
 const heavy=style===2,dance=style===1,speed=Math.min(1,Math.hypot(m.x,m.z)/28)
 const dt=time.now-(body.lastLine??0),side=s*(body.lineSide||1)
 const a=dt*(heavy?5.6:dance?6.6:7.4)+.65*speed*Math.sin(dt*2.5)
 const gain=mainCamera?.eye?.legSwing?.value??1
 const sweep=side*Math.cos(a), heel=side*Math.cos(a-.86)
 const tuck=Math.exp(-((m.vy/10)**2)), reach=Math.min(1,Math.max(0,-m.vy/19))
 const lift=(heavy?.61:dance?.22:.47)+.37*tuck-.24*reach
 const thigh=lift+gain*((dance?1.19:heavy?.73:.96)*sweep+.22*Math.sin(1.7*a))
 const shin=(dance?-.74:-1.06)-gain*((dance?.63:.79)*heel+.26*Math.sin(1.7*a-.5))-.25*tuck
 const spread=(heavy?.59:.38)+gain*(.22*Math.sin(a+.85*side)+tuck*(dance?.58:.23))
 return [Math.min(2.25,thigh),Math.max(-2.42,Math.min(-.08,shin)),Math.max(.13,spread), (dance?.94:.35)+.3*side*Math.sin(a-1.15)]
}
