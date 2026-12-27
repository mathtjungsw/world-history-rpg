export const ink='#100e1b',gold='#f7bc55',shine='#fff2b4',steel='#8ba3b2',red='#b5342a',blue='#1b4879',wood='#934c28'
export function pen(c){
 function dot(k,x,y,w=1,h=1){c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function line(k,x,y,u,v,r=1){
  const n=Math.ceil(Math.hypot(u-x,v-y))||1
  for(let i=0;i<=n;i++)dot(k,x+(u-x)*i/n-r/2,y+(v-y)*i/n-r/2,r,r)
 }
 function oval(k,x,y,w,h=w){
  for(let i=-h;i<=h;i++){
   const a=Math.round(w*Math.sqrt(1-i*i/(h*h)))
   dot(k,x-a,y+i,a*2+1)
  }
 }
 function poly(k,...points){
  const ys=points.map(a=>a[1])
  for(let y=Math.ceil(Math.min(...ys));y<=Math.max(...ys);y++){
   const hits=[]
   points.forEach(([a,b],i)=>{
    const [x,v]=points[(i+1)%points.length]
    if((v>y)!==(b>y))hits.push(a+(x-a)*(y-b)/(v-b))
   })
   hits.sort((a,b)=>a-b)
   for(let i=0;i<hits.length;i+=2)dot(k,hits[i],y,hits[i+1]-hits[i]+1)
  }
  points.forEach((pt,i)=>line(ink,...pt,...points[(i+1)%points.length]))
 }
 function rod(x,y,u,v,w=4,k=wood){
  line(ink,x,y,u,v,w+2);line(k,x,y,u,v,w);line(k===steel?shine:gold,x,y-1,u,v-1)
 }
 function rim(x,y,w,h,k){
  dot(ink,x-1,y-1,w+2,h+2);dot(k,x,y,w,h);dot(gold,x,y,w);dot('#491f23',x,y+h-2,w,2)
 }
 function spark(x,y,t){
  if(!t)return
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   line(i%2?shine:'#fb8526',x,y,x+Math.cos(a)*8*t,y+Math.sin(a)*8*t,2)
  }
 }
 return {dot,line,oval,poly,rod,rim,spark}
}
