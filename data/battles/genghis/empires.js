import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, record } from '../lines.js';

// 서하와 금나라, 호라즘과 싸운 전투. 『원사』 태조본기와 목화려전, 『신원사』 권3, 『원조비사』 권14를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-genghis.js)에서 정한다.
const yuan = (by, text) => record('원사', by, text);
const shin = (by, text) => record('신원사 3권', by, text);
const secret = (by, text) => record('원조비사', by, text);
const JIN = { infantry: '금나라 보병', cavalry: '금나라 기병', archer: '금나라 궁병', spear: '금나라 창병' };
const XIA = { infantry: '서하 보병', cavalry: '서하 철기병', archer: '서하 궁병', spear: '서하 창병' };
const KHW = { infantry: '호라즘 보병', cavalry: '호라즘 기병', archer: '호라즘 궁병', horsearcher: '캉글리 궁기병', elephant: '호라즘 전투 코끼리', spear: '호라즘 창병' };
const late = 'boorchu jurchedei khubilai chilaun jelme jochi chagatai ogedei shigi jafar chucai dodai';

// 1209년. 도읍 중흥부로 들어가는 산의 관문
export const keyimen = {
  title: '극이문 전투',
  goal: '목표: 외명령공 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { jin: '서하' },
  theme: 'sand',
  rows: [
    'mmmmmmm..mmmmmm',
    'mmm.f.....mmmmm',
    'mm.......cmm.mm',
    'm........c.....',
    '....f....c..c..',
    '...............',
    '....f....c..c..',
    'm........c.....',
    'mm.......cmm.mm',
    'mmm..f....mmmmm',
    'mmmmmm..mmmmmmm',
  ],
  sides: ['mongol', 'jin'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['khubilai', 2, 6]),
    ...foes('jin', 1, XIA, [
      ['weiming', 12, 5, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['spear', 8, 5], ['archer', 9, 4, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 10, 5, 0, 'hold'], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 4], [2, 4], [1, 6], [2, 5]], choose: pick('jebe subutai mukhali boorchu jurchedei khasar chilaun borokhul dodai jafar') },
  win: beat('weiming'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [yuan(null, '1209년, 칭기즈 칸은 서하로 들어가 임금 이안전이 보낸 세자의 군대를 깨뜨렸다. 올라해성을 빼앗고, 도읍으로 가는 산의 관문 극이문에 이르렀다.'), adapted('khubilai', '좁은 길목에 틀어박혀 있습니다. 뛰쳐나오게 약을 올려 볼까요?')] },
    { turn: 4, effects: [come('weiming', 'infantry-1', 'cavalry-3', 'cavalry-4')], talk: [adapted('weiming', '초원의 도둑들이 지쳤다. 나가서 쓸어버려라!'), yuan(null, '서하군은 다시 졌고, 장수 외명령공이 사로잡혔다.')] },
  ],
  focus: 'genghis',
};

// 1211년 8월. 야호령 북쪽 입구의 환아취
export const yehuling = {
  title: '야호령 전투',
  goal: '목표: 흘석렬 구근 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmm....mmmm.mmm',
    'mm........m..mm',
    'm....f.......fm',
    '..........f....',
    '...f...........',
    '.......f....c..',
    '............c..',
    '..f.........c..',
    '......f..f.....',
    'm...........f.m',
    'mmm..mmm....mmm',
  ],
  sides: ['mongol', 'jin'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 6], ['mukhali', 3, 5]),
    ...foes('jin', 1, JIN, [
      ['jiujin', 13, 5, 2, 'hold'], ['spear', 8, 3], ['spear', 8, 5], ['spear', 8, 7], ['cavalry', 7, 2], ['cavalry', 7, 9], ['infantry', 10, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['archer', 12, 4, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['infantry', 11, 8, 0, 'hold'], ['cavalry', 12, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 6], [2, 5], [2, 7], [1, 5], [1, 7], [1, 4]], choose: pick('jebe jurchedei boorchu khubilai subutai khasar chilaun jelme borokhul tolui jafar dodai') },
  win: beat('jiujin'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [shin(null, '금나라의 부하 장수가 말했다. “몽골군이 노략질하느라 흩어져 있으니 지금 덮치면 반드시 이깁니다.” 구근은 듣지 않았다. “내일 보병과 기병이 함께 나아가는 것이 빈틈없는 방법이다.”'), shin(null, '칭기즈 칸은 밥을 먹다가 금나라 군대가 온다는 말을 듣고, 숟가락을 내던지고 일어섰다.'), record('원사 목화려전', 'mukhali', '저들은 많고 우리는 적습니다. 죽을힘을 다하지 않고는 깨뜨리기 어렵습니다. 제가 먼저 들어가겠습니다!')] },
    { turn: 3, effects: [startle('jin')], talk: [record('원사 목화려전', null, '무칼리가 창을 비껴들고 크게 외치며 뛰어들었다. 칭기즈 칸은 모든 군대를 휘몰아 뒤따랐다.')] },
    { turn: 5, effects: [come('jiujin', 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1', 'archer-2', 'cavalry-3')], talk: [adapted('jiujin', '사십만이 어찌 이리 쉽게 무너진단 말이냐!')] },
  ],
  focus: 'genghis',
};

// 1211년 9월
export const huihepu = {
  title: '회하보 전투',
  goal: '목표: 완안호사 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'mm...f.....mmm',
    'm.......f...mm',
    '....f.........',
    '........rrr...',
    '..f....rr.ccc.',
    '......rr..c.c.',
    '..f...ww..c...',
    '......rr..ccc.',
    '.f.....rr.....',
    'm...f...rrr..f',
  ],
  sides: ['mongol', 'jin'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['jebe', 3, 5]),
    ...foes('jin', 1, JIN, [
      ['husha', 11, 5, 2, 'guard'], ['infantry', 6, 2], ['spear', 8, 6], ['cavalry', 9, 2], ['archer', 10, 4, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['spear', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 3], [1, 7], [1, 4]], choose: pick('mukhali tolui subutai jurchedei boorchu khubilai khasar chilaun dodai jafar') },
  win: beat('husha'),
  lose: fall('genghis'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [shin(null, '야호령의 뒤를 받치던 완안호사는 싸우지도 않고 선평으로 물러났다. 몽골군이 뒤쫓아 회하보에서 따라잡았다.'), adapted('jebe', '강을 건넌 지 얼마 안 되어 줄이 흐트러졌습니다. 숨 돌릴 틈을 주지 마십시오.')] },
    { turn: 4, effects: [come('infantry-2', 'spear-2', 'archer-1', 'archer-2'), weaken(0.12, 'husha')], talk: [shin(null, '금나라 군대는 다시 크게 졌다. 호사는 겨우 몸만 빠져나갔다.')] },
  ],
  focus: 'genghis',
};

// 1213년. 거용관으로 들어가기 전의 싸움
export const huailai = {
  title: '회래 전투',
  goal: '목표: 술호고기 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmmm...f..mmmmm',
    'mm.........f.mm',
    'm...f.....ccc.m',
    '..........c.c..',
    '...f...f..c....',
    '..............f',
    '.......f..c....',
    '..f.......c.c..',
    'm.........ccc.m',
    'mm..f..f....mmm',
    'mmmm.....mmmmmm',
  ],
  sides: ['mongol', 'jin'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['tolui', 2, 4]),
    ...foes('jin', 1, JIN, [
      ['gaoqi', 12, 5, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['spear', 8, 4], ['spear', 8, 6], ['infantry', 9, 5], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['infantry', 12, 3, 0, 'hold'], ['infantry', 12, 7, 0, 'hold'], ['cavalry', 13, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 6], [1, 4], [1, 6], [2, 3], [2, 7]], choose: pick('jebe mukhali jurchedei subutai boorchu khubilai khasar chilaun jelme jafar dodai') },
  win: beat('gaoqi'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [yuan(null, '1213년 가을, 툴루이와 부마 치쿠가 앞장서 덕흥부의 성벽에 올랐다. 칭기즈 칸은 회래로 나아가 금나라 행성 완안강과 원수 술호고기의 군대를 만났다.'), adapted('tolui', '성벽에 두 번째로 오른 사람은 이름도 남지 않더군요. 오늘도 제가 먼저 가겠습니다.')] },
    { turn: 4, effects: [come('gaoqi', 'archer-1', 'archer-2', 'infantry-2', 'infantry-3', 'cavalry-3')], talk: [yuan(null, '금나라 군대는 무너져 거용관의 북쪽 입구까지 쫓겨 갔다.')] },
  ],
  focus: 'genghis',
};

// 1219년~1220년. 성을 에워싼 것은 차가타이와 우구데이였다. 게임에서는 칭기즈 칸도 함께 싸운다.
export const otrar = {
  title: '오트라르 공성전',
  goal: '목표: 이날추크 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'sand',
  rows: [
    '..........f....',
    '.f...ccccccccc.',
    '.....c...c...c.',
    '.....c...c...c.',
    '..f..c...c.c.c.',
    '...............',
    '.....c...c.c.c.',
    '.....c...c...c.',
    '..f..c...c...c.',
    '.....ccccccccc.',
    '...f......f....',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['ogedei', 2, 4]),
    ...foes('khwarezm', 1, KHW, [
      ['inalchuq', 12, 5, 2, 'guard'], ['cavalry', 4, 3], ['cavalry', 4, 7], ['spear', 6, 5], ['archer', 5, 4, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['infantry', 8, 6, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 6], [1, 4], [1, 6], [1, 3], [1, 7]], choose: pick('chagatai jochi tolui jebe subutai boorchu jurchedei khubilai chilaun jelme jafar chucai dodai') },
  win: beat('inalchuq'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [yuan(null, '서역이 사신을 죽이자 칭기즈 칸이 군사를 이끌고 친히 나섰다. 먼저 오트라르성을 에워쌌다. 상인과 사신들이 목숨을 잃은 바로 그 성이었다.'), adapted('ogedei', '저 성주가 상인들의 물건을 탐내지 않았다면, 우리는 지금쯤 비단값을 흥정하고 있었을 텐데요.')] },
    { turn: 5, effects: [weaken(0.2, 'archer-1', 'archer-2', 'archer-3', 'archer-4'), come('infantry-1', 'infantry-2', 'infantry-3')], talk: [shin(null, '성은 여러 달을 버텼다. 마침내 차가타이와 우구데이가 성을 빼앗고 성주 이날추크를 사로잡아 칭기즈 칸에게 보냈다.')] },
  ],
  focus: 'genghis',
};

// 1220년 봄. 밤에 성을 빠져나간 수비대를 아무다리야강까지 뒤쫓았다. 성의 대장이 쿡 칸이라는 이름은 이슬람 쪽 역사책에 나온다.
export const bukhara = {
  title: '부하라 추격전',
  goal: '목표: 쿡 칸 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  rows: [
    'ccc.........rrr',
    'c.c...f......rr',
    'ccc.......f..rr',
    '.............rr',
    '...f.....f..rrr',
    '............rrr',
    '......f......rr',
    '..f.......f..rr',
    '............rrr',
    'f....f.....rrrr',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['tolui', 3, 6]),
    ...foes('khwarezm', 1, KHW, [
      ['kokKhan', 11, 4, 2, 'hold'], ['horsearcher', 6, 3], ['horsearcher', 7, 7], ['cavalry', 7, 5], ['cavalry', 9, 3, 0, 'hold'], ['cavalry', 9, 6, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['archer', 11, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 6], [1, 4], [2, 7]], choose: pick(`subutai jebe ${late}`) },
  win: beat('kokKhan'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [shin(null, '칭기즈 칸과 툴루이는 곧장 부하라로 나아갔다. 성의 장수는 이만 명을 거느리고 밤에 포위를 뚫고 달아났다.'), adapted('tolui', '아버지, 성문이 열렸습니다. 싸우러 나온 게 아니라 도망치는 것 같습니다!')] },
    { turn: 3, effects: [come('kokKhan', 'cavalry-2', 'cavalry-3', 'spear-1', 'archer-1')], talk: [shin(null, '몽골군은 아무다리야강 가에서 이들을 따라잡았다. 이튿날 성 안의 백성들이 문을 열고 항복했다.')] },
  ],
  focus: 'genghis',
};

// 1220년. 성 밖으로 나온 군대를 숨긴 군사로 쳤다. 전투 코끼리가 있었다는 것은 이슬람 쪽 역사책의 기록이다.
export const samarkand = {
  title: '사마르칸트 전투',
  goal: '목표: 알프 칸 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'sand',
  rows: [
    '...f......ccccc',
    '.........cc...c',
    '..f...f..c.....',
    '.........c..c..',
    '....f....c.....',
    '...............',
    '.f.......c.....',
    '......f..c..c..',
    '...f.....c.....',
    '.........cc...c',
    '..f.......ccccc',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['jochi', 2, 4]),
    ...foes('khwarezm', 1, KHW, [
      ['alpKhan', 13, 5, 2, 'hold'], ['elephant', 7, 4], ['elephant', 7, 6], ['spear', 6, 5], ['infantry', 6, 3], ['infantry', 6, 7], ['horsearcher', 10, 3, 0, 'hold'], ['horsearcher', 10, 7, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 6], [1, 4], [1, 6], [1, 3], [1, 7]], choose: pick('chagatai ogedei tolui jebe subutai boorchu jurchedei khubilai chilaun jelme jafar chucai dodai') },
  win: beat('alpKhan'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [shin(null, '호라즘의 술탄은 사마르칸트를 버리고 달아나고, 알프 칸이 성을 지켰다. 주치와 차가타이, 우구데이의 군대도 성 아래에 모였다.'), adapted('jochi', '저게 뭡니까? 산이 코를 흔들며 걸어옵니다! 화살을 모아 쏘아라, 눈을 노려라!')] },
    { turn: 3, effects: [startle('khwarezm')], talk: [shin(null, '알프 칸이 군사를 내보내 싸우다가, 숨어 있던 몽골군에 걸려 크게 졌다.')] },
    { turn: 5, effects: [come('alpKhan', 'horsearcher-1', 'horsearcher-2', 'cavalry-1')], talk: [shin(null, '이튿날 캉글리 군사들이 문을 열고 나왔다. 알프 칸은 자기 군사만 이끌고 포위를 뚫었다.')] },
  ],
  focus: 'genghis',
};

// 1220년 가을. 『신원사』에는 성을 지킨 장수의 이름이 없다.
export const termez = {
  title: '테르메즈 공성전',
  goal: '목표: 테르메즈의 성주 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'sand',
  rows: [
    'rrrrrrrrrrrrrr',
    '...f...rrrrrrr',
    '.......ccccc..',
    '..f....c...c..',
    '.......c......',
    '.........cc...',
    '.f.....c......',
    '.......c...c..',
    '....f..ccccc..',
    '..f.........f.',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['boorchu', 2, 6]),
    ...foes('khwarezm', 1, KHW, [
      ['fortLord', 11, 5, 2, 'guard', '테르메즈의 성주'], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 7, 5, 0, 'hold'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['archer', 9, 5, 0, 'hold'], ['infantry', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 4], [1, 4], [1, 6]], choose: pick('tolui jurchedei khubilai chilaun jelme ogedei shigi jafar chucai dodai') },
  win: beat('fortLord'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [shin(null, '세 아들이 우르겐치를 치러 간 사이, 칭기즈 칸은 스스로 큰 군대를 이끌고 테르메즈성을 쳤다.'), adapted('boorchu', '강을 등진 단단한 성입니다. 하지만 강을 등졌다는 건 뒷문이 없다는 말이지요.')] },
    { turn: 4, effects: [weaken(0.2, 'archer-1', 'archer-2'), come('infantry-1', 'infantry-2')], talk: [shin(null, '성이 떨어지고, 아무다리야강 북쪽 땅이 모두 가라앉았다. 칭기즈 칸은 강을 건너 발흐로 나아갔다.')] },
  ],
  focus: 'genghis',
};

// 1220년~1221년. 여러 달을 버틴 산성
export const taliqan = {
  title: '탈레칸 산성 공성전',
  goal: '목표: 산성의 대장 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmmmf...mmmmmmm',
    'mmf......mmcccm',
    'm...f....mcc.cm',
    '.........fc...m',
    '..f.....f.....m',
    '..........c.c.m',
    '....f...f.....m',
    '..f......fc...m',
    'm........mcc.cm',
    'mm..f....mmcccm',
    'mmmmf...mmmmmmm',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['tolui', 2, 4]),
    ...foes('khwarezm', 1, KHW, [
      ['fortLord', 12, 5, 2, 'guard', '산성의 대장'], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 8, 5], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['archer', 11, 4, 0, 'guard'], ['archer', 11, 6, 0, 'guard'], ['infantry', 10, 5, 0, 'hold'], ['spear', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [1, 6], [2, 3], [1, 4]], choose: pick('jurchedei boorchu khubilai chilaun jelme shigi jafar chucai dodai') },
  win: beat('fortLord'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [shin(null, '칭기즈 칸은 동쪽 탈레칸의 산으로 들어가 누스라트 쿠흐라는 산성을 에워쌌다. ‘승리의 산’이라는 뜻이다. 가을에 시작한 싸움이 이듬해 봄까지 이어졌다.'), adapted('tolui', '멀리서 부르셔서 달려왔더니, 이런 바위 꼭대기입니까? 흙이라도 쌓아 올려야겠습니다.')] },
    { turn: 4, effects: [weaken(0.25, 'archer-1', 'archer-2', 'archer-3', 'archer-4')], talk: [adapted('genghis', '나무와 흙을 겹겹이 쌓아라. 산이 높으면 우리도 산을 만들면 된다.')] },
  ],
  focus: 'genghis',
};

// 1221년 가을. 손자 무투겐이 화살에 맞아 죽은 뒤 성 안의 산 것을 모두 죽이게 했다.
export const bamiyan = {
  title: '바미안 공성전',
  goal: '목표: 바미안의 성주 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmmmmmmmmmmmmm',
    'mmm.mmmccccmmm',
    'm.......c..cmm',
    '...f....c...cm',
    '..........c..m',
    '.....f..c...cm',
    '..f.....c..cmm',
    '........ccccmm',
    'm..f......f..m',
    'mmm...f...mmmm',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 4], ['chagatai', 2, 5]),
    ...foes('khwarezm', 1, KHW, [
      ['fortLord', 11, 4, 2, 'guard', '바미안의 성주'], ['cavalry', 6, 3], ['cavalry', 6, 6], ['spear', 7, 4], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['infantry', 9, 4, 0, 'hold'], ['archer', 10, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [1, 5], [2, 3], [1, 3]], choose: pick('tolui jurchedei boorchu khubilai chilaun jelme ogedei jafar chucai dodai') },
  win: beat('fortLord'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [shin(null, '칭기즈 칸은 힌두쿠시산맥을 넘어 바미안에 이르렀다. 차가타이의 아들 무투겐이 성벽 아래에서 날아온 화살에 맞아 숨졌다. 할아버지가 몹시 아끼던 손자였다.'), adapted('chagatai', '……무투겐이 보이지 않습니다. 아버지, 왜 아무 말씀도 없으십니까?')] },
    { turn: 4, effects: [weaken(0.15, 'archer-1', 'archer-2', 'fortLord'), come('infantry-1', 'archer-3')], talk: [adapted(null, '칭기즈 칸은 슬픔을 말하지 않았다. 대신 투구를 벗고 맨 앞으로 나아갔다.')] },
  ],
  focus: 'genghis',
};

// 1226년 봄. 『원조비사』는 하란산(알라샤이)이라 했고, 『신원사』는 흑수성 부근의 싸움으로 적었다.
export const alashai = {
  title: '하란산 전투',
  goal: '목표: 아샤 감부 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { jin: '서하' },
  theme: 'sand',
  rows: [
    '......f...mmmmm',
    '..f.......fmmmm',
    '.............mm',
    '......f...c...m',
    '...........c...',
    '..f....f...cc..',
    '...........c...',
    '......f...c...m',
    '.............mm',
    '...f......fmmmm',
    '.......f..mmmmm',
  ],
  sides: ['mongol', 'jin'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['subutai', 3, 4]),
    ...foes('jin', 1, XIA, [
      ['ashagambu', 13, 5, 2, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 7], ['cavalry', 9, 5], ['spear', 8, 4], ['spear', 8, 6], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['infantry', 13, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [3, 6]], choose: pick('tolui ogedei jurchedei boorchu khubilai chilaun jelme shigi jafar chucai dodai') },
  win: beat('ashagambu'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret('ashagambu', '비웃는 말은 내가 했다! 싸우고 싶거든 하란산으로 오너라. 금은과 비단이 갖고 싶거든 서량에 가서 가져가라.'), secret('genghis', '저렇게 큰소리를 치는데 어찌 돌아가겠느냐. 죽더라도 가서 따져 묻겠다.')] },
    { turn: 4, effects: [come('ashagambu', 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1', 'archer-2')], talk: [secret(null, '아샤 감부는 져서 산 위의 진지로 올라갔다. 싸울 수 있는 사람과 낙타에 실은 짐이 모두 몽골군의 손에 들어갔다.')] },
  ],
  focus: 'genghis',
};

// 1226년 11월. 얼어붙은 황하를 건너 구원군을 쳤다.
export const lingzhou = {
  title: '영주 전투',
  goal: '목표: 외명령공 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { jin: '서하' },
  theme: 'snow',
  rows: [
    'f......rrr.....',
    '......rrr...f..',
    '..f...rrr......',
    '......www......',
    '.....rrr....f..',
    '.....www.......',
    '.f...rrr.......',
    '......www...f..',
    '......rrr......',
    '...f..rrr......',
    'f......rrr...f.',
  ],
  sides: ['mongol', 'jin'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['ogedei', 2, 6]),
    ...foes('jin', 1, XIA, [
      ['weiming', 13, 5, 2, 'hold'], ['spear', 9, 3], ['spear', 8, 5], ['spear', 9, 7], ['cavalry', 10, 2], ['cavalry', 10, 8], ['archer', 10, 4, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['infantry', 12, 3, 0, 'hold'], ['infantry', 12, 7, 0, 'hold'], ['cavalry', 13, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 4], [1, 4], [1, 6], [2, 3], [2, 7]], choose: pick('tolui subutai jurchedei boorchu khubilai chilaun jelme shigi jafar chucai dodai') },
  win: beat('weiming'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [yuan(null, '11월, 칭기즈 칸이 영주를 에워싸자 서하는 외명령공을 보내 구하게 했다. 열일곱 해 전 극이문에서 사로잡혔던 장수와 같은 이름이다.'), yuan(null, '칭기즈 칸은 황하를 건너 서하군을 쳤다.'), adapted('ogedei', '강이 꽁꽁 얼었습니다. 미끄러운 데만 조심하면 다리가 따로 없습니다.')] },
    { turn: 4, effects: [come('weiming', 'infantry-1', 'infantry-2', 'archer-1', 'archer-2', 'cavalry-3')], talk: [yuan(null, '서하군이 무너졌다. 며칠 뒤 다섯 별이 남서쪽 하늘에 모이자, 칭기즈 칸은 함부로 죽이고 빼앗지 말라고 일렀다.')] },
  ],
  focus: 'genghis',
};
