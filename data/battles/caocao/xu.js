import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 196년부터 198년까지. 『삼국지』 무제기와 우금전, 전위전, 이통전, 여포전, 배송지 주를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caocao.js)에서 정한다.
const wuji = (by, text) => record('삼국지 무제기', by, text);
const dian = (by, text) => record('삼국지 전위전', by, text);
const ujin = (by, text) => record('삼국지 우금전', by, text);
const WAN = { cavalry: '장수의 기병', infantry: '장수의 보병', spear: '장수의 창병', archer: '장수의 궁병' };
const LU = { infantry: '여포의 보병', spear: '여포의 창병', archer: '여포의 궁병', cavalry: '병주 기병' };

// 판량. 황소가 밤에 본영을 덮쳤으나 우금이 막아 냈다.
export const banliang = {
  title: '판량의 밤',
  goal: '목표: 황소와 유벽, 하의 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  rows: [
    'ff...f....f..ff',
    'f.............f',
    '....cc...cc....',
    '....c.....c....',
    '..f.........f..',
    '....c.....c....',
    '....cc...cc....',
    '...............',
    'f.............f',
    'ff...f....f..ff',
  ],
  sides: ['wei', 'yellow'],
  units: [
    ...own('wei', 1, ['caocao', 7, 4], ['yujin', 9, 4]),
    ...foes('yellow', 1, { infantry: '여남 황건', spear: '황건 창병', archer: '황건 궁수', cavalry: '황건 기병' }, [
      ['huangshao', 13, 4, 3], ['liupi', 1, 1, 2, 'hold'], ['heyi', 1, 8, 2, 'hold'], ['infantry', 12, 3], ['infantry', 12, 5], ['spear', 11, 1], ['spear', 11, 8], ['archer', 13, 6], ['infantry', 3, 2], ['cavalry', 3, 7], ['archer', 2, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[7, 3], [8, 5], [5, 4], [6, 5], [6, 3]], choose: pick('dianwei caoren lidian yuejin xiahouyuan manchong renjun chengyu') },
  win: beat('huangshao', 'liupi', 'heyi'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '여남과 영천의 황건 하의, 유벽, 황소 등이 저마다 수만 명을 거느리고 원술을 따랐다. 196년 2월, 조조가 나아가 쳤다.'), ujin(null, '판량에 머물 때 황소 등이 밤에 조조의 영채를 덮쳤다. 우금이 부하들을 이끌고 쳐서 깨뜨렸다.')] },
    { turn: 2, talk: [guideBy('yujin')('횃불이 많아 보여도 무리일 뿐입니다. 줄을 맞추고 앞의 적부터 꺾으십시오.')] },
    { turn: 5, effects: [come('liupi', 'heyi', 'archer-2')], talk: [wuji(null, '황소 등을 베고, 하의와 그 무리는 모두 항복했다.')] },
  ],
  focus: 'caocao',
};

// 양현. 천자를 허로 모신 뒤 양봉의 본거지를 쳤다. 서황이 조조에게 왔다.
export const liangField = {
  title: '양현의 양봉',
  goal: '목표: 양봉과 한섬 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { dong: '양봉' },
  rows: [
    'mmff......fmm',
    'mf.........fm',
    'f......cc...f',
    '.......c.....',
    '..f......c...',
    '.............',
    '..f......c...',
    '.......c.....',
    'f......cc...f',
    'mf.........fm',
    'mmff......fmm',
  ],
  sides: ['wei', 'dong'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('dong', 1, { infantry: '백파 보병', spear: '백파 창병', archer: '백파 궁병', cavalry: '백파 기병' }, [
      ['yangfeng', 10, 5, 3, 'hold'], ['hanxian', 11, 3, 2, 'hold'], ['xuhuang', 7, 5, 2, 'guard'], ['cavalry', 6, 2], ['cavalry', 6, 8], ['spear', 8, 4], ['spear', 8, 6], ['archer', 9, 3], ['archer', 9, 7], ['infantry', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [1, 4], [1, 6], [2, 3], [2, 7]], choose: pick('caohong yujin dianwei caoren lidian yuejin xiahouyuan manchong renjun') },
  win: beat('yangfeng', 'hanxian'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '천자가 동쪽으로 떠나자 양봉이 양현에서 막으려 했으나 미치지 못했다. 10월에 조조가 양봉을 치니, 양봉은 남쪽 원술에게 달아났고 조조는 양현의 진영을 빼앗았다.')] },
    { turn: 3, talk: [record('삼국지 서황전', null, '서황은 양봉에게 조조를 따르라고 권했다. 양봉도 그러려 했으나 뒤에 마음을 바꾸었다.'), adapted('caocao', '도끼를 든 저 장수는 죽이지 마라. 내 사람으로 만들고 싶다.')] },
    { turn: 5, effects: [weaken(0.75, 'xuhuang'), come('yangfeng', 'hanxian', 'infantry-1')], talk: [record('삼국지 서황전', null, '조조가 양현에서 양봉을 치자, 서황은 마침내 조조에게 돌아왔다.')] },
  ],
  focus: 'caocao',
};

// 완성의 밤. 전위가 문을 막고, 조앙이 말을 내주었다.
export const wancheng = {
  title: '완성의 배신',
  goal: '목표: 조조가 북쪽 육수 나루에 도착 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  victory: { title: '완성에서 벗어났다', verb: '탈출' },
  sideNames: { warlord: '장수' },
  rows: [
    'rrrrr...rrrrr',
    'rrr.......rrr',
    'rrrrr...rrrrr',
    '...f.....f...',
    '.............',
    '..ccc...ccc..',
    '..c.......c..',
    '..c.......c..',
    '.............',
    '..c.......c..',
    '..ccc...ccc..',
    'ff.........ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 6, 8], ['dianwei', 6, 9], ['caoang', 7, 8]),
    ...foes('warlord', 1, WAN, [
      ['hucheer', 6, 11, 3], ['zhangxiu', 11, 8, 2], ['infantry', 5, 11], ['infantry', 7, 11], ['spear', 1, 8], ['cavalry', 0, 6], ['cavalry', 12, 6], ['archer', 0, 9], ['archer', 12, 9], ['spear', 6, 2, 1, 'hold'], ['infantry', 5, 2, 1, 'hold'], ['infantry', 7, 2, 1, 'hold'], ['cavalry', 2, 4, 0, 'guard'], ['cavalry', 10, 4, 0, 'guard'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[5, 8], [6, 7], [5, 7], [7, 7]], choose: pick('caoren yujin xiahouyuan yuejin manchong lidian renjun') },
  win: [{ type: 'reach', unit: 'caocao', cells: [[5, 0], [6, 0], [7, 0]] }],
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '197년 정월, 조조가 완에 이르자 장수가 항복했다. 그러나 곧 뉘우쳐 다시 배반했다.'), record('삼국지 장수전', null, '조조가 장수의 숙모를 맞아들이자 장수가 원한을 품었다. 조조가 장수를 죽일 꾀를 세웠는데 새어 나가, 장수가 먼저 조조를 덮쳤다.')] },
    { turn: 2, talk: [dian(null, '전위가 문 앞에서 싸우니 적이 들어오지 못했다. 적은 흩어져 다른 문으로 들어왔다. 전위의 부하 여남은 명도 모두 죽기로 싸워 하나가 열을 당했다.'), adapted('dianwei', '주공, 뒤는 보지 마십시오!')] },
    { turn: 4, effects: [come('cavalry-3', 'cavalry-4')], talk: [record('삼국지 주 위서', null, '조조가 탄 말 절영이 뺨과 발에 화살을 맞았고, 조조도 오른팔을 맞았다.'), record('삼국지 주 세어', null, '조앙은 말을 탈 수 없게 되자 제 말을 조조에게 내주었다. 그래서 조조는 벗어났고, 조앙은 죽었다.')] },
    { turn: 6, talk: [dian(null, '전위는 몸에 수십 군데를 다치고도 적 둘을 두 팔에 끼워 쓰러뜨렸다. 상처가 터지자 눈을 부릅뜨고 크게 꾸짖으며 죽었다.')] },
  ],
  focus: 'caocao',
};

// 무음. 흩어진 군사 가운데 우금의 부대만 북을 울리며 돌아와 먼저 영채를 세웠다.
export const wuyin = {
  title: '무음으로 물러나는 길',
  goal: '목표: 장수 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '장수' },
  rows: [
    'ff.........ff',
    'f..ccc......f',
    '...c.........',
    '...c....f....',
    '.........f...',
    '.............',
    '.........f...',
    '...c....f....',
    '...c.........',
    'f..ccc......f',
    'ff.........ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5], ['yujin', 3, 5]),
    ...foes('warlord', 1, WAN, [
      ['zhangxiu', 11, 5, 3, 'hold'], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['infantry', 9, 5], ['archer', 10, 3], ['archer', 10, 7], ['cavalry', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: pick('caoren xiahouyuan yuejin manchong lidian caohong renjun') },
  win: beat('zhangxiu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [ujin(null, '군사가 어지러이 흩어져 저마다 조조를 찾는데, 우금만은 수백 명을 이끌고 싸우며 물러났다. 뒤쫓는 적이 늦추어지자 줄을 다시 세우고 북을 울리며 돌아왔다.'), ujin('yujin', '지금 적이 뒤에 있어 곧 닥칠 것이다. 먼저 대비하지 않고 어떻게 적을 맞겠느냐. 공께서는 밝으시니 헐뜯는 말이 무슨 소용이겠느냐.')] },
    { turn: 4, effects: [come('zhangxiu', 'cavalry-5')], talk: [wuji(null, '장수가 기병을 이끌고 와 노략질하자 조조가 쳐서 깨뜨렸다. 장수는 양으로 달아나 유표와 합쳤다.')] },
    { turn: 5, talk: [ujin('caocao', '육수의 어려움에서 나는 다급하였는데, 장군은 어지러운 가운데 군사를 가다듬고 움직이지 않는 절개를 지켰다. 옛 이름난 장수라도 이보다 나을 수 있겠느냐.')] },
  ],
  focus: 'caocao',
};

// 기양. 원술은 달아나고 남은 네 장수를 베었다.
export const qiyang = {
  title: '원술의 네 장수',
  goal: '목표: 교유, 이풍, 양강, 악취 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '원술' },
  rows: [
    'ff....rr....ff',
    'f.....rr.....f',
    '..............',
    '......rr......',
    '...f..rr..f...',
    '......rr......',
    '..............',
    '..............',
    '......rr......',
    '...f..rr..f...',
    'f.....rr.....f',
    'ff....rr....ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 6]),
    ...foes('warlord', 1, { infantry: '원술의 보병', spear: '원술의 창병', archer: '원술의 궁병', cavalry: '원술의 기병' }, [
      ['qiaorui', 10, 6, 3, 'hold'], ['lifengShu', 8, 2, 2], ['lianggang', 8, 7, 2], ['yuejiu', 9, 5, 2, 'hold'], ['infantry', 7, 2], ['spear', 7, 6], ['infantry', 7, 7], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 8, 5], ['archer', 9, 3], ['spear', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 6], [2, 7], [2, 3], [1, 5], [1, 7], [2, 8]], choose: pick('yujin xuhuang caoren xiahouyuan yuejin manchong lidian xiahoudun chengyu renjun') },
  win: beat('qiaorui', 'lifengShu', 'lianggang', 'yuejiu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '원술이 황제를 일컫고 197년 9월에 진국을 침범했다. 조조가 몸소 온다는 말을 듣자 군사를 버리고 달아나며 교유, 이풍, 양강, 악취를 남겨 두었다.'), adapted('qiaorui', '폐하께서는 먼저 가셨다. 우리가 죽는 자리가 여기로구나.')] },
    { turn: 5, effects: [come('qiaorui', 'yuejiu', 'spear-2')], talk: [wuji(null, '조조가 이르러 교유 등을 깨뜨리고 모두 베었다. 원술은 회수를 건너 달아났다.')] },
  ],
  focus: 'caocao',
};

// 호양. 육수에서 죽은 군사를 제사 지내고 유표의 장수 등제를 사로잡았다.
export const huyang = {
  title: '호양의 등제',
  goal: '목표: 등제 격파 · 조조가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { warlord: '유표' },
  rows: [
    'fff........ff',
    'ff....ccccc.f',
    'f.....c...c..',
    '..........c..',
    '......c...c..',
    '......ccccc..',
    '..f..........',
    '.....f....f..',
    'f...........f',
    'ff.........ff',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('warlord', 1, { infantry: '형주 보병', spear: '형주 창병', archer: '형주 궁병', cavalry: '형주 기병' }, [
      ['dengji', 9, 3, 3, 'hold'], ['spear', 6, 3, 0, 'guard'], ['archer', 6, 2, 0, 'hold'], ['archer', 6, 4, 0, 'hold'], ['infantry', 7, 3, 0, 'guard'], ['cavalry', 7, 7], ['cavalry', 11, 6], ['infantry', 8, 6],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [2, 3], [1, 3], [1, 5]], choose: pick('xuchu xuhuang yujin caoren yuejin manchong renjun') },
  win: beat('dengji'),
  lose: fall('caocao'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [record('삼국지 주 위서', null, '197년 11월, 조조는 다시 남쪽으로 가 육수에 이르렀다. 죽은 장수와 군사를 제사 지내며 흐느껴 우니 모두가 슬퍼했다.')] },
    { turn: 3, talk: [record('삼국지 허저전', 'caocao', '이 사람은 나의 번쾌로다!'), record('삼국지 허저전', null, '허저가 무리를 이끌고 조조에게 왔다. 따라온 용사들은 모두 호위 군사가 되었다.')] },
    { turn: 5, effects: [come('dengji', 'spear-1', 'infantry-1')], talk: [wuji(null, '유표의 장수 등제가 호양을 지키고 있었다. 조조가 쳐서 등제를 사로잡고, 무음도 쳐서 빼앗았다.')] },
  ],
  focus: 'caocao',
};

// 안중. 앞뒤로 갇힌 채 밤새 땅길을 뚫고 기습병을 두었다.
export const anzhong = {
  title: '안중의 땅길',
  goal: '목표: 장수와 유표의 원군 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { warlord: '장수와 유표' },
  rows: [
    'mmmmm...mmmmm',
    'mmmf.....fmmm',
    'mm.........mm',
    'mf.........fm',
    'm...........m',
    '......c......',
    '......c......',
    'm...........m',
    'mf.........fm',
    'mm.........mm',
    'mmmf.....fmmm',
    'mmmmm...mmmmm',
  ],
  sides: ['wei', 'warlord'],
  units: [
    ...own('wei', 1, ['caocao', 5, 5], ['litong', 5, 7]),
    ...foes('warlord', 1, WAN, [
      ['zhangxiu', 11, 5, 3], ['dengji', 6, 11, 1, 'hold', '유표의 원군'], ['cavalry', 9, 3], ['cavalry', 9, 8], ['infantry', 10, 5], ['spear', 10, 6], ['archer', 10, 4], ['archer', 11, 7], ['infantry', 5, 0, 0, 'hold', '형주 보병'], ['spear', 6, 0, 0, 'hold', '형주 창병'], ['archer', 7, 0, 0, 'hold', '형주 궁병'], ['spear', 7, 11, 0, 'hold', '형주 창병'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 5], [3, 6], [4, 4], [4, 7], [5, 4], [4, 5]], choose: pick('xuchu guojia xuhuang yujin caoren yuejin manchong lidian xunyou renjun') },
  win: beat('zhangxiu', 'dengji', 'infantry-2', 'spear-2', 'archer-3'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '198년, 조조가 양에서 장수를 에워싸다 물러났다. 안중에 이르니 장수와 유표의 군사가 함께 험한 곳을 지켜, 조조는 앞뒤로 적을 맞았다.'), wuji('caocao', '적이 나를 쫓아와 하루에 몇 리밖에 가지 못하나, 안중에 이르면 반드시 장수를 깨뜨릴 것이다.')] },
    { turn: 3, talk: [record('삼국지 이통전', null, '이통이 군사를 이끌고 밤에 조조에게 달려왔다. 조조는 다시 싸울 수 있었고, 이통이 앞장서 장수를 크게 깨뜨렸다.')] },
    { turn: 4, effects: [startle('warlord'), come('dengji', 'infantry-2', 'spear-2', 'archer-3', 'spear-3')], talk: [wuji(null, '조조는 밤에 험한 곳을 뚫어 땅길을 만들고 짐수레를 모두 보낸 뒤 기습병을 두었다. 날이 밝자 적은 조조가 달아난 줄 알고 모두 쫓아왔다.')] },
    { turn: 6, talk: [wuji('caocao', '적은 돌아가는 우리 군사를 막아 죽을 땅에서 싸우게 했다. 그래서 이길 줄 알았다.')] },
  ],
  focus: 'caocao',
};

// 팽성. 여포를 치러 가는 길에 후해를 사로잡았다.
export const pengcheng = {
  title: '팽성 함락',
  goal: '목표: 후해 격파 · 조조가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  rows: [
    'ff...........',
    'f....ccccccc.',
    '.....c.....c.',
    '.....c..c..c.',
    '........c..c.',
    '........c..c.',
    '.....c..c..c.',
    '.....c.....c.',
    'f....ccccccc.',
    'ff...........',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 4]),
    ...foes('lu', 1, { infantry: '팽성 보병', spear: '팽성 창병', archer: '팽성 궁병', cavalry: '병주 기병' }, [
      ['houxie', 10, 4, 3, 'hold'], ['spear', 5, 4, 0, 'guard'], ['spear', 5, 5, 0, 'guard'], ['archer', 6, 2, 0, 'hold'], ['archer', 6, 7, 0, 'hold'], ['infantry', 7, 4, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['cavalry', 8, 0], ['cavalry', 8, 9], ['archer', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [1, 3], [1, 5], [1, 6]], choose: pick('xuchu guojia xunyou xuhuang yujin caoren yuejin manchong renjun') },
  win: beat('houxie'),
  lose: fall('caocao'),
  bonus: within(10),
  turns: [
    { turn: 1, talk: [wuji(null, '여포가 다시 원술 편에 서서 고순을 보내 유비를 쳤다. 하후돈이 구하러 갔으나 이기지 못하자, 198년 9월에 조조가 몸소 여포를 치러 동쪽으로 갔다.')] },
    { turn: 4, effects: [come('houxie', 'infantry-1', 'infantry-2')], talk: [wuji(null, '10월에 팽성을 무너뜨려 많은 이를 죽이고, 상국 후해를 사로잡았다.')] },
  ],
  focus: 'caocao',
};

// 하비성 밖. 여포가 직접 기병을 이끌고 나와 맞섰다.
export const xiapiField = {
  title: '하비성 밖의 여포',
  goal: '목표: 성렴 격파, 여포를 성으로 몰아넣음 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '승리', verb: '여포를 성으로 몰아넣음' },
  rows: [
    'ff..........ccc',
    'f..........cc..',
    '.....f.....c...',
    '..........cc...',
    '...............',
    '...f......cc...',
    '...............',
    '..........cc...',
    '.....f.....c...',
    'f..........cc..',
    'ff..........ccc',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 1, 5]),
    ...foes('lu', 1, LU, [
      ['chenglian', 7, 4, 3], ['lvbu', 9, 5, 3, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 8], ['cavalry', 7, 6], ['spear', 8, 4], ['spear', 8, 6], ['archer', 9, 3], ['archer', 9, 7], ['cavalry', 9, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('xuchu guanyu guojia xuhuang yujin caoren zhangfei xunyou yuejin renjun') },
  win: beat('chenglian', 'lvbu'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '하비에 이르니 여포가 몸소 기병을 이끌고 맞섰다. 크게 깨뜨리고 날랜 장수 성렴을 사로잡았다.')] },
    { turn: 4, effects: [come('lvbu', 'cavalry-4', 'infantry-1')], talk: [adapted('lvbu', '관동의 쥐새끼들이 떼로 몰려왔구나!'), guideBy('caocao')('여포는 하나다. 기병이 돌아 나올 길을 먼저 막아라.')] },
    { turn: 6, talk: [wuji(null, '성 아래까지 쫓아가자 여포가 두려워 항복하려 했다. 진궁 등이 그 뜻을 막고 다시 싸우자고 권했다.')] },
  ],
  focus: 'caocao',
};

// 하비성. 기수와 사수의 물을 대어 석 달 만에 무너뜨렸다.
export const xiapi = {
  title: '물에 잠긴 하비성',
  goal: '목표: 여포와 진궁, 고순 격파 · 조조가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'rrrrr....rrrrrr',
    'rr..........rrr',
    'r..ccccccccc..r',
    '...c.......c...',
    '...c..ccc..c...',
    '......c........',
    '......c........',
    '...c..ccc..c...',
    '...c.......c...',
    'r..ccccccccc..r',
    'rr..........rrr',
    'rrrrr....rrrrrr',
  ],
  sides: ['wei', 'lu'],
  units: [
    ...own('wei', 1, ['caocao', 0, 5]),
    ...foes('lu', 1, LU, [
      ['lvbu', 9, 5, 3, 'hold'], ['chengong', 9, 6, 2, 'hold'], ['gaoshun', 5, 5, 3, 'guard', '고순'], ['spear', 3, 5, 0, 'guard', '함진영'], ['spear', 3, 6, 0, 'guard', '함진영'], ['archer', 4, 4, 0, 'hold'], ['archer', 4, 7, 0, 'hold'], ['infantry', 5, 6, 0, 'guard'], ['cavalry', 8, 1], ['cavalry', 8, 10], ['archer', 8, 4, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[1, 5], [1, 6], [1, 4], [1, 7], [0, 6], [0, 4], [0, 7]], choose: pick('xuchu guanyu guojia xunyou zhangfei xuhuang yujin caoren liubei yuejin manchong renjun') },
  win: beat('lvbu', 'chengong', 'gaoshun'),
  lose: fall('caocao'),
  bonus: alive('wei'),
  turns: [
    { turn: 1, talk: [wuji(null, '잇달아 싸워 군사들이 지치자 조조가 돌아가려 했다.'), record('삼국지 순유전', null, '순유와 곽가가 말했다. “여포는 용감하나 꾀가 없습니다. 세 번 싸워 모두 졌으니 날카로운 기운이 꺾였습니다. 진궁은 지혜로우나 더딥니다. 여포의 기운이 돌아오기 전에, 진궁의 꾀가 서기 전에 급히 치면 빼앗을 수 있습니다.”')] },
    { turn: 3, effects: [startle('lu'), weaken(0.88, 'gaoshun', 'spear-1', 'spear-2', 'infantry-1')], talk: [record('삼국지 순유전', null, '기수와 사수의 물을 끌어 성에 대니 성벽이 무너졌다.')] },
    { turn: 5, effects: [come('lvbu', 'chengong', 'infantry-2', 'infantry-3')], talk: [record('삼국지 여포전', null, '에워싼 지 석 달, 성안의 마음이 갈라졌다. 부하 후성과 송헌, 위속이 진궁을 묶고 무리를 이끌고 항복했다.'), adapted('lvbu', '내 말도, 내 부하도 모두 나를 버리는구나!')] },
  ],
  focus: 'caocao',
};
