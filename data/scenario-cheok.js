import { at } from './battles/army.js';
import { fields } from './battles/cheok.js';
import { stories } from './stories/cheok.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('strap','구멍 하나'),
  battle('jeongju',1),
  story('ink','명부에 오른 이름'),
  story('wine','술이 식기 전에'),
  battle('stone',2),
  story('silk','서른 필'),
  story('brother','아버지께는 네가'),
  battle('gahan',3),
  story('hand','두 아버지'),
  battle('yeong',4),
  story('pipe','피리의 첫 음'),
  battle('road',5),
  story('rope','빌린 옷'),
  battle('gilju',6),
  story('rice','열 섬의 쌀'),
  battle('hamyeong',7),
  battle('saji',8),
  story('vacant','돌려준 성'),
  story('home','우봉에서 돌아서다'),
  story('names','동생과 아들'),
  battle('palace',9),
  story('ember','타다 남은 문'),
  story('letter','작은 종이 한 장'),
  battle('escort',10),
  story('island','두 달의 무게'),
  story('oldShield','구멍 둘'),
];
