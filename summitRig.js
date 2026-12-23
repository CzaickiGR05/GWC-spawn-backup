const {sin,cos,min,max,hypot,PI}=Math
export function hiker(at,r){let o=spawn({at,rotation:[0,r,0],passable:true,fitting:true});o.bits=[];pose(o);return o}
function pose(o,p){let n=0,t=time.now,j=p?.peak||{},m=p?.motion.move,run=m?min(1,hypot(m.x,m.z)/5):0,w=sin(t*12)*run,e=j.emEnd>t?j.em:-1,air=m?.airborne,sw=m?.swims,cl=j.wall,step=cl?sin(t*12):w,cook=j.cook>t,drop=p?.plunge||j.land>t,attack=j.end>t,q=attack?1-(j.end-t)/j.len:0,slam=attack&&j.combo===2,aim=p?.shoulder||j.cast>t,idle=p&&!run&&!air&&!sw&&!cl&&!attack&&!aim&&!cook&&e<0?t%14:0,peek=idle>11,strap=idle>5&&idle<7,cheer=e===1?Math.abs(sin(t*9)):0,laugh=e===3?sin(t*22):0
function bit(parent,k,x,y,z,a=0,b=0,c=0){let u=o.bits[n++];if(!u){u=spawn({summitPart:k,passable:true,at:[parent,x,y,z],rotation:[a,b,c]});o.bits.push(u)}u.summitPart=k;u.at=[parent,x,y,z];u.rotation=[a,b,c];return u}
let body=bit(o,4,0,.81+.014*sin(t*3)+.046*Math.abs(w)+cheer*.044-(sw?.29:cook||j.land>t?.15:0),0,sw?-.97:cook?-.54:drop?-.32:-run*.15+.06*laugh,attack?.53*sin(PI*q*2):0,sw||p?.coldScout?.044*sin(t*44):0)
let head=bit(body,1,0,.534,0,peek?.29:sw?.91:aim?(j.pitch||0)*.55:e===0?.1:cook?-.27:0,peek?.42*sin(t*2):0,e===2?.15:0)
bit(head,2,-.133,e===2?.204:.136,-.314,0,-.4);bit(head,3,.133,.113,-.322,0,.4)
for(let i of [-1,1]){let R=i>0,a=cl?2.35+i*step*.66:sw?1.46+i*1.44*sin(t*7):cook?1.02+i*.42*sin(t*23):drop?R?.47:1.25:attack&&R?slam?2.94-2.44*q:1.38+.56*sin(PI*q):aim&&R?1.67+(j.pitch||0)+(j.cast>t?(j.cast-t)*2:0):R&&(e===0||peek)?2.64:e===1?2.47+cheer*.56:strap?2.12:e===2?.28:step*i*.87,b=attack&&R&&j.combo===1?1.43*cos(PI*q):R&&(e===0||peek)?.51:strap?.55*i:0
let arm=bit(body,5,.265*i,.147,0,a,b,i*(e===2?-.23:cl?.31:.16));bit(body,6,.121*i,-.147,0,p?.voyage.seat?1.47:cook?.96:air&&!cl&&!sw?.41+i*.56:-step*i*.78)
if(R){if(drop||attack&&!slam)bit(arm,drop||j.combo===0?8:9,0,-.38,0,drop?-.47:0);else if(aim&&!attack&&!cook)bit(arm,10,0,-.38,0,-1.57);if(slam)bit(arm,7,0,-.56,0)}}
if(!slam)bit(body,7,0,.027+.09*cheer,.237)
if(cook){let pan=bit(o,11,0,.02,-.69);let skull=bit(pan,12,0,.343+.036*sin(t*24),0,.13*sin(t*11),.42*sin(t*14));bit(skull,13,0,-.134+.035*cos(t*38),0)}
while(o.bits.length>n)destroy(o.bits.pop())}
export function step(dt){for(let p of having('player','voyage')){let v=p.voyage,o=p.scoutRig;if(v.hero!==19||!v.inGame||p.crossing){if(o){for(let u of o.bits)destroy(u);destroy(o);p.scoutRig=p.peak=null}continue}if(!o)o=p.scoutRig=hiker([p,0,-.9,0],0);pose(o,p);if(p.player===me&&v.mode===3)v.scoutHours+=dt/3600}}
