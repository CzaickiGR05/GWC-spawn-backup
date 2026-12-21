export const schema='bool',local=true
export function step(t,dt){if(t.lane){let [x,s,j]=t.lane;t.at.z=(x< -2800?-380:-150)+((j*71+90000-s*time.now*(t.avatar?1.4:10))%(x< -2800?710:496))}}
