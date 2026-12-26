const box=style=>spawn({style})
// Pause glyphs, 24-unit drafting grid. Tint follows keyboard focus and hover.
export function glyph(name){
 const strokes=[],unit=n=>n/24+'em',paint='background:currentColor;border-radius:.06em;'
 function line(x,y,X,Y){let d=Math.hypot(X-x,Y-y);strokes.push(box(`position:absolute;left:${unit(x-.8)};top:${unit(y-.85)};height:.071em;width:${unit(d+1.6)};transform-origin:.03333em 50%;transform:rotate(${Math.atan2(Y-y,X-x)}rad);`+paint))}
 function path(x,y,...ps){for(let i=0;i<ps.length;i+=2){line(x,y,ps[i],ps[i+1]);x=ps[i];y=ps[i+1]}}
 function oval(x,y,w,h=w,fill=false){strokes.push(box(`position:absolute;left:${unit(x-w/2)};top:${unit(y-h/2)};width:${unit(w)};height:${unit(h)};border-radius:50%;`+(fill?'background:currentColor;':'border:.07em solid currentColor;')))}
 switch(name){
 case 'RESTART LEVEL':path(3,4,3,11,10,11);path(3,11,6,6,11,4,17,5,21,10,20,16,16,20,10,21,5,18);break
 case 'RETURN TO LBO MENU':for(let y of [5,12,19]){line(3,y,5,y);line(9,y,21,y)}break
 case 'QUIT TO FREE ROAM':path(12,3,3,3,3,21,12,21);line(9,12,22,12);path(17,7,22,12,17,17);break
 case 'SUBTITLES':path(2,4,22,4,22,20,2,20,2,4);line(6,12,9,12);line(13,12,18,12);line(6,16,18,16);break
 case 'SOUND & VOLUME':path(2,9,6,9,12,4,12,20,6,15,2,15,2,9);path(16,9,17,12,16,15);path(19,5,21,8,22,12,21,16,19,19);break
 case 'RESUME':path(6,3,21,12,6,21,6,3);break
 case 'CHANGE SKIN':path(8,3,3,6,1,11,5,13,7,10,7,21,17,21,17,10,19,13,23,11,21,6,16,3,14,6,10,6,8,3);break
 case 'WORLD MAP':path(2,6,9,3,15,6,22,3,22,18,15,21,9,18,2,21,2,6);line(9,3,9,18);line(15,6,15,21);break
 case 'CHARACTER SELECT':oval(10,7,9);path(2,21,2,18,5,15,14,15,17,18,17,21,2,21);path(17,4,20,6,20,9,17,11);path(19,14,22,17,22,20);break
 case 'SWITCH WORLD':oval(12,12,21);oval(12,12,9,21);line(2,12,22,12);break
 case 'CONTROLS & SETTINGS':for(let [y,x] of [[5,8],[12,16],[19,10]]){line(2,y,x-3,y);oval(x,y,6);line(x+3,y,22,y)}break
 case 'QUIT TO TITLE':path(12,3,3,3,3,21,12,21);line(9,12,22,12);path(17,7,22,12,17,17);break
 case 'CONTROLS':path(7,5,17,5,20,7,23,18,21,20,16,15,8,15,3,20,1,18,4,7,7,5);line(6,10,10,10);line(8,8,8,12);oval(15,11,2.4,2.4,true);oval(18,9,2.4,2.4,true);break
 case 'SETTINGS':oval(12,12,9);oval(12,12,17);for(let i=0;i<8;i++){let a=i*Math.PI/4,x=Math.cos(a),y=Math.sin(a);line(12+x*8,12+y*8,12+x*11,12+y*11)}break
 case 'STORY / LBO':path(8,4,4,4,4,22,20,22,20,4,16,4);path(8,2,16,2,16,6,8,6,8,2);path(8,14,11,17,16,11);break
 case 'BACK':line(3,12,21,12);path(11,4,3,12,11,20);break
 }
 return spawn({class:'pauseIcon',style:'position:relative;flex:none;font-size:1.35em;width:1em;height:1em;pointer-events:none;transition:color .14s;',children:strokes})
}
