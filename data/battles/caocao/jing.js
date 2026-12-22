import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';
import { fiction } from '../../stories/lines.js';

// 208년. 『삼국지』 선주전과 장비전, 주유전, 무제기와 배송지 주를 따르고, 화용도에는 『삼국지연의』 제50회를 더했다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const LIU = { infantry: '유비의 보병', spear: '유비의 창병', archer: '유비의 궁병', cavalry: '유비의 기병' };

// 당양 장판. 하루 밤낮에 삼백 리를 달렸다.
export const changban = {
  title: '당양의 장판',
  goal: '목표: 유비와 조운, 장비를 물리침 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '유비를 따라잡았다', verb: '유비를 몰아냄' },
  rows: [
    'ffff......rr..f',
    'ff........rr...',
    'f..f......rr...',
    '..........rr...',
    '.....f.........',
    '..f............',
    '..........rr...',
    '.....f....rr...',
    'f.........rr...',
    'ff...f....rr..f',
    'ffff......rr.ff',
  ],
  sides: ['wei', 'shu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('shu', 1, LIU, [
      ['liubei', 13, 5, 3, 'hold'], ['zhaoyun', 7, 5, 4], ['zhangfei', 10, 4, 4, 'guard'], ['infantry', 6, 2], ['infantry', 6, 8], ['spear', 8, 3], ['spear', 8, 7], ['cavalry', 9, 5], ['archer', 12, 4, 0, 'hold'], ['spear', 10, 5, 0, 'guard'], ['archer', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 3], [2, 7]], choose: pick('caochun xuchu zhanghe zhangliao xunyou wenpin xuhuang yuejin caoxiu jiaxu wupu') },
  win: beat('liubei', 'zhaoyun', 'zhangfei'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 선주전', null, '유종이 항복하자 유비는 남쪽으로 떠났다. 따르는 백성이 십여만이라 하루에 십여 리밖에 가지 못했다. 조조는 짐을 버리고 날랜 기병 오천으로 하루 밤낮에 삼백여 리를 달려 당양의 장판에서 따라잡았다.')] },
    { turn: 3, talk: [record('삼국지 조운전', null, '유비가 처자를 버리고 달아나자, 조운은 어린 아두를 안고 감부인을 지켜 모두 어려움을 벗어나게 했다.')] },
    { turn: 5, effects: [come('zhangfei', 'spear-3', 'liubei', 'archer-1', 'archer-2')], talk: [record('삼국지 장비전', null, '장비가 이십 기로 뒤를 막았다. 물에 기대어 다리를 끊고, 눈을 부릅뜨고 창을 비껴들었다.'), record('삼국지 장비전', 'zhangfei', '나는 장익덕이다. 나와서 죽기로 겨루자!')] },
  ],
  focus: 'caocao',
};

// 적벽. 황개의 불배가 강기슭의 영채까지 태웠다.
export const chibi = {
  title: '적벽의 불길',
  goal: '목표: 조조가 서쪽 길에 도착 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  victory: { title: '불길에서 벗어났다', verb: '탈출' },
  rows: [
    'ffmmmmmmm..rrrr',
    'f..mmmm....rrrr',
    '............rrr',
    '......c.c...rrr',
    '..f...c.c....rr',
    '.............rr',
    '.............rr',
    '..f...c.c....rr',
    '......c.c...rrr',
    '............rrr',
    'f..mmmm....rrrr',
    'ffmmmmmmm..rrrr',
  ],
  sides: ['wei', 'wu'],
  units: [
    ...own('wei', 1, ['caocao', 9, 5], ['xuchu', 9, 6]),
    ...foes('wu', 1, { infantry: '강동 보병', spear: '강동 창병', archer: '강동 궁병', cavalry: '강동 기병' }, [
      ['huanggai', 11, 5, 3], ['zhouyu', 12, 6, 3], ['ganning', 8, 1, 3], ['archer', 11, 3], ['archer', 11, 8], ['infantry', 11, 2], ['infantry', 11, 9], ['spear', 4, 5, 1, 'guard'], ['spear', 4, 6, 1, 'guard'], ['cavalry', 2, 2, 0, 'hold'], ['cavalry', 2, 9, 0, 'hold'], ['archer', 1, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[8, 5], [8, 6], [7, 5], [7, 6], [9, 4]], choose: pick('zhangliao zhanghe xuhuang caochun xunyou wenpin yuejin caoxiu jiaxu wupu') },
  win: [{ type: 'reach', unit: 'caocao', cells: [[0, 4], [0, 5], [0, 6], [0, 7]] }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 주유전', null, '황개가 마른 갈대와 땔나무에 기름을 부은 배 수십 척을 이끌고, 항복한다고 속이며 다가왔다. 조조의 군사들이 목을 빼고 바라보며 “황개가 항복한다”고 했다. 황개가 배를 풀고 한꺼번에 불을 지르니, 바람이 거세어 언덕 위의 영채까지 태웠다.')] },
    { turn: 2, talk: [guideBy('xuchu')('배는 틀렸습니다. 서쪽 길로 가셔야 합니다!')] },
    { turn: 4, effects: [come('cavalry-1', 'cavalry-2', 'archer-3')], talk: [record('삼국지 주유전', null, '연기와 불꽃이 하늘을 덮어, 불타고 물에 빠져 죽은 사람과 말이 매우 많았다. 주유가 가볍고 날랜 군사를 이끌고 뒤쫓으며 북을 크게 울렸다.')] },
    { turn: 6, talk: [record('삼국지 주 강표전', 'caocao', '적벽의 싸움은 마침 병이 돌아 내가 배를 태우고 스스로 물러난 것인데, 주유가 헛되이 이름을 얻었다.')] },
  ],
  focus: 'caocao',
};

// 화용도. 진흙길에 풀을 깔고 지나갔다. 매복 세 번은 연의의 이야기다.
export const huarong = {
  title: '화용도의 진흙길',
  goal: '목표: 조조가 북쪽 강릉 길에 도착 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '화용도를 빠져나왔다', verb: '탈출' },
  rows: [
    'mmmmm...mmmmm',
    'mmmm.....mmmm',
    'mmf.......fmm',
    'mm...m.m...mm',
    'mf..mm.mm..fm',
    'm...........m',
    'mm...m.m...mm',
    'mmf..m.m..fmm',
    'mm.........mm',
    'mf..mm.mm..fm',
    'mff.......ffm',
    'mmmm.....mmmm',
  ],
  sides: ['wei', 'shu'],
  units: [
    ...own('wei', 1, ['caocao', 6, 10], ['zhangliao', 6, 9]),
    ...foes('shu', 1, LIU, [
      ['zhaoyun', 2, 8, 3], ['zhangfei', 10, 5, 3], ['guanyu', 6, 2, 4, 'guard'], ['cavalry', 1, 5], ['spear', 9, 8], ['archer', 3, 5], ['archer', 9, 3], ['spear', 6, 5, 0, 'guard'], ['cavalry', 10, 8], ['spear', 4, 2, 0, 'guard'], ['spear', 8, 2, 0, 'guard'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[5, 10], [7, 10], [4, 10], [8, 10]], choose: pick('xuchu zhanghe xuhuang caochun xunyou yuejin caoxiu wupu') },
  win: [{ type: 'reach', unit: 'caocao', cells: [[5, 0], [6, 0], [7, 0]] }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 주 산양공재기', null, '조조는 배가 불타자 화용도로 걸어서 돌아갔다. 진창을 만나 길이 막혔는데 바람까지 크게 불었다. 약한 군사들에게 풀을 져다 메우게 하고서야 기병이 지나갈 수 있었다. 밟히고 진흙에 빠져 죽은 이가 매우 많았다.')] },
    { turn: 2, talk: [fiction('삼국지연의 제50회', 'caocao', '다른 이는 비웃지 않는다. 주유는 꾀가 없고 제갈량은 슬기가 모자라는구나! 내가 군사를 썼다면 여기에 미리 한 부대를 숨겨 두었을 것이다.'), fiction('삼국지연의 제50회', 'zhaoyun', '나 조자룡이 군사의 명을 받들어 여기서 기다린 지 오래다!')] },
    { turn: 5, talk: [fiction('삼국지연의 제50회', null, '좁은 길에 관우가 늘어서 있었다. 조조가 지난날의 정을 말하자, 관우는 다섯 관문의 일을 떠올리고 차마 어쩌지 못해 말을 돌리고 길을 열게 했다.')] , effects: [weaken(0.8, 'guanyu', 'spear-3', 'spear-4')] },
    { turn: 7, talk: [record('삼국지 주 산양공재기', 'caocao', '유비는 나의 맞수다. 다만 꾀를 내는 것이 조금 늦었다. 일찍 불을 놓았더라면 우리는 하나도 남지 않았을 것이다.')] },
  ],
  focus: 'caocao',
};
