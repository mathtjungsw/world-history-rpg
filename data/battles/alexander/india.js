import { foes, own, pick } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 인도와 마지막 겨울의 전투. 아리아노스 『알렉산드로스 원정기』 4~7권과 플루타르코스 「알렉산드로스」를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다.
const byPtolemaios = guideBy('ptolemaios');

// 아스파시오이. 모닥불을 보고 세 갈래로 나눈 것, 언덕의 싸움, 족장과 맞선 프톨레마이오스는 4권 24~25장
const aspasioiLevel = { own: 80, foe: 81 };
export const aspasioi = {
  title: '아스파시오이 전투',
  goal: '목표: 아스파시오이 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { india: '아스파시오이' },
  rows: [
    'mm...f...mmmmm',
    'm..........fmm',
    '...f....f...fm',
    '.........m...m',
    '..........m..f',
    '...f....f.....',
    '..........m...',
    '.........m...f',
    'm..f.......fmm',
    'mmm....f..mmmm',
  ],
  sides: ['macedon', 'india'],
  units: [
    ...own('macedon', aspasioiLevel.own, ['alexander', 2, 5], ['ptolemaios', 4, 1]),
    ...foes('india', aspasioiLevel.foe, { infantry: '아스파시오이 보병', archer: '아스파시오이 궁병', cavalry: '아스파시오이 기병' }, [
      ['aspasianChief', 12, 4, 2, 'hold'],
      ['infantry', 8, 4], ['cavalry', 8, 6], ['infantry', 10, 2, 0, 'hold'], ['archer', 11, 2, 0, 'hold'], ['infantry', 10, 8, 0, 'hold'], ['archer', 11, 7, 0, 'hold'], ['archer', 11, 5, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: aspasioiLevel.own, spots: [[3, 7], [3, 4], [2, 4], [2, 6]], choose: pick('tauron koinos philippos lysimachos leonnatos seleukos perdikkas') },
  win: [{ type: 'defeat', unit: 'aspasianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 4권', null, '정찰 나갔던 프톨레마이오스가 돌아와, 적의 모닥불이 우리 진영보다 많다고 알렸다. 왕은 군대를 셋으로 나누었다.'),
        byPtolemaios('저는 위쪽 언덕을 맡겠습니다. 불빛이 많다고 모두 군사는 아닐 겁니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['infantry-2', 'infantry-3', 'infantry-4', 'archer-1', 'archer-2', 'archer-3'], ai: 'advance' }],
      talk: [
        record('아리아노스 4권', null, '우리 수가 적은 것을 보고 얕잡아 본 적은, 높은 자리를 버리고 들판으로 내려왔다.'),
        byPtolemaios('스스로 내려와 주는군요. 족장까지 가는 길이 열렸습니다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 마사가. 거짓으로 물러나 끌어낸 것, 공성 탑과 다리, 쇠뇌에 쓰러진 성주는 4권 26~27장. 성주가 밖으로 나와 싸우는 것은 각색이다.
const massagaLevel = { own: 83, foe: 86.75 };
export const massaga = {
  title: '마사가 공성전',
  goal: '목표: 마사가 성주 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { india: '아사케노이' },
  rows: [
    '.....mmmmmmmmm',
    '..f..mcccccccm',
    '.....mcccccccm',
    '......ccccccrr',
    '......cccccccr',
    '.....mccccccrr',
    '..f..mcccccccm',
    '......cccccccm',
    '.....mmccccmmm',
    'f......mmmm...',
  ],
  sides: ['macedon', 'india'],
  units: [
    ...own('macedon', massagaLevel.own, ['alexander', 2, 4], ['koinos', 3, 3]),
    ...foes('india', massagaLevel.foe, { infantry: '인도 용병대', archer: '아사케노이 궁병', elephant: '아사케노이 코끼리', cavalry: '아사케노이 기병' }, [
      ['massagaLord', 11, 4, 2, 'hold'],
      ['infantry', 6, 3], ['infantry', 6, 4], ['infantry', 6, 7], ['archer', 7, 3], ['archer', 6, 1, 0, 'guard'], ['elephant', 9, 4, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['cavalry', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: massagaLevel.own, spots: [[3, 4], [3, 6], [2, 3], [2, 5]], choose: pick('tauron seleukos perdikkas philippos leonnatos lysimachos eumenes') },
  win: [{ type: 'defeat', unit: 'massagaLord' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 4권', null, '왕이 일부러 물러나자 성안의 군사가 줄도 없이 뛰쳐나왔다. 마케도니아군은 신호에 맞추어 돌아서서 그들을 성벽까지 밀어붙였다.'),
        guideBy('koinos')('성안에는 멀리서 온 인도 용병이 칠천 명이나 있습니다. 무너진 성벽으로 들어가야 합니다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', side: 'india', rate: 0.9 }, { type: 'order', units: ['massagaLord', 'elephant-1', 'archer-3', 'cavalry-1'], ai: 'advance' }],
      talk: [
        record('아리아노스 4권', null, '나무 탑에서 화살과 돌이 쏟아졌다. 인도 사람들은 날마다 많은 이가 쓰러지고 다치면서도 물러서지 않았다.'),
        adapted('massagaLord', '성벽이 무너지면 우리 몸으로 막는다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 아오르노스. 뒷길로 올라 횃불을 올린 프톨레마이오스, 나흘 동안 쌓은 둑, 빈 바위에 먼저 오른 것은 4권 28~30장
const aornosLevel = { own: 89, foe: 91.75 };
export const aornos = {
  title: '아오르노스 바위',
  goal: '목표: 아오르노스 수장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { india: '아오르노스' },
  rows: [
    'mmmmm.fmmmmmm',
    'mmm.....mmmmm',
    'mmf...f..cccm',
    'mmmm..m..cccm',
    'mmmm.mmm.cccm',
    'mmf...mm.ccmm',
    'mm.........mm',
    'mmf...f..f.mm',
    'mmm......mmmm',
    'mmmm...mmmmmm',
  ],
  sides: ['macedon', 'india'],
  units: [
    ...own('macedon', aornosLevel.own, ['alexander', 5, 9], ['ptolemaios', 5, 0]),
    ...foes('india', aornosLevel.foe, { infantry: '산성의 보병', archer: '산성의 궁병' }, [
      ['aornosLord', 10, 3, 2, 'hold'],
      ['infantry', 4, 6], ['archer', 7, 6], ['infantry', 6, 2], ['infantry', 7, 7], ['archer', 9, 4, 0, 'hold'], ['infantry', 8, 3, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: aornosLevel.own, spots: [[4, 8], [6, 8], [5, 1], [5, 8]], choose: pick('seleukos koinos leonnatos eumenes tauron philippos lysimachos') },
  win: [{ type: 'defeat', unit: 'aornosLord' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 4권', null, '헤라클레스도 빼앗지 못했다는 바위였다. 프톨레마이오스가 길잡이를 따라 뒷길로 올라가 진을 치고, 횃불을 들어 신호를 보냈다.'),
        byPtolemaios('위쪽은 제가 지키고 있습니다. 아래에서 밀고 올라와 저와 만나십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', side: 'india', rate: 0.9 }, { type: 'order', units: ['aornosLord', 'archer-2', 'archer-3', 'infantry-4', 'infantry-5'], ai: 'advance' }],
      talk: [
        record('아리아노스 4권', null, '병사마다 말뚝을 백 개씩 깎아 골짜기를 메웠다. 나흘째에 둑이 바위에 닿자, 적은 믿기 어려운 용기에 놀랐다.'),
        byPtolemaios('둑이 이어졌습니다! 한꺼번에 올라갑시다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 히다스페스. 폭풍 치는 밤의 도하, 모래땅에 늘어선 코끼리, 뒤로 돌아간 코이노스는 5권 11~18장
const hydaspesLevel = { own: 92, foe: 92.5 };
export const hydaspes = {
  title: '히다스페스강 전투',
  goal: '목표: 포로스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { india: '포로스' },
  rows: [
    'rrrr...........',
    'rrrrr.......f..',
    '.rrrr..........',
    '..rrrr.........',
    'f..rrr.........',
    '...rrrr........',
    '....rrr........',
    '....rrr.....f..',
    '...rrrr........',
    'f..rrr.........',
    '...rrrr....f...',
  ],
  sides: ['macedon', 'india'],
  units: [
    ...own('macedon', hydaspesLevel.own, ['alexander', 7, 1], ['koinos', 6, 2]),
    ...foes('india', hydaspesLevel.foe, { elephant: '인도 코끼리', infantry: '인도 보병', archer: '인도 궁병', cavalry: '인도 기병' }, [
      ['porus', 12, 6, 2, 'hold'], ['porusSon', 10, 2, 1],
      ['cavalry', 10, 3, 0, null, '인도 전차'], ['cavalry', 11, 2],
      ['elephant', 10, 5, 0, 'hold'], ['elephant', 10, 7, 0, 'hold'], ['elephant', 10, 9, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['infantry', 11, 8, 0, 'hold'],
      ['archer', 12, 5, 0, 'hold'], ['archer', 12, 8, 0, 'hold'], ['cavalry', 13, 9, 0, 'hold'], ['infantry', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: hydaspesLevel.own, spots: [[7, 2], [6, 3], [7, 3], [6, 1], [6, 4], [7, 0]], choose: pick('seleukos perdikkas philippos hephaistion tauron krateros ptolemaios lysimachos') },
  win: [{ type: 'defeat', unit: 'porus' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('플루타르코스 알렉산드로스 60장', 'alexander', '아테네 사람들아, 너희에게 칭찬받으려고 내가 얼마나 큰 위험을 무릅쓰는지 믿을 수 있겠느냐?'),
        guideBy('koinos')('폭풍이 물소리를 가려 주었습니다. 먼저 온 포로스의 아들부터 치십시오. 코끼리는 말이 무서워하니 활로 상대해야 합니다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['porus', 'elephant-1', 'elephant-2', 'elephant-3', 'infantry-1', 'infantry-2', 'archer-1', 'archer-2', 'cavalry-3', 'infantry-3'], ai: 'advance' }],
      talk: [
        record('아리아노스 5권', null, '포로스는 진흙이 없고 모래로 단단한 들을 골라, 맨 앞에 코끼리를 일정한 간격으로 세웠다. 멀리서 보면 성벽과 탑 같았다.'),
        guideBy('koinos')('저는 적의 뒤로 돌아가겠습니다. 정면을 붙들어 주십시오!'),
      ],
    },
    {
      turn: 6,
      effects: [{ type: 'weaken', units: ['elephant-1', 'elephant-2', 'elephant-3'], rate: 0.8 }],
      talk: [
        record('아리아노스 5권', null, '몰이꾼을 잃고 상처 입은 코끼리들이 제 편과 적을 가리지 않고 짓밟았다. 이윽고 지친 짐승들은 우는 소리만 내며, 뒤로 물러나는 배처럼 뒷걸음질 쳤다.'),
        guideBy('koinos')('코끼리의 힘이 빠졌습니다. 크라테로스의 부대도 강을 건너고 있습니다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 상갈라. 언덕을 세 겹으로 두른 수레, 말에서 내려 보병을 이끈 왕, 호수로 달아나려는 밤은 5권 22~24장
const sangalaLevel = { own: 96, foe: 97.5 };
export const sangala = {
  title: '상갈라 전투',
  goal: '목표: 카타이오이 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { india: '카타이오이' },
  rows: [
    '......mmcccccm',
    '..f...mccccccm',
    '......mccccccm',
    '....ff..cccccm',
    '...f.....ccccm',
    '...f.....ccccm',
    '...f.....ccccm',
    '....ff..cccccm',
    '..f...mcccccmr',
    '......mccccmrr',
    'f.....mmmmmrrr',
  ],
  sides: ['macedon', 'india'],
  units: [
    ...own('macedon', sangalaLevel.own, ['alexander', 1, 5], ['ptolemaios', 2, 8]),
    ...foes('india', sangalaLevel.foe, { infantry: '카타이오이 보병', archer: '카타이오이 궁병', spear: '카타이오이 창병', cavalry: '카타이오이 전차' }, [
      ['kathaianChief', 11, 5, 2, 'hold'],
      ['infantry', 4, 3, 0, 'hold'], ['spear', 3, 5, 0, 'hold'], ['infantry', 4, 7, 0, 'hold'], ['archer', 5, 4], ['archer', 5, 6], ['spear', 7, 5, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 10, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: sangalaLevel.own, spots: [[1, 4], [1, 6], [1, 7], [0, 5]], choose: pick('porus philippos eumenes tauron seleukos perdikkas lysimachos') },
  win: [{ type: 'defeat', unit: 'kathaianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 5권', null, '카타이오이는 성 앞의 언덕에 수레를 세 겹으로 둘러 울타리를 만들었다. 기병이 쓸모없는 것을 보고, 왕은 말에서 내려 밀집대의 앞에 섰다.'),
        byPtolemaios('저는 밤에 호수 쪽을 지키겠습니다. 바깥 수레부터 하나씩 걷어 내십시오.'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'order', units: ['kathaianChief', 'spear-2', 'infantry-3', 'archer-3', 'cavalry-1'], ai: 'advance' }],
      talk: [
        record('아리아노스 5권', null, '한밤중에 적이 성문을 열고 호수로 달려 나왔다. 프톨레마이오스가 버려진 수레를 길에 늘어놓고 나팔을 울려, 다시 성안으로 몰아넣었다.'),
        byPtolemaios('달아날 길은 막았습니다. 이제 밖으로 뛰쳐나올 겁니다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 말로이의 성. 사다리를 빼앗아 오른 것, 성안으로 뛰어내린 것, 방패를 든 페우케스타스는 6권 9~11장
const malloiLevel = { own: 98, foe: 95.75 };
export const malloi = {
  title: '말로이의 성',
  goal: '목표: 7턴이 끝날 때까지 버티기 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '구원군 도착', verb: '버팀', report: '구원군이 올 때까지 버팀' },
  sideNames: { india: '말로이' },
  rows: [
    'mmmmmmmmmmmm',
    'mccccccccccm',
    'mccmccc.cccm',
    'm.c...c..ccm',
    'm.f........m',
    'm.....m..c.m',
    'mcc.....cccm',
    'mcccc..ccccm',
    'mmmmmmmmmmmm',
  ],
  sides: ['macedon', 'india'],
  units: [
    ...own('macedon', malloiLevel.own, ['alexander', 1, 4], ['peukestas', 1, 3]),
    ...foes('india', malloiLevel.foe, { infantry: '말로이 보병', archer: '말로이 궁병', spear: '말로이 창병' }, [
      ['malliChief', 7, 4, 1],
      ['infantry', 5, 3], ['infantry', 6, 6], ['spear', 8, 3], ['archer', 9, 5],
    ]),
  ],
  muster: { size: [3, 4], level: malloiLevel.own, spots: [[1, 5], [2, 3]], choose: pick('perdikkas leonnatos philippos seleukos') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'india' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 6권', null, '병사들이 꾸물거린다고 여긴 왕은 사다리를 빼앗아 맨 먼저 성벽에 올랐다. 뒤따르던 이들이 한꺼번에 매달려 사다리가 부러지자, 왕은 성안으로 뛰어내렸다.'),
        guideBy('peukestas')('밖에서 성문을 부수고 있습니다! 성벽을 등지고, 모두 들어올 때까지 버티십시오!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'hurt', unit: 'alexander', rate: 0.15 }],
      talk: [
        record('아리아노스 6권', null, '화살이 갑옷을 뚫고 왕의 가슴에 박혔다. 페우케스타스가 쓰러진 왕 위에 서서, 트로이에서 가져온 거룩한 방패로 가렸다.'),
        guideBy('peukestas')('왕께는 손끝 하나 대지 못한다! 조금만, 조금만 더 버티면 됩니다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 코사이오이. 한겨울에 산사람을 친 것, 군대를 나누어 이끈 프톨레마이오스는 7권 15장. 헤파이스티온의 넋을 달래는 사냥이었다는 것은 플루타르코스 72장
const kossaioiLevel = { own: 99, foe: 98.25 };
export const kossaioi = {
  title: '코사이오이 겨울 원정',
  goal: '목표: 코사이오이 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { persia: '코사이오이' },
  theme: 'snow',
  rows: [
    'mmmf..mmmmmm',
    'mmf....fmmmm',
    'm...m....ccm',
    '....f...cccm',
    '.........ccm',
    'f...m.....mm',
    '.......f..mm',
    'm..f.....mmm',
    'mm.....mmmmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', kossaioiLevel.own, ['alexander', 1, 6], ['ptolemaios', 4, 0]),
    ...foes('persia', kossaioiLevel.foe, { infantry: '코사이오이 보병', archer: '코사이오이 궁병' }, [
      ['kossaianChief', 9, 3, 2, 'hold'],
      ['infantry', 5, 3], ['archer', 7, 4], ['infantry', 6, 6], ['archer', 8, 3, 0, 'hold'], ['infantry', 8, 5], ['infantry', 9, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: kossaioiLevel.own, spots: [[2, 6], [1, 5]], choose: pick('seleukos peukestas tauron philippos') },
  win: [{ type: 'defeat', unit: 'kossaianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 7권', null, '코사이오이는 군대가 오면 봉우리로 흩어졌다가, 떠나면 다시 내려와 길손을 털었다. 왕은 한겨울에 그들을 치러 갔다.'),
        byPtolemaios('저는 북쪽에서 내려가겠습니다. 눈이 깊습니다. 폐하…… 너무 앞서지 마십시오.'),
      ],
    },
    { turn: 3, effects: [{ type: 'order', units: ['kossaianChief', 'archer-2', 'infantry-4'], ai: 'advance' }], talk: [adapted('kossaianChief', '이 눈 속에 여기까지 오다니……. 봉우리로 가는 길을 뚫어라!')] },
  ],
  focus: 'alexander',
};
