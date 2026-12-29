import { fieldStrength } from './field-strength.js';
import { relief } from './relief.js';

// 전장 버전을 올린 뒤에만 고정 장수와 선택 후보를 함께 바꾼다. 예전 저장의 부대와 성장치는 그대로 남긴다.
function formation(book,step,original){
  const ids=new Map(relief.filter(r=>r.book===book && (r.only ? !r.only.includes(step):r.except.includes(step))).map(r=>[r.model,r.id]));
  if(!ids.size)return original;
  // 투항 전 적으로 등장하는 장수는 대역으로 교체하면 사건 대상과 대사까지 끊어진다.
  for(const u of original.units)if(u.side!==original.sides[0])ids.delete(u.officer);
  const replace=u=>ids.has(u.officer)?{...u,officer:ids.get(u.officer)}:u;
  const speaker=line=>ids.has(line.by)?{...line,by:ids.get(line.by)}:line;
  return {...original,units:original.units.map(replace),
    muster:{...original.muster,choose:original.muster.choose.map(replace)},
    turns:original.turns.map(t=>t.talk?.some(line=>ids.has(line.by))?{...t,talk:t.talk.map(speaker)}:t)};
}

export function reviseFormation(key,previous,officers,settings,moments){
  const [book,step]=key.split('/');
  const data=formation(book,step,previous);
  const next=settings[key]?fieldStrength(data,officers,settings[key]):data;
  const battle={...next,fieldVersion:(previous.fieldVersion??0)+1};
  const moment=moments[key];
  if(moment){
    const {title,source,text,detail,effect}=moment;
    if(data.turns.some(t=>t.turn===2))throw Error('2턴 사건 중복 '+key);
    const change={turn:2,title,source,detail,effects:[effect],talk:[{by:null,text,from:['해설',source[0]]}]};
    battle.turns=[...data.turns,change].sort((a,b)=>a.turn-b.turn);
  }
  Object.defineProperty(battle,'priorField',{value:previous});
  if(previous.priorRoute)Object.defineProperty(battle,'priorRoute',{value:previous.priorRoute});
  return battle;
}
