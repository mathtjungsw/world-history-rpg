import { at } from './battles/army.js';
import { fields } from './battles/bayard.js';
import { stories } from './stories/bayard.js';

const story = (id,name) => ({id,name,lines:stories[id]});
function battle(id,level) {
  const data=at(fields[id],level,level+1);
  return {id,name:data.title,battle:data};
}

// 장수의 첫 합류 레벨은 저장된 성장보다 우선하지 않는다.
export const steps = [
  story('pennon','잘라 낸 꼬리'),
  battle('fornovo',1),
  story('silk','두 필의 값'),
  story('duke','성문을 닫는 쪽'),
  battle('binasco',2),
  story('ransom','나가는 문'),
  story('south','선 하나에 두 임금'),
  battle('canosa',3),
  battle('minervino',4),
  story('host','잠기지 않는 방문'),
  story('trani','나팔수에게 내린 명령'),
  story('winter','강 너머의 밀가루'),
  battle('mola',5),
  story('tale','다리 위의 몇 사람'),
  story('ascent','정찰병의 숨'),
  battle('genoa',6),
  story('roll','보병의 이름'),
  battle('agnadello',7),
  story('hay','마차가 비어 돌아왔다'),
  battle('padua',8),
  battle('treviso',9),
  battle('bassano',10),
  story('breach','무너진 벽의 값'),
  battle('bonifacio',11),
  story('spy','잘못 전할 말'),
  battle('isola',12),
  story('snow','바퀴 자국이 끊긴 길'),
  battle('felice',13),
  battle('bastia',14),
  story('fever','검은 웃옷'),
  battle('valeggio',15),
  battle('brescia',16),
  story('house','문지방 안쪽'),
  battle('canal',17),
  battle('ravenna',18),
  story('list','남은 기병의 수'),
  battle('pavia',19),
  story('shoes','한 짝씩 따로'),
  battle('tiebas',20),
  battle('pamplona',21),
  battle('spurs',22),
  story('parole','포로의 포로'),
  story('alps','골짜기로 간 기병'),
  battle('villa',23),
  battle('marignano',24),
  story('sword','누가 칼을 들었나'),
  story('town','성 밖으로 나가는 물'),
  story('message','적이 읽을 편지'),
  battle('mezieres',25),
  story('recall','다시 이탈리아로'),
  battle('robecq',26),
  story('rear','맨 뒤의 자리'),
  battle('sesia',27),
  story('last','세 번째 매듭'),
];
