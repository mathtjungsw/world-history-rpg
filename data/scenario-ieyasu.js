import { at } from './battles/army.js';
import * as battles from './battles/ieyasu.js';
import * as scenes from './stories/ieyasu.js';

const story = (id,name) => ({id,name,lines:scenes[id]});
const fight = (id,delta) => {
  const data = battles[id];
  return {id,name:data.title,battle:at(data,data.muster.level,delta)};
};

export const steps = [
  story('hostage','두 번 묶은 매듭'),
  fight('otaka',.5),
  story('morning','어제 돌아온 길'),
  fight('fortRaid',-1),
  story('home','첫 번째 귀향 · 낮아진 문지방'),
  fight('mikawa',.5),
  story('name','명부에 남은 이름'),
  fight('kakegawa',1.5),
  story('allies','어제의 적'),
  fight('ane',2.25),
  story('pursuit','돌아선 기병'),
  fight('retreat',4),
  story('debt','두 번째 귀향 · 다시 읽은 이름'),
  fight('nagashino',5),
  story('hunger','성 밖에 선 사람'),
  fight('siege',6),
  story('flight','군대가 다니지 못하는 길'),
  fight('iga',6.25),
  story('rival','세 번째 귀향 · 이틀'),
  fight('nagakute',7.5),
  story('bow','밤의 손님, 낮의 손님'),
  story('fog','산 위의 깃발'),
  fight('sekigahara',2.75),
  story('succession','먼저 문이 열리는 방'),
  story('truce','차우스야마의 전령'),
  fight('winter',5),
  story('last','두 아버지의 두 아들'),
  fight('summer',5.25),
  story('books','마지막 짐'),
];
