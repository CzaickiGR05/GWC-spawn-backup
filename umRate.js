// My default: four times the former effort for each ultimate.
export function earnUM(v,points){v.charge=Math.min(100,v.charge+points*(mainCamera?.eye?.umRate?.value||.25))}
export function damageCrate(v,b,n,um){let before=b.hp;b.hp-=n;if(!um&&before>0&&b.hp<before)earnUM(v,9);return b.hp}
export function damageShark(v,hp,um){if(!um&&v.boss>hp)earnUM(v,10);return v.boss=hp}
export function objectHit(t,n){for(let p of having('voyage'))if(p.player===me&&p.voyage.inGame&&p.voyage.mode===3&&(p.voyage.seat?.at||p.at).space===t.at?.space&&!(p.umLeft>0))earnUM(p.voyage,Math.min(9,n*.3))}
