import {writeFileSync} from 'node:fs'
import {levels,promotion} from '../../src/battle/promotion.js'
import {kits} from '../c9/kits.js'
// Only ship the names of the paths used here, not the full officer database.
const routes={}
for(const [officer,{type,branch:corps}] of kits){
 const {names}=promotion({officer,type,corps,general:true,level:levels[0]})
 routes[corps??type]=names
}
writeFileSync(new URL('routes.js',import.meta.url),'export const levels='+JSON.stringify(levels)+'\nexport const routes='+JSON.stringify(routes,null,1)+'\n')
import {family,changes} from './model.js'
const groups=Object.keys(changes).map(kind=>{
 const members=[...kits.values()].filter(h=>family(h)===kind)
 const [second,third]=changes[kind]
 return '## '+second+' / '+third+' ('+members.length+'명)\n\n'+members.map(h=>h.name).join(' · ')
})
writeFileSync(new URL('ROSTER.md',import.meta.url),'# C10 승급 외형 적용 명단\n\n장수 '+kits.size+'명. 장식은 게임용 각색이다.\n\n'+groups.join('\n\n')+'\n')
