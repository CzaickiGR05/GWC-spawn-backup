// Draped around the face opening, with a turned hem and gathered nape.
export function cowlFit(g,paint,fabric,trim,wide=false){
 const {sin,cos,PI}=Math,N=48
 let prev,lip=[]
 for(let [y,w,front,rear,gap,drape] of [
 [-.196,.208,.228,.184,.75,1],[-.165,.186,.22,.177,.69,.85],[-.129,.159,.203,.166,.67,.6],[-.088,.146,.195,.159,.69,.39],[-.028,.141,.191,.155,.71,.21],[.034,.14,.192,.156,.69,.13],[.069,.137,.193,.151,.56,.09],[.092,.13,.19,.145,.36,.06],[.11,.122,.185,.135,.18,.03],[.121,.115,.179,.129,0,0],[.141,.102,.151,.113,0,0],[.158,.081,.111,.09,0,0],[.17,.054,.07,.062,0,0],[.176,.027,.034,.031,0,0],[.178,0,0,0,0,0]]){
 let row=[];paint(fabric)
 for(let j=0;j<=N;j++){
 let a=gap+(2*PI-2*gap)*j/N,c=cos(a),s=sin(a),fold=drape*(.012*cos(a*10+y*7)+.006*sin(a*16-y*5)),r=wide?1.065:1
 let p=[s*(w*r+fold),y-.023*drape*s*s-.009*Math.max(0,-c)*(1-drape)*w/.14,-c*((c>0?front:rear)*r+fold)]
 row.push(p);if(prev&&j)g.quad(prev[j-1],prev[j],p,row[j-1])
 }
 if(gap)lip.push([row[0],row[N]])
 else if(y===.121){paint(trim);g.tube([...lip.map(q=>q[0]),row[0],...lip.reverse().map(q=>q[1])],.006,9)}
 prev=row
 }
}
