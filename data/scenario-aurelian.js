import { at } from './battles/army.js';
import { fields } from './battles/aurelian.js';
import { stories } from './stories/aurelian.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('roll','대답 없는 이름'),
  story('horse','황제의 빈 안장'),
  battle('lake',1),
  story('south','남쪽으로 꺾인 길'),
  battle('dober',3),
  battle('naissus',4),
  story('signal','돌아오라는 나팔'),
  battle('wagons',6),
  battle('haemus',7),
  story('plague','돌아오지 않는 교대병'),
  battle('summer',9),
  story('purple','보랏빛을 꿰매는 실'),
  story('grain','배가 먼저 건넌다'),
  battle('pannonia',10),
  story('peace','적에게 먹일 빵'),
  battle('placentia',12),
  story('tally','한 사람이 두 번'),
  battle('fano',13),
  battle('pavia',15),
  story('mint','주화의 가장자리'),
  story('wall','담장 밖의 집'),
  battle('danube',17),
  story('east','두 얼굴이 찍힌 돈'),
  battle('tyana',18),
  story('dogs','개 짖는 골목'),
  story('mantle','갑옷을 벗지 않는 사람들'),
  battle('immae',20),
  story('double','오늘 붙잡힌 황제'),
  battle('daphne',21),
  story('clubs','한 번 통했던 꾀'),
  battle('emesa',23),
  story('water','마지막 우물'),
  battle('palmyra',24),
  story('boat','강을 건너던 여왕'),
  story('letters','편지 쓴 사람'),
  battle('carpi',26),
  story('races','경마장으로 달려온 말'),
  story('ashes','그때 개 짖던 골목'),
  story('rivals','라인강에서 온 돈'),
  battle('chalons',27),
  story('victory','세계를 되찾은 황제'),
  story('bank','강 건너의 다키아'),
  story('bread','태양 아래의 빵값'),
  story('names','지워진 밀랍'),
  story('last','다시 불러 보아라'),
];
