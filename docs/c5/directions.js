// Clockwise from north. Only the demo keeps an octant; live saves use ±1.
export const compass=['북','북동','동','남동','남','남서','서','북서']
export function readFacing(unit,ally=true){
 if(Number.isInteger(unit.octant)&&unit.octant>=0&&unit.octant<8)return unit.octant
 return (unit.facing??(ally?1:-1))<0?6:2
}
export function toward(a,b,previous){
 const dx=b.x-a.x,dy=b.y-a.y
 return dx||dy?(Math.round(Math.atan2(dx,-dy)*4/Math.PI)+8)%8:previous
}
export function route(a,b){
 const p={x:a.x,y:a.y},steps=[]
 for(const k of ['x','y'])while(p[k]!==b[k]){
  p[k]+=Math.sign(b[k]-p[k]);steps.push({...p})
 }
 return steps
}
