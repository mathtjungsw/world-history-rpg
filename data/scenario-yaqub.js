import { at } from './battles/army.js';
import * as fields from './battles/yaqub.js';
import { stories } from './stories/yaqub.js';

const tale = (id,name) => ({ id,name,lines:stories[id] });
// 합류 레벨은 처음 출전할 때만 적용한다. 패배 경험치와 이미 합류한 장수의 성장을 이어 간다.
function battle(id,level) {
  const data = at(fields[id],level,level+1);
  return { id,name:data.title,battle:data };
}

export const steps = [
  tale('hammer','구리장이의 망치'),
  tale('mules','노새 한 마리의 품삯'),
  tale('amir','망치 자루에 감은 천'),
  battle('bost',1),
  tale('tracks','돌아가는 발자국'),
  battle('zunbil',2),
  tale('share','나누지 못하는 몫'),
  battle('ammar',3),
  tale('scar','뺨을 가로지른 자국'),
  battle('heratGate',4),
  battle('pushang',5),
  tale('seal','천 조각과 네 지방'),
  battle('kerman',6),
  battle('shiraz',7),
  tale('captives','짐수레에 적힌 수'),
  battle('balkh',8),
  tale('turn','비어 있는 세금 자루'),
  battle('returnGate',9),
  battle('karukh',10),
  tale('ranks','우물가의 밧줄'),
  tale('nishapur','빗장이 풀리는 소리'),
  tale('verse','내가 알아들을 말로'),
  battle('tabaristan',11),
  battle('coast',12),
  tale('tax','지붕이 없는 집'),
  battle('lake',13),
  tale('offer','바그다드에서 온 종이'),
  battle('dayr',14),
  tale('names','부르지 못한 이름'),
  battle('tustar',15),
  tale('bread','빵과 양파와 칼'),
  tale('rim','물이 새는 쪽'),
];
