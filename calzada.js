import {routes} from './sierra'
// Ground masks in island metres, independent of display size. Red = sealed, green = earth, blue = paint.
export function laneInk(){let c=new OffscreenCanvas(2048,1280),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.translate(1024,640);g.lineJoin='round';g.lineCap='round';for(let k of [2,1])for(let [id,row] of routes){if(k!==id)continue;g.beginPath();for(let [x,z] of row)g.lineTo(x,z);g.strokeStyle=id===2?'#0c0':'#f00';g.lineWidth=id===2?8:12;g.stroke();if(id===1){g.setLineDash([6,7]);g.strokeStyle='#f0f';g.lineWidth=.92;g.stroke();g.setLineDash([])}}return c}
export const oxGround=`if(camera.space==22.){
 let q=c.at;let p=q.xz;let w=grained(p*.038).x;let u=grained(p*.0087).y;let mask=oaxWays(p/vec2f(2048.,1280.)+.5).rgb;
 let sand=surface(beach,c,3.2);let gravel=surface(road,c,5.1);let bricks=surface(court,c,3.9);let scrub=surface(grass,c,3.5);
 let steep=1.-smoothstep(.56,.91,c.normal.y+.08*w);let beachOx=1.-smoothstep(.9,5.6,q.y+.6*w);let north=1.-smoothstep(-238.,-42.,p.y+u*50.);let wash=1.-smoothstep(5.,13.,abs(p.y-57.-19.*sin(.02*p.x))+2.*w);
 let terrace=smoothstep(.5,.99,fract(q.y*.253+.2*u+.093*w));let slope=bricks.color*mix(vec3f(.87,.49,.23),vec3f(1.,.26,.095),north)*(.67+.46*terrace+.12*w);
 let tufts=smoothstep(.25,.63,w*.55+u*.6)*.6;let field=mix(sand.color*mix(vec3f(.87,.53,.26),vec3f(.74,.28,.116),north),scrub.color*vec3f(.93,.64,.28),tufts);field*=.85+.27*u+.1*w;
 let base=mix(mix(field,sand.color*vec3f(1.1,.89,.61),max(beachOx,wash*.36)),slope,steep);
 let trail=saturate(mask.g*1.24+.08*w);base=mix(base,sand.color*vec3f(1.,.74,.43),trail);
 let town=max(abs(p.x-131.)-191.,abs(p.y-222.)-92.);let square=max(abs(p.x+510.)-48.,abs(p.y+50.)-42.);let stones=1.-smoothstep(0.,2.,min(town,square)+.8*w);
 let asphalt=gravel.color*vec3f(.57,.48,.43)+vec3f(.68,.44,.1)*mask.b;
 let paving=mask.r*(1.-stones);base=mix(mix(base,bricks.color*vec3f(.82,.66,.48),stones),asphalt,paving);
 let norm=mix(mix(sand.normal,bricks.normal,max(stones,steep)),gravel.normal,paving);
 return Lit(base,q,normalize(mix(c.normal,norm,.72)),.89-.35*beachOx,0.,vec3f(0.));}`
