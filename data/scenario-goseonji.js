import { at } from './battles/army.js';
import { fields } from './battles/goseonji.js';
import { stories } from './stories/goseonji.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('bow','아버지의 활'),
  story('gate','문 앞의 두 번째 아침'),
  battle('daxi',1),
  story('well','우물 하나의 값'),
  story('silk','세 번 막힌 길'),
  story('divide','세 갈래의 약속'),
  battle('lianyun',4),
  story('invalid','남겨 두는 삼천'),
  story('slope','고개 아래서 온 사람들'),
  story('rope','먼저 끊어진 다리'),
  story('cave','돌문 앞의 신발'),
  story('post','한 사람을 건너뛴 편지'),
  story('seat','윗자리'),
  story('grain','밀가루에 찍힌 발자국'),
  battle('qieshi',7),
  story('seal','봉인 두 개'),
  battle('shash',10),
  story('jade','장부 밖의 사람들'),
  battle('turgesh',13),
  story('captives','궁문을 지난 포로들'),
  story('prince','지도에 없는 길'),
  battle('talas',16),
  story('staff','몽둥이가 지나간 자리'),
  story('call','흩어진 불빛'),
  story('thanks','공을 적는 칸'),
  story('levy','다시 만난 감군'),
  story('west','빈 관문'),
  battle('shan',19),
  battle('tong',22),
  story('charge','감군의 장계'),
  story('last','세 번 돌아온 글'),
  story('echo','관문이 대답하다'),
];
