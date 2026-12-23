export const charEdit=`
if(camera.space==9. && abs(c.normal.y)<.75){
 let burn=timberAsh(c.at);s.color*=1.-.94*burn.x;s.roughness=mix(s.roughness,.96,burn.x);s.emissive+=vec3f(1.9,.16,.012)*burn.y;
}`
