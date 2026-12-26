// Different exposures for salt spray, dusty masonry, and polished interiors.
export function patina(scale,wear,salt=0){return `
let stonePos=c.at.xz+vec2f(.37,1.)*c.at.y;
let vein=.5+grained(stonePos*${scale}).rg;
let grime=.5+grained(vec2f(c.at.x+c.at.z,c.at.y*.16)*.233).r;
let oxide=smoothstep(.38,.84,grime*.62+vein.g*.38)*${wear};
let wet=${salt}.0*(1.-smoothstep(1.,6.,c.at.y+vein.r));
let glazing=(1.-smoothstep(.16,.31,s.roughness))*smoothstep(.01,.12,s.color.b-s.color.r);
s.color*=1.04-oxide-.19*wet;
s.color=mix(s.color,s.color*vec3f(1.45,.69,.43),oxide*s.metalness*${salt}.0);
s.roughness=clamp(s.roughness+.09*(vein.r-.48)+oxide*.15-wet*.22,.067,.96);
let incidence=1.-abs(dot(normal,normalize(camera.at-c.at)));
s.emissive+=glazing*vec3f(.14,.235,.31)*pow(saturate(incidence),3.);
`}
