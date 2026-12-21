// Freehand waxy chalk over erased green slate, drawn in board coordinates.
const slate=new OffscreenCanvas(2048,720),pen=slate.getContext('2d')
export const chalkBoard={source:slate}
let seed=71
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
pen.fillStyle='#344f40';pen.fillRect(0,0,2048,720)
pen.lineCap='round';pen.lineJoin='round'
for(let i=0;i<125;i++){let x=rand()*2048,y=rand()*720;pen.strokeStyle='#e7e9cb06';pen.lineWidth=10+rand()*54;pen.beginPath();pen.moveTo(x,y);pen.quadraticCurveTo(x+120,y+40,x+310,y-30);pen.stroke()}
pen.translate(456,-10);pen.scale(1.48,1.4)
function draw(points,w=5){for(let n=0;n<6;n++){pen.lineWidth=w*(.36+.48*rand());pen.strokeStyle=n?'#fffddd48':'#fffada92';pen.beginPath();for(let [x,y] of points)pen.lineTo(x+rand()*3-1.5,y+rand()*3-1.5);pen.stroke()}}
draw([[84,224],[100,201],[123,181],[145,168],[165,161],[169,120],[176,79],[185,57],[205,95],[230,155],[263,210],[288,239],[333,271],[388,298],[433,278],[485,245],[584,169],[581,212],[569,329],[530,338],[559,361],[650,403],[677,426],[648,458],[600,491],[560,501],[502,506],[429,502],[344,485],[264,474],[208,451],[149,423],[103,395],[80,375],[71,320]],6)
draw([[84,224],[116,198],[103,239],[138,210],[139,247],[163,227],[164,261],[185,246],[184,294],[210,260],[190,367],[175,330],[161,369],[137,337],[127,369],[105,320],[96,364],[72,320]],5)
function circle(x,y,r){draw(Array.from({length:28},(_,i)=>[x+r*Math.cos(i*.233),y+r*Math.sin(i*.233)]))}
for(let j=12;j>1;j-=3){circle(124,252,j);circle(273+j*.32,284,j)}
draw([[124,263],[130,307],[116,356]],8);draw([[128,303],[151,326],[163,355]],7);draw([[86,295],[108,278],[126,271],[146,275],[167,284]],7)
draw([[130,490],[185,499],[223,501],[246,493],[264,477],[276,494],[309,503],[335,488],[356,461],[368,479],[402,498],[470,509],[503,504],[521,494],[528,466],[551,488],[581,498],[621,496],[659,479]],4)
pen.resetTransform();for(let i=0;i<93000;i++){pen.fillStyle=i%2?'#24372e42':'#fffec421';pen.fillRect(rand()*2048,rand()*720,rand()*3,rand()*2)}
