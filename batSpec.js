// My handling targets on dry asphalt, mph. Dimensions are half-extents.
export const models=[
 ['1989',1.26,3.37,1.055,2.12,2.10,.43,.49,.39,.41,98,'2.1 t','Jet tourer',.27],
 ['TAS',1.26,3.37,1.055,2.12,2.10,.43,.49,.39,.41,94,'2.2 t','Deco GT',.26],
 ['1966',1.07,2.96,.897,1.76,1.76,.373,.373,.302,.302,73,'1.9 t','Classic cruiser',.43],
 ['Batman Saga',1.15,2.71,.95,1.648,1.648,.407,.445,.36,.36,88,'2.4 t','Torque muscle',.31],
 ['The Dark Knight',1.54,2.53,1.19,1.72,1.52,.54,.728,.52,.82,79,'3.5 t','Armored assault',.49]
].map(([name,w,l,x,f,r,front,rear,width,back,mph,weight,handling,hip],style)=>({name,w,l,x,f,r,front,rear,width,back,mph,weight,handling,hip,style,shaderProfile:style===1?'cel_animated':'pbr_realistic'}))
export function axle(style,i){let q=models[style],back=i>=2;return [(i%2?1:-1)*(style===4&&back?1.07:q.x),back?q.rear:q.front,back?q.r:-q.f]}
export function plan(p){return Math.min(4,p?.motorList?.activeStyleId||0)}
