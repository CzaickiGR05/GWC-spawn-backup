import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material({}, {},0,{fragment:`if(pictogram(c.thing)<6.){let ink=select(vec3f(.003,.003,.004),vec3f(.64,.76,.8),abs(dot(c.normal,normalize(camera.at-c.at)))<.22);s.color=ink*.04;s.emissive=ink;}`})
export function mesh(m,l,t){build(m,g=>{let i=t.pictogram,D='#0a0a0c',W='#eef3f8',Y='#ffba14',R='#ff1633',P=Math.PI
if(i<=5){let p=[];if(i===1)for(let j=0;j<72;j++)p.push([.249*Math.cos(j*P/36),.249*Math.sin(j*P/36)])
else if(i===2){p=[[-.192,0],[.192,0],[.192,.53]];for(let j=0;j<=36;j++)p.push([.192*Math.cos(j*P/36),.53+.19*Math.sin(j*P/36)])}else{let w=i<=4?.068:.087,h=i<=4?.296:.19;p=[[-w,-h],[w,-h],[w,.011],[-w,.011]]}
g.color(D).extrude(p,.052,.006);return}
if(i===6||i===10){g.color(Y).emissive(Y,.6).extrude([[-.48,-.27],[.48,-.27],[0,.54]],.054,.024);for(let a of [-1,1]){g.save().translate(0,0,.035*a);g.color(D).emissive(D,0).box([-.034,-.039,-.01],[.034,.294,.01],.009);g.sphere([0,-.159,0],.044);g.restore()}return}
if(i===7){g.color(Y).emissive('#ff7e18',4).sphere([0,0,0],.136,24);for(let j=0;j<3;j++)g.color(W).emissive(W,3).torus([0,0,0],[0,Math.cos(j),Math.sin(j)],.183,.01);return}
if(i===8){g.color(D).box([-.73,0,-1],[.73,.112,1],.045);g.color(W).box([-.65,.105,-.91],[.65,.144,.91],.015);for(let j of [-.42,0,.42])g.color('#1fd8ff').emissive('#26baff',2).tube([[-.38,.153,j+.17],[0,.153,j-.13],[.38,.153,j+.17]],.035,8);return}
if(i===11){g.color(R).emissive(R,5).box([-.012,-.012,-1],[.012,.012,0]);return}
let king=i===12;g.color(D).sphere([0,.88,0],[.25,.57,.25],28);for(let a of [-1,1]){g.color(king?'#583c2d':W).sphere([.178*a,.91,0],[.143,.538,.241],32);g.color(D).tube([[.16*a,.7,0],[.42*a,.34,-.17],[.46*a,0,-.23]],[.043,.029,.01],10);for(let h of [.82,.93])g.cylinder([.324*a,h,-.05],[.324*a,h,-.31],.029,.03);if(king)for(let n=0;n<6;n++)g.color(D).tube([[a*.19,.6+n*.12,-.22],[a*.31,.73+n*.1,-.12]],[.03,.004],7)}g.color(D).tube([[0,.54,0],[0,.31,.32],[0,0,.42]],.032,10);g.cylinder([0,1,0],[0,1.66,0],.01,.006);g.color(R).emissive(R,3).sphere([0,.96,-.243],.069);if(king){g.color(Y).emissive(Y,.3).torus([0,1.4,0],[0,1,0],.21,.04);for(let j=0;j<8;j++){let x=.21*Math.cos(j*.785),z=.21*Math.sin(j*.785);g.cylinder([x,1.4,z],[x,1.62,z],.068,.007)}}})}
