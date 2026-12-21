export function vale(x,z){let {sin,cos,hypot,max,min}=Math,d=hypot(x,z),r=hypot(x-38,z+25),b=Math.abs(z+24+3*sin(x*.12)),g=(a)=>min(1,max(0,a)),h=2+g((d-16)/20)*(1+sin(x*.16)*cos(z*.18))*1.7
h*=1-g((20-b)/12)*.64
h=h*(1-g((6-b)/3))-.32*g((6-b)/3)-3*g((10-r)/5)
h=min(h,h*(1-g((13-r)/4))+(1-g((13-r)/4))*.13-2.4*g((13-r)/4));h+=max(0, min(1,(40-hypot(x+65,z+14))/20))*9+max(0,min(1,(52-hypot(x-68,z-60))/40))*21
return h+max(0,min(29,(d-104)*2))*(1+.18*sin(x*.34)+.1*sin(z*.41))}
