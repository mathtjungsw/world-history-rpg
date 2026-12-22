import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';
import { fiction } from '../../stories/lines.js';

// 193년부터 195년까지. 『삼국지』 무제기와 전위전, 도겸전, 이전전, 배송지 주를 따르고, 복양의 불길에는 『삼국지연의』 제12회를 더했다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const wuji = (by, text) => record('삼국지 무제기', by, text);
const weishu = (by, text) => record('삼국지 주 위서', by, text);
const dian = (by, text) => record('삼국지 전위전', by, text);
const XU = { infantry: '서주 보병', spear: '단양 창병', archer: '서주 궁병', cavalry: '서주 기병' };
const LU = { infantry: '여포의 보병', spear: '여포의 창병', archer: '여포의 궁병', cavalry: '병주 기병' };

// 팽성. 도겸이 크게 졌고, 이 싸움에서 많은 백성이 죽었다.
export const pengchengTao = {
  title: '팽성의 도겸',
  goal: '목표: 도겸과 조표 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '도겸' },
  rows: [
    'ff......rr...ff',
    'f.......rr....f',
    '...f....rr.....',
    '...............',
    '...............',
    '..f.....rr..f..',
    '........rr.....',
    '...............',
    '...............',
    '...f....rr.....',
    'f.......rr....f',
    'ff......rr...ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('warlord', 1, XU, [
      ['taoqian', 13, 5, 3, 'hold'], ['caobao', 10, 4, 3], ['infantry', 6, 3], ['infantry', 6, 8], ['cavalry', 7, 2], ['cavalry', 7, 9], ['spear', 10, 3], ['spear', 10, 7], ['archer', 11, 4], ['archer', 11, 8], ['spear', 12, 5, 0, 'hold'], ['archer', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 4], [2, 5], [2, 6], [2, 7], [1, 4], [1, 6], [1, 7]], choose: pick('caoren yujin xiahoudun yuejin xiahouyuan chengyu manchong caohong renjun') },
  win: beat('taoqian', 'caobao'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '193년 가을, 조조가 서주의 도겸을 쳐 성 열 곳 남짓을 빼앗았다.'), record('삼국지 도겸전', null, '팽성에서 크게 싸워 도겸의 군사가 져서 달아났다. 죽은 이가 만 명을 헤아려 사수가 막혀 흐르지 못했다.')] },
    { turn: 3, talk: [guideBy('caocao')('물을 건너는 길은 둘뿐이다. 창병이 막은 다리를 활과 책략으로 열어라.')] },
    { turn: 5, effects: [come('taoqian', 'spear-3', 'archer-3')], talk: [adapted('taoqian', '내가 부하를 잘못 부린 죄는 있으나, 백성에게 무슨 죄가 있소!')] },
  ],
  focus: 'caocao',
};

// 담현 동쪽. 조표와 유비가 돌아가는 길을 막았다.
export const tandong = {
  title: '담현의 유비',
  goal: '목표: 조표와 유비 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '도겸' },
  rows: [
    'fff.....ff..ff',
    'ff...........f',
    'f.....f.......',
    '..............',
    '...ff.....f...',
    '..............',
    '..............',
    '....f....ff...',
    '..............',
    'f......f.....f',
    'fff...ff....ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('warlord', 1, XU, [
      ['caobao', 9, 3, 3], ['liubei', 11, 7, 3, 'hold'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 6], ['cavalry', 9, 1], ['archer', 10, 4], ['cavalry', 10, 8, 0, 'hold', '유비의 기병'], ['infantry', 10, 7, 0, 'hold', '유비의 보병'], ['archer', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('caoren yujin xiahouyuan yuejin manchong caohong renjun') },
  win: beat('caobao', 'liubei'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '194년 여름, 조조가 다시 도겸을 쳐 다섯 성을 빼앗고 동해까지 이르렀다. 돌아오다 담현을 지날 때 도겸의 장수 조표와 유비가 동쪽에 머물며 길을 막았다.')] },
    { turn: 3, talk: [adapted('caocao', '저 깃발 아래 귀 큰 사내는 누구냐. 진 치는 솜씨가 제법이구나.')] },
    { turn: 5, effects: [come('liubei', 'cavalry-2', 'infantry-2', 'archer-2')], talk: [wuji(null, '조조가 쳐서 깨뜨리고 양분을 빼앗았다. 지나간 곳마다 잔혹하게 죽인 일이 많았다.')] },
  ],
  focus: 'caocao',
};

// 복양 서쪽의 별둔. 전위가 창 여남은 자루를 들고 다섯 걸음까지 기다렸다.
export const biedun = {
  title: '다섯 걸음의 전위',
  goal: '목표: 여포의 기습을 7턴 동안 버티기 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '여포가 물러났다', verb: '버팀', report: '삼면에서 덤비는 여포를 물리치고 돌아감' },
  rows: [
    'ff...f...f..ff',
    'f............f',
    '......cc......',
    '....c....c....',
    '..f.c....c.f..',
    '..............',
    '..............',
    '..f.c....c.f..',
    '....c....c....',
    '......cc......',
    'f............f',
    'ff...f...f..ff',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 6, 5], ['dianwei', 5, 6]),
    ...foes('lu', 1, LU, [
      ['lvbu', 1, 5, 3], ['cavalry', 1, 3], ['cavalry', 1, 8], ['archer', 2, 6], ['infantry', 6, 0], ['cavalry', 8, 0], ['spear', 7, 1], ['infantry', 6, 11], ['cavalry', 8, 11], ['archer', 7, 10],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[7, 5], [6, 6], [7, 6], [8, 5], [8, 6]], choose: pick('yujin caoren yuejin caohong xiahoudun renjun manchong') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'lu' }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [dian(null, '여포의 다른 부대가 복양 서쪽 사오십 리에 있었다. 조조가 밤에 쳐서 새벽녘에 깨뜨렸으나, 돌아가기 전에 여포의 구원군이 이르러 삼면에서 덤볐다.')] },
    { turn: 2, talk: [dian(null, '조조가 적진에 뛰어들 사람을 모으자 전위가 맨 먼저 나섰다. 수십 명이 옷을 두껍게 입고 갑옷을 겹쳐 입은 채, 방패를 버리고 긴 창만 들었다.')] },
    { turn: 3, talk: [dian(null, '화살이 비처럼 쏟아졌다. 전위는 쳐다보지도 않고 곁의 사람에게 말했다.'), dian('dianwei', '적이 열 걸음까지 오면 말하라.'), adapted(null, '“열 걸음입니다!”'), dian('dianwei', '다섯 걸음이 되면 말하라.')] },
    { turn: 5, effects: [weaken(0.92, 'lvbu', 'cavalry-1', 'cavalry-2')], talk: [dian(null, '“적이 왔습니다!” 전위가 창 여남은 자루를 들고 크게 외치며 일어서니, 부딪히는 이마다 쓰러졌다. 여포의 군사가 물러났다.')] },
  ],
  focus: 'caocao',
};

// 복양성. 전씨의 꾀에 속아 불 속에서 빠져나왔다.
export const puyang = {
  title: '불타는 복양성',
  goal: '목표: 조조가 동문에 도착 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  victory: { title: '불 속에서 빠져나왔다', verb: '탈출' },
  rows: [
    'ccccccccccccc',
    'c....c.....c.',
    'c..........c.',
    'c..cc...cc.c.',
    'c..c.....c...',
    '.............',
    'c..c.....c.c.',
    'c..cc...cc.c.',
    'c..........c.',
    'c....c.....c.',
    'ccccccccccccc',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 4, 5], ['dianwei', 3, 5]),
    ...foes('lu', 1, LU, [
      ['lvbu', 6, 1, 3], ['gaoshun', 10, 5, 2, 'guard'], ['cavalry', 1, 4], ['cavalry', 1, 6], ['infantry', 6, 9], ['spear', 9, 5, 0, 'guard'], ['infantry', 10, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['archer', 8, 2], ['archer', 8, 8], ['cavalry', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 4], [4, 6], [5, 5], [5, 4], [5, 6]], choose: pick('xiahouyuan yuejin caoren yujin caohong manchong renjun') },
  win: [{ type: 'reach', unit: 'caocao', cells: [[12, 5]] }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 주 헌제춘추', null, '복양의 큰 집안 전씨가 안에서 돕는 척하여 조조를 성에 들였다. 조조는 돌아갈 뜻이 없음을 보이려고 동문을 불태웠다. 그러나 싸움에서 졌다.')] },
    { turn: 3, talk: [record('삼국지 주 헌제춘추', null, '여포의 기병이 조조를 붙잡고도 알아보지 못하고 물었다. “조조는 어디 있느냐?”'), record('삼국지 주 헌제춘추', 'caocao', '누런 말을 타고 달아나는 자가 조조다!'), record('삼국지 주 헌제춘추', null, '기병은 조조를 놓아주고 누런 말을 쫓아갔다.')] },
    { turn: 4, effects: [come('cavalry-3')], talk: [fiction('삼국지연의 제12회', 'dianwei', '주공은 어디 계시오? 두 번을 들락거려도 찾지 못했소!'), guideBy('dianwei')('동문의 불길이 세지만 그 길뿐입니다. 제가 앞에서 열겠습니다.')] },
    { turn: 6, talk: [wuji(null, '조조는 불을 뚫고 나오다 말에서 떨어져 왼손바닥을 데었다. 사마 누이가 부축해 말에 태웠다. 영채에 돌아온 조조는 몸소 군사들을 위로하고 다시 공격할 도구를 재촉했다.')] },
  ],
  focus: 'caocao',
};

// 정도. 남성을 치는 동안 여포가 왔다.
export const dingtao = {
  title: '정도의 봄',
  goal: '목표: 성렴과 여포를 물리침 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '승리', verb: '여포를 물리침' },
  rows: [
    'ff.........ff',
    'f....ccccc..f',
    '.....c...c...',
    '.........c...',
    '.....c...c...',
    '.....cc.cc...',
    '.............',
    '...f.........',
    '..........f..',
    'f...........f',
    'ff.........ff',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('lu', 1, LU, [
      ['chenglian', 9, 6, 2], ['lvbu', 11, 6, 3, 'hold'], ['spear', 5, 3, 0, 'guard', '정도 수비병'], ['archer', 7, 2, 0, 'hold', '정도 궁병'], ['infantry', 7, 5, 0, 'guard', '정도 수비병'], ['cavalry', 8, 7], ['cavalry', 10, 8], ['cavalry', 11, 7, 0, 'hold'], ['archer', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('dianwei yujin caoren lidian xiahouyuan yuejin chengyu renjun') },
  win: beat('chenglian', 'lvbu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '195년 봄, 조조가 정도를 습격했다. 제음태수 오자가 남쪽 성을 지켜 빼앗지 못했는데, 때마침 여포가 이르자 다시 쳐서 깨뜨렸다.')] },
    { turn: 4, effects: [come('lvbu', 'cavalry-3', 'archer-2')], talk: [adapted('lvbu', '조조! 복양에서 못다 한 것을 여기서 끝내자.'), guideBy('caocao')('성에 매달리지 마라. 지금 잡아야 할 것은 성 밖의 여포다.')] },
  ],
  focus: 'caocao',
};

// 거야. 이전의 집안과 원수인 설란과 이봉을 베었다.
export const juye = {
  title: '거야의 설란과 이봉',
  goal: '목표: 설란과 이봉 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ffrr.....rrff',
    'f.r.......r.f',
    '......c.c....',
    '...f..c.c....',
    '......c.c....',
    '.............',
    '......c.c....',
    '...f..c.c....',
    '......c.c....',
    'f.r.......r.f',
    'ffrr.....rrff',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['lidian', 2, 6]),
    ...foes('lu', 1, LU, [
      ['xuelan', 7, 3, 3, 'hold'], ['lifengLu', 7, 7, 3, 'hold'], ['infantry', 5, 3], ['infantry', 5, 7], ['spear', 6, 5, 0, 'guard'], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 11, 4, 1, 'hold', '여포의 구원군'], ['cavalry', 11, 6, 1, 'hold', '여포의 구원군'], ['cavalry', 12, 5, 1, 'hold', '여포의 구원군'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [1, 4], [1, 6], [2, 5], [1, 7]], choose: pick('dianwei yujin caoren xiahouyuan yuejin chengyu renjun') },
  win: beat('xuelan', 'lifengLu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 이전전', null, '여포의 별가 설란과 치중 이봉은 이전의 숙부 이건을 꾀어 함께 배반하자고 했다. 이건이 듣지 않자 그를 죽였다.'), adapted('lidian', '숙부님의 원수가 저 성안에 있습니다. 앞에 서게 해 주십시오.')] },
    { turn: 4, effects: [come('cavalry-1', 'cavalry-2', 'cavalry-3')], talk: [wuji(null, '여포의 장수 설란과 이봉이 거야에 있었다. 조조가 치자 여포가 구하러 왔으나, 설란이 지고 여포는 달아났다. 마침내 설란 등을 베었다.')] },
  ],
  focus: 'caocao',
};

// 둑 뒤의 매복. 군사가 모두 보리를 베러 나가 천 명도 남지 않았다.
export const dike = {
  title: '보리 거두는 날의 매복',
  goal: '목표: 진궁과 여포를 물리침 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  victory: { title: '승리', verb: '여포를 몰아냄' },
  rows: [
    'ffff.....fff.',
    'fff......ff..',
    'mm.mm........',
    'f............',
    '.............',
    '.............',
    '.............',
    'f............',
    'mm.mm........',
    'fff......ff..',
    'ffff.....fff.',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 2, 5]),
    ...foes('lu', 1, LU, [
      ['chengong', 11, 4, 2, 'hold'], ['lvbu', 9, 5, 3], ['cavalry', 7, 4], ['cavalry', 7, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['spear', 9, 6], ['archer', 10, 3], ['archer', 10, 7], ['spear', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 2], [2, 8], [3, 1], [3, 9], [2, 4]], choose: pick('dianwei caoren yujin lidian xiahouyuan yuejin chengyu renjun') },
  win: beat('chengong', 'lvbu'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [weishu(null, '여포와 진궁이 만여 명으로 다시 왔다. 이때 조조의 군사는 모두 보리를 거두러 나가 남은 이가 천 명도 되지 않았다. 조조는 부녀자에게 성가퀴를 지키게 하고 남은 군사를 모두 내보냈다.'), weishu('lvbu', '조조는 속임수가 많다. 매복에 들어가지 마라.')] },
    { turn: 3, effects: [weaken(0.9, 'lvbu', 'cavalry-1', 'cavalry-2')], talk: [weishu(null, '이튿날 여포가 다시 왔다. 조조는 군사 절반을 둑 안에 숨기고 절반만 둑 밖에 내놓았다. 여포가 다가와 싸움이 붙자, 숨은 군사가 둑을 넘어 한꺼번에 나아갔다.')] },
    { turn: 5, effects: [come('chengong', 'spear-2')], talk: [adapted('chengong', '숲을 의심하고 둑은 의심하지 않다니. 조조는 우리가 의심할 곳까지 헤아렸소.')] },
  ],
  focus: 'caocao',
};

// 옹구. 장막의 아우 장초가 넉 달을 버텼다.
export const yongqiu = {
  title: '옹구 포위전',
  goal: '목표: 장초 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { lu: '장초' },
  rows: [
    'ff...........',
    'f...cccccccc.',
    '....c......c.',
    '....c..cc..c.',
    '......c....c.',
    '......c....c.',
    '....c..cc..c.',
    '....c......c.',
    'f...cccc.ccc.',
    'ff...........',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('lu', 1, { infantry: '옹구 수비병', spear: '옹구 창병', archer: '옹구 궁병', cavalry: '옹구 기병' }, [
      ['zhangchao', 9, 4, 3, 'hold'], ['spear', 4, 4, 0, 'guard'], ['spear', 4, 5, 0, 'guard'], ['archer', 4, 2, 0, 'hold'], ['archer', 4, 7, 0, 'hold'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['cavalry', 9, 9], ['infantry', 9, 5, 0, 'hold'], ['archer', 9, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [1, 3], [1, 5], [1, 6]], choose: pick('yujin dianwei caoren lidian yuejin xiahouyuan chengyu renjun') },
  win: beat('zhangchao'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '여포는 동쪽 유비에게 달아나고, 장막은 아우 장초에게 가족을 맡겨 옹구를 지키게 했다. 조조가 195년 8월에 성을 에워쌌다.')] },
    { turn: 3, talk: [record('삼국지 장홍전', 'zhangchao', '오직 장홍만은 나를 구하러 올 것이다.')] },
    { turn: 5, effects: [startle('lu'), come('zhangchao', 'infantry-3', 'archer-3')], talk: [wuji(null, '12월에 옹구가 무너지고 장초는 스스로 목숨을 끊었다. 조조는 장막의 삼족을 죽였다. 연주가 평정되었다.')] },
  ],
  focus: 'caocao',
};
