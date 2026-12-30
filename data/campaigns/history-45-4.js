import { reviseFormation } from './revise-formation.js';

// 수치는 추천 편성의 연속 전투 결과를 토대로 미리 정한다.
const settings={
  'trinring/qinghai':[117],
  'trinring/lintao':[76],
  'trinring/suluohan':[108],
  'trinring/tsongkha':[126],
  'murongke/sanzang':[108],
  'murongke/pingguo':[118],
  'murongke/hutuo':[92],
  'murongke/lukou':[108],
  'murongke/zishui':[100,3],
  'murongke/guanggu':[108],
  'murongke/yewang':[96],
  'ghorid/uch':[117],
  'ghorid/sankuran':[128],
  'ghorid/ravi':[62,9],
  'ghorid/khusrau':[117],
  'ghorid/rudbar':[108],
  'ghorid/tabarhinda':[117],
  'ghorid/tarain':[106],
  'ghorid/tarainAgain':[114],
  'ghorid/quhistan':[97],
  'ghorid/karasu':[88,3],
  'ghorid/andkhud':[112,3],
  'ghorid/jhelum':[88,3],
  'sonniali/bisma':[92],
  'sonniali/tondi':[108],
  'sonniali/mali':[156],
  'sonniali/maliAgain':[221,3],
  'sonniali/fulani':[108],
  'sonniali/du':[84],
  'sonniali/djiniki':[84],
  'sonniali/dom':[84],
  'sonniali/gurma':[93],
  'sonniali/yanu':[223],
  'sonniali/ankand':[240],
  'svyatoslav/storm':[108],
  'svyatoslav/ikmor':[108],
};
// 출처는 사건의 단서다. 부대별 행동과 수치는 게임의 각색이다.
const moments={
  'trinring/qinghai':{
    title:'바람만 지나는 도랑',source:['『자치통감』 권202 · 의봉 3년 청해의 싸움','https://zh.wikisource.org/wiki/資治通鑑/卷202'],
    text:'도랑에서 흙을 퍼내던 병사가 고개를 든다. 말발굽 소리인 줄 알았는데 빈 깃대가 바람에 흔들리는 소리였다. 유심례의 선봉과 이경현의 본대 사이로 토번군이 파고든다.',
    detail:'구원을 기다리던 당의 선봉 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'murongke/liantai':{
    title:'숲 끝에 닿은 그림자',source:['『자치통감』 권99 · 고개의 건의와 염민군의 추격','https://zh.wikisource.org/wiki/資治通鑑/卷099'],
    text:'말 몇 필이 숲에서 등을 돌려 달아난다. 염민의 보병들이 그 뒤를 따라 들판으로 뛰어든다. 앞서던 병사가 멈춰 선다. 등 뒤에서 나뭇잎 밟는 소리가 끊겼다.',
    detail:'숲의 엄호에서 벗어난 적 보병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['infantry-1','infantry-2']}
  },
  'ghorid/tarainAgain':{
    title:'닿을 듯 멀어지는 활',source:['주즈자니 『나시르 연대기』 래버티 영역 1권 468쪽 · 타라인','https://archive.org/details/tabaqat-i-nasiri-volume-1/page/468/mode/2up'],
    text:'코끼리 위에서 내려다보니 왼쪽을 맴돌던 궁기병들이 물러난다. 고삐를 잡은 손이 풀리기도 전에 반대쪽에서 화살이 날아온다. 쫓고 돌아서기를 몇 차례, 코끼리의 숨소리가 거칠어진다.',
    detail:'네 갈래 궁기병을 쫓느라 지친 적 코끼리 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['elephant-1','elephant-2'],rate:0.9}
  },
  'sonniali/jenne':{
    title:'어제까지 밭이던 곳',source:['『타리크 알파타시』 5장 · 젠네 포위와 배','https://archive.org/details/FattashAll'],
    text:'젠네의 궁수가 성 위에서 강물을 살핀다. 아직 남아 있던 샛길에 물이 차오르고, 곡식 자루를 실어 나르던 자리까지 송가이의 배들이 미끄러져 들어온다.',
    detail:'뱃길을 지켜보던 적 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'svyatoslav/storm':{
    title:'우박이 삼킨 노 소리',source:['스킬리체스·케드레노스 『역사 개요』 2권 402~403쪽 · 도로스톨론의 밤','https://archive.org/details/GeorgiusCedrenusCompendiumHistoriarumTomusAlterGRLT'],
    text:'말이 물을 마시다 귀를 세웠다. 강 위에 하얀 점이 무수히 튄다. 우박이 잠깐 잦아든 사이, 부딪히는 노 소리가 바로 앞까지 다가와 있다.',
    detail:'강가에서 기습을 받은 동로마 기병과 궁병 한 부대씩이 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','cavalry-1']}
  }
};
const books=new Set(['trinring','murongke','ghorid','sonniali','svyatoslav']);
const archives=new Set(['trinring/wuhai','trinring/yanqi','trinring/yinshi','ghorid/gardez','ghorid/lahore','sonniali/bara','sonniali/djondjo','sonniali/kunta']);

export function history45FourthField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
