import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 1362년 여름, 나하추와의 싸움. 『태조실록』 총서가 여러 날의 싸움을 차례대로 자세히 적었다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-yiseonggye.js)에서 정한다.
const sil = (by, text) => record('태조실록 총서', by, text);
const YUAN = { cavalry: '나하추의 기병', horsearcher: '나하추의 궁기병', infantry: '나하추의 보병', archer: '나하추의 궁병', spear: '나하추의 창병' };
const TEAM = 'yiwongye joinbyeok yidalchung jeonghwi yiparasil hwanghuiseok';

// 나연첩목아와 백안보하의 선봉 천여 명
export const deoksan = {
  title: '덕산동 들판',
  goal: '목표: 나연첩목아와 백안보하 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { yuan: '나하추의 선봉' },
  rows: [
    'mff........ffm',
    'mf..........fm',
    'f............f',
    '....f.........',
    '........f.....',
    '..............',
    '....f.........',
    'f.........f..f',
    'mf..........fm',
    'mmf........ffm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('yuan', 1, YUAN, [
      ['nayeon', 11, 3, 2], ['baeganbohwa', 11, 6, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['horsearcher', 8, 2], ['horsearcher', 9, 5], ['infantry', 8, 5], ['archer', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick(TEAM) },
  win: beat('nayeon', 'baeganbohwa'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '나하추가 수만 군사를 이끌고 홍원의 달단동에 진을 치고, 나연첩목아와 백안보하에게 천여 명을 주어 앞세웠다. 이성계는 덕산동 들판에서 그들과 마주쳤다.'), guideBy('yiseonggye')('저쪽에도 말 탄 궁수가 있다. 우리 기병으로 먼저 붙어 활을 못 쏘게 하자.')] },
    { turn: 4, effects: [come('baeganbohwa', 'archer-1')] },
  ],
  focus: 'yiseonggye',
};

// 함관령과 차유령을 넘어 달아나는 선봉을 거의 다 무찔렀다.
export const hamgwan = {
  title: '함관령 추격전',
  goal: '목표: 달아나는 적 모두 격파 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { yuan: '달아나는 선봉' },
  rows: [
    'mmmmf....mmmmm',
    'mmf......fmmmm',
    'f....m......mm',
    '....mmm......m',
    '.....m........',
    '........m.....',
    '..f....mmm....',
    'f.......m.....',
    'mf..........fm',
    'mmmf......fmmm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 4]),
    ...foes('yuan', 1, YUAN, [
      ['baeganbohwa', 11, 4, 1, 'guard'], ['cavalry', 6, 2, 0, 'guard'], ['infantry', 7, 4, 0, 'guard'], ['horsearcher', 5, 7], ['horsearcher', 9, 2], ['archer', 10, 5, 0, 'guard'], ['infantry', 11, 6, 0, 'guard'], ['cavalry', 10, 8], ['spear', 7, 5],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 3], [1, 5], [2, 4], [2, 5], [2, 3]], choose: pick(TEAM) },
  win: [{ type: 'rout', side: 'yuan' }],
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, effects: [weaken(0.92, 'cavalry-1', 'infantry-1')], talk: [sil(null, '이성계는 적을 쳐서 쫓고, 함관령과 차유령 두 고개를 넘어가며 거의 다 무찔렀다. 적이 버리고 간 갑옷과 무기를 이루 셀 수 없었다.'), guideBy('yiseonggye')('말은 산을 넘지 못한다. 산 사이 길을 돌아 앞을 막아라.')] },
  ],
  focus: 'yiseonggye',
};

// 나하추가 성이 나서 덕산동으로 진을 옮기자, 그날 밤 답상곡에서 나와 들이쳤다.
export const nightRaid = {
  title: '덕산동 야습',
  goal: '목표: 본진의 나연첩목아 격파 · 이성계가 퇴각하면 패배 · 도전: 7턴 안에 승리',
  theme: 'night',
  sideNames: { yuan: '나하추군' },
  rows: [
    'mmff.....ffmm',
    'mf.........fm',
    'f...........f',
    '......cc.....',
    '......c......',
    '.............',
    '......c......',
    '......cc.....',
    'f...........f',
    'mf.........fm',
    'mmff.....ffmm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('yuan', 1, YUAN, [
      ['nayeon', 10, 5, 2, 'hold'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 6, 6, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['cavalry', 9, 3, 0, 'hold'], ['cavalry', 9, 7, 0, 'hold'], ['horsearcher', 10, 4, 0, 'hold'], ['horsearcher', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick(TEAM) },
  win: beat('nayeon'),
  lose: fall('yiseonggye'),
  bonus: within(7),
  turns: [
    { turn: 1, effects: [startle('yuan')], talk: [sil(null, '그날 이성계가 답상곡으로 물러나 진을 치자, 나하추는 성이 나서 덕산동으로 진을 옮겼다. 이성계는 밤을 틈타 들이쳤다.'), guideBy('yiseonggye')('적은 아직 천막 안에 있다. 이번 차례에는 움직이지 못한다. 단숨에 들어가라.')] },
    { turn: 3, effects: [come('nayeon', 'cavalry-1', 'cavalry-2', 'horsearcher-1', 'horsearcher-2')], talk: [adapted('nayeon', '불을 밝혀라! 말부터 잡아라! 고려군이다!')] },
  ],
  focus: 'yiseonggye',
};

// 차유령의 나무꾼과, 붉은 꼬리털로 갑옷을 꾸민 장수. 북쪽으로 거짓으로 달아나다가 말다래에 몸을 붙여 창을 피했다.
export const charyu = {
  title: '차유령의 붉은 꼬리털',
  goal: '목표: 붉은 꼬리털의 장수 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { yuan: '나하추군' },
  rows: [
    'mmmf....ffmmm',
    'mmf.......fmm',
    'mf....m....fm',
    'f....mmm.....',
    '......m......',
    '.............',
    '...f......f..',
    '.............',
    'f....f......f',
    'mf.........fm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('yuan', 1, { ...YUAN, infantry: '나무하던 군사' }, [
      ['redplume', 11, 5, 3, 'hold'], ['infantry', 5, 5, -1], ['infantry', 5, 7, -1], ['infantry', 6, 6, -1], ['cavalry', 9, 4, 0, 'hold'], ['cavalry', 9, 7, 0, 'hold'], ['horsearcher', 10, 3, 0, 'hold'], ['spear', 10, 6, 0, 'hold'], ['archer', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [1, 4], [1, 6], [2, 7]], choose: pick(TEAM) },
  win: beat('redplume'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '차유령에 보낸 정찰병이, 적이 산에 올라 나무를 많이 하고 있다고 알렸다.'), sil('yiseonggye', '병법에서는 마땅히 약한 곳부터 치라고 했다.'), guideBy('yiseonggye')('산기슭의 군사들부터 치고, 뒤따라 나올 창 든 장수를 조심해라.')] },
    { turn: 3, effects: [come('redplume', 'cavalry-1', 'cavalry-2', 'horsearcher-1', 'spear-1', 'archer-1')], talk: [sil(null, '갑옷을 붉은 꼬리털로 꾸민 장수 하나가 창을 휘두르며 뛰어나오면 아무도 막지 못했다. 이성계는 그 사람을 찾아 혼자 맞서다가, 거짓으로 북쪽을 향해 달아났다.')] },
    { turn: 5, effects: [weaken(0.88, 'redplume')], talk: [sil(null, '그 장수가 바짝 쫓아와 창을 내지르자 이성계는 몸을 뒤집어 말다래에 붙었다. 창이 빗나가며 장수가 함께 넘어지자, 이성계는 안장에 올라앉아 활을 쏘았다.')] },
  ],
  focus: 'yiseonggye',
};

// 달단동. 십여 기씩만 데리고 마주 선 두 장수. 나하추의 말을 세 번 쏘아 죽였다.
export const daldan = {
  title: '달단동의 세 마리 말',
  goal: '목표: 나하추를 몰아냄 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '승리', verb: '나하추를 몰아냄' },
  sideNames: { yuan: '나하추군' },
  rows: [
    'mmf.......fmmm',
    'mf.........fmm',
    'f....f......fm',
    '..............',
    '........f.....',
    '..............',
    '..............',
    '....f.....f...',
    'f...........f.',
    'mf..........fm',
    'mmmf......fmmm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 5]),
    ...foes('yuan', 1, YUAN, [
      ['nagachu', 11, 5, 3, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['horsearcher', 8, 5], ['horsearcher', 10, 3, 0, 'guard'], ['infantry', 9, 4, 0, 'hold'], ['infantry', 9, 6, 0, 'hold'], ['spear', 10, 7, 0, 'hold'], ['archer', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [1, 5]], choose: pick(TEAM) },
  win: beat('nagachu'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '나하추가 십여 기만 데리고 진 앞으로 나오자, 이성계도 십여 기를 데리고 나가 마주 섰다.'), sil('nagachu', '내가 온 것은 본디 사유와 관선생을 쫓아온 것이지 귀국을 치려던 것이 아니오. 싸움을 그만둡시다. 시키는 대로 하겠소.'), guideBy('yiseonggye')('적의 기세가 아직 크다. 거짓말이다. 활을 쏘아라!')] },
    { turn: 4, effects: [come('nagachu', 'infantry-1', 'infantry-2', 'spear-1', 'archer-1', 'archer-2')], talk: [sil(null, '이성계가 나하추의 말을 쏘아 죽였다. 바꿔 탄 말도 쏘아 죽였다. 오래 싸웠지만 서로 이기고 졌다.')] },
    { turn: 7, effects: [weaken(0.9, 'nagachu')], talk: [sil('nagachu', '이 만호! 두 장수가 꼭 이렇게 다투어야 하오?'), sil(null, '이성계가 또 그 말을 쏘아 죽였다. 부하가 말에서 내려 제 말을 내주어 나하추는 겨우 벗어났다.')] },
  ],
  focus: 'yiseonggye',
};

// 해가 져서 물러나는 고갯길. 맨 아래에서 외치는 환관 이파라실을 구하러 이성계가 말을 돌렸다.
export const ridge = {
  title: '고갯길의 은빛 갑옷',
  goal: '목표: 은빛 갑옷의 장수와 턱까지 가린 장수 격파 · 이성계나 이파라실이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  sideNames: { yuan: '뒤쫓는 적' },
  rows: [
    'mmmmmmmmmmmmm',
    'mm.......f..m',
    'm..mmmmm....m',
    'm..mmmmmmm..m',
    'm...........m',
    'm..f........m',
    'mmmmmmmm....m',
    'm...........m',
    'm..........fm',
    'mf....f....mm',
    'mmm......mmmm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 4, 4], ['yiparasil', 8, 6]),
    ...foes('yuan', 1, YUAN, [
      ['silverOne', 7, 9, 1, 'hold'], ['maskOne', 5, 8, 2, 'hold'], ['cavalry', 9, 8], ['cavalry', 6, 7], ['horsearcher', 8, 9], ['horsearcher', 3, 8], ['infantry', 4, 9], ['infantry', 10, 7], ['archer', 6, 10],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[9, 4], [10, 5], [8, 4], [9, 5]], choose: pick('yiwongye joinbyeok yidalchung jeonghwi hwanghuiseok') },
  win: beat('silverOne', 'maskOne'),
  lose: fall('yiseonggye', 'yiparasil'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '해가 저물어 군사를 물리며 이성계가 스스로 맨 뒤를 맡았다. 고갯길은 여러 층으로 굽이졌는데, 환관 이파라실이 맨 아래층에 있었다.'), sil('yiparasil', '영공, 사람 살리십시오! 영공, 사람 살리십시오!'), guideBy('yiseonggye')('내가 간다! 이파라실을 위로 올려 보내고, 우리가 길목을 막는다.')] },
    { turn: 3, effects: [come('silverOne')], talk: [sil(null, '은빛 갑옷을 입은 두 장수가 이파라실을 쫓아 창이 거의 닿을 듯했다. 이성계는 말을 돌려 두 장수를 쏘고, 잇달아 스무 명 남짓을 쓰러뜨렸다.')] },
    { turn: 5, effects: [come('maskOne'), weaken(0.9, 'maskOne')], talk: [sil(null, '한 장수는 목과 얼굴을 가리고 턱가리개까지 따로 만들어 쏠 틈이 없었다. 이성계가 말을 쏘자 말이 솟구쳤고, 고삐를 당기느라 입이 벌어진 순간 화살이 날아갔다.')] },
  ],
  focus: 'yiseonggye',
};

// 함흥 들판. 좌군은 성곶, 우군은 도련포, 자신은 중군으로 송두등. 거짓으로 달아나 숨긴 군사 앞까지 끌어들였다.
export const hamheung = {
  title: '함흥 들판의 매복',
  goal: '목표: 나하추와 백안보하 격파 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { yuan: '나하추군' },
  rows: [
    'ffff......ffff.',
    'fff........f...',
    'ff.............',
    '...............',
    '......f........',
    '...............',
    '..........f....',
    '...............',
    '.....f.........',
    'ff.............',
    'fff.......ff...',
    'ffff.....ffff..',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 3, 5]),
    ...foes('yuan', 1, { ...YUAN, cavalry: '날랜 장수' }, [
      ['nagachu', 13, 5, 3, 'hold'], ['baeganbohwa', 12, 7, 1, 'hold'], ['cavalry', 8, 4, 1], ['cavalry', 8, 5, 1], ['cavalry', 8, 7, 1], ['horsearcher', 10, 3], ['horsearcher', 10, 8], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['spear', 12, 5, 0, 'hold'], ['archer', 13, 4, 0, 'hold'], ['archer', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 1], [4, 1], [3, 10], [4, 10], [2, 5], [2, 6]], choose: pick('yiwongye joinbyeok yidalchung jeonghwi yiparasil hwanghuiseok yijiran') },
  win: beat('nagachu', 'baeganbohwa'),
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [sil(null, '이성계는 길목에 군사를 숨기고 셋으로 나누었다. 왼쪽 군사는 성곶으로, 오른쪽은 도련포로, 자신은 가운데 군사를 이끌고 송두로 나아갔다.'), guideBy('yiseonggye')('내가 앞에 나가 끌고 오겠다. 숲에 숨은 군사는 적이 지나갈 때까지 기다려라.')] },
    { turn: 3, talk: [sil(null, '적의 날랜 장수 셋이 한꺼번에 달려들었다. 이성계는 거짓으로 달아나다 갑자기 옆으로 비켰다. 세 장수의 말이 멈추지 못하고 앞으로 튀어나가자 뒤에서 쏘아 모두 맞혔다.')] },
    { turn: 4, effects: [come('nagachu', 'baeganbohwa', 'infantry-1', 'infantry-2', 'spear-1', 'archer-1', 'archer-2')], talk: [adapted('nagachu', '저 젊은이 하나에게 언제까지 끌려다닐 셈이냐! 모두 나가라!')] },
    { turn: 6, effects: [weaken(0.9, 'nagachu', 'baeganbohwa')], talk: [sil(null, '싸우며 길목까지 끌어들이자 숨어 있던 군사가 좌우에서 함께 일어나 크게 깨뜨렸다. 나하추는 당해 낼 수 없음을 알고 흩어진 군사를 거두어 달아났다.')] },
  ],
  focus: 'yiseonggye',
};
