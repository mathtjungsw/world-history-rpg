import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 갈리아로 가기 전의 전투. 수에토니우스 「카이사르」 2~4장과 플루타르코스 「카이사르」 2장, 12장을 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const plut = (by, text) => record('플루타르코스 카이사르', by, text);
const suet = (by, text) => record('수에토니우스 카이사르', by, text);

// 기원전 81년. 성을 칠 때 테르무스가 시민관을 준 것만 전한다. 누구를 어떻게 구했는지는 적혀 있지 않다.
export const mytilene = {
  title: '미틸레네 공성전',
  goal: '목표: 미틸레네 장군 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { greek: '미틸레네' },
  rows: [
    'ff...fmmmmmm',
    '......mccccm',
    '..f...cccccm',
    '......cccccm',
    '......cccccm',
    '...f..cccccm',
    '......cccccm',
    'f.....mccccm',
    'ff..f.mmmmmm',
    'rrrrrrrrrrrr',
  ],
  sides: ['rome', 'greek'],
  units: [
    ...own('rome', 1, ['caesar', 2, 3], ['thermus', 2, 5]),
    ...foes('greek', 1, { spear: '미틸레네 창병', archer: '미틸레네 궁병', infantry: '미틸레네 보병' }, [
      ['mytilenean', 9, 4, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['archer', 7, 4, 0, 'guard'], ['spear', 8, 3, 0, 'hold'], ['archer', 8, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 4], [1, 4]], choose: pick('lucullus vatia oppius antistius') },
  win: beat('mytilenean'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [suet(null, '카이사르의 첫 싸움터는 아시아였다. 법무관 테르무스의 막료로 미틸레네 성을 치는 싸움에 나섰다.'), guideBy('thermus')('적의 바로 옆 칸에 들어서면 멈추게 된다. 튼튼한 자네가 앞에 서고 활 쏘는 자들은 뒤에 두게.')] },
    { turn: 4, effects: [come('spear-1', 'archer-2')], talk: [adapted('mytilenean', '성벽이 뚫렸다! 안쪽 군사들도 모두 나와라!')] },
  ],
  focus: 'caesar',
};

// 파르마쿠사섬. 풀려나자마자 밀레토스에서 배를 띄워, 아직 섬에 닻을 내리고 있던 해적을 붙잡았다.
export const pirates = {
  title: '파르마쿠사섬의 해적',
  goal: '목표: 해적 두목 격파 · 카이사르가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { tribe: '해적' },
  sea: true,
  ship: 'trireme',
  rows: [
    'ssssssssssssss',
    'ssssssssssmmss',
    'sssssssssmf.ms',
    'ssssssssssf..m',
    'sssssssssss..m',
    'ssssssssssss.m',
    'ssssssssssss.m',
    'sssssssssssfms',
    'ssssssssssmmss',
    '..ssssssssssss',
    '....ssssssssss',
  ],
  sides: ['rome', 'tribe'],
  units: [
    ...own('rome', 1, ['caesar', 2, 5], ['oppius', 1, 6]),
    ...foes('tribe', 1, { trireme: '해적선', quinquereme: '큰 해적선' }, [
      ['pirateCaptain', 10, 5, 2, 'hold'], ['trireme', 7, 3], ['trireme', 7, 7], ['quinquereme', 9, 4, 0, 'guard'], ['trireme', 9, 6, 0, 'hold'], ['trireme', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 4], [3, 6]], choose: pick('epikrates vatia antistius lucullus') },
  win: beat('pirateCaptain'),
  lose: fall('caesar'),
  bonus: within(9),
  turns: [
    { turn: 1, effects: [startle('tribe')], talk: [plut(null, '몸값을 치르고 풀려난 카이사르는 곧바로 밀레토스 항구에서 배에 사람을 태우고 해적을 쫓았다. 해적은 아직 섬에 닻을 내리고 있었다.'), guideBy('oppius')('돈을 세느라 우리를 보지 못했습니다. 이번 차례에 적은 움직이지 못합니다!')] },
    { turn: 4, effects: [come('trireme-3', 'trireme-4')], talk: [adapted('pirateCaptain', '그 시 읽던 젊은이잖아? 정말로 우리를 매달러 왔단 말이냐!')] },
  ],
  focus: 'caesar',
};

// 기원전 61년. 칼라이키족과 루시타니족을 치고 바깥 바다까지 갔다는 것만 적혀 있다.
export const lusitania = {
  title: '루시타니아 원정',
  goal: '목표: 루시타니아 족장 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '루시타니아' },
  rows: [
    'mmmf..mmmmmmm',
    'mm.....f.mmmm',
    'm...f......mm',
    '........mf..m',
    '..f....mm....',
    '.......m....f',
    '...f.........',
    '........f....',
    'm...m......mm',
    'mmmmmf...mmmm',
  ],
  sides: ['rome', 'tribe'],
  units: [
    ...own('rome', 1, ['caesar', 2, 5], ['balbus', 1, 5]),
    ...foes('tribe', 1, { infantry: '루시타니아 전사', archer: '루시타니아 투창병', cavalry: '칼라이키 기병' }, [
      ['lusitanianChief', 11, 4, 2, 'hold'], ['infantry', 6, 3], ['archer', 8, 4, 0, 'guard'], ['infantry', 7, 6], ['cavalry', 9, 6], ['archer', 10, 2, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 4], [2, 6]], choose: pick('masintha mamurra antistius oppius') },
  win: beat('lusitanianChief'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [plut(null, '카이사르는 에스파냐에 닿자마자 며칠 만에 열 개 대대를 더 모았다. 그리고 칼라이키족과 루시타니족을 향해 나아갔다.'), guideBy('balbus')('이 고장 사람들은 달려들었다 흩어지기를 되풀이합니다. 쫓아가지 말고 앞줄로 막아 서십시오.')] },
    { turn: 4, effects: [come('archer-2', 'infantry-3'), weaken(0.9, 'infantry-1', 'infantry-2')], talk: [adapted('lusitanianChief', '바다까지 물러설 땅이 없다. 여기서 싸운다!')] },
  ],
  focus: 'caesar',
};
