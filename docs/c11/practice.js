import {officers} from '../../data/officers.js'
import {createUnit} from '../../src/battle/state.js'
import {signatures,previewSkill,SIGNATURE_LEVEL} from '../../src/battle/signature.js'
import {TYPES} from '../../src/battle/rules.js'
import {EFFECTS} from '../../src/render/effects.js'

// The same small formation is used for every preview. No saved game is involved.
export function practice(officer,level=50){
 const skill=signatures[officer],kind=skill.effect
 const sea=kind==='wings',ship=sea?'panok':null
 const caster=createUnit({officer,x:0,y:1,side:'han',level},officers,{},ship)
 const x=kind==='formation'?3:kind==='volley'||sea?TYPES[caster.type].range:1
 const spots=[[x,1],[x+1,1],[x,0],[x,2],[x-1,1]].filter(([u,v])=>u||v!==1)
 const targets=spots.map(([x,y],n)=>createUnit({id:'t'+n,officer:'soldierInfantry',side:'chu',level:50,x,y},officers,{},sea?'seki':null))
 const state={units:[caster,...targets],rows:Array(3).fill((sea?'s':'.').repeat(12))}
 const hits=previewSkill(state,caster,targets[0]).map(({x:u,y,damage,bind})=>[u-x,y-1,bind?null:damage])
 return {...skill,...EFFECTS[kind],ship:sea?caster.type:null,hits}
}
export {SIGNATURE_LEVEL}
