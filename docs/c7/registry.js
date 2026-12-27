import {TYPES} from '../../src/battle/rules.js'
import {corps} from '../../src/battle/corps.js'

export const groups=['보병','원거리','기마','지원','공성','수상']
const ground={
 shield:[0,'대형 방패'],mountain:[0,'산악 도끼'],infantry:[0,'장검'],spear:[0,'장창'],
 archer:[1,'활'],musket:[1,'화승총'],cavalry:[2,'기창'],horsearcher:[2,'기마궁'],
 strategist:[3,'지휘 부채'],healer:[3,'약낭과 지팡이'],elephant:[4,'상아와 전투대'],
 chariot:[4,'전차와 활'],cannon:[4,'야전포']
}
// Hull style, deck tiers, masts or oar banks, distinguishing equipment.
export const vessels={
 panok:['tower',2,1,'이층 누각'],turtle:['shell',1,0,'덮개와 용머리'],
 seki:['tower',1,1,'낮은 난간'],atake:['tower',3,1,'높은 성루'],
 trireme:['galley',1,3,'세 줄 노와 충각'],quinquereme:['galley',2,5,'다층 노와 투석기'],
 nuseon:['tower',3,2,'다층 누각과 군기'],kwaeseon:['galley',1,1,'좁은 선체와 돛'],
 tekko:['iron',2,1,'철판 외벽'],frigate:['sail',1,3,'범장과 함포'],
 liner:['sail',3,3,'다층 포문'],gunboat:['boat',1,1,'선수 포'],
 strategist:['tower',1,1,'지휘선과 부채'],healer:['tower',1,1,'치료선과 약초']
}
const branchGear={
 light:'경장 마구',heavy:'철제 마갑',bow:'긴 활',cross:'석궁',javelin:'투창 다발',siege:'투석기',
 tiger:'호랑이 문양',white:'흰 깃과 창',gaema:'청동 장식 마갑',flower:'깃과 기병도',
 rocket:'신기전 발사대',keshig:'붉은 기마궁',legion:'장방패와 단검',phalanx:'밀집 장창',
 immortal:'금빛 방패',samurai:'뿔 투구와 검',english:'큰 장궁',guard:'깃 달린 군모',
 janissary:'흰 군모와 총',tusk:'황금 전투대'
}
function entry(type,id,afloat=false){
 const branch=corps[id]
 const [group,gear]=afloat?[5,vessels[type][3]]:ground[type]
 return {type,id,afloat,group,branch:branch?.id,name:(branch?.name??TYPES[type].name)+(afloat&&ground[type]?' 승선':''),
  gear:branch?branchGear[id]:gear}
}
export const roster=[
 ...Object.keys(ground).map(k=>entry(k,k)),
 ...Object.keys(vessels).map(k=>entry(k,'sea-'+k,true)),
 ...Object.values(corps).map(b=>entry(b.type,b.id))
]
const lookup=new Map(roster.map(item=>[item.id,item]))
export function artFor(unit){
 if(unit.afloat)return lookup.get('sea-'+unit.type)??lookup.get('sea-panok')
 const branch=lookup.get(unit.corps)
 return branch?.type===unit.type?branch:lookup.get(unit.type)??lookup.get('sea-'+unit.type)??lookup.get('infantry')
}
