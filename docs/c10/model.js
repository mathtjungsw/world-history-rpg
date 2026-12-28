import {levels,routes} from './routes.js'
import {kits} from '../c9/kits.js'
import {createCollection} from '../../src/collection.js'

export function rankOf({officer,level}){
 const h=kits.get(officer)
 if(!h||!Number.isInteger(level)||level<1)throw Error('장수 또는 레벨을 확인해 주세요.')
 const rank=levels.findLastIndex(v=>level>=v)
 return {rank,name:routes[h.branch??h.type][rank]}
}
// Run the actual collection serializer against a disposable, page-local store.
export function roundTrip({officer,level}){
 rankOf({officer,level})
 const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
 const open=()=>createCollection(storage,[officer])
 const mine=open()
 mine.add(officer)
 mine.grow({[officer]:{level,exp:0}})
 return {officer,...open().all()[officer]}
}

export function family(h){
 if(h.branch==='legion')return 'legion'
 if(['itzcoatl','cuauhtemoc','pachacuti','tupacInca','lautaro','ahmoseI','piye','samori','menelikII','tipu'].includes(h.id))return 'woven'
 if(['nelson','wellington','suvorov','washington','bolivar','gustav','ney','garibaldi','peterI','charlesXII','savoyE'].includes(h.id))return 'uniform'
 if(h.type==='strategist'||['cannon','chariot','elephant'].includes(h.type))return h.type
 return h.coat>=0?'mounted':'foot'
}
export const changes={
 mounted:['어깨 덧판과 은빛 마구','겹견갑과 술 달린 안장보'],
 foot:['은빛 어깨 덧판과 매듭','금빛 겹견갑과 망토 장식'],
 uniform:['은색 견장과 어깨끈','금색 수술 견장과 장식띠'],
 strategist:['소매 자수와 띠 장식','겹자수와 색실을 단 부채'],
 legion:['방패의 은빛 테와 어깨 덧판','방패 중앙의 금빛 문장과 겹견갑'],
 woven:['직물 어깨띠와 매듭','겹으로 짠 어깨띠와 색실 장식'],
 cannon:['포신 보강띠와 바퀴 축','장식 포신과 지휘기'],
 chariot:['전차 옆판과 바퀴 장식','문양을 넣은 옆판과 깃발'],
 elephant:['테두리를 두른 등덮개','겹술과 문양을 넣은 등덮개']
}
