import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 1356년부터 1362년 봄까지. 『태조실록』 총서와 『고려사』를 따른다. 총서는 조선을 세운 뒤에 엮어 이성계를 높여 적은 글이다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-yiseonggye.js)에서 정한다.
const sil = (by, text) => record('태조실록 총서', by, text);
const his = (by, text) => record('고려사 안우전', by, text);

// 쌍성총관부. 이성계가 아버지를 모시고 쌍성을 쳤다는 것은 1391년에 스스로 올린 글에 나온다. 전투의 모습은 전하지 않는다.
export const ssangseong = {
  title: '쌍성의 밤',
  goal: '목표: 조소생과 탁도경 격파 · 이성계가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  theme: 'night',
  sideNames: { yuan: '쌍성총관부' },
  rows: [
    'ff......ff..',
    'f......ccccc',
    '.......c...c',
    '..f........c',
    '...........c',
    '..f........c',
    '.......c...c',
    'f......ccccc',
    'ff......f..f',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 4], ['yijachun', 1, 3]),
    ...foes('yuan', 1, { infantry: '쌍성 보병', archer: '쌍성 궁병', cavalry: '쌍성 기병' }, [
      ['jososaeng', 10, 3, 1, 'hold'], ['takdogyeong', 10, 5, 1, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['archer', 7, 4, 0, 'guard'], ['archer', 8, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [1, 5]], choose: pick('yiwongye jodon joinbyeok yuinu') },
  win: beat('jososaeng', 'takdogyeong'),
  lose: fall('yiseonggye'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [sil(null, '임금의 뜻을 전해 받은 이자춘은 곧바로 군사들에게 나무 조각을 물려 소리 없이 떠났다.'), adapted('yijachun', '성계야, 저기가 아흔아홉 해 동안 남의 땅이던 곳이다. 내 곁에서 떨어지지 마라.'), guideBy('yijachun')('너는 말을 달리며 활을 쏘는 궁기병이다. 두 칸 밖에서 쏘고, 적의 기병이 붙기 전에 물러서라.')] },
    { turn: 4, effects: [come('jososaeng', 'takdogyeong', 'archer-2')], talk: [adapted('jososaeng', '이자춘이 고려에 붙었다고? 성문을 닫아라, 어서!')] },
  ],
  focus: 'yiseonggye',
};

// 독로강 만호 박의. 이성계가 친병 1,500명으로 갔을 때 이미 강계로 달아난 뒤였고, 모두 붙잡았다.
export const dongnogang = {
  title: '강계 추격전',
  goal: '목표: 박의 격파 · 이성계가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { royal: '박의의 무리' },
  rows: [
    'mmf....fmmm',
    'mf......fmm',
    'f...r.....m',
    '....r......',
    '..f.r..f...',
    '...........',
    '....r......',
    'f...rr....f',
    'mf...r...fm',
    'mmf..r..mmm',
  ],
  sides: ['goryeo', 'royal'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 4]),
    ...foes('royal', 1, { infantry: '반란군', archer: '반란군 궁병', cavalry: '반란군 기병' }, [
      ['bakui', 9, 5, 2, 'hold'], ['cavalry', 6, 3], ['infantry', 5, 5], ['infantry', 6, 6], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 3], [2, 5], [1, 6]], choose: pick('yiwongye joinbyeok yidalchung jeonghwi yiparasil') },
  win: beat('bakui'),
  lose: fall('yiseonggye'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [sil(null, '독로강 만호 박의가 반란을 일으켜 천호 임자부와 김천룡을 죽였다. 형부상서 김진이 막지 못하자, 임금은 동북면 상만호 이성계를 보냈다.'), adapted('yiseonggye', '아버지가 맡으셨던 군사들이다. 한 사람도 헛되이 잃지 않겠다.')] },
    { turn: 4, effects: [come('bakui', 'archer-2')], talk: [sil(null, '이성계가 친병 천오백을 이끌고 가자 박의는 무리를 데리고 강계로 달아났다. 이성계는 끝까지 쫓아 모두 붙잡았다.')] },
  ],
  focus: 'yiseonggye',
};

// 홍건적의 두 번째 침입. 왕원수 이하 백여 명을 베고 한 명을 사로잡아 바쳤다는 한 줄만 전한다.
export const amnok = {
  title: '붉은 두건의 선봉',
  goal: '목표: 왕원수 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'ff.....f....',
    'f..........f',
    '...f........',
    '.......ff...',
    '........f...',
    '...f........',
    '..........f.',
    'f......f....',
    'ff.........f',
  ],
  sides: ['goryeo', 'redturban'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 4]),
    ...foes('redturban', 1, { infantry: '홍건적', spear: '홍건적 창병', archer: '홍건적 궁병', cavalry: '홍건적 기병' }, [
      ['wangwonsu', 10, 4, 2, 'hold'], ['infantry', 6, 2], ['infantry', 6, 5], ['spear', 7, 6], ['cavalry', 8, 1], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[1, 3], [1, 5], [2, 4]], choose: pick('yiwongye joinbyeok yidalchung jeonghwi yiparasil') },
  win: beat('wangwonsu'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '홍건적의 반성과 사유, 관선생, 주원수, 파두반이 이십만 무리를 이끌고 압록강을 건너와 글을 보냈다.'), sil('wangwonsu', '군사 백십만을 이끌고 동쪽으로 간다. 빨리 나와 항복하라!'), adapted('yiseonggye', '백십만이라면 이 들판에 다 서지도 못한다. 보이는 만큼만 세어라.')] },
    { turn: 5, effects: [come('wangwonsu', 'archer-2')], talk: [adapted('wangwonsu', '저 젊은 장수 하나를 못 잡느냐!')] },
  ],
  focus: 'yiseonggye',
};

// 개경 수복. 진눈깨비가 오던 새벽에 권희가 먼저 뛰어들고, 이성계가 친병 2,000명으로 앞서 올랐다.
export const gaegyeong = {
  title: '개경 수복전',
  goal: '목표: 사유와 관선생 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'f.....cccccccc',
    '......c......c',
    '..f...c..f...c',
    '......c......c',
    '.............c',
    '......c......c',
    '..f..........c',
    '......c......c',
    '......c..f...c',
    'f.....cccccccc',
  ],
  sides: ['goryeo', 'redturban'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 4]),
    ...foes('redturban', 1, { infantry: '홍건적', spear: '홍건적 창병', archer: '홍건적 궁병', cavalry: '홍건적 기병' }, [
      ['saryu', 11, 3, 2, 'hold'], ['gwanseonsaeng', 11, 6, 2, 'hold'], ['spear', 6, 4, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 8, 5], ['infantry', 9, 4], ['cavalry', 9, 6], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 3], [1, 5], [2, 6], [2, 3], [1, 7]], choose: pick('anu yibangsil gimdeukbae choiyeong yiparasil yiwongye joinbyeok') },
  win: beat('saryu', 'gwanseonsaeng'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, effects: [startle('redturban')], talk: [his(null, '이튿날 먼동이 틀 때, 권희가 수십 기를 이끌고 북을 치며 뛰어들자 적이 놀라 어쩔 줄 몰랐다.'), guideBy('yiseonggye')('지금이다! 적은 이번 차례에 움직이지 못한다. 내가 먼저 동대문으로 들어간다.')] },
    { turn: 4, effects: [come('saryu', 'gwanseonsaeng', 'infantry-3')], talk: [sil(null, '이성계는 휘하의 친병 이천을 이끌고 동대문으로 들어가 맨 먼저 성에 올라 적을 크게 깨뜨렸다. 이때부터 이름이 더욱 드러났다.')] },
  ],
  focus: 'yiseonggye',
};

// 같은 날 밤 동문. 창에 오른쪽 귀 뒤를 찔린 이성계가 예닐곱 명을 베고 말을 달려 성을 뛰어넘었다.
export const dongmun = {
  title: '한밤의 동문',
  goal: '목표: 이성계가 성 밖(오른쪽 끝)으로 빠져나감 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '성을 뛰어넘었다', verb: '탈출' },
  theme: 'night',
  sideNames: { redturban: '달아나는 홍건적' },
  rows: [
    'cccc.....cc.f.',
    'c.........c...',
    'c...f.....c...',
    'c.........c..f',
    'c.............',
    'c.............',
    'c.........c...',
    'c...f.....c..f',
    'c.........c...',
    'cccc.....cc.f.',
  ],
  sides: ['goryeo', 'redturban'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 4]),
    ...foes('redturban', 1, { infantry: '홍건적', spear: '홍건적 창병', archer: '홍건적 궁병', cavalry: '홍건적 기병' }, [
      ['padurban', 11, 5, 1, 'guard'], ['infantry', 5, 3], ['infantry', 5, 6], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['cavalry', 3, 8], ['cavalry', 3, 1], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 7, 0, 'guard'], ['infantry', 10, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[1, 3], [1, 5], [2, 5]], choose: pick('yiwongye joinbyeok yiparasil yibangsil anu') },
  win: [{ type: 'reach', unit: 'yiseonggye', cells: [[13, 3], [13, 4], [13, 5], [13, 6]] }],
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '이성계가 길가의 집에서 쉬는데, 한밤에 적이 포위를 뚫고 달아났다. 동문으로 달려가니 적과 우리 군사가 문을 다투며 뒤엉켜 나갈 수가 없었다.'), guideBy('yiseonggye')('다 쓰러뜨릴 것 없다. 길을 열어 내가 문밖으로 나가면 된다.')] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'yiseonggye', rate: 0.15 }, weaken(0.92, 'infantry-1', 'infantry-2')], talk: [sil(null, '뒤에서 온 적이 창으로 이성계의 오른쪽 귀 뒤를 찔렀다. 이성계는 칼을 뽑아 앞의 예닐곱 명을 베고 말을 달려 성을 뛰어넘었는데, 말이 넘어지지 않았다.')] },
  ],
  focus: 'yiseonggye',
};
