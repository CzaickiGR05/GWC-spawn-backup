import {spin,cleanup} from './fitting'
import {reveal} from './colliderShift'
import {openSkins} from './skins'
import {cast} from './catalog'
import {equipped} from './outfits'
let stage,owner,last=-1,start=0
export function closeStage(){if(stage){cleanup(stage);owner.prismStage=null;stage=null;last=-1}}
export function show(p,i){if(last!==i){closeStage();owner=p;last=i;start=time.now;stage=p.prismStage={prismatic:true,hero:cast[i],skin:equipped(p,cast[i]),i,actor:{},queue:[],zoom:0,angle:Math.PI,failed:new Set()};reveal(false,true)}pose(p)}
function pose(p){let s=stage,[x,y,w,h]=canvas.safeArea,t=w<h,k=Math.min(1,(time.now-start)/.25),u=s.gliding?Math.min(1,(time.now-s.gliding)/.24):0;s.angle=Math.PI-.24+.24*Math.sin(time.now*.55)+.52*(1-k);s.layout={cx:x+w*(t?.5:.744),cy:y+h*(t?.27:.39),sw:w*(t?.62:.43),sh:h*(t?.343:.58)*(1+u*.19)*(.72+.28*k),bx:-300,by:-300,bw:128};spin(s,0)}
export function glide(p){if(!stage)return;let i=last;stage.gliding??=time.now;if(time.now-stage.gliding>.24){let actor=stage.actor;stage.actor={};closeStage();p.prismActor=actor;openSkins(p,i)}}
on('frame',()=>{if(stage&&(owner.voyage.mode!==1||owner.fittingRoom))closeStage()})
