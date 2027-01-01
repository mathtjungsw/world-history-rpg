import { at } from './battles/army.js';
import { fields } from './battles/masayuki.js';
import { stories } from './stories/masayuki.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('string','문간의 키금'),
  story('runner','말 한 필의 값'),
  battle('mima',1),
  story('snow','하얀 입김 사이'),
  battle('mikata',2),
  story('sleeves','형의 소매'),
  battle('naga',3),
  story('seal','남은 자의 도장'),
  story('numata','열쇠가 돌기 전에'),
  story('switches','답장을 기다리는 동안'),
  battle('nezu',4),
  story('dig','우리 집 마룻대'),
  story('hostage','키 재는 끈'),
  battle('ueda',5),
  story('name','안팎이 다른 자'),
  story('river','강을 긋는 사람'),
  story('north','내 아들이 먼저라면'),
  battle('matsu',6),
  battle('hill',7),
  story('mud','돌아오는 데 걸린 시간'),
  battle('oshi',8),
  battle('hachi',9),
  story('home','주인 없는 집'),
  battle('wood',10),
  story('timber','나무를 보내라는 편지'),
  story('part','밥그릇은 셋'),
  story('clock','전령이 오기까지'),
  battle('last',11),
  story('open','성문을 여는 명령'),
  story('post','긴 편지의 쓸모'),
  story('thread','한 뼘 아래'),
];
