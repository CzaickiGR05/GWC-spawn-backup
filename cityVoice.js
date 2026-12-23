// Same west bank as the atlas. The east coast includes Rockaway and Ryker's.
export function inNY(p){let v=p.voyage,a=v.seat?.at||p.deck?.boat?.at||p.at
 return v.inGame&&v.destination===3&&a.space===7&&a.x>=-3880&&a.x<=-1500&&a.z>=-1250&&a.z<=1340}
export function namesNY(line){return /new york|brooklyn|queens|manhattan|the bronx|times square|central park|hell.s kitchen/i.test(line||'')}
