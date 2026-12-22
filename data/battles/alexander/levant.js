import { foes, own, pick } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 이소스에서 가자까지의 전투. 아리아노스 『알렉산드로스 원정기』 2권과 플루타르코스 「알렉산드로스」를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다.

// 이소스. 산과 바다 사이의 좁은 들, 피나로스강, 산기슭의 복병, 왼쪽을 지킨 파르메니온은 아리아노스 2권 8~11장
const issosLevel = { own: 38, foe: 33.75 };
const byParmenion = guideBy('parmenion');
export const issos = {
  title: '이소스 전투',
  goal: '목표: 다리우스 3세 격파 · 알렉산드로스나 파르메니온이 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '승리', verb: '다리우스를 몰아냄' },
  rows: [
    'mmmmmmmmmmmmmmm',
    'mmm..fmmmmm.fmm',
    'mm......rr...mm',
    '........rr.....',
    '..f....rr....f.',
    '.......rr......',
    '.......rr......',
    '...f...rr......',
    '......rr.....f.',
    '......rr.......',
    '....rrr........',
    'rrrrrrrrrrrrrrr',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', issosLevel.own, ['alexander', 4, 3], ['parmenion', 4, 9]),
    ...foes('persia', issosLevel.foe, { cavalry: '페르시아 기병', spear: '그리스 용병대', infantry: '카르다케스', archer: '페르시아 궁병', horsearcher: '페르시아 궁기병' }, [
      ['darius', 12, 6, 2, 'hold'],
      ['spear', 9, 5, 0, 'hold'], ['spear', 9, 6, 0, 'hold'], ['infantry', 10, 3, 0, 'hold'], ['infantry', 9, 7, 0, 'hold'],
      ['archer', 10, 5, 0, 'hold'], ['archer', 10, 2], ['cavalry', 8, 9], ['cavalry', 9, 10], ['horsearcher', 9, 9], ['cavalry', 11, 6, 0, 'hold'],
      ['infantry', 4, 1, 0, 'hold'], ['infantry', 13, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: issosLevel.own, spots: [[5, 4], [5, 6], [5, 7], [5, 5], [4, 5], [4, 7]], choose: pick('koinos philotas krateros balakros philippos perdikkas nikanor ptolemaios') },
  win: [{ type: 'defeat', unit: 'darius' }],
  lose: [{ type: 'defeat', unit: 'alexander' }, { type: 'defeat', unit: 'parmenion' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'order', units: ['infantry-3'], ai: 'advance' }],
      talk: [
        record('아리아노스 2권', 'alexander', '신께서 다리우스에게 대군을 넓은 들에서 이 좁은 데로 몰아넣을 마음을 심어 주셨다. 우리에게는 알맞은 넓이요, 저들에게는 많은 수가 쓸모없는 곳이다.'),
        byParmenion('저는 바닷가 왼쪽을 떠나지 않겠습니다. 적이 바다 쪽으로 돌아 들어오지 못하게 하지요. 오른쪽 산기슭의 복병을 조심하십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', units: ['infantry-1', 'archer-1', 'archer-2'], rate: 0.85 }, { type: 'order', units: ['spear-1', 'spear-2', 'infantry-2'], ai: 'advance' }],
      talk: [
        record('아리아노스 2권', null, '왕이 말을 달려 강으로 뛰어들자, 페르시아군의 왼쪽은 맞붙자마자 무너졌다. 가운데에서는 강둑 때문에 밀집대의 줄이 벌어져 그리스 용병과 힘겹게 싸웠다.'),
        byParmenion('적의 왼쪽이 무너졌습니다. 이제 가운데의 다리우스를 노리십시오!'),
      ],
    },
    { turn: 7, effects: [{ type: 'order', units: ['cavalry-3', 'archer-1', 'infantry-4'], ai: 'advance' }], talk: [adapted('darius', '물러서지 마라. 내 전차 앞을 막아라!')] },
  ],
  focus: 'alexander',
};

// 안티레바논. 뒤처진 스승 리시마코스를 버리지 않고 산에서 밤을 새우며, 적의 모닥불에서 불을 빼앗은 것은 플루타르코스 24장(카레스의 이야기)
const antilibanosLevel = { own: 40, foe: 39.25 };
const byHephaistion = guideBy('hephaistion');
export const antilibanos = {
  title: '안티레바논의 밤',
  goal: '목표: 적 전멸 · 알렉산드로스가 퇴각하면 패배 · 도전: 뒤처진 스승 리시마코스 구하기 (알렉산드로스가 그 칸에서 행동을 마치면 된다)',
  sideNames: { persia: '산속의 아라비아인' },
  theme: 'night',
  rows: [
    'mmmmf..mmmmm',
    'mmf.....fmmm',
    'mf...m...fmm',
    'm........m.m',
    '...f.......m',
    '.....mm....f',
    'f....m....fm',
    'mm......f.mm',
    'mmmf...mmmmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', antilibanosLevel.own, ['alexander', 1, 4], ['hephaistion', 2, 4]),
    ...foes('persia', antilibanosLevel.foe, { infantry: '아라비아 보병', archer: '아라비아 궁병', cavalry: '아라비아 기병' }, [
      ['arabChief', 9, 4, 2, 'hold'],
      ['infantry', 6, 2], ['archer', 7, 3], ['infantry', 6, 7], ['archer', 9, 5, 0, 'hold'], ['infantry', 8, 6], ['cavalry', 10, 3, 0, 'hold'],
    ]),
  ],
  pickups: [{
    id: 'tutor', x: 1, y: 6, by: 'alexander', label: '구출', text: '늙은 스승 리시마코스 (알렉산드로스가 이 칸에서 행동을 마치면 부축함)',
    talk: [record('플루타르코스 알렉산드로스 24장', null, '날은 저물고 적은 가까웠지만, 왕은 지쳐 뒤처진 늙은 스승을 버리지 않았다. 몇 사람만 데리고 남아 스승을 부축했다.')],
  }],
  muster: { size: [3, 4], level: antilibanosLevel.own, spots: [[2, 3], [1, 3]], choose: pick('nikanor balakros ptolemaios philippos') },
  win: [{ type: 'rout', side: 'persia' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'rescue', pickup: 'tutor', text: '스승 리시마코스 구하기' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('플루타르코스 알렉산드로스 24장', null, '춥고 캄캄한 밤이었다. 멀리 적의 모닥불이 흩어져 타고 있었다. 왕은 제 발이 빠른 것을 믿고 가장 가까운 불로 달려갔다.'),
        byHephaistion('저 불을 빼앗아 오면 모두 살 수 있어. 그런데 리시마코스 선생님이 뒤에 처지셨어. 아킬레우스를 가르친 포이닉스만큼 늙지는 않았다고 우기시더니…….'),
      ],
    },
    { turn: 4, effects: [{ type: 'order', units: ['arabChief', 'archer-2', 'cavalry-1'], ai: 'advance' }], talk: [adapted('arabChief', '불을 훔쳐 간 자들은 몇 명뿐이다. 에워싸라!')] },
  ],
  focus: 'alexander',
};

// 티로스 앞바다. 한낮에 돛으로 가리고 몰래 나와 키프로스 배를 친 것, 왕이 섬을 돌아 뒤를 친 것은 아리아노스 2권 21~22장
const tyrosSeaLevel = { own: 44, foe: 44 };
const byPnytagoras = guideBy('pnytagoras');
export const tyrosSea = {
  title: '티로스 앞바다 해전',
  goal: '목표: 티로스 함장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { carthage: '티로스' },
  sea: true,
  ship: 'trireme',
  rows: [
    'sssssssssssssss',
    'sssssssssssssss',
    'ssssssssssmmmss',
    'sssssssssssccms',
    'ssssssssssscccm',
    'sssssssssmccccm',
    'ssssssssmcccccm',
    'ssssssssmcccccm',
    '.ssssssssmmmmms',
    '..sssssssssssss',
    '...ssssssssssss',
  ],
  sides: ['macedon', 'carthage'],
  units: [
    ...own('macedon', tyrosSeaLevel.own, ['alexander', 3, 8], ['pnytagoras', 4, 3]),
    ...foes('carthage', tyrosSeaLevel.foe, { trireme: '티로스 삼단노선', quinquereme: '티로스 오단노선' }, [
      ['tyreCaptain', 8, 3, 2],
      ['quinquereme', 7, 2], ['quinquereme', 8, 5], ['trireme', 6, 3], ['trireme', 6, 4], ['trireme', 7, 5], ['trireme', 9, 1], ['trireme', 10, 9, 0, 'hold'], ['trireme', 11, 1, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: tyrosSeaLevel.own, spots: [[3, 4], [4, 8], [2, 7], [3, 9]], choose: pick('krateros nikanor perdikkas koinos balakros ptolemaios hephaistion') },
  win: [{ type: 'defeat', unit: 'tyreCaptain' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 2권', null, '티로스 사람들은 항구 어귀에 돛을 쳐서 배에 사람이 타는 것을 가렸다. 뱃사람들이 흩어지는 한낮에, 노 젓는 구령도 없이 조용히 미끄러져 나왔다.'),
        byPnytagoras('제 배들이 거의 비어 있을 때를 노렸습니다! 급히 노꾼을 모으고 있으니 도와주십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'confuse', units: ['tyreCaptain', 'quinquereme-1', 'trireme-1', 'trireme-2'] }],
      talk: [
        record('아리아노스 2권', null, '왕이 배를 이끌고 섬을 돌아오자, 성벽 위 사람들이 돌아오라고 소리치며 손짓했다. 그러나 싸움 소리에 묻혀 들리지 않았다.'),
        byPnytagoras('적이 이제야 폐하를 알아보고 허둥댑니다. 이번 차례에 항구 앞의 배들은 움직이지 못합니다!'),
      ],
    },
    { turn: 5, effects: [{ type: 'order', units: ['trireme-5', 'trireme-6'], ai: 'advance' }], talk: [adapted('tyreCaptain', '항구로 돌아갈 길을 열어라!')] },
  ],
  focus: 'alexander',
};

// 티로스 성벽. 배에서 다리를 걸친 것, 맨 먼저 오른 아드메토스, 코이노스의 부대는 아리아노스 2권 23~24장
const tyrosLevel = { own: 46, foe: 52.25 };
const byAdmetos = guideBy('admetos');
export const tyros = {
  title: '티로스 공성전',
  goal: '목표: 티로스의 왕 아제밀코스 제압 · 알렉산드로스가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  sideNames: { carthage: '티로스' },
  rows: [
    'rr.mccccccmrrrr',
    'r..mcccccccmmrr',
    'r..mccccccccmmr',
    'r...cccccccccmr',
    '....ccccccccccm',
    '....ccccccccccm',
    'r...cccccccccmr',
    'r..mccccccccmmr',
    'r..mcccccccmmrr',
    'rr.mccccccmrrrr',
    'rrrmmmmmmmmrrrr',
  ],
  sides: ['macedon', 'carthage'],
  units: [
    ...own('macedon', tyrosLevel.own, ['alexander', 1, 4], ['admetos', 3, 4]),
    ...foes('carthage', tyrosLevel.foe, { infantry: '티로스 보병', archer: '티로스 궁병', spear: '티로스 창병' }, [
      ['azemilkos', 12, 4, 2, 'hold'],
      ['spear', 5, 4], ['infantry', 5, 5], ['infantry', 5, 3], ['infantry', 5, 6], ['archer', 6, 4], ['archer', 4, 2, 0, 'guard'], ['archer', 4, 7, 0, 'guard'],
      ['infantry', 8, 4, 0, 'hold'], ['spear', 9, 5, 0, 'hold'], ['spear', 10, 4, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: tyrosLevel.own, spots: [[3, 5], [2, 4], [2, 3], [2, 5], [2, 6], [1, 5]], choose: pick('koinos krateros balakros nikanor philippos ptolemaios eumenes perdikkas') },
  win: [{ type: 'defeat', unit: 'azemilkos' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'within', turn: 10, text: '10턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 2권', null, '일곱 달 만에 성벽이 무너졌다. 배 두 척이 다리를 싣고 와 무너진 곳에 걸쳤다. 한 척에는 아드메토스의 방패병이, 한 척에는 코이노스의 부대가 탔다.'),
        byAdmetos('제가 맨 먼저 오르겠습니다! 성벽 위의 궁병부터 치워 주십시오.'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'weaken', side: 'carthage', rate: 0.9 }, { type: 'order', units: ['infantry-4', 'spear-2', 'spear-3', 'archer-4'], ai: 'advance' }],
      talk: [
        record('아리아노스 2권', null, '두 항구에서도 페니키아와 키프로스의 배가 빗장을 부수고 들어왔다. 티로스 사람들은 성벽을 버리고 아게노르의 사당 앞에 모여 돌아섰다.'),
        byAdmetos('항구가 뚫렸습니다! 적의 기세가 꺾였습니다.'),
      ],
    },
  ],
  focus: 'alexander',
};

// 가자. 새가 떨어뜨린 흙덩이와 예언, 방패와 갑옷을 뚫은 화살은 아리아노스 2권 26~27장과 플루타르코스 25장
const gazaLevel = { own: 51, foe: 51 };
const byAristandros = guideBy('aristandros');
export const gaza = {
  title: '가자 공성전',
  goal: '목표: 바티스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { persia: '가자' },
  theme: 'sand',
  rows: [
    '......mmmmmmm.',
    '..f...mcccccmm',
    '......mccccccm',
    '.......ccccccm',
    '.......ccccccm',
    '......mccccccm',
    '...f...cccccmm',
    '......mccccmm.',
    '......mmmmmm..',
    'f...........f.',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', gazaLevel.own, ['alexander', 3, 4], ['aristandros', 1, 4]),
    ...foes('persia', gazaLevel.foe, { infantry: '아라비아 용병', archer: '가자 궁병', spear: '가자 창병' }, [
      ['batis', 11, 3, 2, 'hold'],
      ['infantry', 7, 3], ['infantry', 7, 4], ['infantry', 8, 6], ['archer', 8, 3], ['archer', 7, 2, 0, 'guard'], ['spear', 9, 4, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['spear', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: gazaLevel.own, spots: [[4, 3], [4, 5], [3, 5], [2, 4]], choose: pick('koinos nikanor balakros philippos krateros hephaistion ptolemaios') },
  win: [{ type: 'defeat', unit: 'batis' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 2권', 'aristandros', '폐하, 성은 빼앗으실 것입니다. 그러나 오늘은 몸을 조심하셔야 합니다.'),
        byAristandros('새가 폐하의 머리 위에 흙덩이를 떨어뜨렸습니다. 싸움이 시작되어도 활이 닿는 곳에는 나서지 마십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'hurt', unit: 'alexander', rate: 0.2 }],
      talk: [
        record('아리아노스 2권', null, '쇠뇌의 화살이 방패와 갑옷을 뚫고 왕의 어깨에 박혔다. 왕은 오히려 기뻐했다. 다칠 것이라는 예언이 맞았으니, 성을 빼앗는다는 말도 맞으리라는 것이었다.'),
        byAristandros('제발 뒤로 물러나 계십시오!'),
      ],
    },
    { turn: 5, effects: [{ type: 'order', units: ['batis', 'spear-1', 'archer-3', 'spear-2'], ai: 'advance' }], talk: [adapted('batis', '성벽은 무너져도 가자는 무너지지 않는다!')] },
  ],
  focus: 'alexander',
};
