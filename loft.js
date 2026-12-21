// Added only to Quint's non-default performers; values are visual, not wardrobe state.
export const schema='u8',local=true
export function loftOf(s){return ({bandana:1,cozy:2,town:3})[s.visualOverride?.cut]||0}
// One square of twisted two-ply yarn. R: alternating flecks, G: scale scuffs, B: loop relief.
function yarn(){
 const n=512,c=new OffscreenCanvas(n,n),g=c.getContext('2d'),im=g.createImageData(n,n)
 let seed=805;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const field=Float32Array.from({length:65536},rand)
 function noise(x,y,m){const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,read=(a,b)=>field[(a&(m-1))+256*(b&(m-1))];return (read(i,j)*(1-f)+read(i+1,j)*f)*(1-h)+(read(i,j+1)*(1-f)+read(i+1,j+1)*f)*h}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let u=x/n,v=y/n,w=noise(32*u,32*v,32),t=noise(128*u,128*v,128),k=4*(x+n*y),leg=Math.abs(2*((u*16)%1)-1),loop=6.283185*(v*24+.5*leg+w*.19),p=Math.cos(loop)
 let twist=Math.sin(loop*3+21*leg+12*t),marl=180*(noise(128*u,128*v+p*.8,128)-.5)+56*twist+95*(rand()-.5)
 im.data[k]=119+marl+p*23;im.data[k+1]=130+114*(noise(u*8,v*8,8)-.5)+86*(w-.5)+55*(t-.5)+65*(rand()-.5);im.data[k+2]=128+80*p-29*Math.cos(leg*6.28)+20*twist;im.data[k+3]=255
 }
 g.putImageData(im,0,0);return c
}
function printBand(){
 const c=new OffscreenCanvas(512,128),g=c.getContext('2d');g.strokeStyle='#ffffff';g.fillStyle='#ffffff';g.lineWidth=5;g.lineJoin='round';g.lineCap='round';
 for(let i=0;i<4;i++){
  g.save();g.translate(i*128+64,64);if(i%2)g.scale(-1,-1);
  g.beginPath();g.moveTo(-53,40);g.bezierCurveTo(-32,30,-38,-35,4,-39);g.bezierCurveTo(61,-49,65,35,6,28);g.bezierCurveTo(-30,26,-28,54,-53,40);g.stroke();
  g.beginPath();g.moveTo(-18,15);g.bezierCurveTo(-16,-15,7,-36,23,-18);g.bezierCurveTo(37,2,9,19,-18,15);g.stroke();
  for(let [x,y] of [[5,-3],[-44,-21],[46,38],[-29,-37],[60,-7]]){g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill()}g.restore()
 }return c
}
export const textures={quintMarl:{source:yarn(),format:'rgba8unorm'},kerchiefInk:{source:printBand()}}
