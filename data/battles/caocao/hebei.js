import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 202년부터 207년까지. 『삼국지』 무제기와 원소전, 조인전, 장료전, 배송지 주를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const wuji = (by, text) => record('삼국지 무제기', by, text);
const cao = (by, text) => record('삼국지 주 조만전', by, text);
const JI = { infantry: '하북 보병', spear: '하북 창병', archer: '하북 궁병', cavalry: '하북 기병' };

// 여양. 원담과 원상이 함께 막았다.
export const liyang = {
  title: '여양의 두 형제',
  goal: '목표: 원담과 원상 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ff...........ff',
    'f......cccccc.f',
    '.......c....c..',
    '.......c....c..',
    '..f.........c..',
    '............c..',
    '..f....c....c..',
    '.......c....c..',
    'f......cccccc.f',
    '...............',
    'rrrr.......rrrr',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('hebei', 1, JI, [
      ['yuantan', 8, 4, 3, 'hold'], ['yuanshang', 11, 5, 3, 'hold'], ['guotu', 10, 4, 1, 'hold'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['infantry', 5, 2], ['infantry', 5, 7], ['cavalry', 6, 9], ['cavalry', 9, 0], ['infantry', 9, 5, 0, 'guard'], ['archer', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [1, 4], [1, 6], [2, 3], [2, 7], [1, 3], [1, 7]], choose: pick('zhanghe xuchu guojia zhangliao xuhuang yuejin xunyou lidian chengyu caoren yujin renjun') },
  win: beat('yuantan', 'yuanshang'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '202년 5월에 원소가 피를 토하고 죽었다. 막내 원상이 뒤를 이었고, 맏이 원담은 여양에 머물렀다. 9월에 조조가 쳐 잇달아 싸우니, 두 사람은 거듭 져서 성을 굳게 지켰다.')] },
    { turn: 5, effects: [come('yuantan', 'yuanshang', 'guotu', 'archer-3')], talk: [wuji(null, '이듬해 3월, 바깥 성을 치자 나와 싸웠다. 크게 깨뜨리니 원담과 원상이 밤에 달아났다.'), adapted('yuantan', '맏이는 나다. 어찌 네 명령을 들어야 하느냐!'), adapted('yuanshang', '그 말은 저 군사를 물리친 뒤에 하시오!')] },
  ],
  focus: 'caocao',
};

// 모성. 업으로 가는 상당의 양식 길을 끊었다.
export const maocheng = {
  title: '모성의 양식 길',
  goal: '목표: 윤해 격파 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  rows: [
    'mmmmm...mmmm',
    'mmff.....fmm',
    'mf....cc..fm',
    'f.....c....m',
    '...........f',
    '......c.....',
    'f.....cc...f',
    'mf........fm',
    'mmff.....fmm',
    'mmmmm...mmmm',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('hebei', 1, JI, [
      ['yinkai', 10, 4, 3, 'hold'], ['spear', 9, 4, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 5, 2], ['infantry', 5, 7], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['cavalry', 7, 8], ['cavalry', 7, 1],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [2, 5], [2, 3], [1, 5]], choose: pick('xuchu zhanghe zhangliao xuhuang guojia lidian renjun') },
  win: beat('yinkai'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [wuji(null, '204년, 조조가 업을 에워쌌다. 무안의 우두머리 윤해가 모성에 머물며 상당에서 오는 양식 길을 이었다. 4월, 조홍에게 업을 맡기고 몸소 윤해를 쳤다.')] },
    { turn: 6, effects: [come('yinkai', 'spear-1', 'spear-2')], talk: [wuji(null, '윤해의 뒤에는 원상의 장수 저곡이 한단을 지키고 있었다.')] },
  ],
  focus: 'caocao',
};

// 부수. 원상이 서산을 따라오기를 기다렸다.
export const fushui = {
  title: '부수에 진 친 원상',
  goal: '목표: 원상과 마연 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  rows: [
    'mmff......rr.ff',
    'mf........rr..f',
    'f.........rr...',
    '...............',
    '...f......rr...',
    '..........rr...',
    '...f......rr...',
    '...............',
    'f.........rr...',
    'mf........rr..f',
    'mmff......rr.ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('hebei', 1, JI, [
      ['yuanshang', 13, 5, 3, 'hold'], ['mayan', 9, 5, 3], ['infantry', 6, 3], ['infantry', 6, 7], ['cavalry', 7, 1], ['cavalry', 7, 9], ['spear', 9, 3], ['spear', 9, 7], ['archer', 9, 4], ['archer', 12, 6, 0, 'hold'], ['spear', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('zhanghe xuchu guojia zhangliao xuhuang yuejin xunyou lidian caoren renjun') },
  win: beat('yuanshang', 'mayan'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '7월, 원상이 업을 구하러 돌아왔다. 장수들은 돌아가는 군사는 죽기로 싸우니 피하자고 했다.'), wuji('caocao', '원상이 큰길로 오면 피해야 하지만, 서산을 따라오면 사로잡힌 것과 같다.'), cao('caocao', '나는 이미 기주를 얻었다. 그대들은 아는가?')] },
    { turn: 4, effects: [come('yuanshang', 'archer-2', 'spear-3')], talk: [wuji(null, '원상이 밤에 군사를 보내 포위를 뚫으려 하자, 조조가 맞받아쳐 쫓고 그 진영을 에워쌌다.')] },
    { turn: 6, effects: [weaken(0.88, 'mayan')], talk: [wuji(null, '원상의 장수 마연 등이 싸움터에서 항복하자 무리가 크게 무너졌다. 원상은 중산으로 달아났다.')] },
  ],
  focus: 'caocao',
};

// 업성. 얕은 도랑을 하룻밤 사이에 깊이 파서 물을 댔다.
export const ye = {
  title: '업성 함락',
  goal: '목표: 심배 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'rrrrrr...rrrrrr',
    'rr...........rr',
    'r..cccccccccc.r',
    '...c........c..',
    '...c..cc.cc.c..',
    '......c.....c..',
    '......c.....c..',
    '...c..cc.cc.c..',
    '...c........c..',
    'r..cccccc.ccc.r',
    'rr...........rr',
    'rrrrrr...rrrrrr',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 0, 5]),
    ...foes('hebei', 1, { infantry: '업성 수비병', spear: '업성 창병', archer: '업성 궁병', cavalry: '업성 기병' }, [
      ['shenpei', 10, 5, 4, 'hold'], ['spear', 3, 5, 1, 'guard'], ['spear', 3, 6, 1, 'guard'], ['archer', 3, 4, 0, 'hold'], ['archer', 3, 7, 0, 'hold'], ['infantry', 5, 5, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['cavalry', 9, 10], ['cavalry', 9, 1], ['spear', 8, 5, 0, 'guard'], ['infantry', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[1, 5], [1, 6], [1, 4], [1, 7], [0, 6], [0, 4], [0, 7]], choose: pick('xuchu zhanghe guojia zhangliao xuhuang xunyou yuejin caohong lidian manchong yujin renjun') },
  win: beat('shenpei'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [record('삼국지 원소전', null, '조조가 업 둘레 사십 리에 도랑을 팠다. 처음에는 얕게 파서 건널 수 있을 듯 보이게 했다. 심배는 바라보고 웃으며 나와 막지 않았다.')] },
    { turn: 3, effects: [startle('hebei')], talk: [record('삼국지 원소전', null, '조조는 하룻밤 사이에 너비와 깊이가 두 길이 되도록 파고 장수의 물을 터서 댔다. 5월부터 8월까지 성안에서 굶어 죽은 이가 절반이 넘었다.')] },
    { turn: 5, effects: [come('shenpei', 'infantry-1', 'infantry-2', 'spear-3', 'infantry-3')], talk: [wuji(null, '심배의 조카 심영이 밤에 동문을 열어 군사를 들였다. 심배는 맞서 싸우다 사로잡혔다.')] },
    { turn: 6, talk: [record('삼국지 원소전', 'caocao', '지난번 내가 포위를 돌아볼 때, 쇠뇌가 어찌 그리 많았소?'), record('삼국지 원소전', 'shenpei', '적은 것이 한스러울 뿐이오!')] },
  ],
  focus: 'caocao',
};

// 남피. 조조가 직접 북채를 잡았다.
export const nanpi = {
  title: '남피의 북소리',
  goal: '목표: 원담과 곽도 격파 · 조조가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  theme: 'snow',
  rows: [
    'ff...........ff',
    'f.............f',
    '....f..........',
    '........f......',
    '...............',
    '..........c.c..',
    '..........c.c..',
    '...............',
    '........f......',
    '....f..........',
    'f.............f',
    'ff...........ff',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('hebei', 1, JI, [
      ['yuantan', 11, 5, 4, 'hold'], ['guotu', 11, 6, 2, 'hold'], ['infantry', 7, 4], ['infantry', 7, 7], ['spear', 8, 5], ['spear', 8, 6], ['cavalry', 8, 2], ['cavalry', 8, 9], ['archer', 9, 4], ['archer', 9, 7], ['infantry', 10, 4, 0, 'hold'], ['infantry', 10, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [2, 7]], choose: pick('caochun zhanghe xuchu guojia zhangliao yuejin xuhuang xunyou lidian renjun') },
  win: beat('yuantan', 'guotu'),
  lose: fall('caocao'),
  bonus: within(10),
  turns: [
    { turn: 1, talk: [wuji(null, '205년 정월, 조조가 남피에서 원담을 쳤다.'), record('삼국지 주 위서', null, '아침부터 한낮까지 결판이 나지 않았다. 조조가 몸소 북채를 잡고 북을 치니, 군사들이 모두 힘을 내어 곧바로 적을 무너뜨렸다.')] },
    { turn: 4, effects: [come('yuantan', 'guotu', 'infantry-3', 'infantry-4')], talk: [record('삼국지 조순전', null, '원담이 나와 싸워 군사가 많이 죽었다. 조조가 늦추려 하자 조순이 말했다. “천 리를 걸어온 군사로 나아가 이기지 못하고 물러나면 반드시 위엄을 잃습니다.” 조조가 그 말을 따라 급히 쳤다.')] },
  ],
  focus: 'caocao',
};

// 탁군. 유주의 반란을 잡고 광평의 오환을 쫓았다.
export const zhuojun = {
  title: '탁군의 반란',
  goal: '목표: 조독과 곽노 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '유주 반란군' },
  rows: [
    'ff....f....ff',
    'f...........f',
    '......ccc....',
    '..f.....c....',
    '........c....',
    '......c.c....',
    '........c....',
    '..f.....c....',
    '......ccc....',
    'f...........f',
    'ff....f....ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('warlord', 1, { infantry: '반란군 보병', spear: '반란군 창병', archer: '반란군 궁병', cavalry: '반란군 기병', horsearcher: '오환 궁기병' }, [
      ['zhaodu', 7, 4, 3, 'hold'], ['huonu', 7, 6, 3, 'hold'], ['infantry', 5, 3], ['infantry', 5, 7], ['spear', 6, 4, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['horsearcher', 11, 3], ['horsearcher', 11, 7],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('zhangliao zhanghe xuchu guojia xuhuang yuejin caochun lidian xunyou renjun') },
  win: beat('zhaodu', 'huonu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '고안의 조독과 곽노 등이 유주자사와 탁군태수를 죽였다. 삼군의 오환도 광평을 쳤다. 205년 8월, 조조가 나아가 조독 등을 베었다.')] },
    { turn: 4, effects: [come('zhaodu', 'huonu', 'spear-1', 'spear-2')], talk: [wuji(null, '이어 노하를 건너 광평을 구하니, 오환이 변경 밖으로 달아났다.')] },
  ],
  focus: 'caocao',
};

// 호관. 석 달을 에워싼 끝에 조인의 말을 듣고 살길을 열어 주었다.
export const huguan = {
  title: '호관의 살길',
  goal: '목표: 호관의 수비장 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  sideNames: { hebei: '고간' },
  rows: [
    'mmmmmm...mmmmm',
    'mmm.........mm',
    'mf...cccc...fm',
    'f....c..c....m',
    '.....c..cccc.m',
    '...........c.m',
    '...........c..',
    '.....c..cccc..',
    'f....c..c....m',
    'mf...cccc...fm',
    'mmm.........mm',
    'mmmmmm...mmmmm',
  ],
  sides: ['wei', 'hebei'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['caoren', 2, 6]),
    ...foes('hebei', 1, { infantry: '병주 보병', spear: '병주 창병', archer: '병주 궁병', cavalry: '병주 기병' }, [
      ['huguanCaptain', 10, 5, 4, 'hold'], ['spear', 5, 5, 1, 'guard'], ['spear', 5, 6, 1, 'guard'], ['archer', 6, 3, 0, 'hold'], ['archer', 6, 8, 0, 'hold'], ['infantry', 7, 5, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 10], ['archer', 9, 5, 0, 'hold'], ['archer', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 5], [1, 4], [1, 6], [2, 4], [1, 7]], choose: pick('xuchu zhanghe guojia zhangliao yuejin lidian xuhuang xunyou renjun') },
  win: beat('huguanCaptain'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '원소의 조카 고간이 병주에서 배반하고 호관을 지켰다. 206년 정월, 조조가 친다는 말을 듣자 고간은 부하 장수를 남겨 두고 흉노에게 구원을 청하러 갔다.'), record('삼국지 조인전', null, '조조는 “성을 빼앗으면 모두 묻어 버리겠다”고 명령했다. 그러자 몇 달이 지나도 성이 떨어지지 않았다.')] },
    { turn: 3, effects: [weaken(0.88, 'spear-1', 'spear-2', 'infantry-1', 'infantry-2')], talk: [record('삼국지 조인전', 'caoren', '성을 에워쌀 때에는 반드시 살 문을 보여 살길을 열어 주어야 합니다. 지금 모두 죽인다고 하시니 저마다 죽기로 지키는 것입니다.'), record('삼국지 조인전', null, '조조가 그 말을 따르자 성이 항복했다.')] },
    { turn: 5, effects: [come('huguanCaptain', 'archer-3', 'archer-4')] , talk: [adapted('huguanCaptain', '살려 준다는 말을 믿어도 되겠소? 마지막으로 한 번 겨루어 보고 정하겠소!')] },
  ],
  focus: 'caocao',
};

// 백랑산. 갑옷도 갖추지 못한 채 갑자기 오환을 만났다.
export const bailang = {
  title: '백랑산의 오환',
  goal: '목표: 답돈과 누반, 원상 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmmff......ffmm',
    'mmf..........fm',
    'mf............f',
    'mm....f........',
    'mmm............',
    'mf......f......',
    'm..............',
    'mm.....f.......',
    'mmm............',
    'mf............f',
    'mmf..........fm',
    'mmmff......ffmm',
  ],
  sides: ['wei', 'wuhuan'],
  units: [
    ...own('wei', 1, ['caocao', 2, 5], ['zhangliao', 4, 5]),
    ...foes('wuhuan', 1, { cavalry: '오환 기병', horsearcher: '오환 궁기병' }, [
      ['tadun', 9, 5, 4], ['louban', 11, 8, 2], ['yuanshang', 12, 3, 2, 'hold'], ['horsearcher', 7, 3], ['horsearcher', 7, 8], ['cavalry', 8, 4], ['cavalry', 8, 6], ['horsearcher', 9, 2], ['horsearcher', 9, 9], ['cavalry', 10, 5], ['cavalry', 11, 6], ['horsearcher', 11, 4], ['cavalry', 13, 4, 0, 'hold', '원상의 기병'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 6], [2, 6], [3, 5], [4, 6], [2, 7], [3, 7]], choose: pick('zhanghe xuchu caochun guojia xuhuang yuejin tianchou lidian caoren yujin huatuo') },
  win: beat('tadun', 'louban', 'yuanshang'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '207년 8월, 백랑산에 오르다 갑자기 오환을 만났다. 적은 매우 많은데, 조조의 짐수레는 뒤에 있고 갑옷을 입은 이는 적었다. 모두 두려워했다.'), record('삼국지 장료전', null, '장료가 싸우기를 권하며 기세가 매우 높았다. 조조는 장하게 여겨 자기가 들고 있던 지휘 깃발을 장료에게 주었다.')] },
    { turn: 3, effects: [weaken(0.9, 'tadun', 'louban')], talk: [wuji(null, '조조가 높은 곳에 올라 적진이 가지런하지 않은 것을 보고 군사를 풀어 쳤다. 장료를 앞세우니 적이 크게 무너졌다.')] },
    { turn: 5, effects: [come('yuanshang', 'cavalry-5')], talk: [wuji(null, '답돈과 이름난 왕들을 베고, 항복한 호인과 한인이 이십여만 명이었다. 원상과 원희는 요동으로 달아났다.')] },
  ],
  focus: 'caocao',
};
