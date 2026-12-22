import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 184년부터 193년까지. 『삼국지』 무제기와 배송지 주, 『후한서』 황보숭전을 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const wuji = (by, text) => record('삼국지 무제기', by, text);
const weishu = (by, text) => record('삼국지 주 위서', by, text);
const YELLOW = { infantry: '황건 무리', spear: '황건 창병', archer: '황건 궁수', cavalry: '황건 기병' };
const HEISHAN = { infantry: '흑산 도적', spear: '흑산 창병', archer: '흑산 궁수', cavalry: '흑산 기병' };
const YUAN = { infantry: '원술의 보병', spear: '원술의 창병', archer: '원술의 궁병', cavalry: '원술의 기병' };

// 장사 들판. 황보숭이 밤바람에 불을 지르자 마침 조조의 기병이 이르렀다.
export const yingchuan = {
  title: '장사 들판의 불길',
  goal: '목표: 파재 격파 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  theme: 'night',
  rows: [
    'ff....ffff..f',
    'f......ff....',
    '..........f..',
    '.....f.......',
    '....fff......',
    '.....f....ff.',
    '..........ff.',
    '...f.........',
    'f......ff...f',
    'ff....ffff..f',
  ],
  sides: ['wei', 'yellow'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('yellow', 1, YELLOW, [
      ['bocai', 11, 4, 3, 'hold'], ['infantry', 6, 2], ['infantry', 6, 6], ['spear', 8, 4], ['archer', 9, 3], ['infantry', 9, 6], ['cavalry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 3], [2, 5], [1, 3], [1, 5]], choose: pick('huangfusong zhujun caohong xiahoudun xiahouyuan caoren') },
  win: beat('bocai'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [record('후한서 황보숭전', null, '184년, 황건이 장사에서 황보숭을 에워쌌다. 황보숭은 적이 풀숲에 기대어 진을 친 것을 보고, 큰바람이 부는 밤에 불을 지르게 했다. 마침 기도위 조조가 군사를 이끌고 이르렀다.'), guideBy('caocao')('불에 놀란 적이 흩어지기 전에 우두머리를 잡는다. 기병은 활을 든 적부터 쳐라.')] },
    { turn: 3, effects: [weaken(0.9, 'infantry-1', 'infantry-2', 'spear-1')], talk: [record('후한서 황보숭전', null, '성 위에서도 횃불을 들어 응했다. 황보숭이 북을 치며 적진으로 달려드니, 적은 놀라고 어지러워 달아났다.')] },
    { turn: 5, effects: [come('bocai', 'cavalry-1')], talk: [adapted('bocai', '창천은 이미 죽었다! 저 애송이 기병부터 쳐라!')] },
  ],
  focus: 'caocao',
};

// 형양의 변수. 서영에게 져 화살을 맞고 말까지 다치자 조홍이 제 말을 내주었다.
export const bianshui = {
  title: '변수의 패전',
  goal: '목표: 조조가 동쪽 나루에 도착 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '무사히 강을 건넜다', verb: '탈출' },
  sideNames: { dong: '서영' },
  rows: [
    'ff.....f...rr.',
    'f..........rr.',
    '....f......rr.',
    '.........f.rr.',
    '..f..........c',
    '.....f.......c',
    '.........f.rr.',
    '....f......rr.',
    'f..........rr.',
    'ff.....f...rr.',
  ],
  sides: ['wei', 'dong'],
  units: [
    ...own('wei', 1, ['caocao', 3, 4], ['caohong', 3, 5]),
    ...foes('dong', 1, { cavalry: '서량 기병', infantry: '동탁의 보병', archer: '동탁의 궁병', spear: '동탁의 창병' }, [
      ['xurong', 0, 4, 3], ['cavalry', 1, 2], ['cavalry', 1, 7], ['infantry', 6, 2], ['infantry', 6, 7], ['spear', 9, 4, 1, 'guard'], ['spear', 9, 5, 1, 'guard'], ['archer', 12, 4, 0, 'hold'], ['archer', 12, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 4], [4, 5], [4, 3], [4, 6]], choose: pick('weizi baoxin xiahoudun xiahouyuan caoren yuejin shihuan') },
  win: [{ type: 'reach', unit: 'caocao', cells: [[13, 4], [13, 5]] }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '190년, 조조는 홀로 군사를 이끌고 서쪽으로 갔다. 형양의 변수에서 동탁의 장수 서영을 만나 싸웠으나 이기지 못했고, 죽고 다친 군사가 매우 많았다.'), wuji(null, '조조는 날아온 화살에 맞고, 타고 있던 말도 다쳤다.')] },
    { turn: 2, talk: [record('삼국지 조홍전', 'caohong', '천하에 이 홍은 없어도 되지만, 당신은 없어서는 안 됩니다. 제 말을 타십시오!'), guideBy('caohong')('동쪽 나루가 살길입니다. 앞을 막은 창병을 옆으로 비켜 가십시오.')] },
    { turn: 4, effects: [come('spear-1', 'spear-2')], talk: [record('삼국지 조홍전', null, '변수에 이르렀으나 물이 깊어 건널 수 없었다. 조홍이 물가를 따라가 배를 얻어 함께 건넜다.')] },
    { turn: 6, talk: [wuji(null, '서영은 조조의 군사가 적은데도 하루 종일 힘껏 싸우는 것을 보고, 산조는 쉽게 칠 수 없겠다 여기고 군사를 돌렸다.')] },
  ],
  focus: 'caocao',
};

// 용항의 밤. 새로 모은 군사들이 반란을 일으켜 장막에 불을 질렀다.
export const longkang = {
  title: '용항의 불타는 장막',
  goal: '목표: 반란병 우두머리 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  sideNames: { warlord: '반란병' },
  rows: [
    'f....cc....f',
    '............',
    '..c......c..',
    '..c......c..',
    '.....ff.....',
    '....f..f....',
    '..c......c..',
    '..c......c..',
    '............',
    'f....cc....f',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 5, 5], ['xiahoudun', 6, 5]),
    ...foes('warlord', 1, { infantry: '반란병', spear: '창 든 반란병', archer: '활 든 반란병' }, [
      ['mutineer', 10, 1, 3, 'hold'], ['infantry', 5, 2], ['infantry', 3, 5], ['spear', 8, 4], ['infantry', 5, 8], ['archer', 1, 4], ['archer', 9, 1, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[5, 6], [6, 6], [6, 7]], choose: pick('shihuan caohong renjun xiahouyuan caoren yuejin') },
  win: beat('mutineer'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '조조는 하후돈 등과 양주로 가서 군사 사천여 명을 얻었다. 돌아오다 용항에 이르렀을 때 많은 군사가 배반했다.'), weishu(null, '군사들이 밤에 조조의 장막에 불을 질렀다. 조조가 직접 칼을 들고 수십 명을 베자, 나머지가 흩어져 겨우 영채를 나올 수 있었다.')] },
    { turn: 2, talk: [guideBy('xiahoudun')('사방에서 옵니다. 등을 맞대고 막은 뒤에 우두머리에게 갑시다.')] },
    { turn: 4, effects: [come('mutineer', 'archer-2')], talk: [weishu(null, '배반하지 않은 사람은 오백여 명이었다.'), adapted('caocao', '오백이면 충분하다. 다시 모으면 된다.')] },
  ],
  focus: 'caocao',
};

// 복양. 흑산의 백요를 깨뜨리고 동군태수가 되었다.
export const baiyao = {
  title: '복양의 흑산 도적',
  goal: '목표: 백요 격파 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { warlord: '흑산적' },
  rows: [
    'ffmm......ff',
    'fm.........f',
    '.....rr.....',
    '....rrrr....',
    '............',
    '............',
    '....rrrr....',
    '.....rr.....',
    'f.........mf',
    'ff......mmff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('warlord', 1, HEISHAN, [
      ['bairao', 10, 5, 3, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['cavalry', 8, 2], ['cavalry', 7, 8], ['archer', 9, 4], ['spear', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [2, 5], [1, 5], [1, 3]], choose: pick('xiahoudun caoren yuejin shihuan xiahouyuan renjun caohong') },
  win: beat('bairao'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [wuji(null, '191년, 흑산의 도적 우독과 백요, 휴고 등 십여만 명이 위군과 동군을 약탈했다. 동군태수 왕굉이 막지 못하자 조조가 군사를 이끌고 동군으로 들어갔다.'), guideBy('caocao')('물 사이의 좁은 길로 온다. 길목을 먼저 차지하는 쪽이 이긴다.')] },
    { turn: 4, effects: [come('bairao', 'spear-1')], talk: [adapted('bairao', '태수도 못 막는 우리를 떠돌이 장수가 막겠다고?')] },
  ],
  focus: 'caocao',
};

// 우독의 본거지. 손빈이 위나라를 쳐 조나라를 구한 꾀를 썼다.
export const heishan = {
  title: '비어 있는 산채',
  goal: '목표: 우독 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '흑산적' },
  rows: [
    'mmmmmmmmmmmmm',
    'mm..f...cccmm',
    'm.......c..cm',
    'f..mm...c..cm',
    '..mmmm.....cm',
    '...mm...c..cm',
    '........ccccm',
    'f....f......m',
    '..f.....mm..f',
    'ff.........ff',
    'fff.......fff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 6]),
    ...foes('warlord', 1, HEISHAN, [
      ['yudu', 9, 4, 3, 'hold'], ['infantry', 7, 4, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['spear', 8, 5, 0, 'guard'], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['cavalry', 6, 10], ['cavalry', 7, 10], ['infantry', 5, 1],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 6], [2, 7], [1, 7], [3, 7], [1, 5]], choose: pick('xiahoudun caoren yuejin shihuan xiahouyuan renjun caohong') },
  win: beat('yudu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '192년 봄, 우독이 동무양을 쳤다. 조조는 성을 구하러 가지 않고 서쪽 산으로 들어가 우독의 본거지를 쳤다.'), weishu('caocao', '손빈은 조나라를 구하려고 위나라를 쳤다. 우리가 서쪽으로 간다는 말을 듣고 적이 돌아오면 무양은 저절로 풀린다. 돌아오지 않으면 본거지를 깨뜨릴 수 있고, 적은 결코 무양을 빼앗지 못한다.')] },
    { turn: 4, effects: [come('yudu', 'infantry-1', 'spear-1', 'spear-2', 'archer-1', 'archer-2')], talk: [wuji(null, '우독은 이 소식을 듣고 무양을 버리고 돌아왔다.'), adapted('yudu', '내 집을 털다니! 도적은 나인데 어찌 저놈이 도적질을 하느냐!')] },
  ],
  focus: 'caocao',
};

// 내황. 휴고와 흉노의 어부라를 잇달아 깨뜨렸다.
export const neihuang = {
  title: '내황의 흉노 기병',
  goal: '목표: 휴고와 어부라 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '휴고와 어부라' },
  rows: [
    'ff.........ff',
    'f...........f',
    '...f.........',
    '........f....',
    '.............',
    '....f........',
    '.........f...',
    '..f..........',
    '......f......',
    'f...........f',
    'ff.........ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('warlord', 1, { cavalry: '흉노 기병', horsearcher: '흉노 궁기병', infantry: '흑산 도적', spear: '흑산 창병' }, [
      ['suigu', 9, 2, 3], ['yufuluo', 11, 7, 3, 'hold'], ['infantry', 7, 2], ['spear', 8, 4], ['horsearcher', 8, 6], ['horsearcher', 9, 8], ['cavalry', 10, 6], ['cavalry', 11, 5, 0, 'hold'], ['horsearcher', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('xiahouyuan xiahoudun caoren yuejin shihuan renjun caohong') },
  win: beat('suigu', 'yufuluo'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '조조는 돌아오는 길을 노려 휴고를 치고, 다시 흉노의 어부라를 내황에서 쳐 모두 크게 깨뜨렸다.'), weishu(null, '어부라는 남선우의 아들이다. 한나라를 도우러 왔다가 본국에서 반란이 일어나 아버지가 죽자, 돌아가지 못하고 중원에 남아 노략질을 했다.')] },
    { turn: 2, talk: [guideBy('caocao')('궁기병은 바짝 붙은 기병에게 약하다. 멀리서 화살을 맞지 말고 파고들어라.')] },
    { turn: 5, effects: [come('yufuluo', 'cavalry-2', 'horsearcher-3')], talk: [adapted('yufuluo', '초원의 활이 어떤 것인지 보여 주어라!')] },
  ],
  focus: 'caocao',
};

// 수장. 청주 황건 백만과 싸우다 포신이 죽었다.
export const shouzhang = {
  title: '수장의 청주 황건',
  goal: '목표: 청주 황건 두령과 태평도 술사 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmf......fmm',
    'mf........fm',
    'f....ff....f',
    '............',
    '...f....f...',
    '............',
    '............',
    '...f....f...',
    '............',
    'f....ff....f',
    'mf........fm',
    'mmf......fmm',
  ],
  sides: ['wei', 'yellow'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['baoxin', 2, 6]),
    ...foes('yellow', 1, YELLOW, [
      ['qingzhouChief', 9, 5, 3, 'hold'], ['qingzhouPriest', 10, 6, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 8], ['spear', 6, 5], ['spear', 6, 6], ['cavalry', 7, 1], ['cavalry', 7, 10], ['archer', 7, 4], ['archer', 7, 7], ['infantry', 8, 6, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 4], [2, 7], [1, 4], [1, 7], [2, 5], [1, 6]], choose: pick('xiahoudun xiahouyuan caoren yuejin renjun shihuan caohong caochun') },
  win: beat('qingzhouChief', 'qingzhouPriest'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '청주의 황건 백만이 연주로 들어왔다. 자사 유대는 포신의 말을 듣지 않고 싸우다 죽었다. 포신 등이 조조를 맞아 연주목으로 삼고, 수장 동쪽에서 황건을 쳤다.'), weishu(null, '조조의 옛 군사는 적고 새 군사는 훈련이 모자라 모두 두려워했다. 조조는 갑옷을 입고 몸소 장수와 군사를 돌아보며 상과 벌을 분명히 밝혔다.')] },
    { turn: 3, talk: [weishu('qingzhouPriest', '예전에 제남에 있을 때 신단을 헐었으니, 그 길은 우리의 중황태일과 같았다. 도를 아는 듯하더니 어찌 이제 헤매는가. 한나라의 운은 다했고 황가가 마땅히 서리라!')] },
    { turn: 4, effects: [come('qingzhouChief', 'qingzhouPriest', 'infantry-3', 'infantry-4')], talk: [wuji(null, '포신이 힘껏 싸우다 죽고서야 겨우 적을 깨뜨렸다.'), adapted('baoxin', '이 난을 끝낼 사람은 그대요. 여기는 내가 막겠소!')] },
    { turn: 6, effects: [weaken(0.9, 'qingzhouChief', 'infantry-3', 'infantry-4')], talk: [weishu(null, '조조는 숨은 군사를 두고 밤낮으로 싸웠다. 싸울 때마다 적을 사로잡으니, 적이 마침내 물러났다.')] },
  ],
  focus: 'caocao',
};

// 광정. 유상을 치자 원술이 구하러 왔다.
export const kuangting = {
  title: '광정의 원술',
  goal: '목표: 유상과 원술 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '원술' },
  rows: [
    'ff........fff',
    'f..........ff',
    '.....ccc.....',
    '.....c.......',
    '.....c.c.....',
    '.............',
    '.............',
    '...f.....f...',
    '..........f..',
    'f...........f',
    'ff.........ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('warlord', 1, YUAN, [
      ['liuxiang', 6, 3, 3, 'hold'], ['yuanshu', 11, 5, 3, 'hold'], ['infantry', 5, 5], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 2, 0, 'hold'], ['cavalry', 9, 4], ['cavalry', 9, 6], ['archer', 10, 5], ['spear', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold', '어부라의 남은 기병'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('yujin caoren xiahoudun manchong chengyu yuejin xiahouyuan renjun') },
  win: beat('liuxiang', 'yuanshu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '193년 봄, 유표가 양식 길을 끊자 원술이 진류로 들어와 봉구에 머물렀다. 흑산의 남은 도적과 어부라가 원술을 도왔다. 원술은 유상을 광정에 두었다.'), guideBy('caocao')('유상을 치면 원술이 나온다. 성에 숨은 적을 밖에서 싸우게 만들어라.')] },
    { turn: 4, effects: [come('yuanshu', 'spear-2', 'cavalry-3')], talk: [wuji(null, '조조가 유상을 치자 원술이 구하러 왔다. 싸워서 크게 깨뜨렸다.'), adapted('yuanshu', '환관의 손자가 감히 사세삼공의 앞을 막느냐!')] },
  ],
  focus: 'caocao',
};

// 태수. 봉구, 양읍, 태수, 영릉으로 육백 리를 쫓았다.
export const taishou = {
  title: '물에 잠긴 태수성',
  goal: '목표: 원술 격파 · 조조가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  sideNames: { warlord: '원술' },
  rows: [
    'f....rrr....f',
    '....rr.rr....',
    '...rr...rr...',
    '....ccccccc..',
    '....c.....c..',
    '..........c..',
    '....c.....c..',
    '....cccc.cc..',
    '..f..........',
    'f.........f..',
    'ff.........ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('warlord', 1, YUAN, [
      ['yuanshu', 9, 5, 3, 'hold'], ['spear', 4, 5, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['archer', 6, 3, 0, 'hold'], ['archer', 6, 5, 0, 'hold'], ['cavalry', 8, 8], ['cavalry', 10, 9], ['spear', 8, 5, 0, 'hold'], ['archer', 9, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: pick('caoren yujin xiahoudun chengyu manchong yuejin xiahouyuan renjun') },
  win: beat('yuanshu'),
  lose: fall('caocao'),
  bonus: within(10),
  turns: [
    { turn: 1, talk: [wuji(null, '원술은 봉구로 물러났다. 조조가 에워싸기 전에 양읍으로 달아나자, 태수까지 쫓아가 도랑을 터서 성에 물을 댔다.')] },
    { turn: 3, effects: [startle('warlord'), weaken(0.9, 'spear-1', 'infantry-1', 'infantry-2')], talk: [adapted('caocao', '물길을 열어라!'), guideBy('caocao')('성안이 어지러워졌다. 지금 문을 밀고 들어간다.')] },
    { turn: 5, effects: [come('yuanshu', 'spear-2', 'archer-3')], talk: [wuji(null, '원술은 영릉으로 달아나고, 조조가 또 쫓자 구강으로 달아났다.')] },
  ],
  focus: 'caocao',
};
