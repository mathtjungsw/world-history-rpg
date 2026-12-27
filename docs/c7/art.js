import {pose} from '../c6/motion.js'
import {soldier} from './soldier.js'
import {vehicle} from './vehicles.js'
import {artFor} from './registry.js'
export function drawUnit(unit,dir,action=0,frame=0){
 const r=artFor(unit)
 const mounted=['cavalry','horsearcher'].includes(r.type)
 const m=pose(action,frame,mounted?1:0)
 if(r.afloat||['elephant','cannon','chariot'].includes(r.type)||r.id==='rocket')
  return vehicle(r,dir,action,frame,m)
 return soldier(r,dir,action,frame,m)
}
export function sample(r,dir,action=0,frame=0){
 return drawUnit({type:r.type,corps:r.branch,afloat:r.afloat},dir,action,frame)
}
