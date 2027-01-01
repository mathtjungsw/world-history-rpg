import { promoted } from '../../docs/c10/art.js'
import { kits } from '../../docs/c9/kits.js'
import { artFor } from '../../docs/c7/registry.js'
import { drawUnit } from '../../docs/c7/art.js'
import { tint } from '../../docs/c8/art.js'
import { vehicle } from '../../docs/c7/vehicles.js'
import { styles, stance, keyAt, cue } from '../../docs/c11/cues.js'
import { EFFECTS } from './effects.js'

import { equipment } from './equipment.js'
import { clothing, periodFrame } from './period.js'

const scenes = new WeakMap()
export function actionFrame(unit,view,place) {
  const fall=view.falls?.get(unit.id), hurt=view.flashes.get(unit.id)
  const frame=t=>Math.min(7,Math.max(0,Math.floor(t*8)))
  if(fall!=null)return [5,frame(fall)]
  if(hurt)return [4,frame(1-hurt)]
  if(view.victory!=null && unit.side===view.winner)return [6,frame(view.victory)]
  if(place.stride!=null)return [1,frame(place.stride%1)]
  if(place.kind){
    const hit=place.impact
    return [2,place.t<hit?Math.floor(4*place.t/hit):4+Math.min(3,Math.floor(4*(place.t-hit)/(1-hit)))]
  }
  return [0,0]
}

// A battle owns at most 96 RGBA frames (6 MiB), including both headings.
export function fieldFrame(battle,unit,view,place,facing,animate,effect) {
  const d=facing<0?6:2, h=kits.get(unit.officer), r=artFor(unit)
  const level=unit.level||1
  const skill=animate && effect && h && Object.hasOwn(styles,effect.kind)
    ? {effect:effect.kind,impact:EFFECTS[effect.kind].impact}:null
  const key=skill?keyAt(skill,effect.t):0
  const [a,i]=animate?actionFrame(unit,view,place):[0,0]
  const ally=unit.side===battle.sides[0]
  const kit=equipment(view.campaign,view.chapter,unit,ally)
  const period=(!h || r.afloat) && (kit || (!r.afloat && r.type!=='cannon' && r.id!=='rocket')) && view.campaign
  const id=[period,kit?.weapon,kit?.hull,kit?.nation,unit.side,!!unit.general,ally,r.id,h?.id,level,d,a,i,skill?.effect,key].join('/')
  let cache=scenes.get(battle)
  if(!cache)scenes.set(battle,cache=new Map())
  if(!cache.has(id)){
    const pose=skill?stance(h,skill,key):{action:a,frame:i}
    const {motion,action,frame}=pose
    let origin
    if(motion)motion.origin=(ctx,x,y)=>{
      const p=ctx.getTransform().transformPoint({x,y})
      origin=[p.x/128,p.y/128]
    }
    const uniform=period && clothing(period,unit.side,r,ally,unit.general,kit)
    const pic=r.afloat && motion && !uniform ? vehicle(r,d,action,frame,motion)
      : h && !r.afloat ? promoted({officer:h.id,level,motion,side:unit.side},d,action,frame)
      : uniform ? periodFrame(r,uniform,d,action,frame)
      : drawUnit(unit,d,action,frame)
    if(!h && !r.afloat && !uniform)tint(pic,ally?'275697':'aa3931','88929f',0)
    if(cache.size>=96)cache.delete(cache.keys().next().value)
    cache.set(id,{pic,origin})
  }
  const result=cache.get(id)
  return skill?{...result,fx:cue(skill,effect.t).fx}:result
}
