import { at } from './battles/army.js';
import { fields } from './battles/ganning.js';
import { stories } from './stories/ganning.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('bell','방울이 가까워지면'),
  battle('ba',1),
  story('boat','배를 묶는 값'),
  battle('xiakou',2),
  story('offer','떠날 수 있는 벼슬'),
  story('counsel','어느 쪽에서 볼까'),
  story('boxes','빈 함 하나'),
  battle('wulin',3),
  story('upstream','천 명이 되려면'),
  battle('yiling',4),
  story('shield','칼 사이의 방패'),
  story('mallet','떨어지지 않는 어깨'),
  battle('wan',5),
  story('shallows','기침 한 번'),
  battle('hefei',6),
  story('march','자리를 비운 북수'),
  battle('ford',7),
  story('roll','부르지 못한 이름'),
  story('kitchen','돌려보낸 사람'),
  story('cup','잔을 앞에 둔 손'),
  battle('raid',8),
  story('echo','방울을 풀다'),
];
