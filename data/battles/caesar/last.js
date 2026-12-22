import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 기원전 46년과 45년. 지은이를 모르는 『아프리카 전쟁기』와 『에스파냐 전쟁기』를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const africa = (by, text) => record('아프리카 전쟁기', by, text);
const spain = (by, text) => record('에스파냐 전쟁기', by, text);
const plut = (by, text) => record('플루타르코스 카이사르', by, text);
const names = { pompey: '공화파' };

// 루스피나. 사방을 둘러싼 누미디아 기병, 한 대대씩 뒤로 돌아선 줄, 라비에누스와 10군단 노병의 말은 12~18장
export const ruspina = {
  title: '루스피나 평원',
  goal: '목표: 7턴이 끝날 때까지 버티거나 적을 모두 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '포위를 벗어났다', verb: '버팀', report: '루스피나에서 해가 질 때까지 버티고 진영으로 돌아감' },
  sideNames: names,
  theme: 'sand',
  rows: [
    '....f.......mm',
    '.............m',
    '..............',
    '..............',
    '..............',
    '......cc......',
    '......cc......',
    '..............',
    '..............',
    '.............f',
    'm.........f..m',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 6, 5], ['plancus', 7, 6]),
    ...foes('pompey', 1, { cavalry: '누미디아 기병', infantry: '누미디아 투창 보병', archer: '누미디아 궁병' }, [
      ['labienus', 11, 5, 2], ['cavalry', 3, 2], ['cavalry', 10, 2], ['cavalry', 2, 6], ['cavalry', 10, 8], ['archer', 6, 1], ['archer', 8, 9], ['infantry', 9, 4], ['infantry', 4, 8], ['petreius', 1, 9, 1, 'hold'], ['cavalry', 1, 8, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[7, 5], [6, 6], [5, 5], [8, 6]], choose: pick('saserna sallustius antistius scaeva scipioSallustio caninius pollio') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'pompey' }],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [africa(null, '라비에누스는 투구도 쓰지 않고 줄 앞을 오가며 소리쳤다. “신병이로구나! 그 사람 말에 너희까지 넘어갔느냐?” 한 군사가 대답했다. “나는 신병이 아니라 10군단의 노병이다.”'), guideBy('plancus')('쫓아가면 빈 옆구리를 찔립니다. 깃발에서 네 걸음 넘게 나가지 말고 등을 맞대십시오.')] },
    { turn: 3, effects: [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3')], talk: [africa(null, '카이사르는 줄을 한껏 늘이고 한 대대씩 번갈아 뒤로 돌아서게 했다. 그 줄이 에워싼 적을 둘로 갈라놓았다.')] },
    { turn: 5, effects: [come('petreius', 'cavalry-5')], talk: [adapted('petreius', '새 말을 탄 천육백 명이 왔다! 저들을 진영까지 돌려보내지 마라!')] },
  ],
  focus: 'caesar',
};

// 우지타의 언덕. 산등성이에 보루를 잇다가, 큰 농가에 시야가 가린 라비에누스의 뒤를 끊은 것은 37~40장
export const uzitta = {
  title: '우지타의 언덕',
  goal: '목표: 라비에누스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: names,
  theme: 'sand',
  rows: [
    'mmm......f....',
    'mccm..........',
    '.cccm.....f...',
    '..cccm........',
    '..mccc...cc...',
    '...mccm..cc...',
    '....ccc.......',
    '.....mm....f..',
    '..............',
    'f.......f.....',
    'ff...........f',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 3, 3], ['sallustius', 2, 2]),
    ...foes('pompey', 1, { cavalry: '누미디아 기병', infantry: '스키피오의 군단병', archer: '누미디아 궁병' }, [
      ['labienus', 11, 5, 2, 'hold'], ['cavalry', 7, 2], ['cavalry', 7, 7], ['infantry', 7, 4], ['archer', 8, 3], ['archer', 8, 6], ['infantry', 8, 5], ['cavalry', 10, 8], ['infantry', 11, 4, 0, 'hold'], ['cavalry', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 2], [4, 4], [4, 3], [3, 4]], choose: pick('plancus saserna antistius pollio scipioSallustio caninius scaeva') },
  win: beat('labienus'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [africa(null, '카이사르는 한밤에 군단을 이끌고 바닷가를 따라 나와 산등성이에 올랐다. 언덕마다 옛 탑이 있었고, 반 시간도 못 되어 보루가 섰다.'), guideBy('sallustius')('들판 가운데의 큰 농가를 보십시오. 적은 저 건물 때문에 우리 움직임을 보지 못합니다.')] },
    { turn: 4, effects: [startle('pompey'), weaken(0.88, 'cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], talk: [africa(null, '등 뒤에서 부하들이 쓰러지고서야 라비에누스는 카이사르의 기병을 보았다. 누미디아 기병은 겁에 질려 곧장 달아났다.')] },
    { turn: 6, effects: [come('labienus', 'infantry-3', 'cavalry-4')], talk: [adapted('labienus', '갈리아에서 저 수법을 몇 번이나 함께 썼는데, 내가 당하다니!')] },
  ],
  focus: 'caesar',
};

// 탑수스. 돌과 화살에 놀라 제 편을 밟은 코끼리, 코끼리에게 감긴 5군단 노병은 79~86장. 항복하려던 사람까지 죽인 일도 85장에 적혀 있다.
export const thapsus = {
  title: '탑수스 전투',
  goal: '목표: 메텔루스 스키피오 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: names,
  theme: 'sand',
  rows: [
    'ssssssssssssss.',
    'sssssssssssss..',
    '.............cc',
    '.............cc',
    '............ccc',
    '............ccc',
    '............ccc',
    '.............cc',
    '.............cc',
    '..rrrrrrrrr....',
    '.rrrrrrrrrrr...',
    'rrrrrrrrrrrr...',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 1, 5], ['scipioSallustio', 3, 4]),
    ...foes('pompey', 1, { elephant: '유바의 코끼리', infantry: '스키피오의 군단병', archer: '누미디아 궁병', cavalry: '누미디아 기병' }, [
      ['scipioMetellus', 13, 5, 3, 'hold'], ['juba', 12, 3, 2, 'guard'], ['afranius', 12, 7, 1, 'guard'], ['elephant', 8, 2], ['elephant', 8, 8], ['elephant', 8, 5], ['infantry', 9, 3], ['infantry', 9, 5], ['infantry', 9, 7], ['archer', 10, 4], ['cavalry', 9, 2], ['infantry', 13, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 3], [2, 5], [2, 7], [1, 4], [1, 6], [3, 6]], choose: pick('sallustius plancus saserna antistius pollio caninius calvinus scaeva') },
  win: beat('scipioMetellus'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [plut(null, '아프리카에서는 언제나 스키피오가 이긴다는 옛 예언이 있었다. 카이사르는 이름이 스키피오인, 보잘것없는 사람을 찾아 군대의 맨 앞에 세웠다.'), guideBy('scipioSallustio')('이름 하나 때문에 여기 섰습니다만, 코끼리는 활과 돌로 놀라게 하면 된다고 들었습니다!')] },
    { turn: 3, effects: [weaken(0.8, 'elephant-1', 'elephant-2', 'elephant-3'), { type: 'hurt', unit: 'infantry-1', rate: 0.15 }], talk: [africa(null, '돌과 납 탄환이 날아드는 소리에 겁먹은 코끼리들이 돌아서서, 뒤에 빽빽이 선 제 편을 짓밟고 진영 문으로 달려들었다.')] },
    { turn: 5, talk: [africa(null, '코끼리의 코에 감겨 들어 올려진 5군단의 노병은 침착하게 칼로 코를 거듭 내리쳤다. 짐승은 그를 던지고 울부짖으며 달아났다.')] },
    { turn: 7, effects: [come('scipioMetellus', 'juba', 'infantry-4')], talk: [adapted('scipioMetellus', '스키피오의 이름을 걸고 여기서 물러설 수 없다!')] },
  ],
  focus: 'caesar',
};

// 아테구아. 폼페이우스의 아들이 지키지 못한 성. 성 사람을 성벽에서 죽인 일과 탑이 불탄 일, 2월 19일의 항복은 6~19장
export const ategua = {
  title: '아테구아 공성전',
  goal: '목표: 무나티우스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { pompey: '폼페이우스의 아들들' },
  rows: [
    'mm..f..mmmmmm',
    'm.....mccccmm',
    '......mccccmm',
    '..f...cccccmm',
    '......cccccmm',
    '......cccccmm',
    '...f..mccccmm',
    'm.....mccccmm',
    'mm..f..mmmmmm',
    'rrrr.....frrr',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['maximus', 1, 5]),
    ...foes('pompey', 1, { infantry: '성의 군단병', archer: '성벽의 투창병', cavalry: '구원 기병' }, [
      ['munatius', 9, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['infantry', 6, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 8, 9, 0, 'hold'], ['infantry', 8, 6, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 4], [2, 5], [2, 6]], choose: pick('pedius caninius antistius bogud scaeva pollio') },
  win: beat('munatius'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [spain(null, '카이사르는 밤에 큰 불을 피워 놓고 군대를 옮겨, 적의 가장 튼튼한 성 아테구아를 둘러쌌다. 한겨울이었다.'), guideBy('maximus')('적의 구원군은 강 건너 산에서 내려오지 못하고 있습니다. 성벽 위의 투창병부터 떼어 냅시다.')] },
    { turn: 4, effects: [weaken(0.88, 'archer-1', 'archer-2', 'infantry-3'), come('cavalry-1')], talk: [spain(null, '투석기에 맞은 우리 나무 탑이 삼 층까지 부서졌다. 성에서는 불과 창을 쏟아부으며 밤마다 뛰쳐나왔다.')] },
    { turn: 6, effects: [come('munatius', 'infantry-4', 'archer-3', 'infantry-5')], talk: [spain('munatius', '카이사르여, 목숨을 주신다면, 나를 버린 폼페이우스에게 보인 그 용기와 굳은 마음을 당신께 바치겠소.')] },
  ],
  focus: 'caesar',
};

// 소리카리아. 강을 되건너 버틴 5군단의 두 백인대장은 23장, 높은 언덕을 두고 싸운 것은 24장
export const soricaria = {
  title: '소리카리아의 언덕',
  goal: '목표: 적 전멸 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { pompey: '폼페이우스의 아들들' },
  rows: [
    'ff....mm...mm',
    'f....mccm...m',
    '.....mcccm...',
    '..f...mccm...',
    'rr.....mm....',
    '.rrr.........',
    '...rrrr...f..',
    '......rrrr...',
    '..f......rrrr',
    'f....f......r',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 2, 2], ['pedius', 3, 3]),
    ...foes('pompey', 1, { infantry: '폼페이우스 군단병', archer: '경무장 투창병', cavalry: '에스파냐 기병' }, [
      ['infantry', 8, 2], ['infantry', 8, 3], ['archer', 9, 2], ['archer', 9, 4], ['cavalry', 7, 5], ['infantry', 9, 5], ['archer', 11, 3, 0, 'guard'], ['infantry', 11, 5, 0, 'guard'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 2], [2, 3]], choose: pick('maximus antistius bogud caninius') },
  win: [{ type: 'rout', side: 'pompey' }],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [spain(null, '적은 평평한 곳에 내려오기를 꺼렸다. 양쪽 군대가 높은 언덕을 차지하려고 한꺼번에 달렸다.'), guideBy('pedius')('언덕에 먼저 오르는 쪽이 이깁니다. 적을 들판으로 밀어내십시오.')] },
    { turn: 4, effects: [weaken(0.9, 'infantry-1', 'infantry-2', 'archer-1')], talk: [spain(null, '전날 강둑에서 백인대장 둘이 줄을 되살리고 쓰러졌다. 언덕에서 밀려난 적이 들판에서 그 값을 치렀다.')] },
  ],
  focus: 'caesar',
};

// 문다. 언덕 위의 열세 군단, 오른쪽의 10군단, 옮겨 간 군단을 달아나는 것으로 본 적은 29~31장. 보구드가 진영을 돌아 친 것은 디오 43권
export const munda = {
  title: '문다 전투',
  goal: '목표: 라비에누스와 그나이우스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { pompey: '폼페이우스의 아들들' },
  rows: [
    'mm..f.....fff.m',
    'm.........mf.fm',
    '....r.....f.ccc',
    '...rr....mffccc',
    '...rr.....ffccc',
    '....r.....f.ccc',
    '...rr.....ffccc',
    '...rr....mffccc',
    '....r.....f.ccc',
    '.........fmff.m',
    'm............mm',
    'mm..f.....f..mm',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 2, 6], ['bogud', 2, 10]),
    ...foes('pompey', 1, { infantry: '폼페이우스 군단병', archer: '언덕의 투창병', cavalry: '에스파냐 기병', spear: '에스파냐 방패대' }, [
      ['gnaeusYoung', 13, 5, 3, 'hold'], ['labienus', 11, 8, 3], ['varus', 11, 2, 2], ['spear', 9, 4], ['spear', 9, 6], ['infantry', 9, 5], ['infantry', 9, 3], ['infantry', 9, 8], ['cavalry', 9, 1], ['cavalry', 9, 10], ['archer', 10, 4], ['archer', 10, 6], ['infantry', 13, 4, 0, 'hold'], ['infantry', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 7], [2, 4], [1, 6], [2, 8], [1, 5]], choose: pick('maximus pedius antistius caninius scaeva pollio carfulenus calvinus') },
  win: beat('labienus', 'gnaeusYoung'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [spain(null, '적은 열세 개의 독수리 깃발 아래 언덕 위에 줄을 섰다. 그 앞에는 늪진 냇물이 흘렀다. 우리 군사들은 기뻐하면서도 두려워했다.'), guideBy('bogud')('언덕의 줄은 단단하오. 나는 기병으로 적의 진영 쪽을 돌아 흔들어 보겠소.')] },
    { turn: 3, talk: [plut('caesar', '부끄럽지도 않느냐! 나를 붙잡아 저 아이들의 손에 넘겨줄 셈이냐!')] },
    { turn: 5, effects: [startle('pompey'), weaken(0.86, 'spear-1', 'spear-2', 'infantry-1', 'infantry-3')], talk: [spain(null, '오른쪽의 10군단이 적을 거세게 밀자, 적은 군단 하나를 그쪽으로 옮기기 시작했다. 그 움직임이 달아나는 것처럼 보여 온 줄이 흔들렸다.')] },
    { turn: 7, effects: [come('gnaeusYoung', 'infantry-4', 'infantry-5')], talk: [adapted('gnaeusYoung', '아버지의 이름을 걸고 싸워라! 물러서지 마라!')] },
  ],
  focus: 'caesar',
};
