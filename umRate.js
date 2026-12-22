// My default: four times the former effort for each ultimate.
export function earnUM(v,points){v.charge=Math.min(100,v.charge+points*(mainCamera?.eye?.umRate?.value||.25))}
