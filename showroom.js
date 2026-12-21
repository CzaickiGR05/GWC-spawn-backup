import {fleet,allowed} from './fleet'
import {cast} from './catalog'
const field=spawn({text:'',textInput:{},style:'display:none'})
const names=['All','Land','Water','★ Saved','Recent']
let root,buttons=[],sig='',tab=0,idx=0,all=[],hits=[],query=null,stars=[],recent=[]
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
export function remember(p,id){recent=[id,...recent.filter(i=>i!==id)].slice(0,24);p.motorList.recent=JSON.stringify(recent)}
function read(s){try{let a=JSON.parse(s);return Array.isArray(a)?a:[]}catch{return []}}
export function show(p,wet){p.showroom=true;field.text='';tab=idx=0;query=null;stars=read(p.motorList.stars);recent=read(p.motorList.recent);all=fleet.filter(o=>allowed(p,o.id)).map(o=>({...o,key:clean([o.name,cast[o.hero].name,cast[o.hero].universe,o.sea?'water boat':'land car'].join(' '))})).sort((a,b)=>Number(b.sea===wet)-Number(a.sea===wet)||a.name.localeCompare(b.name))}
export function close(p){p.showroom=false;for(let [b,a] of buttons)if(a==='focus')destroy(b);if(root)destroy(root);root=null;sig='';buttons=[];field.textInput.focused=false;field.style='display:none'}
export function catalog(p,n){let v=p.voyage,focus=field.textInput.focused,action=buttons.find(([b])=>b.press.pressed)?.[1], [x,y,w,h]=canvas.safeArea,W=Math.min(610,w-24),H=Math.min(210+55*Math.min(7,Math.max(2,all.length)),h-18),L=x+(w-W)/2,T=y+(h-H)/2,rows=Math.max(1,Math.floor((H-210)/55))
if(action==='close'||n.pause||!focus&&(n.back||v.open.pressed)){close(p);return null}
if(action==='focus'||!focus&&n.search)field.textInput.focused=true
if(focus&&n.ok){field.textInput.focused=false;return null}
if(!focus&&(n.left||n.right)||action?.startsWith('tab')){tab=action?.startsWith('tab')?Number(action.slice(3)):(tab+(n.right?1:4))%5;idx=0;query=null}
let q=clean(field.text);if(query!==q){query=q;let terms=q.split(' ');hits=all.filter(o=>(!tab||tab===1&&!o.sea||tab===2&&o.sea||tab===3&&stars.includes(o.id)||tab===4&&recent.includes(o.id))&&terms.every(t=>o.key.includes(t)));if(tab===4)hits.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));idx=0;sig=''}
if(!focus){idx+=n.down?1:n.up?-1:0;if(pointer.wheel)idx+=Math.sign(pointer.wheel)*rows}
if(action==='next'||action==='prev')idx+=action==='next'?rows:-rows
idx=Math.max(0,Math.min(idx,hits.length-1));if(action?.startsWith('save')||!focus&&n.info&&hits.length){let id=action?.startsWith('save')?+action.slice(4):hits[idx].id;stars=stars.includes(id)?stars.filter(i=>i!==id):[id,...stars];p.motorList.stars=JSON.stringify(stars);query=null;sig=''}
if(action?.startsWith('go')||!focus&&n.ok&&hits.length){let id=action?+action.slice(2):hits[idx].id;close(p);return id}
let key=[tab,idx,q,w,h,x,y,focus].join(':');if(key===sig)return null;sig=key;for(let [b,a] of buttons)if(a==='focus')destroy(b);if(root)destroy(root);buttons=[]
function box(style,text,act,children=[]){let b=spawn({style:'display:flex;align-items:center;color:#eaf6ff;font:bold 14px Arial;'+style,text,children,...(act?{press:{}}:{})});if(act)buttons.push([b,act]);return b}
const btn='justify-content:center;background:#203747;border-radius:4px;cursor:pointer;height:34px;&:hover{background:#375466;}'
let start=Math.floor(idx/rows)*rows,content=[box('width:100%;justify-content:space-between;height:34px','',null,[box('font:bold 21px Arial','VU  /  GARAGE'),box('color:#ecc987',`${hits.length} available`),box(btn+'width:34px','×','close')]),box('height:42px',''),box('gap:4px;width:100%','',null,names.map((s,i)=>box(btn+'flex:1;font-size:'+(W<430?11:14)+'px;'+(tab===i?'background:#ffcf86;color:#0b202c':''),s,'tab'+i)))]
for(let j=start;j<Math.min(start+rows,hits.length);j++){let o=hits[j];content.push(box(`width:100%;height:48px;border-radius:4px;background:${idx===j?'#215365':'#152c3b'};border:1px solid ${j===idx?'#f1c984':'#ffffff17'}`,'',null,[box('flex:1;align-items:flex-start;flex-direction:column;padding-left:13px;cursor:pointer;gap:3px;height:100%;justify-content:center;&:hover{background:#ffffff15}','','go'+o.id,[box('',o.name),box('font:12px Arial;color:#bbd0da',`${o.sea?'Water':'Land'}   /   ${cast[o.hero].name}`)]),box('width:50px;justify-content:center;font-size:23px;color:#ffda88;cursor:pointer',stars.includes(o.id)?'★':'☆','save'+o.id)]))}
if(!hits.length)content.push(box('height:42px;color:#adc3ce',tab===3&&!q?'Star a vehicle to save it here.':'No matching vehicles'))
content.push(box('width:100%;justify-content:space-between;margin-top:auto','',null,[box(btn+'width:40px','‹','prev'),box('font:12px Arial',`${1+Math.floor(idx/rows)} / ${Math.max(1,Math.ceil(hits.length/rows))}     ${pointer.touch?'Tap to preview':v.info.label+' Save   ·   '+v.ok.label+' Preview'}`),box(btn+'width:40px','›','next')]))
root=box(`position:absolute;z-index:80;left:${L}px;top:${T}px;width:${W}px;height:${H}px;background:linear-gradient(140deg,#09283afc,#041425fc);border:1px solid #678391;border-top:4px solid #ed493a;border-radius:6px;box-shadow:0 14px 60px #02101dcc;padding:14px;gap:7px;flex-direction:column`,'',null,content)
field.style=`position:absolute;z-index:90;left:${L+16}px;top:${T+56}px;width:${W-32}px;height:40px;background:#233947;border-radius:10px;padding:9px;color:white;font:16px Arial;`
if(!q&&!focus)buttons.push([spawn({style:`position:absolute;z-index:91;left:${L+18}px;top:${T+57}px;width:${W-38}px;height:37px;color:#b1cbd8;padding:9px;font:14px Arial;cursor:text`,text:'Search vehicle, character or franchise',press:{}}),'focus'])
return null}
