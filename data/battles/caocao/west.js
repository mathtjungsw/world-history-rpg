import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';
import { disputed } from '../../stories/lines.js';

// 211년부터 219년까지. 『삼국지』 무제기와 허저전, 장로전, 조운전, 감녕전, 배송지 주를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const wuji = (by, text) => record('삼국지 무제기', by, text);
const cao = (by, text) => record('삼국지 주 조만전', by, text);
const GUAN = { cavalry: '서량 기병', spear: '관서 장창병', infantry: '관서 보병', archer: '관서 궁병', horsearcher: '강족 궁기병' };
const WU = { infantry: '강동 보병', spear: '강동 창병', archer: '강동 궁병', cavalry: '강동 기병' };

// 동관. 강을 건너는 뒤끝을 마초가 덮쳤다. 허저가 안장을 방패 삼아 배를 저었다.
export const tongguan = {
  title: '동관의 나루',
  goal: '목표: 조조가 북쪽 나루에 도착 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '강을 건넜다', verb: '강을 건넘' },
  rows: [
    'rrrrr...rrrrr',
    'rrrrr...rrrrr',
    'f...........f',
    '...f.....f...',
    '.............',
    '.....c.......',
    '.......c.....',
    '.............',
    '...f.....f...',
    'f...........f',
    'mmf.......fmm',
    'mmmm.....mmmm',
  ],
  sides: ['wei', 'guanzhong'],
  units: [
    ...own('wei', 1, ['caocao', 6, 9], ['xuchu', 6, 10]),
    ...foes('guanzhong', 1, GUAN, [
      ['machao', 6, 11, 4], ['cavalry', 4, 11], ['cavalry', 8, 11], ['cavalry', 0, 7], ['cavalry', 12, 7], ['horsearcher', 0, 5], ['horsearcher', 12, 5], ['spear', 5, 1, 1, 'hold'], ['spear', 7, 1, 1, 'hold'], ['infantry', 6, 1, 1, 'hold'], ['cavalry', 2, 2, 0, 'guard'], ['cavalry', 10, 2, 0, 'guard'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[5, 9], [7, 9], [5, 8], [7, 8], [6, 8]], choose: pick('zhanghe caoxiu jiaxu yujin caoren xiahouyuan wenpin wupu') },
  win: [{ type: 'reach', unit: 'caocao', cells: [[5, 0], [6, 0], [7, 0]] }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [cao(null, '211년, 조조가 강을 건너려고 앞 부대를 먼저 보냈을 때 마초가 갑자기 들이닥쳤다. 조조는 그래도 걸상에 앉아 일어나지 않았다.'), guideBy('xuchu')('적이 많습니다. 군사는 모두 건넜으니 이제 가셔야 합니다!')] },
    { turn: 3, effects: [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], talk: [wuji(null, '교위 정비가 소와 말을 풀어 놓았다. 적이 소와 말을 붙잡으려 어지러워진 틈에 조조가 건널 수 있었다.')] },
    { turn: 5, effects: [come('cavalry-5', 'cavalry-6')], talk: [record('삼국지 허저전', null, '화살이 비처럼 쏟아졌다. 허저는 왼손으로 말안장을 들어 조조를 가리고, 오른손으로 배를 저었다.')] },
    { turn: 7, talk: [cao(null, '장수들은 조조가 어디 있는지 몰라 두려워하다가, 만나자 슬퍼하고 기뻐하며 눈물을 흘리는 이도 있었다.'), cao('caocao', '오늘 하마터면 저 작은 도적에게 곤란을 당할 뻔했구나!')] },
  ],
  focus: 'caocao',
};

// 위수 남쪽. 하룻밤에 모래성을 쌓고 야습을 기다렸다.
export const sandcity = {
  title: '위수의 모래성',
  goal: '목표: 관서군의 야습을 7턴 동안 버티기 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  victory: { title: '모래성을 지켰다', verb: '버팀', report: '얼어붙은 모래성에서 야습을 물리침' },
  rows: [
    'rrrrrr..rrrrrr',
    'rrr........rrr',
    '..............',
    '....ccc.ccc...',
    '....c.....c...',
    '..............',
    '....c.....c...',
    '....ccc.ccc...',
    '..............',
    'f............f',
    'ff...f..f...ff',
  ],
  sides: ['wei', 'guanzhong'],
  units: [
    ...own('wei', 1, ['caocao', 7, 5], ['xuhuang', 7, 6]),
    ...foes('guanzhong', 1, GUAN, [
      ['machao', 7, 10, 3], ['hansui', 12, 7, 2], ['likan', 1, 7, 2], ['cavalry', 3, 9], ['cavalry', 11, 9], ['spear', 6, 9], ['spear', 8, 9], ['infantry', 1, 5], ['horsearcher', 13, 5], ['cavalry', 1, 3], ['horsearcher', 12, 2],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[6, 5], [8, 5], [6, 6], [8, 6], [7, 4]], choose: pick('xuchu zhanghe caoxiu jiaxu yujin caoren xiahouyuan wenpin wupu') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'guanzhong' }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [cao(null, '조조의 군사가 위수를 건널 때마다 마초의 기병이 부딪쳐 와 영채를 세울 수 없었다. 땅에 모래가 많아 보루도 쌓지 못했다. 누자백이 말했다. “날이 차니 모래로 성을 쌓고 물을 부으면 하룻밤에 이룰 수 있습니다.”')] },
    { turn: 3, effects: [startle('guanzhong')], talk: [wuji(null, '적이 밤에 영채를 치자, 숨겨 둔 군사가 쳐서 깨뜨렸다.')] },
    { turn: 5, talk: [record('삼국지 배송지 주', null, '배송지는 “9월이면 물이 아직 얼지 않을 때”라는 의심을 적고, 그해 윤달이 있었으니 매우 추웠을 수도 있다고 풀이했다.')] },
  ],
  focus: 'caocao',
};

// 위남. 가벼운 군사로 오래 싸운 뒤 호기로 양쪽을 쳤다.
export const weinan = {
  title: '위남의 결전',
  goal: '목표: 마초와 한수, 성의, 이감 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ff...........ff',
    'f.............f',
    '......f........',
    '...............',
    '...f......f....',
    '...............',
    '...............',
    '...f......f....',
    '...............',
    '......f........',
    'f.............f',
    'ff...........ff',
  ],
  sides: ['wei', 'guanzhong'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['xuchu', 2, 6]),
    ...foes('guanzhong', 1, GUAN, [
      ['machao', 9, 4, 4], ['hansui', 13, 6, 3, 'hold'], ['chengyi', 8, 2, 2], ['likan', 8, 8, 2], ['pangde', 11, 7, 3], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 9, 1], ['cavalry', 9, 9], ['horsearcher', 10, 3], ['horsearcher', 11, 5], ['yangqiu', 13, 4, 2, 'hold'], ['cavalry', 12, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 4], [2, 5], [2, 7], [1, 4], [1, 6], [2, 3]], choose: pick('zhanghe xuhuang caoxiu jiaxu caoren yujin xiahouyuan wenpin xunyou wupu') },
  win: beat('machao', 'hansui', 'chengyi', 'likan'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '조조와 한수가 말을 나란히 하고 오래 이야기하고, 글자를 고친 듯한 편지까지 보내자 마초 등이 한수를 의심했다. 조조는 날을 정해 싸웠다.')] },
    { turn: 2, talk: [record('삼국지 허저전', 'machao', '공에게 호후가 있다던데, 어디 있소?'), record('삼국지 허저전', null, '조조가 허저를 돌아보며 가리켰다. 허저가 눈을 부릅뜨니 마초가 감히 움직이지 못했다.')] },
    { turn: 5, effects: [weaken(0.9, 'machao', 'chengyi', 'likan'), come('hansui', 'yangqiu', 'cavalry-3')], talk: [wuji(null, '먼저 가벼운 군사로 싸움을 걸어 한참을 끌다가, 호랑이 같은 기병을 풀어 양쪽에서 쳐 크게 깨뜨렸다. 성의와 이감 등을 베었다. 한수와 마초는 양주로 달아났다.')] },
  ],
  focus: 'caocao',
};

// 유수구. 강 서쪽 영채를 깨뜨리고 공손양을 사로잡았다.
export const ruxu = {
  title: '유수구의 강서 영채',
  goal: '목표: 공손양 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ff.......rrrrr',
    'f......cc.rrrr',
    '.......c...rrr',
    '...f...c...rrr',
    '...........rrr',
    '...........rrr',
    '...f...c...rrr',
    '.......c...rrr',
    'f......cc.rrrr',
    'ff.......rrrrr',
  ],
  sides: ['wei', 'wu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('wu', 1, WU, [
      ['gongsunyang', 9, 4, 3, 'hold'], ['ganning', 10, 6, 3, 'hold'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['infantry', 5, 2], ['infantry', 5, 7], ['cavalry', 9, 6, 0, 'hold', '감녕의 날랜 군사'], ['archer', 10, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [1, 3], [1, 5], [1, 6]], choose: pick('xuchu zhangliao zhanghe caoxiu yuejin xunyou xuhuang lidian jiaxu wupu') },
  win: beat('gongsunyang'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '213년 정월, 조조는 유수구로 나아가 강 서쪽에 있는 손권의 영채를 공격했다.')] },
    { turn: 3, effects: [come('ganning', 'cavalry-1')], talk: [
      disputed('삼국지 감녕전·오주전', null, '감녕전은 유수구 야습이 어느 해였는지 밝히지 않는다. 이 편에서는 213년, 감녕 편에서는 217년 원정에 이 야습을 배치했다.'),
      record('삼국지 감녕전 주 강표전', null, '감녕이 날랜 군사 백여 명을 뽑아 밤에 조조의 영채를 습격했다. 적이 놀라 북을 치고 횃불을 별처럼 들었을 때, 감녕은 이미 돌아가 있었다.'),
    ] },
    { turn: 5, effects: [come('gongsunyang', 'archer-3')], talk: [adapted('gongsunyang', '강을 등지고 어디로 물러나겠는가. 앞으로 나가라!')] },
  ],
  focus: 'caocao',
};

// 하지. 험한 곳을 믿고 따르지 않은 저족의 왕 두무를 쳤다.
export const hechi = {
  title: '하지의 저왕',
  goal: '목표: 두무 격파 · 조조가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  sideNames: { guanzhong: '저족' },
  rows: [
    'mmmmmmmmmmmmm',
    'mmf...mm..mmm',
    'mf.........mm',
    'f....m......m',
    '....mmm.....m',
    '.............',
    '.............',
    '....mmm.....m',
    'f....m......m',
    'mf.........mm',
    'mmf...mm..mmm',
  ],
  sides: ['wei', 'guanzhong'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('guanzhong', 1, { infantry: '저족 전사', spear: '저족 창병', archer: '저족 궁수', cavalry: '저족 기병', horsearcher: '강족 궁기병' }, [
      ['doumao', 11, 5, 4, 'hold'], ['infantry', 6, 5], ['infantry', 6, 6], ['spear', 8, 4, 0, 'guard'], ['spear', 8, 7, 0, 'guard'], ['archer', 5, 3, 0, 'hold'], ['archer', 5, 8, 0, 'hold'], ['infantry', 7, 2], ['infantry', 7, 9], ['archer', 10, 4, 0, 'hold'], ['archer', 10, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 6], [1, 6], [1, 4], [1, 7]], choose: pick('xuchu zhanghe xiahouyuan caoxiu xuhuang xiahoudun jiaxu wenpin wupu') },
  win: beat('doumao'),
  lose: fall('caocao'),
  bonus: within(10),
  turns: [
    { turn: 1, talk: [wuji(null, '215년, 조조가 장로를 치러 서쪽으로 갔다. 하지에 이르니 저족의 왕 두무가 만여 명을 거느리고 험한 곳을 믿어 따르지 않았다.')] },
    { turn: 4, effects: [come('doumao', 'spear-1', 'spear-2', 'archer-3', 'archer-4')], talk: [wuji(null, '5월, 조조가 쳐서 모두 죽였다.'), adapted('doumao', '이 산은 우리 할아버지의 산이다. 길을 빌려줄 수 없다!')] },
  ],
  focus: 'caocao',
};

// 양평관. 물러나는 척했다가 밤에 다시 덮쳤다. 사슴 떼가 영채를 무너뜨렸다는 기록도 있다.
export const yangping = {
  title: '양평관의 밤',
  goal: '목표: 장위와 양앙, 양임 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  sideNames: { guanzhong: '장로' },
  rows: [
    'mmmmmmmmmm..mmm',
    'mmff...mcc...mm',
    'mf......c....fm',
    'f.......c.....m',
    '....f.........m',
    '........c......',
    '........c......',
    '....f.........m',
    'f.......c.....m',
    'mf......c....fm',
    'mmff...mcc...mm',
    'mmmmmmmmmm..mmm',
  ],
  sides: ['wei', 'guanzhong'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('guanzhong', 1, { infantry: '한중 보병', spear: '한중 창병', archer: '한중 궁병', cavalry: '한중 기병' }, [
      ['zhangwei', 12, 5, 4, 'hold'], ['yangang', 9, 4, 2, 'hold'], ['yangren', 9, 7, 2, 'hold'], ['spear', 8, 4, 0, 'guard'], ['spear', 8, 7, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 9, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 9], ['infantry', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 4], [2, 5], [2, 6], [2, 7], [1, 4], [1, 6], [1, 7]], choose: pick('xuchu zhanghe xiahouyuan caoxiu jiaxu xuhuang xiahoudun wenpin caohong wupu') },
  win: beat('zhangwei', 'yangang', 'yangren'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '7월, 양평에 이르렀다. 장로의 아우 장위와 양앙 등이 산을 가로질러 십여 리에 성을 쌓고 지켜, 쳐도 빼앗을 수 없었다. 조조가 군사를 물리자 적은 지키던 군사를 흩었다.')] },
    { turn: 3, effects: [startle('guanzhong')], talk: [record('삼국지 주 세어', null, '밤에 큰 사슴 수천 마리가 장위의 영채를 들이받아 무너뜨리니 군사들이 크게 놀랐다. 길을 잘못 든 조조의 군사가 북과 뿔피리를 울리자, 장위는 대군이 덮친 줄 알았다.')] },
    { turn: 5, effects: [come('zhangwei', 'yangang', 'yangren', 'infantry-3')], talk: [wuji(null, '조조는 몰래 군사를 보내 험한 길을 타고 밤에 덮쳐 양임을 베었다. 장위가 달아나고 장로는 파중으로 떠났다.')] },
  ],
  focus: 'caocao',
};

// 두 번째 유수구. 손권이 물러났다.
export const ruxuAgain = {
  title: '다시 유수구',
  goal: '목표: 손권과 주태를 물리침 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '손권이 물러났다', verb: '손권을 물리침' },
  rows: [
    'ff........rrrrr',
    'f..........rrrr',
    '......cccc..rrr',
    '...f..c........',
    '......c........',
    '...............',
    '...............',
    '......c........',
    '...f..c........',
    '......cccc..rrr',
    'f..........rrrr',
    'ff........rrrrr',
  ],
  sides: ['wei', 'wu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('wu', 1, WU, [
      ['sunquan', 12, 5, 4, 'hold'], ['zhoutai', 9, 5, 4, 'guard'], ['ganning', 8, 1, 3], ['spear', 6, 5, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 8, 0, 'hold'], ['infantry', 5, 2], ['infantry', 5, 9], ['cavalry', 8, 10], ['infantry', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [2, 7]], choose: pick('xuchu zhangliao pangde zhanghe caoxiu yuejin xuhuang xiahoudun wenpin jiaxu wupu') },
  win: beat('sunquan', 'zhoutai'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '217년 2월, 조조는 강 서쪽 학계에 머물렀다. 손권이 유수구에 성을 쌓고 막아 지키자 바짝 다가가 쳤다. 손권이 물러나 달아났다.')] },
    { turn: 5, effects: [come('sunquan', 'zhoutai', 'infantry-3', 'archer-3')], talk: [record('삼국지 주태전', null, '손권은 주태에게 옷을 벗게 하고 상처를 하나하나 가리키며 물었다. 주태는 싸운 곳을 기억해 대답했다. 손권이 팔을 잡고 눈물을 흘렸다.')] },
  ],
  focus: 'caocao',
};

// 한수. 조운이 영채의 문을 열고 깃발을 눕힌 채 기다렸다. 조조는 한중을 두고 돌아갔다.
export const hanshui = {
  title: '한수의 빈 영채',
  goal: '목표: 한중의 군사가 떠날 때까지 8턴 동안 버티기 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '한중에서 돌아가다', verb: '버팀', report: '한중의 군사를 모두 데리고 물러남' },
  rows: [
    'mmmf......fmmm',
    'mmf........fmm',
    'mf....rr....fm',
    'f.....rr.....f',
    '..............',
    '..............',
    'f.....rr.....f',
    'mf....rr....fm',
    'mmf...rr...fmm',
    'mmmf.....ffmmm',
  ],
  sides: ['wei', 'shu'],
  units: [
    ...own('wei', 1, ['caocao', 2, 5], ['xuhuang', 3, 4]),
    ...foes('shu', 1, { infantry: '촉군 보병', spear: '촉군 창병', archer: '촉군 궁병', cavalry: '촉군 기병' }, [
      ['zhaoyun', 9, 4, 4], ['huangzhong', 10, 6, 3], ['liubei', 12, 4, 3, 'hold'], ['fazheng', 12, 5, 2, 'hold'], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 9, 5], ['infantry', 9, 1], ['cavalry', 8, 8], ['archer', 10, 3], ['archer', 10, 5], ['cavalry', 11, 7], ['spear', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 5], [4, 4], [4, 5], [2, 4], [3, 3], [3, 6]], choose: pick('xuchu zhanghe pangde caoxiu zhangliao xiahoudun wenpin jiaxu caohong wupu') },
  win: [{ type: 'after', turn: 8 }, { type: 'rout', side: 'shu' }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '219년, 유비가 정군산에서 하후연을 죽였다. 3월에 조조가 야곡을 나와 한중에 이르렀으나, 유비는 험한 곳에 기대어 싸우지 않았다.')] },
    { turn: 3, talk: [record('삼국지 주 조운별전', null, '황충이 조조의 양식을 빼앗으러 갔다가 돌아오지 않았다. 조운이 수십 기로 나가 살피다 조조의 대군과 마주쳐, 싸우며 물러나기를 거듭했다.')] },
    { turn: 5, effects: [come('liubei', 'fazheng', 'spear-3')], talk: [record('삼국지 주 조운별전', null, '조운은 영채로 돌아와 문을 활짝 열고 깃발을 눕히고 북을 멈추게 했다. 조조의 군사는 매복이 있을까 두려워 물러났다. 그때 북소리가 하늘을 울리고 쇠뇌가 쏟아졌다.')] },
    { turn: 7, talk: [adapted('caocao', '저 늙은 말이 산을 끼고 움직이지 않는구나. 한중은 닭갈비다. 돌아가자.')] },
  ],
  focus: 'caocao',
};
