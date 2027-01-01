import { at } from './battles/army.js';
import { fields } from './battles/bayezidY.js';
import { stories } from './stories/bayezidY.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('bridle','신랑에게 딸려 온 도시'),
  battle('frenk',1),
  story('name','먼저 도착한 이름'),
  story('wings','등을 보이자'),
  battle('kosovo',2),
  story('silk','빈 안장 두 개'),
  story('vow','누구의 딸입니까'),
  story('cross','같은 깃발 두 개'),
  battle('treaty',3),
  story('river','물 위에 그은 선'),
  battle('kastamonu',4),
  story('letters','빈 줄을 남긴 서기'),
  battle('walls',5),
  story('bread','빵 한 덩이의 길'),
  battle('rovine',6),
  story('horn','물 건너에서 온 뿔피리'),
  battle('nicopolis',7),
  story('boy','줄 끝의 소년'),
  story('three','상처가 세 군데'),
  story('fires','불을 빌리러 온 사람'),
  battle('akcay',8),
  battle('konya',9),
  story('kin','매형의 이름'),
  battle('larende',10),
  story('boots','부르사로 가는 두 아이'),
  battle('samsun',11),
  story('east','아들에게 보낸 군대'),
  battle('malatya',12),
  story('two','성문 하나에 주인 둘'),
  story('thirst','말이 물 냄새를 맡았다'),
  battle('ankara',13),
  story('rope','고삐의 다른 쪽'),
  story('slow','벼락이 쉬는 날'),
];
