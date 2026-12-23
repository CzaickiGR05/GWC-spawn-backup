// A fixed recording speed for spoken takes, independent of skin, vehicle, location or action.
// Keep Steven, Khonshu, Banner and savage Hulk distinct. Foley isn't speech.
const pace=[1,.93,1.055,1.035,1.015,.945,.985,.97,1.045,.96,1.01,.946,.795,.91,1.025,.975,.78]
export function delivery(hero,smart=false){return hero===12&&smart?.96:pace[hero]??1}
