import { foes, own, pick } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 헬레스폰토스를 건넌 뒤 피시디아까지의 전투. 아리아노스 『알렉산드로스 원정기』 1권과 플루타르코스 「알렉산드로스」를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다.

// 그라니코스. 부대의 자리, 부러진 창, 미트리다테스와 스피트리다테스, 구해 준 클레이토스는 아리아노스 1권 14~16장
const granikosLevel = { own: 26, foe: 26 };
const byKleitos = guideBy('kleitos');
const mercenaries = ['memnon', 'spear-1', 'spear-2', 'spear-3'];
export const granikos = {
  title: '그라니코스강 전투',
  goal: '목표: 미트리다테스와 스피트리다테스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '.....rr...f...m',
    '..f..rr......mm',
    '.....rr.......m',
    '......rr.......',
    '......rr....f..',
    '.f....rr.......',
    '......rr.......',
    '.....rr.....f..',
    '.....rr.......m',
    '..f..rr......mm',
    '.....rr....f.mm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', granikosLevel.own, ['alexander', 4, 4], ['kleitos', 3, 3]),
    ...foes('persia', granikosLevel.foe, { cavalry: '페르시아 기병', horsearcher: '페르시아 궁기병', spear: '그리스 용병대', infantry: '페르시아 보병' }, [
      ['mithridates', 9, 4, 2, 'hold'], ['spithridates', 9, 6, 2, 'hold'], ['memnon', 13, 5, 2, 'hold'],
      ['cavalry', 8, 3, 0, 'hold'], ['cavalry', 8, 5, 0, 'hold'], ['cavalry', 8, 7, 0, 'hold'], ['cavalry', 8, 1, 0, 'hold'],
      ['horsearcher', 9, 2], ['horsearcher', 9, 8], ['cavalry', 10, 5],
      ['spear', 13, 4, 0, 'hold'], ['spear', 13, 6, 0, 'hold'], ['spear', 13, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: granikosLevel.own, spots: [[4, 3], [4, 5], [4, 6], [4, 2], [3, 5], [3, 4]], choose: pick('parmenion philotas koinos nikanor philippos hephaistion kleandros krateros') },
  win: [{ type: 'defeatAll', units: ['mithridates', 'spithridates'] }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '두 군대는 강을 사이에 두고 한동안 말없이 서 있었다. 앞으로 닥칠 일이 두려워, 양쪽 모두 깊은 침묵에 잠겼다.'),
        byKleitos('강물 속은 방어에 불리합니다. 한꺼번에 건너 둑 위로 올라서십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['mithridates', 'spithridates', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4'], ai: 'advance' }],
      talk: [
        record('아리아노스 1권', null, '알렉산드로스의 창이 부러졌다. 데마라토스가 제 창을 건네자, 왕은 그 창으로 다리우스의 사위 미트리다테스를 말에서 떨어뜨렸다.'),
        record('플루타르코스 알렉산드로스 16장', null, '방패와 투구 양쪽에 꽂은 크고 흰 깃털 때문에 왕은 어디서나 눈에 띄었다. 적의 장수들이 한꺼번에 몰려들었다.'),
        byKleitos('폐하, 뒤에! ……이 클레이토스가 있는 한 등 뒤는 걱정 마십시오!'),
      ],
    },
    { turn: 6, effects: [{ type: 'order', units: mercenaries, ai: 'advance' }], talk: [adapted('memnon', '내 말대로 들판을 태우고 물러났어야 했다. 용병대, 앞으로!')] },
  ],
  focus: 'alexander',
};

// 밀레토스. 항구 어귀를 막은 함대, 비어 있을 배를 노리고 숨어든 페르시아 배, 급히 배에 오른 일은 아리아노스 1권 19장. 왕이 함께 탔다는 것은 각색이다.
const miletosLevel = { own: 29, foe: 28.5 };
const byAdmiral = guideBy('admiralNikanor');
export const miletos = {
  title: '밀레토스 앞바다 해전',
  goal: '목표: 적 전멸 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  ship: 'trireme',
  rows: [
    'mmccccssssssss',
    'mmccccssssssss',
    '.mccccssssssss',
    '..ccssssssssss',
    '..mssssssmssss',
    '..sssssssmmsss',
    '.ssssssssmmsss',
    '.sssssssssmsss',
    'f.ssssssssssss',
    'ff..ssssssssss',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', miletosLevel.own, ['alexander', 4, 5], ['admiralNikanor', 5, 4]),
    ...foes('persia', miletosLevel.foe, { trireme: '페르시아 삼단노선', quinquereme: '페니키아 오단노선' }, [
      ['persianAdmiral', 12, 2, 2, 'hold'],
      ['trireme', 8, 2], ['trireme', 9, 3], ['trireme', 8, 8], ['trireme', 10, 8], ['quinquereme', 12, 3, 0, 'hold'], ['trireme', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: miletosLevel.own, spots: [[5, 5], [4, 6]], choose: pick('ptolemaios kleandros nikanor krateros') },
  win: [{ type: 'rout', side: 'persia' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '페르시아 배들이 라데섬과 육지 사이로 숨어들었다. 뱃사람들이 땔감과 식량을 구하러 흩어져, 우리 배가 비어 있으리라고 여긴 것이다.'),
        byAdmiral('남은 뱃사람을 모아 급히 태웠습니다. 노선은 바로 옆에 붙어 뱃머리로 들이받아야 합니다.'),
      ],
    },
    { turn: 4, effects: [{ type: 'order', units: ['persianAdmiral', 'quinquereme-1', 'trireme-5'], ai: 'advance' }], talk: [adapted('persianAdmiral', '몇 척 되지도 않는다. 바깥의 배들도 들어가라!'), byAdmiral('적의 큰 배가 옵니다. 투석기를 쏘기 전에 옆구리로 파고드십시오!')] },
  ],
  focus: 'alexander',
};

// 할리카르나소스. 성문과 무너진 성벽 두 곳에서 한꺼번에 나온 것은 아리아노스 1권 22장, 에피알테스는 디오도로스 17권을 따른다.
const halikarnassosLevel = { own: 32, foe: 32.75 };
const byPtolemaios = guideBy('ptolemaios');
export const halikarnassos = {
  title: '할리카르나소스 공성전',
  goal: '목표: 에피알테스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { persia: '할리카르나소스' },
  rows: [
    '....f..mcccccc',
    '.......mcccccc',
    '..f....mcccccc',
    '........cccccc',
    '........cccccc',
    '.......mcccccc',
    '.f.....mcccccc',
    '........cccccc',
    '...f...mcccccm',
    '.......mccccmm',
  ],
  sides: ['macedon', 'persia'],
  units: [
    ...own('macedon', halikarnassosLevel.own, ['alexander', 3, 3], ['ptolemaios', 3, 6]),
    ...foes('persia', halikarnassosLevel.foe, { spear: '그리스 용병대', infantry: '페르시아 보병', archer: '페르시아 궁병' }, [
      ['ephialtes', 9, 4, 2], ['memnon', 11, 5, 2, 'hold'],
      ['spear', 8, 3], ['spear', 8, 4], ['infantry', 8, 7], ['infantry', 9, 7], ['archer', 9, 3], ['archer', 8, 6, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['infantry', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: halikarnassosLevel.own, spots: [[4, 4], [4, 7], [3, 5], [2, 4]], choose: pick('krateros kleandros perdikkas philippos koinos eumenes nikanor') },
  win: [{ type: 'defeat', unit: 'ephialtes' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '성안의 군사가 모두 뛰쳐나왔다. 한 무리는 무너진 성벽으로, 한 무리는 세 겹 성문으로 나와 공성 탑에 횃불을 던졌다.'),
        byPtolemaios('저는 아래쪽 성문을 막겠습니다. 폐하께서는 무너진 성벽 쪽의 에피알테스를 잡으십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', units: ['infantry-1', 'infantry-2', 'spear-1', 'spear-2'], rate: 0.88 }, { type: 'order', units: ['memnon', 'infantry-3'], ai: 'advance' }],
      talk: [
        record('아리아노스 1권', null, '달아나던 군사가 몰려 해자 위의 좁은 다리가 부러졌다. 겁이 난 성안 사람들은 제 편이 다 들어오기도 전에 성문을 닫아 버렸다.'),
        adapted('memnon', '다리가 끊어졌다. 내가 나가 뒤를 막겠다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 사갈라소스. 언덕에 의지한 피시디아 사람들, 양쪽 날개의 매복, 말을 쓰지 못한 것은 아리아노스 1권 28장
const byNikanor = guideBy('nikanor');
const sagalassosLevel = { own: 34, foe: 36.25 };
export const sagalassos = {
  title: '사갈라소스 전투',
  goal: '목표: 피시디아 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '피시디아' },
  rows: [
    'mmmmmmccccmmmm',
    'mmm..m.cc.mfmm',
    'mm..m......mmm',
    'mf.mm.f...f.mm',
    'm...f...m...fm',
    'f....m......mm',
    '..f.....f....m',
    'mm.......m..fm',
    'mmf....f...mmm',
    'mmmm.....mmmmm',
  ],
  sides: ['macedon', 'tribe'],
  units: [
    ...own('macedon', sagalassosLevel.own, ['alexander', 6, 8], ['nikanor', 7, 8]),
    ...foes('tribe', sagalassosLevel.foe, { infantry: '피시디아 보병', archer: '피시디아 투창병' }, [
      ['pisidianChief', 8, 2, 2, 'hold'],
      ['infantry', 7, 4], ['infantry', 6, 2, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['archer', 9, 1, 0, 'hold'],
      ['infantry', 2, 4, 0, 'hold'], ['archer', 2, 5, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'], ['archer', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: sagalassosLevel.own, spots: [[6, 7], [8, 7], [5, 8], [6, 9]], choose: pick('kleandros krateros perdikkas ptolemaios philippos koinos eumenes') },
  win: [{ type: 'defeat', unit: 'pisidianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '사갈라소스 사람들은 피시디아에서도 가장 싸움을 잘한다고 했다. 그들은 성벽 못지않게 험한 성 앞의 언덕에서 기다렸다.'),
        byNikanor('비탈이 험해서 말은 쓰기 어렵습니다. 저들은 갑옷이 없으니 맞붙기만 하면 우리가 이깁니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['infantry-4', 'archer-3', 'infantry-5', 'archer-4', 'infantry-2', 'infantry-3'], ai: 'advance' }],
      talk: [
        record('아리아노스 1권', null, '오르막의 가장 가파른 곳에 이르렀을 때, 숨어 있던 무리가 양쪽 날개에서 달려들었다.'),
        byNikanor('매복입니다! 흩어지지 말고 등을 맞대십시오!'),
      ],
    },
  ],
  focus: 'alexander',
};
