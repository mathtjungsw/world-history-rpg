import { at } from './battles/army.js';
import { fields } from './battles/xenophon.js';
import { stories } from './stories/xenophon.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('wax','지우지 않은 쪽'),
  story('pay','누가 값을 치르는가'),
  battle('cunaxa',1),
  story('empty','주인 없는 솥'),
  story('oath','다섯 사람이 간 자리'),
  story('dream','지붕에 떨어진 불'),
  story('square','네모 안의 사람들'),
  battle('chase',2),
  story('lead','주머니의 납'),
  battle('ravine',3),
  battle('arrows',4),
  story('fold','좁아졌다 넓어졌다'),
  battle('hills',5),
  battle('race',6),
  story('north','불빛을 등지고'),
  battle('dusk',7),
  battle('rain',8),
  story('guide','한 사람이 아는 길'),
  battle('feint',9),
  battle('ridges',10),
  story('burial','돌려받을 사람'),
  battle('paths',11),
  story('ford','두 청년의 목욕'),
  battle('centrites',12),
  story('embers','맨 먼저 벗은 옷'),
  battle('cold',13),
  story('beer','지붕에 난 구멍'),
  story('goats','염소가 오르는 곳'),
  battle('rocks',14),
  story('hunger','빵 한 덩이의 무게'),
  battle('theches',15),
  story('sea','그 소리가 들릴 때까지'),
  battle('colchis',16),
  story('honey','주저앉은 사람들'),
  story('ship','꿈에 본 노'),
  battle('drilai',17),
  story('allies','같은 말을 쓰는 두 편'),
  battle('towers',18),
  story('trial','매를 든 손'),
  story('fires','꺼진 모닥불'),
  battle('calpe',19),
  battle('glen',20),
  story('gates','문을 열고도'),
  story('terms','빈 술잔을 내밀다'),
  story('captives','마을을 에워싼 아침'),
  battle('thynoi',21),
  story('wage','누가 갚을 것인가'),
  story('horse','팔아 버린 말'),
  battle('tower',22),
  story('hand','넘겨준 군대'),
  story('turn','어느 쪽이 우리 편인가'),
  battle('coronea',23),
  story('home','우리 집의 경계석'),
  story('son','아테네의 기병'),
  story('last','끝에 남겨 둔 칸'),
];
