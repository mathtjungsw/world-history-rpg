import { at } from './battles/army.js';
import { fields } from './battles/lythuongkiet.js';
import { stories } from './stories/lythuongkiet.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('knot','세 번째 매듭'),
  story('gate','문을 지키는 귀'),
  story('listen','나루의 두 장부'),
  story('wake','앞배의 등불'),
  battle('tuMao',1),
  story('captured','바다를 등진 왕'),
  story('border','세 고을의 값'),
  story('child','발이 닿지 않는 자리'),
  battle('south',5),
  story('map','물때를 그린 지도'),
  story('ban','팔리지 않은 소금'),
  story('fork','두 갈래 출병'),
  story('qin','흠주의 빈 초소'),
  battle('lian',9),
  story('join','봉한 편지'),
  battle('kunlun',13),
  battle('yong',17),
  story('empty','물을 길어 갈 사람'),
  story('return','배에 실린 이름'),
  story('bank','돌아선 뱃머리'),
  battle('nhu',21),
  story('shrine','사당 쪽에서 들린 소리'),
  battle('night',25),
  story('truce','돌아갈 배 한 척'),
  story('villages','코끼리 다섯 마리'),
  story('prov','마을에서 건너는 법'),
  story('call','낡은 도장'),
  battle('dien',29),
  story('breach','다시 펼친 세 고을'),
  battle('champa',33),
  story('thread','줄을 넘겨줄 때'),
];
