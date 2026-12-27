import {writeFileSync} from 'node:fs'
import {practice,SIGNATURE_LEVEL} from './practice.js'
import {kits} from '../c9/kits.js'
const skills=Object.fromEntries([...kits.keys()].map(id=>[id,practice(id)]))
for(const [id,s] of Object.entries(skills))if(!s.hits.length||!s.ms)throw Error(id)
writeFileSync(new URL('skills.js',import.meta.url),'export const unlock='+SIGNATURE_LEVEL+'\nexport const skills='+JSON.stringify(skills,null,1)+'\n')
import {styles} from './cues.js'
const groups=Object.entries(styles).map(([effect,[title]])=>{
 const members=Object.keys(skills).filter(id=>skills[id].effect===effect)
 return '## '+title+' ('+members.length+'명)\n\n'+members.map(id=>'- ['+kits.get(id).name+' · '+skills[id].name+'](./#'+id+')').join('\n')
})
writeFileSync(new URL('ROSTER.md',import.meta.url),'# C11 고유 기술 시연 명단\n\n'+groups.join('\n\n')+'\n')
