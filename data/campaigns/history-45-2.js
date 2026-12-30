import { reviseFormation } from './revise-formation.js';

// 장면의 기록과 부대에 적용되는 게임 수치를 따로 표시한다.
const settings={
  'theodoric/pineta':[88,3],
  'clovis/angouleme':[84],
  'yusuf/fez2':[84],
  'yusuf/wattat':[92],
  'yusuf/demna':[117],
  'yusuf/ghiyata':[84],
  'yusuf/nakur':[88,3],
  'yusuf/tlemcen':[108],
  'abdrahman/carmona':[92],
  'abdrahman/zaragoza2':[94],
  'abdrahman/cazlona':[108],
  'suppiluliuma/anisa':[164,9],
  'suppiluliuma/huwana':[164,3],
  'suppiluliuma/sapparanda':[160,6],
  'suppiluliuma/nahhuriya':[234,3],
  'suppiluliuma/tuwanuwa':[196],
  'suppiluliuma/tiwatassa':[152],
  'suppiluliuma/isuwa':[113,3],
  'suppiluliuma/kutmar':[205],
  'suppiluliuma/suta':[170],
  'suppiluliuma/arahti':[113,3],
  'suppiluliuma/kadesh':[139],
  'suppiluliuma/abina':[124],
  'suppiluliuma/almina':[117],
  'suppiluliuma/carchemish':[117],
};
const moments={
  'theodoric/pineta':{
    title:'불 꺼진 참호',source:['『발레시우스 무명씨』 후편 54절 · 라벤나 야습','https://archive.org/stream/L331AmmianusMarcellinusRomanHistoryIII2731ExcerptaValesiana/L331-Ammianus%20Marcellinus%20Roman%20History%20III%3A27-31%20Excerpta%20Valesiana_djvu.txt'],
    text:'헤룰리 병사들이 참호로 뛰어들었다. 뒤따라온 궁수들이 활시위를 당긴다. 소나무 사이에서 들리는 발소리만으로는 누가 아군인지 가릴 수 없다.',
    detail:'어둠 속에서 화살을 거둔 적 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'clovis/dijon':{
    title:'엇갈린 두 깃발',source:['투르의 그레고리우스 『프랑크사』 2권 32장 · 디종','https://www.gutenberg.org/ebooks/74955'],
    text:'고데기셀의 깃발이 강가에서 방향을 튼다. 형의 군사들은 아우가 빈틈을 메워 주려는 줄 알고 한 걸음씩 자리를 내주었다. 그 틈으로 클로비스의 군대와 아우의 군대가 함께 밀고 들어온다.',
    detail:'옆을 내준 군도바트의 창병 두 부대는 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  },
  'yusuf/zallaqa':{
    title:'두 갈래로 갈린 기병',source:['이븐 아비 자르 『루드 알키르타스』 보미에 역 208~209쪽 · 잘라카','https://archive.org/stream/roudhelkartashis00ibnauoft/roudhelkartashis00ibnauoft_djvu.txt'],
    text:'알폰소의 군대가 둘로 갈라져 다우드와 무타미드의 대열을 각각 덮쳤다. 유수프가 보낸 시르의 구원군이 달려온다. 갈라졌던 기병들이 다시 모이려다 고삐를 급히 당긴다.',
    detail:'길이 엇갈린 적 기병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-2','cavalry-3']}
  },
  'abdrahman/musara':{
    title:'고삐를 건네는 사이',source:['『아흐바르 마즈무아』 라푸엔테 알칸타라 역 84~86쪽 · 무사라','https://archive.org/stream/bub_gb_w9YX-vouHY4C/bub_gb_w9YX-vouHY4C_djvu.txt'],
    text:'우마이야 가신들이 말에서 내려 왕자의 둘레를 빙 둘러쌌다. 방패와 방패가 맞붙는다. 틈을 보고 달려들던 기수들이 말머리를 돌려 서로의 앞을 가로막는다.',
    detail:'왕자에게 다가서지 못한 적 기병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-1','cavalry-2']}
  },
  'suppiluliuma/tuwanuwa':{
    title:'말 여섯 조가 일으킨 먼지',source:['무르실리 2세 『수필룰리우마의 업적』 조각 15, 26~36행 · 귀터보크 역','https://archive.org/stream/sim_journal-of-cuneiform-studies_1956_10_3/sim_journal-of-cuneiform-studies_1956_10_3_djvu.txt'],
    text:'왕자를 뒤따르는 말 여섯 조가 내리막을 달린다. 바퀴 자국 위로 먼지가 피어오른다. 길가에서 가축을 몰던 병사들이 손으로 눈부신 햇살을 가리고 먼지 너머를 살핀다.',
    detail:'뒤따르는 전차 수를 헤아리지 못한 적 창병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['spear-1','spear-2']}
  }
};
const books=new Set(['theodoric','clovis','yusuf','abdrahman','suppiluliuma']);
const archives=new Set(['yusuf/ghomara','abdrahman/pyrenees','suppiluliuma/sapidduwa']);

export function history45SecondField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  const battle=reviseFormation(key,previous,officers,settings,moments);
  // 캉브레의 두 방벽 사이 다섯 칸은 열린다. 이전 전투의 통행은 그대로 둔다.
  if(key==='clovis/cambrai'){
    battle.siege={version:1,walls:[28,29,35,36,41,49],passages:[{name:'방벽 사이 큰길',cells:[[6,2]]}]};
  }
  return battle;
}
