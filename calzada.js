// Ground masks in island metres, independent of display size. Red = sealed, green = earth, blue = paint.
export function laneInk(){let c=new OffscreenCanvas(2048,1280),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.translate(1024,640);g.lineJoin='round';g.lineCap='round';g.beginPath();g.lineTo(-736,80);g.lineTo(-730,164);g.lineTo(-690,206);g.lineTo(-586,214);g.lineTo(-524,248);g.lineTo(-440,362);g.lineTo(-384,384);g.lineTo(-310,400);g.lineTo(-260,390);g.lineTo(-180,336);g.lineTo(-114,318);g.lineTo(306,318);g.lineTo(362,360);g.lineTo(426,380);g.lineTo(466,358);g.lineTo(492,296);g.lineTo(536,260);g.lineTo(598,318);g.strokeStyle="#f00";g.lineWidth=12;g.stroke();g.setLineDash([6,7]);g.strokeStyle="#f0f";g.lineWidth=.92;g.stroke();g.setLineDash([]);
g.beginPath();g.lineTo(-110,318);g.lineTo(-110,188);g.lineTo(-70,134);g.lineTo(68,134);g.lineTo(114,122);g.lineTo(286,122);g.lineTo(314,170);g.lineTo(314,318);g.strokeStyle="#f00";g.lineWidth=12;g.stroke();g.setLineDash([6,7]);g.strokeStyle="#f0f";g.lineWidth=.92;g.stroke();g.setLineDash([]);
g.beginPath();g.lineTo(-110,188);g.lineTo(-200,86);g.lineTo(-236,20);g.lineTo(-300,-10);g.lineTo(-408,8);g.lineTo(-472,-24);g.lineTo(-494,-18);g.lineTo(-512,-14);g.strokeStyle="#f00";g.lineWidth=12;g.stroke();g.setLineDash([6,7]);g.strokeStyle="#f0f";g.lineWidth=.92;g.stroke();g.setLineDash([]);
g.beginPath();g.lineTo(-512,-14);g.lineTo(-544,-16);g.lineTo(-572,-38);g.lineTo(-586,-80);g.lineTo(-576,-184);g.lineTo(-526,-256);g.lineTo(-456,-272);g.lineTo(-398,-216);g.lineTo(-332,-160);g.lineTo(-212,-224);g.lineTo(-112,-198);g.lineTo(-40,-134);g.lineTo(0,-38);g.lineTo(88,86);g.lineTo(92,132);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(-730,164);g.lineTo(-738,-10);g.lineTo(-748,-180);g.lineTo(-692,-262);g.lineTo(-602,-294);g.lineTo(-526,-256);g.lineTo(-440,-376);g.lineTo(-288,-406);g.lineTo(-168,-354);g.lineTo(-112,-198);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(-524,248);g.lineTo(-458,196);g.lineTo(-380,206);g.lineTo(-328,236);g.lineTo(-232,288);g.lineTo(-180,336);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(-472,-24);g.lineTo(-502,44);g.lineTo(-448,136);g.lineTo(-380,206);g.lineTo(-334,170);g.lineTo(-234,162);g.lineTo(-200,86);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(-300,-10);g.lineTo(-160,-56);g.lineTo(0,-38);g.lineTo(156,-42);g.lineTo(252,10);g.lineTo(240,122);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(252,10);g.lineTo(334,32);g.lineTo(434,54);g.lineTo(456,64);g.lineTo(536,62);g.lineTo(648,36);g.lineTo(684,172);g.lineTo(536,260);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(314,170);g.lineTo(394,118);g.lineTo(434,54);g.lineTo(424,42);g.lineTo(428,28);g.lineTo(530,-70);g.lineTo(644,-82);g.lineTo(686,-210);g.lineTo(614,-282);g.lineTo(608,-322);g.lineTo(604,-372);g.lineTo(604,-390);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(252,10);g.lineTo(314,-88);g.lineTo(386,-124);g.lineTo(480,-94);g.lineTo(498,-128);g.lineTo(438,-178);g.lineTo(500,-208);g.lineTo(572,-210);g.lineTo(614,-282);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(-40,-134);g.lineTo(56,-156);g.lineTo(144,-138);g.lineTo(220,-264);g.lineTo(342,-290);g.lineTo(438,-178);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
g.beginPath();g.lineTo(144,-138);g.lineTo(230,-130);g.lineTo(314,-88);g.strokeStyle="#0c0";g.lineWidth=8;g.stroke();
return c}
export const oxGround=`if(camera.space==22.){
 let q=c.at;let p=q.xz;let w=grained(p*.038).x;let u=grained(p*.0087).y;let mask=oaxWays(p/vec2f(2048.,1280.)+.5).rgb;
 let sand=surface(beach,c,3.2);let gravel=surface(road,c,5.1);let bricks=surface(court,c,3.9);let scrub=surface(grass,c,3.5);
 let steep=1.-smoothstep(.56,.91,c.normal.y+.08*w);let beachOx=1.-smoothstep(.9,5.6,q.y+.6*w);let north=1.-smoothstep(-238.,-42.,p.y+u*50.);let wash=1.-smoothstep(5.,13.,abs(p.y-57.-19.*sin(.02*p.x))+2.*w);
 let terrace=smoothstep(.5,.99,fract(q.y*.253+.2*u+.093*w));let slope=bricks.color*mix(vec3f(.87,.49,.23),vec3f(1.,.26,.095),north)*(.67+.46*terrace+.12*w);
 let tufts=smoothstep(.25,.63,w*.55+u*.6)*.6;let field=mix(sand.color*mix(vec3f(.68,.47,.318),vec3f(.74,.28,.116),north),scrub.color*vec3f(.93,.64,.28),tufts);field*=.79+.31*u+.17*w;
 let base=mix(mix(field,sand.color*vec3f(1.1,.89,.61),max(beachOx,wash*.36)),slope,steep);
 let trail=saturate(mask.g*1.24+.08*w);base=mix(base,sand.color*vec3f(1.,.74,.43),trail);
 let town=max(abs(p.x-131.)-191.,abs(p.y-222.)-92.);let square=max(abs(p.x+510.)-23.,abs(p.y+50.)-19.);let stones=1.-smoothstep(0.,2.,min(town,square)+.8*w);
 let asphalt=gravel.color*vec3f(.57,.48,.43)+vec3f(.68,.44,.1)*mask.b;
 let paving=mask.r*(1.-stones);let zocalo=length(p-vec2f(155.,221.));let band=1.-smoothstep(.06,.13,abs(fract(zocalo*.25)-.5));let inlay=band*(1.-smoothstep(8.,10.,zocalo));let plaza=bricks.color*mix(vec3f(.58,.52,.46),vec3f(.36,.26,.24),.31+.25*u+.25*w)*mix(vec3f(1.),vec3f(.52,.39,.32),inlay);
 let pathX=min(abs(p.x-132.),abs(p.x-241.));let pathZ=min(abs(p.y-230.),abs(p.y-276.));let cut=1.-smoothstep(4.9,5.11,min(pathX,pathZ));plaza*=1.-.32*cut;
 let ringSite=max(abs(p.x+28.)-17.92,abs(p.y-222.)-14.8);plaza=mix(plaza,gravel.color*vec3f(.43,.44,.5),1.-smoothstep(-.15,.01,ringSite));
 base=mix(mix(base,plaza,stones),asphalt,paving);
 let garden=(1.-smoothstep(24.,58.,length((p-vec2f(-510.,-20.))*vec2f(.96,1.1))))*(1.-stones);
 let tread=1.-smoothstep(1.,3.8,min(abs(p.y+15.+1.4*sin(.18*p.x)),abs(p.x+510.+sin(p.y*.13))*1.5)+w*1.6);
 let hue=mix(vec3f(.49,.49,.127),vec3f(.96,.63,.28),smoothstep(.28,.92,w*.48+u*.51));
 base=mix(base,mix(scrub.color*hue,gravel.color*vec3f(.94,.73,.51),max(tread,paving*.84)),garden);
 let norm=mix(mix(sand.normal,bricks.normal,max(stones,steep)),gravel.normal,paving);
 return Lit(base,q,normalize(mix(c.normal,norm,.72)),.89-.35*beachOx,0.,vec3f(0.));}`
