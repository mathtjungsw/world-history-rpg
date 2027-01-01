import { at } from './battles/army.js';
import { fields } from './battles/hayreddinC5.js';
import { stories } from './stories/hayreddinC5.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 시기별 참전과 해전·상륙의 분리 기준은 docs/hayreddinC5.md에 남겼다.
export const steps = [
  story('oar','한 쌍의 노'),
  battle('naples',1),
  battle('board',2),
  story('share','다섯 몫'),
  battle('convoy',3),
  story('arm','형의 왼소매'),
  battle('jijel',4),
  battle('gulf',5),
  story('brother','빈 자리에 앉은 동생'),
  battle('strand',6),
  story('banner','술탄의 깃발'),
  battle('return',7),
  battle('crotone',8),
  story('tower','항구 가운데 박힌 가시'),
  battle('penon',9),
  story('mole','돌로 이은 항구'),
  story('passage','건너편에서 온 부탁'),
  story('call','육로로 온 제독'),
  battle('reggio',10),
  battle('pharos',11),
  battle('lucida',12),
  story('price','비어 있는 우리'),
  battle('tunis',13),
  story('goletta','물을 건너온 시난'),
  battle('wells',14),
  story('dust','물통을 버린 자리'),
  battle('mahon',15),
  story('reckon','사라진 사람의 몫'),
  battle('corfu',16),
  battle('paros',17),
  battle('skiathos',18),
  story('bench','노 젓는 자리'),
  battle('carrack',19),
  battle('preveza',20),
  story('signal','꺼진 등불'),
  battle('cattaro',21),
  battle('battery',22),
  battle('upper',23),
  battle('breach',24),
  story('offer','황제가 내민 자리'),
  battle('strait',25),
  story('powder','포도주 통과 화약통'),
  battle('nice',26),
  battle('citadel',27),
  story('winter','툴롱에서 보낸 겨울'),
  battle('lipari',28),
  story('book','제독이 부르는 이름'),
  story('wake','빈 배의 노'),
];
