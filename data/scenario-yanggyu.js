import { at } from './battles/army.js';
import * as fields from './battles/yanggyu.js';
import { stories } from './stories/yanggyu.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data = at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 『고려사절요』 권3의 날짜를 따른다. 이수에서 석령까지의 추격과 애전의 두 국면은 각각 한 전장이다.
export const steps = [
  story('wrapped','종이로 싼 화살'),
  story('reply','성문 밖으로 나가는 글'),
  battle('heunghwa',1),
  story('forged','강조의 이름'),
  story('gather','칠백 명이 떠난 밤'),
  battle('gwakju',2),
  story('moveOut','잠든 아이의 몫'),
  story('column','눈 위에 끌린 두 줄'),
  battle('murodae',3),
  story('crossing','내 이름은 내가 쓰리다'),
  battle('isu',4),
  story('horse','빈 안장을 데려가는 까닭'),
  battle('yeori',5),
  story('escort','평평한 쪽으로'),
  battle('aejeon',6),
  story('river','반쯤 건넌 뒤'),
  story('edict','곡식을 받을 사람'),
  story('silver','두루마리의 첫 줄'),
];
