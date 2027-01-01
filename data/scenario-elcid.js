import { at } from './battles/army.js';
import { fields } from './battles/elcid.js';
import { stories } from './stories/elcid.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 전투별 채택 기준과 같은 장소를 다른 시점에 다시 쓰는 이유는 docs/elcid.md에서 설명한다.
export const steps = [
  story('oath','검을 맡기는 손'),
  battle('graus',1),
  story('pole','누구의 깃발인가'),
  battle('llantada',2),
  battle('golpejera',3),
  battle('zamora',4),
  story('newking','어제의 적'),
  battle('cabra',5),
  battle('soria',6),
  story('exile','닫힌 집'),
  story('contract','사라고사의 품삯'),
  battle('escarp',7),
  battle('almenar',8),
  story('bowl','백작의 물그릇'),
  battle('morella',9),
  battle('olocau',10),
  story('recall','다시 왕의 식탁에'),
  battle('alpuente',11),
  story('missed','만나지 못한 군대'),
  battle('polop',12),
  battle('tevar',13),
  story('ransom','두 번째 몸값'),
  battle('liria',14),
  story('letter','왕비의 편지'),
  battle('alberite',15),
  battle('logrono',16),
  battle('alfaro',17),
  story('smoke','재를 덮은 장부'),
  story('revolt','재판관의 열쇠'),
  battle('yuballa',18),
  story('dye','염색공의 붉은 실'),
  battle('villanueva',19),
  battle('alcudia',20),
  story('truce','열린 시장'),
  battle('valencia',21),
  story('inside','안에서 거는 빗장'),
  battle('cuarte',22),
  story('sentence','재판관의 약속'),
  story('pact','해변에서 맺은 약속'),
  battle('bairen',23),
  battle('montornes',24),
  story('son','돌아오지 않은 아들'),
  battle('almenara',25),
  battle('murviedro',26),
  story('seal','마지막 서명'),
  story('keys','문을 나서는 사람들'),
];
