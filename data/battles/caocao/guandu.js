import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 200년부터 201년까지. 『삼국지』 무제기와 관우전, 장료전, 순유전, 가후전, 배송지 주의 조만전을 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const wuji = (by, text) => record('삼국지 무제기', by, text);
const cao = (by, text) => record('삼국지 주 조만전', by, text);
const YUAN = { infantry: '원소의 보병', spear: '원소의 창병', archer: '원소의 궁병', cavalry: '원소의 기병' };
const LIU = { infantry: '유비의 보병', spear: '유비의 창병', archer: '유비의 궁병', cavalry: '유비의 기병' };

// 소패. 원소가 움직이기 전에 유비를 쳤다.
export const xiaopei = {
  title: '소패의 유비',
  goal: '목표: 유비와 하후박 격파 · 조조가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  rows: [
    'ff.........fff',
    'f....f......ff',
    '........ccc..f',
    '..f.......c...',
    '..........c...',
    '........c.....',
    '..........c...',
    '..f.......c...',
    '........ccc..f',
    'f....f......ff',
    'ff.........fff',
  ],
  sides: ['wei', 'shu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('shu', 1, LIU, [
      ['liubei', 9, 5, 3, 'hold'], ['xiahoubo', 7, 4, 2], ['zhangfei', 7, 7, 2], ['infantry', 6, 3], ['spear', 7, 5], ['cavalry', 7, 1], ['cavalry', 7, 9], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['spear', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('guojia zhangliao xuchu xuhuang caoren yuejin xunyou lidian xiahouyuan renjun') },
  win: beat('liubei', 'xiahoubo'),
  lose: fall('caocao'),
  bonus: within(10),
  turns: [
    { turn: 1, talk: [wuji(null, '200년 정월, 장수들이 말했다. “공과 천하를 다투는 이는 원소입니다. 지금 원소가 오려는데 버려두고 동쪽으로 가면, 원소가 뒤를 칠 것입니다.”'), wuji('caocao', '유비는 뛰어난 인물이다. 지금 치지 않으면 뒷날 반드시 근심이 된다. 원소는 뜻은 크나 일을 보는 것이 더디니 움직이지 않을 것이다.')] },
    { turn: 4, effects: [come('liubei', 'archer-1', 'archer-2', 'spear-2')], talk: [record('삼국지 주 위서', null, '유비는 조조가 원소를 맞느라 동쪽으로 올 수 없다고 여겼다. 기병을 보내 살피니 조조의 깃발이 보였다. 유비는 크게 놀라 무리를 버리고 달아났다.')] },
  ],
  focus: 'caocao',
};

// 하비. 홀로 남은 관우를 에워쌌다.
export const xiapiGuan = {
  title: '하비의 관우',
  goal: '목표: 관우 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '관우가 항복했다', verb: '관우를 사로잡음' },
  rows: [
    'ffmmm.....ff',
    'f.mm.......f',
    '..m....cc...',
    '......c..c..',
    '......c.....',
    '......c.....',
    '......c..c..',
    '..m....cc...',
    'f.mm.......f',
    'ffmmm.....ff',
  ],
  sides: ['wei', 'shu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4], ['zhangliao', 2, 5]),
    ...foes('shu', 1, { infantry: '하비 수비병', spear: '하비 창병', archer: '하비 궁병', cavalry: '관우의 기병' }, [
      ['guanyu', 8, 4, 4, 'hold'], ['spear', 5, 3], ['spear', 5, 6], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 9, 1], ['cavalry', 9, 8],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 4], [1, 5], [3, 4]], choose: pick('xuchu guojia xuhuang caoren yuejin xiahouyuan renjun') },
  win: beat('guanyu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 관우전', null, '조조가 유비를 치자 유비는 원소에게 달아났다. 하비를 지키던 관우는 홀로 남았다.'), guideBy('zhangliao')('운장은 정면으로는 이기기 어렵습니다. 둘러싸고 힘이 빠지기를 기다리십시오.')] },
    { turn: 4, effects: [come('guanyu', 'archer-1', 'archer-2')], talk: [adapted('guanyu', '형님의 가족이 성안에 있다. 한 걸음도 물러나지 않는다!')] },
    { turn: 6, effects: [weaken(0.88, 'guanyu')], talk: [record('삼국지 관우전', null, '조조는 관우를 사로잡아 돌아와 편장군으로 삼고 매우 두텁게 대했다.')] },
  ],
  focus: 'caocao',
};

// 백마. 연진으로 건너는 척하고 가볍게 달려 안량을 쳤다. 관우가 깃발과 덮개를 보고 말을 달렸다.
export const baima = {
  title: '백마의 안량',
  goal: '목표: 안량 격파 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  rows: [
    'rrrr......rrrr',
    'rr..........rr',
    'f............f',
    '....f.........',
    '.........f....',
    '..............',
    '..............',
    '.........f....',
    '....f.........',
    'f............f',
    'ff...f...f..ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['zhangliao', 2, 4], ['guanyu', 2, 6]),
    ...foes('hebei', 1, YUAN, [
      ['yanliang', 11, 5, 4, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 8], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 5, 0, 'guard'], ['infantry', 10, 5, 0, 'guard'], ['archer', 9, 2], ['archer', 9, 8], ['spear', 10, 4, 0, 'hold'], ['spear', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 5], [1, 4], [1, 6], [2, 7]], choose: pick('xuhuang xuchu caoren xunyou lidian yuejin renjun') },
  win: beat('yanliang'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [wuji(null, '원소가 안량을 보내 백마에서 동군태수 유연을 쳤다. 순유가 말했다. “군사가 적으니 적의 형세를 나누어야 합니다. 연진에서 강을 건너는 척하면 원소가 서쪽으로 응할 것입니다. 그때 가볍게 백마를 덮치면 안량을 잡을 수 있습니다.”')] },
    { turn: 5, effects: [come('yanliang', 'spear-2', 'spear-3')], talk: [wuji(null, '십여 리 앞까지 이르자 안량이 크게 놀라 나와 싸웠다. 조조는 장료와 관우를 앞세웠다.')] },
    { turn: 6, effects: [weaken(0.88, 'yanliang')], talk: [record('삼국지 관우전', null, '관우가 안량의 깃발과 수레 덮개를 바라보고는 말을 채찍질해, 만 명의 무리 가운데서 안량을 찌르고 그 머리를 베어 돌아왔다. 원소의 장수 가운데 당해 내는 이가 없었다.')] },
  ],
  focus: 'caocao',
};

// 연진. 안장을 풀고 말을 놓아 짐수레를 미끼로 삼았다.
export const yanjin = {
  title: '연진의 미끼',
  goal: '목표: 문추 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'rrrrrr....rrr',
    'f..........rr',
    '...........f.',
    '.............',
    '.............',
    '.....f...f...',
    '.............',
    '...mm........',
    '..mmmm.......',
    'f..mm.......f',
    'ff.........ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 2, 5], ['xunyou', 1, 6]),
    ...foes('hebei', 1, YUAN, [
      ['wenchou', 10, 4, 4], ['cavalry', 7, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 8, 8], ['cavalry', 9, 3], ['horsearcher', 9, 6, 0, undefined, '원소의 궁기병'], ['horsearcher', 11, 6, 0, undefined, '원소의 궁기병'], ['cavalry', 11, 2, 0, 'hold', '유비의 기병'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 5]], choose: pick('xuhuang guanyu zhangliao xuchu caoren yuejin lidian') },
  win: beat('wenchou'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '원소가 강을 건너 쫓아왔다. 조조는 남쪽 비탈 아래 진을 치고 망보는 이를 세웠다. “오륙백 기입니다.” 잠시 뒤 “기병이 더 늘고, 보병은 셀 수도 없습니다.”'), wuji('caocao', '더 말하지 마라. 안장을 풀고 말을 놓아라.')] },
    { turn: 2, talk: [wuji('xunyou', '이것이 적을 낚는 미끼인데, 어찌 물러나겠소.'), guideBy('xunyou')('적은 모두 기병입니다. 보병과 책략으로 발을 묶으면 됩니다.')] },
    { turn: 4, effects: [weaken(0.88, 'wenchou', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], talk: [wuji(null, '적의 기병이 점점 늘어 짐수레로 흩어져 달려들었다.'), wuji('caocao', '이제 됐다!'), wuji(null, '모두 말에 올랐다. 육백 기도 되지 않았으나 크게 깨뜨리고 문추를 베었다.')] },
  ],
  focus: 'caocao',
};

// 관도. 토산과 땅굴, 벽력거로 버텼다.
export const guanduSiege = {
  title: '관도의 토산',
  goal: '목표: 원소의 공격을 8턴 동안 버티기 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '관도를 지켰다', verb: '버팀', report: '토산과 땅굴의 공격을 막아 냄' },
  rows: [
    'f....m....m...f',
    '....mmm..mmm...',
    '...............',
    '.....cc.cc.....',
    '....cc...cc....',
    '....c.....c....',
    '...............',
    '....c.....c....',
    '....cc...cc....',
    'f.............f',
    'ff...........ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 7, 6], ['yujin', 7, 4]),
    ...foes('hebei', 1, YUAN, [
      ['zhanghe', 7, 0, 2], ['gaolan', 12, 2, 2], ['archer', 5, 1, 1, undefined, '토산의 궁병'], ['archer', 10, 1, 1, undefined, '토산의 궁병'], ['infantry', 3, 2], ['infantry', 11, 3], ['spear', 7, 2], ['spear', 1, 5], ['spear', 13, 6], ['cavalry', 1, 8], ['cavalry', 13, 8], ['infantry', 6, 10, 0, 'hold', '땅굴의 군사'], ['infantry', 8, 10, 0, 'hold', '땅굴의 군사'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[6, 5], [8, 5], [5, 6], [9, 6], [6, 7], [8, 7]], choose: pick('xuchu caohong xuhuang caoren zhangliao xunyou yuejin manchong lidian jiaxu renjun') },
  win: [{ type: 'after', turn: 8 }, { type: 'rout', side: 'hebei' }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '원소가 관도로 다가와 토산을 쌓고 땅굴을 팠다. 조조도 안에서 똑같이 하여 맞섰다. 원소가 영채 안으로 활을 쏘니 화살이 비처럼 쏟아져, 다니는 이마다 방패를 뒤집어썼다.'), record('삼국지 우금전', null, '군사들이 두려워하자 우금이 토산을 맡아 힘껏 싸우니 기세가 더욱 올랐다.')] },
    { turn: 4, effects: [weaken(0.88, 'archer-1', 'archer-2')], talk: [record('삼국지 원소전', null, '조조가 돌을 날리는 수레를 만들어 원소의 망루를 쏘아 모두 깨뜨렸다. 원소의 군사들은 이를 벽력거라고 불렀다.')] },
    { turn: 5, effects: [come('infantry-3', 'infantry-4')], talk: [record('삼국지 원소전', null, '원소가 땅굴을 파서 본영을 습격하려 했다. 조조는 안에 긴 구덩이를 파서 막았다.')] },
    { turn: 7, talk: [wuji(null, '조조는 양식을 나르는 이들을 보고 말했다.'), wuji('caocao', '보름만 있으면 너희를 위해 원소를 깨뜨리겠다. 다시는 너희를 고생시키지 않겠다.')] },
  ],
  focus: 'caocao',
};

// 오소. 원소의 깃발을 들고 땔나무를 안은 채 샛길로 가 군량을 불태웠다.
export const wuchao = {
  title: '오소의 불길',
  goal: '목표: 순우경 격파 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  theme: 'night',
  rows: [
    'fff......fffff',
    'ff..........ff',
    'f.....ccccc..f',
    '......c...c...',
    '..f...c...c...',
    '..........c...',
    '......c...c...',
    '......ccccc...',
    'f............f',
    'ff....f.....ff',
    'fff..fff..ffff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 3, 5], ['yuejin', 4, 5]),
    ...foes('hebei', 1, YUAN, [
      ['chunyuqiong', 9, 5, 3, 'hold'], ['suiyuanjin', 7, 5, 2, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 9, 3, 0, 'hold'], ['hanjuzi', 0, 1, 2, 'hold'], ['cavalry', 0, 3, 0, 'hold', '원소의 구원 기병'], ['cavalry', 0, 8, 0, 'hold', '원소의 구원 기병'], ['cavalry', 1, 9, 0, 'hold', '원소의 구원 기병'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[4, 4], [4, 6], [3, 4], [3, 6], [4, 3]], choose: pick('xuchu xuhuang zhangliao lidian caoren yujin shihuan renjun') },
  win: beat('chunyuqiong', 'suiyuanjin'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [cao(null, '날랜 보병과 기병을 뽑아 모두 원소의 깃발을 들게 했다. 나뭇가지를 물리고 말의 입을 묶은 채 밤에 샛길로 나가며, 저마다 땔나무 한 묶음을 안았다. 묻는 이가 있으면 이렇게 대답했다. “조조가 뒤를 칠까 하여 원공께서 군사를 보내 지키게 하셨소.”')] },
    { turn: 3, effects: [startle('hebei')], talk: [cao(null, '이르러 진영을 에워싸고 크게 불을 놓으니, 안이 놀라 어지러워졌다.')] },
    { turn: 4, effects: [come('hanjuzi', 'cavalry-1', 'cavalry-2', 'cavalry-3')], talk: [adapted(null, '“적의 기병이 가까워집니다. 군사를 나누어 막으십시오!”'), wuji('caocao', '적이 등 뒤에 오거든 그때 말하라!')] },
    { turn: 6, effects: [come('chunyuqiong', 'infantry-2')], talk: [wuji(null, '군사들이 모두 죽기로 싸워 순우경 등을 크게 깨뜨리고 모두 베었다. 식량과 보물도 모두 불태웠다.')] },
  ],
  focus: 'caocao',
};

// 원소의 본영. 장합과 고람이 항복하자 전군이 무너졌다.
export const yuanCamp = {
  title: '무너지는 원소의 본영',
  goal: '목표: 원소와 원담, 곽도 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '관도의 승리', verb: '원소를 몰아냄' },
  rows: [
    'ff...........ff',
    'f..c...c...c..f',
    '...c...c...c...',
    '...............',
    '.....f...f.....',
    '...c...c...c...',
    '...............',
    '...c...c...c...',
    '.....f...f.....',
    '...............',
    'f..c...c...c..f',
    'ff...........ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['caohong', 1, 6]),
    ...foes('hebei', 1, YUAN, [
      ['yuanshao', 13, 5, 3, 'hold'], ['yuantan', 10, 3, 2], ['guotu', 11, 7, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 8], ['spear', 7, 5], ['spear', 7, 7], ['cavalry', 9, 1], ['cavalry', 9, 10], ['archer', 9, 4], ['archer', 9, 7], ['spear', 12, 5, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold', '원소의 호위 기병'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 4], [2, 5], [2, 6], [2, 7], [1, 4], [1, 7]], choose: pick('xuchu zhangliao xuhuang yuejin caoren xunyou yujin lidian jiaxu xiahoudun renjun') },
  win: beat('yuanshao', 'yuantan', 'guotu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '원소는 조조가 순우경을 친다는 말을 듣고 장합과 고람을 보내 본영을 치게 했다. 그러나 두 사람은 순우경이 졌다는 말을 듣고 와서 항복했다. 원소의 무리가 크게 무너졌다.'), record('삼국지 가후전', null, '가후가 말했다. “공은 밝음도, 용기도, 사람 쓰는 일도, 때를 정하는 일도 원소보다 낫습니다. 반년이 되도록 끝내지 못한 것은 모든 것을 온전히 하려 하셨기 때문입니다. 때를 정하면 곧 끝날 것입니다.”')] },
    { turn: 5, effects: [weaken(0.9, 'yuanshao', 'yuantan', 'guotu'), come('yuanshao', 'guotu', 'spear-3', 'cavalry-3')], talk: [wuji(null, '원소와 원담은 군사를 버리고 달아나 강을 건넜다. 쫓았으나 미치지 못하고, 버린 짐과 책과 보물을 모두 거두었다.')] },
  ],
  focus: 'caocao',
};

// 창정. 이듬해 강가에서 남은 원소군을 쳤다.
export const cangting = {
  title: '창정의 원소군',
  goal: '목표: 원담과 원상 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'rrrrrrr..rrrrr',
    'rrr..........r',
    'f.............',
    '....f....c....',
    '.........c....',
    '..............',
    '..............',
    '.........c....',
    '....f....c....',
    'f............f',
    'ff...f....f.ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('hebei', 1, YUAN, [
      ['yuantan', 10, 4, 3, 'guard'], ['yuanshang', 13, 6, 3, 'hold'], ['spear', 9, 5, 0, 'guard'], ['spear', 9, 6, 0, 'guard'], ['infantry', 7, 3], ['infantry', 7, 8], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 10, 5], ['archer', 12, 7, 0, 'hold'], ['spear', 12, 5, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('zhanghe xuchu chengyu zhangliao xuhuang yuejin caoren yujin lidian renjun') },
  win: beat('yuantan', 'yuanshang'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '201년 4월, 조조는 황하 가에서 군사의 위세를 보이고, 창정에 있던 원소의 군대를 쳐서 깨뜨렸다.')] },
    { turn: 5, effects: [come('yuanshang', 'archer-2', 'spear-3')], talk: [adapted('yuanshang', '아버지께서 병석에 계신다. 여기서 물러나면 하북이 없다!')] },
  ],
  focus: 'caocao',
};
