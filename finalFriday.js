export const finale=[
 ['goes_to_hell','Jason Goes to Hell','1993','The mask has sunk into the flesh.'],['x','Jason X','2001','Nanites rebuilt what the cold left behind.'],['freddy_vs_jason','Freddy Vs. Jason','2003','Heavy canvas over a shredded black shirt.'],['remake','Remake','2009','Quilted field coat and muddy cargo pants.'],['nes','NES','1989','Eight bits. One life left.'],['savini','Savini','2017','Forged below. Still wearing the chains.']
].map(([id,name,year,description],i)=>{let shaderProfile=i===4?'cel_comic':'pbr_realistic';return {id:'jason_'+id,name,slot:i+8,category:'Standalone',categoryId:'Standalone',isDefault:false,isUnlocked:true,description,firstAppearance:name+', '+year,shaderProfile,visualOverride:{shaderProfile,jCut:i+7}}})
const black=[.108,0,0],cyan=[.898,.154,183],purple=[.51,.265,322],rust=[.394,.067,48],iron=[.281,.027,54],silver=[.842,.013,254],fire=[.73,.19,48],flesh=[.451,.069,46],red=[.46,.16,25]
export function pixels(k,box){
 function block(c,x,y,z,w,h,d){box(black,x,y,z,w+.014,h+.014,d,0);box(c,x,y,z,w,h,d+.009,0)}
 if(!k){block(purple,0,.283,0,.231,.347,.149);block(purple,0,.625,0,.097,.102,.091);box(black,0,.28,-.161,.013,.315,.006,0);box(black,0,.04,0,.25,.017,.167,0);for(let i=0;i<5;i++)box(black,.034,.145+i*.082,-.163,.012,.012,.006,0)}
 if(k===1){let rows=['  XOOX  ',' XOOOOX ',' XOOOOX ','XOOOOOOX','XOPPOPPO','XOPPOPPO',' XOOOOX ',' XOXOXO ','  XOOX  ','  XXXX  '];box(black,0,0,.004,.113,.15,.117,0);for(let i=0;i<10;i++)for(let a=0;a<8;a++){let c=rows[i][a];if(c!==' ')box(c==='X'?black:c==='O'?cyan:purple,(a-3.5)*.032,.15-i*.033,-.077,.0161,.0166,.071,0)}}
 if(k===2||k===3)block(purple,0,k===2?-.101:-.127,0,.099,k===2?.18:.146,.098)
 if(k===3){block(cyan,0,-.353,0,.072,.078,.071);for(let y of [-.38,-.33])box(black,0,y,-.067,.061,.009,.02,0)}
 if(k>=4)block(purple,0,-.181,0,.099,.208,.105)
 if(k===5)block(cyan,0,-.426,-.07,.097,.05,.173)
}
