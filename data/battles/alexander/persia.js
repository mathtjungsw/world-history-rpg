import { foes, own, pick } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 가우가멜라에서 다리우스의 죽음 뒤까지의 전투. 아리아노스 『알렉산드로스 원정기』 3권과 플루타르코스 「알렉산드로스」를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다.

// 가우가멜라. 낫 전차를 막은 투창병, 벌어진 틈으로 파고든 쐐기, 파르메니온의 전갈은 아리아노스 3권 11~15장
const gaugamelaLevel = { own: 55, foe: 51.5 };
const byParmenion = guideBy('parmenion');
export const gaugamela = {
  title: '가우가멜라 전투',
  goal: '목표: 다리우스 3세 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '승리', verb: '다리우스를 몰아냄' },
  theme: 'sand',
  rows: [
    '...............',
    '.f...........f.',
    '...............',
    '...............',
    '...............',
    '...............',
    '...............',
    '...............',
    '..f............',
    '............f..',
    '...............',
    'mm...........mm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', gaugamelaLevel.own, ['alexander', 2, 4], ['parmenion', 1, 7]),
    ...foes('persia', gaugamelaLevel.foe, { cavalry: '페르시아 기병', horsearcher: '박트리아 궁기병', spear: '그리스 용병대', infantry: '왕의 근위대', elephant: '인도 코끼리', archer: '마르디아 궁병' }, [
      ['darius', 13, 5, 2, 'guard'], ['bessos', 11, 2, 2, 'hold'], ['mazaios', 11, 9, 2, 'hold'],
      ['cavalry', 10, 4, 0, null, '낫 전차'], ['cavalry', 10, 6, 0, null, '낫 전차'], ['cavalry', 10, 8, 0, null, '낫 전차'],
      ['horsearcher', 11, 1, 0, 'hold'], ['cavalry', 12, 10, 0, 'hold'], ['horsearcher', 12, 9, 0, 'hold'],
      ['spear', 12, 4, 2, 'hold'], ['infantry', 12, 5, 2, 'hold'], ['infantry', 12, 6, 2, 'hold'], ['elephant', 11, 5, 1, 'hold'], ['archer', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: gaugamelaLevel.own, spots: [[3, 5], [3, 7], [2, 8], [3, 3], [2, 6], [2, 2]], choose: pick('koinos kleitos nikanor philotas hephaistion philippos krateros balakros') },
  win: [{ type: 'defeat', unit: 'darius' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'weaken', units: ['cavalry-1', 'cavalry-2', 'cavalry-3'], rate: 0.6 }],
      talk: [
        record('아리아노스 3권', null, '다리우스는 전차가 달리기 좋도록 들판을 고르게 다듬어 두었다. 바퀴와 멍에에 낫을 단 전차가 이백 대였다.'),
        byParmenion('낫 전차가 먼저 옵니다. 투창병으로 말을 노리고, 창병이 줄을 열어 흘려보내십시오. 왼쪽은 제가 버티겠습니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', units: ['cavalry-1', 'cavalry-2', 'cavalry-3'], rate: 0.8 }, { type: 'order', units: ['bessos', 'mazaios', 'cavalry-4', 'horsearcher-1', 'horsearcher-2'], ai: 'advance' }],
      talk: [
        record('아리아노스 3권', null, '아그리아네스와 발라크로스의 투창병이 전차에 창을 던지고 고삐를 움켜쥐어 마부를 끌어내렸다. 대열을 뚫고 지나간 전차는 뒤쪽에서 말 돌보는 이들이 붙잡았다.'),
        byParmenion('전차가 힘을 잃었습니다. 그러나 양쪽 날개의 기병이 우리를 에워싸려 합니다!'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'weaken', units: ['darius', 'infantry-1', 'infantry-2', 'spear-1'], rate: 0.95 }, { type: 'order', units: ['spear-1', 'infantry-1', 'infantry-2', 'elephant-1', 'archer-1'], ai: 'advance' }],
      talk: [
        record('아리아노스 3권', null, '적의 기병이 날개로 빠지며 앞줄에 틈이 생겼다. 왕은 쐐기 모양으로 그 틈을 뚫고, 함성을 지르며 다리우스에게 곧장 달려갔다.'),
        byParmenion('마자이오스에게 밀리고 있습니다. 폐하, 어서 다리우스를 꺾어 주십시오!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 욱시오이. 지나가려면 돈을 내라고 한 산사람들, 밤에 딴 길로 친 것, 봉우리를 먼저 차지한 크라테로스는 아리아노스 3권 17장
const uxioiLevel = { own: 56, foe: 59 };
const byKrateros = guideBy('krateros');
export const uxioi = {
  title: '욱시오이의 고개',
  goal: '목표: 욱시오이 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { persia: '욱시오이' },
  rows: [
    'mmmf...mmmmm',
    'mmf....fmmmm',
    'mm..f...mmcm',
    'm.........cm',
    'mf....f..ccm',
    'mm........mm',
    'mmf...f..fmm',
    'mm........mm',
    'mf.....fmmmm',
    'mm...mmmmmmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', uxioiLevel.own, ['alexander', 3, 8], ['krateros', 5, 0]),
    ...foes('persia', uxioiLevel.foe, { infantry: '욱시오이 보병', archer: '욱시오이 궁병' }, [
      ['uxianChief', 9, 4, 2, 'guard'],
      ['infantry', 5, 4], ['archer', 6, 3], ['infantry', 7, 6], ['archer', 7, 7, 0, 'hold'], ['infantry', 10, 3, 0, 'hold'], ['infantry', 8, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: uxioiLevel.own, spots: [[4, 8], [3, 7]], choose: pick('nikanor balakros ptolemaios philippos') },
  win: [{ type: 'defeat', unit: 'uxianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'persia' }],
      talk: [
        record('아리아노스 3권', null, '산에 사는 욱시오이는 페르시아 왕에게도 통행세를 받던 사람들이었다. 알렉산드로스에게도 돈을 내지 않으면 지나갈 수 없다고 전해 왔다.'),
        byKrateros('저는 적이 달아날 봉우리를 먼저 차지했습니다. 저들은 우리가 이렇게 빨리 올 줄 몰랐습니다. 이번 차례에는 움직이지 못합니다!'),
      ],
    },
    { turn: 3, effects: [{ type: 'order', units: ['infantry-3', 'infantry-4', 'archer-2'], ai: 'advance' }], talk: [adapted('uxianChief', '위쪽 봉우리에도 적이 있다! 길을 뚫어라!')] },
  ],
  focus: 'alexander',
};

// 페르시아 관문. 산길로 돌아 새벽에 덮친 것, 나팔 신호와 크라테로스, 뒤에 남겨 둔 프톨레마이오스는 아리아노스 3권 18장
const gatesLevel = { own: 61, foe: 64.75 };
export const gates = {
  title: '페르시아 관문 전투',
  goal: '목표: 아리오바르자네스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'mmmm...f..mmmmm',
    'mmm........mmmm',
    'mmf...f.....fmm',
    'mmmm.........mm',
    'mmmmmccccc..mmm',
    'mmmm.ccccc...mm',
    'mmm..mcccm.f.mm',
    'mmf...c.cm..mmm',
    'mm.........mmmm',
    'mmf....f..mmmmm',
    'mmmm.....mmmmmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', gatesLevel.own, ['alexander', 5, 0], ['krateros', 6, 10]),
    ...foes('persia', gatesLevel.foe, { infantry: '페르시아 보병', archer: '페르시아 궁병', cavalry: '페르시아 기병', spear: '페르시아 창병' }, [
      ['ariobarzanes', 7, 5, 2, 'hold'],
      ['infantry', 6, 2], ['infantry', 8, 2], ['archer', 7, 4, 0, 'hold'], ['archer', 6, 5, 0, 'hold'], ['archer', 8, 5, 0, 'hold'],
      ['spear', 6, 7, 0, 'hold'], ['spear', 8, 7, 0, 'hold'], ['infantry', 5, 8], ['infantry', 9, 8], ['cavalry', 11, 4], ['infantry', 9, 4, 0, 'hold'], ['archer', 11, 5],
    ]),
  ],
  muster: { size: [7, 8], level: gatesLevel.own, spots: [[4, 1], [6, 1], [7, 1], [5, 1], [5, 9], [4, 0]], choose: pick('perdikkas balakros eumenes nikanor ptolemaios meleagros koinos philippos') },
  win: [{ type: 'defeat', unit: 'ariobarzanes' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 3권', null, '첫 공격은 바위와 화살에 막혀 실패했다. 왕은 크라테로스를 진영에 남겨 두고, 포로가 알려 준 험한 산길을 밤새 달려 적의 등 뒤로 돌아갔다.'),
        byKrateros('나팔 소리를 들었습니다! 저는 아래쪽 성벽을 두드리겠습니다. 폐하께서는 위에서 내려오십시오.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'confuse', side: 'persia' }],
      talk: [record('아리아노스 3권', null, '앞뒤에서 한꺼번에 몰리자, 적은 제대로 맞붙지도 못하고 이리저리 달아났다.'), byKrateros('적이 어느 쪽을 막아야 할지 모릅니다. 이번 차례에는 움직이지 못합니다!')],
    },
    { turn: 5, effects: [{ type: 'order', units: ['ariobarzanes', 'archer-1', 'archer-2', 'archer-3', 'infantry-5', 'spear-1', 'spear-2'], ai: 'advance' }], talk: [adapted('ariobarzanes', '이 문이 열리면 페르세폴리스까지 막을 곳이 없다. 나와 함께 뚫고 나가자!')] },
  ],
  focus: 'alexander',
};

// 다리우스 추격. 밤새 사백 스타디온을 달려 새벽에 따라잡은 것, 흩어져 걷던 적은 아리아노스 3권 21장
const chaseLevel = { own: 64, foe: 65 };
export const chase = {
  title: '다리우스 추격',
  goal: '목표: 수레를 지키는 바르사엔테스와 사티바르자네스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 7턴 안에 승리',
  victory: { title: '따라잡았다', verb: '따라잡음' },
  sideNames: { persia: '베소스' },
  theme: 'sand',
  rows: [
    'mmm.....f....mm',
    'mm.............',
    '....f......f...',
    '...............',
    '........f......',
    '..f............',
    '............f..',
    'm.....f........',
    'mmm.........mmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', chaseLevel.own, ['alexander', 1, 4], ['erigyios', 1, 3]),
    ...foes('persia', chaseLevel.foe, { cavalry: '박트리아 기병', horsearcher: '박트리아 궁기병', infantry: '페르시아 보병', archer: '페르시아 궁병' }, [
      ['barsaentes', 12, 3, 2, 'hold'], ['satibarzanes', 12, 5, 2, 'hold'],
      ['infantry', 6, 3], ['cavalry', 7, 5], ['horsearcher', 9, 2], ['infantry', 8, 6], ['archer', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: chaseLevel.own, spots: [[2, 4], [2, 3]], choose: pick('kleitos hephaistion philotas nikanor') },
  win: [{ type: 'defeatAll', units: ['barsaentes', 'satibarzanes'] }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'persia' }],
      talk: [
        record('아리아노스 3권', null, '물도 없는 길을 밤새 달려 새벽에 따라잡았다. 적은 무기도 제대로 들지 않은 채 줄도 없이 걸어가고 있었다.'),
        guideBy('erigyios')('저 앞의 덮개 씌운 수레에 다리우스가 묶여 있답니다. 적을 다 쓰러뜨릴 것 없이 수레를 지키는 두 장수에게 곧장 달리십시오!'),
      ],
    },
    { turn: 3, effects: [{ type: 'order', units: ['barsaentes', 'satibarzanes', 'archer-1'], ai: 'advance' }], talk: [adapted('satibarzanes', '알렉산드로스다! 왕을 말에 태워라. 듣지 않으면…….')] },
  ],
  focus: 'alexander',
};

// 아르타코아나. 이틀 동안 육백 스타디온을 달려 온 것, 놀라 흩어진 아레이오이는 아리아노스 3권 25장. 맞붙어 싸운 모습은 각색이다.
const artakoanaLevel = { own: 68, foe: 68.75 };
export const artakoana = {
  title: '아르타코아나 급습',
  goal: '목표: 사티바르자네스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { persia: '아레이아' },
  theme: 'sand',
  rows: [
    'mm....f...mmm',
    'm.........ccc',
    '...f......ccc',
    '......f..cccc',
    '.........cccc',
    '..f......cccc',
    '......f...ccc',
    'm.........ccc',
    'mmf.....fmmmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', artakoanaLevel.own, ['alexander', 1, 4], ['erigyios', 1, 3]),
    ...foes('persia', artakoanaLevel.foe, { cavalry: '아레이아 기병', infantry: '아레이아 보병', archer: '아레이아 궁병', horsearcher: '아레이아 궁기병' }, [
      ['satibarzanes', 10, 4, 2, 'hold'],
      ['cavalry', 7, 3], ['cavalry', 7, 6], ['infantry', 9, 5, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['horsearcher', 8, 2], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: artakoanaLevel.own, spots: [[2, 4], [1, 5]], choose: pick('koinos hephaistion balakros philippos') },
  win: [{ type: 'defeat', unit: 'satibarzanes' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'persia' }],
      talk: [
        record('아리아노스 3권', null, '사티바르자네스는 항복한 척하더니, 함께 보낸 마케도니아 기병 마흔 명을 죽이고 등을 돌렸다. 왕은 이틀 만에 육백 스타디온을 달려왔다.'),
        guideBy('erigyios')('이렇게 빨리 오실 줄은 꿈에도 몰랐겠지요. 이번 차례에 적은 움직이지 못합니다!'),
      ],
    },
    { turn: 3, effects: [{ type: 'order', units: ['satibarzanes', 'archer-1', 'infantry-1', 'infantry-2'], ai: 'advance' }], talk: [adapted('satibarzanes', '베소스 폐하의 군대가 올 때까지만 버텨라!')] },
  ],
  focus: 'alexander',
};
