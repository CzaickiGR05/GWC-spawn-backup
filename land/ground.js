import {noise2} from 'lib/noise'
export const surfaces={beach:'cdn/texture-realistic-new-england-beach-wet-tan-sand-and-shells.png.pbr.json',grass:'cdn/texture-salty-coastal-scrub-grass-dirt.png.pbr.json',road:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export function column(x,z,space){if(space===2)return -5000;let d=z+Math.min(14,.009*x*x)+1.4*Math.sin(x*.22); return Math.min(1,Math.max(0,(Math.abs(x)-5)*.14))*Math.exp(-((z-3.9)**2)/5)*(.45+.44*noise2(x/4,z/3))+Math.min(0, .19*(d+3))+Math.max(0,Math.min(145,z-25))*.23*(1+noise2(x/22,z/35))+Math.min(1,Math.abs(z-4)/18)*noise2(x/5,z/6)*.24}
export function land(x,y,z,h,cell,space){return space===2?-5000:h-y}
export function lies(x,y,z,up,deep){let r=Math.min(1,Math.max(0,3.45+.44*noise2(x/3,z)-Math.abs(z-10-.8*Math.sin(x*.05)))),g=Math.min(1,Math.max(0,(z-5)*.4));return [(1-g)*(1-r),g*(1-r),r]}
export const dye=[.51,.36,.23]
