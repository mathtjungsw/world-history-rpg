import { at } from './battles/army.js';
import { fields } from './battles/cordobaAD.js';
import { stories } from './stories/cordobaAD.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('strap','한 뼘 남는 가죽'),
  battle('albuera',1),
  story('doors','빈집에도 문은 있다'),
  battle('tajara',2),
  battle('loja',3),
  story('audience','무릎을 꿇는 까닭'),
  battle('illora',4),
  battle('montefrio',5),
  story('ward','성 위에 놓인 식탁'),
  battle('vega',6),
  story('keys','누구의 이름으로'),
  story('strait','두 왕의 바다'),
  battle('road',7),
  battle('seminara',8),
  story('winter','걸음부터 다시'),
  battle('morano',9),
  battle('laino',10),
  battle('atella',11),
  battle('ripa',12),
  story('title','빵 한 덩이의 무게'),
  battle('rocca',13),
  story('order','남겨 두고 갈 것'),
  battle('ostia',14),
  story('truce','다시 그 문 앞에서'),
  story('drill','창 사이의 세 걸음'),
  battle('ceph',15),
  story('partition','지도 위에 그은 선'),
  story('taranto','호수에 뜬 배'),
  story('barletta','성문에 매달린 고삐'),
  battle('ruvo',16),
  story('dust','말 뒤에 탄 군기수'),
  battle('cerignola',17),
  story('cloak','갑옷을 덮는 외투'),
  battle('nuovo',18),
  story('arrears','주인 없는 방'),
  battle('gaeta',19),
  battle('bridge',20),
  story('rain','마른 장작의 값'),
  battle('garigliano',21),
  story('viceroy','성문을 나갈 권리'),
  story('return','장부의 빈 줄'),
  story('call','부르지 않은 이름들'),
  story('last','엘 그란 카피탄'),
];
