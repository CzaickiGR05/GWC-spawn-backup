// Keep save data, healing and swap damage normalized. Columns: max HP, blast, fall, other impact, launch.
export const buildsHP=[[100,1,1,1,1],[120,.95,.9,.89,.93],[135,.69,.46,.91,.84],[155,.79,0,.72,.75],[220,.48,0,.56,.41],[240,.42,0,.5,.34],[145,.82,.85,.81,.83],[190,.6,0,.61,.49],[165,.76,0,.83,.7],[185,.68,0,.68,.59],[250,.44,0,.39,.45],[450,.32,0,.37,.18],[520,.29,0,.32,.13],[330,.38,0,.4,.27],[150,.79,0,.72,.75],[205,.54,0,.61,.52],[385,.41,0,.37,.34],[310,.58,.2,.46,.25],[165,.76,0,.83,.7],[165,.76,0,.83,.7],[185,.81,0,.84,.49],[100,1,0,1,1],[100,1,0,1,1],[140,1,0,.85,.85],[400,.32,0,.37,.21],[205,.62,0,.64,.65]]
// Bond: my baseline for an unarmoured human. Keep existing indices untouched.
buildsHP[27]=[100,1,1,1,1]
buildsHP[28]=[100,1,1,1,1]
export function points(v){return Math.ceil(v.hp*(buildsHP[v.hero]||buildsHP[8]||buildsHP[0])[0]/100)}
// Free-roam immunity, independent of costume and of the shared damage meter.
export function invincible(v){return !v.story && (v.hero===31||v.hero===12||v.hero===13)}
export function immune(p){let v=p.voyage;return invincible(v)||v.hero===43&&p.diagram?.flat>time.now||v.hero>=3&&p.spSafe>time.now}
export function injury(v,n,cause){if(invincible(v))return 0;let [max,blast,fall,impact]=buildsHP[v.hero]||buildsHP[0];return n*100/max*(cause==='BLAST'?blast:cause==='HARD FALL'||cause==='BAILOUT'?fall:impact)}

buildsHP[35]=[115,1,.82,.94,1] // wiry street fighter
