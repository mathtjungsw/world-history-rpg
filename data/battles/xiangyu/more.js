import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record as recordOf } from '../lines.js';

// 항우 편에 늘린 전투. 따로 적지 않은 기록은 『사기』 항우본기를 줄여 옮겼다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-xiangyu.js)에서 정한다.
const record = (by, text) => recordOf('항우본기', by, text);
const qinNames = { infantry: '진군 보병', cavalry: '진군 기병', archer: '진군 궁병' };
const hanNames = { infantry: '한군 보병', cavalry: '한군 기병', archer: '한군 궁병' };

// 회계 관아. 군수를 벤 항우가 혼자 수십 명에서 백 명을 쓰러뜨렸다. 관아를 지키는 장수는 이름이 없어 각색했다.
export const kuaiji = {
  title: '회계 관아',
  goal: '목표: 관아의 수비대장 격파 · 항우가 퇴각하면 패배 · 도전: 6턴 안에 승리',
  sideNames: { chu: '항씨', qin: '관아' },
  rows: [
    'ccccccccccc',
    'c.........c',
    'c..c...c..c',
    'c.........c',
    'c.........c',
    'c..c...c..c',
    'c.........c',
    'c.........c',
    'ccccc.ccccc',
    '...........',
  ],
  sides: ['chu', 'qin'],
  units: [
    ...own('chu', 1, ['xiangyu', 5, 4], ['xiangliang', 5, 5]),
    ...foes('qin', 1, { infantry: '관아의 군사', archer: '담 위의 궁수' }, [
      ['qinCaptain', 5, 1, 2, null, '관아의 수비대장'], ['infantry', 2, 3], ['infantry', 8, 3], ['infantry', 2, 7], ['archer', 8, 7],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[4, 5], [6, 5]], choose: pick('xiangzhuang xiangbo jibu') },
  win: beat('qinCaptain'),
  lose: fall('xiangyu'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [
      record(null, '항량이 눈짓을 하자 항우가 칼을 뽑아 군수 은통을 베었다. 항량이 군수의 인장을 차고 나오니 관아가 발칵 뒤집혔다.'),
      guideBy('xiangliang')('부대를 누르고 파란 칸으로 옮기거나, 붉게 보이는 적을 눌러 공격해라. 앞장선 놈만 쓰러뜨리면 나머지는 엎드릴 것이다.'),
      guideBy('xiangliang')('지더라도 겪은 만큼 강해지니 다시 덤비면 된다. ‘자동 전투’도 있지만 직접 움직이는 편이 훨씬 낫다.'),
    ] },
    { turn: 3, talk: [record(null, '항우가 쳐서 쓰러뜨린 사람이 거의 백 명이었다. 관아의 모든 사람이 두려워 엎드려 감히 일어나지 못했다.')] },
  ],
  focus: 'xiangyu',
};

// 양성. 굳게 지켜 쉽게 떨어지지 않았다. 빼앗은 뒤의 학살은 이야기에서 다룬다.
export const xiangcheng = {
  title: '양성 공성전',
  goal: '목표: 양성 수비대장 격파 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { qin: '진군' },
  rows: [
    '..f....mmmmm',
    '.......mcccm',
    '.f..f..ccccm',
    '.......ccccm',
    '..f...cccccm',
    '......cccccm',
    '.f.....ccccm',
    '....f..ccccm',
    '..f....mcccm',
    '.......mmmmm',
  ],
  sides: ['chu', 'qin'],
  units: [
    ...own('chu', 1, ['xiangyu', 2, 4], ['huanchu', 3, 5]),
    ...foes('qin', 1, { infantry: '양성 수비대', archer: '성벽의 궁병' }, [
      ['qinCaptain', 10, 4, 1, 'hold', '양성 수비대장'], ['infantry', 6, 4], ['infantry', 6, 5], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 5], [2, 3]], choose: pick('jibu xiangzhuang xiangbo zhonglimo') },
  win: beat('qinCaptain'),
  lose: fall('xiangyu'),
  bonus: alive('chu'),
  turns: [
    { turn: 1, talk: [
      record(null, '항량은 항우를 따로 보내 양성을 치게 했다. 양성은 굳게 지켜 쉽게 떨어지지 않았다.'),
      guideBy('huanchu')('성벽 위에서는 적이 덜 다칩니다. 성문 앞으로 나온 놈부터 끌어내 치시지요.'),
    ] },
    { turn: 4, effects: [come('infantry-3', 'archer-1', 'archer-2')], talk: [adapted('qinCaptain', '역적에게 성을 내줄 수는 없다. 모두 성문으로!')] },
  ],
  focus: 'xiangyu',
};

// 동아. 에워싸인 제나라의 전영을 구하고 진군을 크게 무찔렀다. 항우가 함께 있었던 것은 고조본기의 뒤이은 기록을 따랐다.
export const donga = {
  title: '동아 전투',
  goal: '목표: 장한 격파 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { qin: '진군' },
  rows: [
    'f....f......f',
    '...f.....mmmm',
    '.........mccc',
    '.f...f....ccc',
    '..........ccc',
    '....f.....ccc',
    '.f........ccc',
    '......f..mccc',
    '..f......mmmm',
    'f.....f......',
  ],
  sides: ['chu', 'qin'],
  units: [
    ...own('chu', 1, ['xiangyu', 2, 4], ['xiangliang', 1, 5]),
    ...foes('qin', 1, qinNames, [
      ['zhanghan', 9, 5, 1, 'hold'], ['infantry', 6, 3], ['infantry', 6, 6], ['cavalry', 8, 1], ['cavalry', 8, 8], ['archer', 8, 4, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 5], [3, 3], [2, 6], [1, 4]], choose: pick('longju huanchu zhonglimo jibu xiangzhuang xiangbo pujiangjun fanzeng') },
  win: beat('zhanghan'),
  lose: fall('xiangyu'),
  bonus: alive('chu'),
  turns: [
    { turn: 1, talk: [
      record(null, '항량은 군사를 이끌고 항보를 친 뒤, 제나라의 전영, 사마 용저와 함께 동아를 구하러 갔다.'),
      guideBy('xiangliang')('저 성안에 전영이 갇혀 있다. 성을 에워싼 진군을 뒤에서 쳐라. 장한은 진나라에서 가장 싸움을 잘하는 장수이니 얕보지 마라.'),
    ] },
    { turn: 3, effects: [come('zhanghan', 'infantry-3', 'archer-1')], talk: [adapted('zhanghan', '강동의 촌놈들이 제법이구나. 어디 이름이나 들어 두자.'), adapted('xiangyu', '항적이다! 똑똑히 외워 두어라!')] },
    { turn: 5, effects: [weaken(0.9, 'zhanghan', 'infantry-3', 'archer-1')], talk: [record(null, '초군은 동아 아래에서 진군을 크게 깨뜨리고, 달아나는 적을 뒤쫓았다.')] },
  ],
  focus: 'xiangyu',
};

// 오수. 포장군이 밤낮으로 달려 삼호 나루를 건너 두 번 이기고, 항우가 모든 군사로 크게 깨뜨렸다.
export const wushui = {
  title: '오수 전투',
  goal: '목표: 장한 격파 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { qin: '진군' },
  rows: [
    'f....rr....f..',
    '.....rrr......',
    '..f...rr...f..',
    '......rr......',
    '......rr..mm..',
    '.f....r...mm..',
    '.....rr.......',
    '.....rr.....f.',
    '..f...rr..f...',
    '.......rr.....',
  ],
  sides: ['chu', 'qin'],
  units: [
    ...own('chu', 1, ['xiangyu', 2, 5], ['pujiangjun', 8, 8]),
    ...foes('qin', 1, qinNames, [
      ['zhanghan', 12, 4, 2, 'hold'], ['simaxin', 11, 6, 1, 'hold'], ['infantry', 8, 4], ['infantry', 8, 2], ['cavalry', 9, 6], ['archer', 9, 3], ['infantry', 11, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['cavalry', 11, 1, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[4, 5], [4, 4], [4, 6], [3, 4], [3, 6]], choose: pick('longju zhonglimo jibu huanchu xiangzhuang fanzeng xiangbo') },
  win: beat('zhanghan'),
  lose: fall('xiangyu'),
  bonus: alive('chu'),
  turns: [
    { turn: 1, talk: [
      record(null, '장한이 몰래 화해를 청했으나 말이 맺어지지 않았다. 항우는 포장군에게 밤낮으로 군사를 이끌고 삼호 나루를 건너게 했다.'),
      guideBy('pujiangjun')('저는 벌써 강을 건넜습니다. 적이 저를 보는 동안 대왕께서 강을 건너 치십시오.'),
    ] },
    { turn: 3, effects: [weaken(0.9, 'infantry-1', 'infantry-2', 'cavalry-1', 'archer-1')], talk: [adapted('simaxin', '함양에 다녀왔습니다. 조고가 우리를 믿지 않습니다. 이겨도 죽고, 져도 죽습니다.'), adapted('zhanghan', '…지금은 싸움에만 마음을 두게.')] },
    { turn: 5, effects: [come('zhanghan', 'simaxin', 'infantry-3', 'archer-2', 'cavalry-2')], talk: [record(null, '항우는 모든 군사를 이끌고 오수 가에서 진군을 크게 깨뜨렸다.')] },
  ],
  focus: 'xiangyu',
};

// 함곡관. 유방의 군사가 닫은 관문을 경포 들이 쳐서 열었다. 지킨 장수의 이름은 전하지 않는다.
export const hangu = {
  title: '함곡관 돌파',
  goal: '목표: 관문의 장수 격파 · 항우가 퇴각하면 패배 · 도전: 6턴 안에 승리',
  sideNames: { han: '패공군' },
  rows: [
    'mmmmmmmmmmmmm',
    'mmmf..mccmmmm',
    'mf....mcccmmm',
    '......cccc..m',
    '...f..cccc...',
    '......cccc..m',
    'mf....mcccmmm',
    'mmmf..mccmmmm',
    'mmmmmmmmmmmmm',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 1, 4], ['yingbu', 3, 4]),
    ...foes('han', 1, { infantry: '관문의 보병', archer: '관문의 궁병', cavalry: '패공의 기병' }, [
      ['hanCaptain', 10, 4, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 8, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 3], [2, 5], [3, 3]], choose: pick('longju jibu zhonglimo xiangzhuang huanchu fanzeng') },
  win: beat('hanCaptain'),
  lose: fall('xiangyu'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [
      record(null, '함곡관은 군사가 지키고 있어 들어갈 수 없었다. 유방이 이미 함양을 깨뜨렸다는 말을 들은 항우는 크게 노해 경포 들에게 관문을 치게 했다.'),
      guideBy('yingbu')('골목이 좁아 한꺼번에 못 들어갑니다. 제가 문을 부술 테니, 지친 부대는 뒤로 물려 번갈아 싸우십시오.'),
    ] },
    { turn: 3, effects: [come('infantry-3', 'archer-1', 'archer-2')], talk: [adapted('hanCaptain', '패공께서 아무도 들이지 말라 하셨다! 문을 막아라!')] },
  ],
  focus: 'xiangyu',
};

// 성고. 형양을 빼앗은 항우가 이어 에워쌌고, 유방은 하후영과 수레 한 대로 옥문을 나가 달아났다.
export const chenggao = {
  title: '성고 공성전',
  goal: '목표: 유방 부대 격파 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'rrrrrrrrrrrrr',
    '...rrr..rr...',
    '.f....mccccm.',
    '......cccccm.',
    '...f..cccccm.',
    '......cccccm.',
    '.f....cccccm.',
    '....f.mccccm.',
    '.........f...',
    '..f..f.....f.',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 2, 4], ['zhonglimo', 2, 5]),
    ...foes('han', 1, hanNames, [
      ['liubang', 10, 4, 1, 'hold'], ['xiahouying', 10, 3, 1, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 5, 8], ['infantry', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 5], [3, 3], [2, 6]], choose: pick('jibu huanchu xiangzhuang dinggong xiangbo') },
  win: beat('liubang'),
  lose: fall('xiangyu'),
  bonus: alive('chu'),
  turns: [
    { turn: 1, talk: [
      record(null, '항우는 형양을 빼앗고 이어 성고를 에워쌌다. 유방은 형양을 나온 뒤 남쪽의 완현과 섭현을 돌며 군사를 모아 성고에 들어가 있었다.'),
      guideBy('zhonglimo')('한왕이 또 달아나기 전에 잡아야 합니다. 제가 성벽 위의 궁병을 맡겠습니다.'),
    ] },
    { turn: 4, effects: [come('xiahouying', 'infantry-3', 'archer-1', 'archer-2')], talk: [record(null, '유방은 하후영과 단둘이 수레를 타고 성고의 북문으로 나가, 강을 건너 수무로 달아났다.'), adapted('xiangyu', '또 놓쳤단 말이냐! 저자는 도망치는 재주 하나로 천하를 얻을 셈인가!')] },
  ],
  focus: 'xiangyu',
};

// 외황. 팽월이 빼앗은 양 땅을 되찾은 싸움. 열세 살 소년의 말에 항우가 마음을 돌린 일은 이야기에서 다룬다.
export const waihuang = {
  title: '외황 전투',
  goal: '목표: 팽월 격파 · 항우가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { han: '팽월군' },
  rows: [
    '.f....f..mmmm',
    '....f....cccm',
    '..f......cccm',
    '......f..cccc',
    '.f......ccccc',
    '........ccccc',
    '...f.....cccc',
    '.f....f..cccm',
    '....f....cccm',
    '..f...f..mmmm',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 2, 4], ['jibu', 3, 5]),
    ...foes('han', 1, { infantry: '팽월의 보병', cavalry: '팽월의 기병', archer: '외황의 궁병' }, [
      ['pengyue', 10, 4, 2, 'guard'], ['cavalry', 7, 1], ['cavalry', 7, 8], ['infantry', 8, 4], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 5], [1, 4], [3, 3]], choose: pick('huanchu xiangzhuang dinggong xiangbo') },
  win: beat('pengyue'),
  lose: fall('xiangyu'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [
      record(null, '팽월이 양 땅을 빼앗아 초나라의 식량을 끊었다. 항우는 조구에게 성고를 맡기고, 보름 안에 돌아오겠다며 동쪽으로 갔다.'),
      guideBy('jibu')('팽월은 치고 빠지는 데 이골이 난 도적입니다. 양쪽 기병이 돌아 들어오기 전에 가운데를 뚫으시지요.'),
    ] },
    { turn: 4, effects: [come('pengyue', 'infantry-2', 'archer-1', 'archer-2')], talk: [adapted('pengyue', '큰 짐승은 정면으로 잡는 게 아니다. 지칠 때까지 물고 늘어져라!')] },
  ],
  focus: 'xiangyu',
};

// 형양 동쪽. 조구가 사수에서 진 뒤 에워싸인 종리매를 구하러 돌아왔다. 항우가 오자 한군은 모두 험한 곳으로 달아났다.
export const xingyangEast = {
  title: '종리매 구원',
  goal: '목표: 관영 격파 · 항우나 종리매가 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'mmf...f...fmm',
    'm...........f',
    '...f....f....',
    '.......cc....',
    '.f....cccc...',
    '......cccc.f.',
    '.......cc....',
    '..f.f........',
    'm.......f...m',
    'mmf...f...fmm',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 1, 5], ['zhonglimo', 8, 4]),
    ...foes('han', 1, hanNames, [
      ['guanying', 11, 3, 2, 'hold'], ['cavalry', 9, 1, 0, 'guard'], ['cavalry', 9, 8], ['infantry', 5, 3], ['infantry', 5, 6], ['archer', 11, 5], ['infantry', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: pick('jibu huanchu xiangzhuang dinggong xiangbo') },
  win: beat('guanying'),
  lose: fall('xiangyu', 'zhonglimo'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [
      record(null, '조구가 사수에서 졌다는 소식에 항우는 군사를 돌렸다. 한군은 형양 동쪽에서 종리매를 에워싸고 있었다.'),
      guideBy('zhonglimo')('대왕께서 오셨다! 저는 성안에서 활로 버티겠습니다. 에워싼 놈들을 밖에서 쳐 주십시오.'),
    ] },
    { turn: 3, effects: [weaken(0.88, 'cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2'), come('guanying', 'infantry-3')], talk: [record(null, '항우가 이르자 한군은 초군을 두려워하여 모두 험한 곳으로 달아났다.')] },
  ],
  focus: 'xiangyu',
};

// 광무. 말 탄 활잡이 누번이 초나라 장사를 셋이나 쏘아 죽이자 항우가 몸소 나갔다. 둘레의 싸움은 각색이다.
export const guangwu = {
  title: '광무의 활잡이',
  goal: '목표: 누번의 활잡이 격파 · 항우가 퇴각하면 패배 · 도전: 6턴 안에 승리',
  rows: [
    'mm..f..m..f.mm',
    'm......m......',
    '...f...r...f..',
    '.......r......',
    '..f....r......',
    '.......r...f..',
    '...f...r......',
    'm......m....f.',
    'mm..f..m..f.mm',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 3, 4], ['zhonglimo', 2, 5]),
    ...foes('han', 1, hanNames, [
      ['loufan', 11, 4, 2, 'hold'], ['horsearcher', 9, 2, 0, null, '한군 궁기병'], ['horsearcher', 9, 6, 0, null, '한군 궁기병'], ['infantry', 9, 4], ['infantry', 12, 3, 0, 'hold'], ['archer', 12, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[3, 3], [3, 5], [2, 3]], choose: pick('jibu xiangzhuang huanchu dinggong xiangbo') },
  win: beat('loufan'),
  lose: fall('xiangyu'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [
      record(null, '초나라 장사가 나가 싸움을 걸 때마다, 한군의 말 잘 타고 활 잘 쏘는 누번 사람이 세 번이나 쏘아 죽였다. 항우는 크게 노해 몸소 갑옷을 입고 극을 들었다.'),
      guideBy('zhonglimo')('저자는 말을 달리며 두 칸 밖에서 쏩니다. 대왕의 말이라면 골짜기를 건너 단숨에 붙을 수 있습니다.'),
    ] },
    { turn: 3, effects: [weaken(0.8, 'loufan')], talk: [
      record(null, '누번 사람이 쏘려 하자 항우가 눈을 부릅뜨고 꾸짖었다. 그는 감히 마주 보지 못하고 손이 떨려 쏘지 못한 채, 벽 안으로 달아나 다시 나오지 못했다.'),
      adapted('loufan', '사람의 눈이 아니다…. 손이, 손이 움직이지 않는다!'),
    ] },
  ],
  focus: 'xiangyu',
};

// 음릉. 농부에게 속아 큰 늪에 빠졌다. 늪을 빠져나가는 싸움은 각색이다.
export const yinling = {
  title: '음릉의 늪',
  goal: '목표: 항우가 동쪽 끝(노란 칸)에 도착 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '늪을 벗어났다', verb: '빠져나감' },
  theme: 'fog',
  rows: [
    'rrf..rrrr..f.',
    '.r..rr..rr...',
    '...rr.f..rr..',
    '...rr.....r..',
    '....rf.rr....',
    '...r..rrrr...',
    '....rrr..rr..',
    'f..rr..f..r..',
    'rrrr.....rr.f',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 1, 4], ['xiangzhuang', 1, 5]),
    ...foes('han', 1, { cavalry: '뒤쫓는 기병', archer: '한군 궁병', infantry: '길목의 한군' }, [
      ['guanying', 0, 1, 2], ['cavalry', 0, 6], ['cavalry', 2, 1], ['infantry', 11, 3, 0, 'guard'], ['infantry', 11, 5, 0, 'guard'], ['archer', 12, 7], ['infantry', 7, 3],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [2, 6]], choose: pick('huanchu zhonglimo dinggong jibu') },
  win: [{ type: 'reach', unit: 'xiangyu', cells: [[12, 3], [12, 4], [12, 5]] }],
  lose: fall('xiangyu'),
  bonus: alive('chu'),
  turns: [
    { turn: 1, talk: [
      record(null, '음릉에서 길을 잃은 항우가 농부에게 길을 물었다. 농부는 속여서 “왼쪽이오.” 하고 말했다. 왼쪽으로 가자 큰 늪에 빠졌다.'),
      guideBy('xiangzhuang')('물이 깊은 곳은 말이 더디고 화살에도 약합니다. 마른 땅을 골라 동쪽 끝 노란 칸까지 가셔야 합니다!'),
    ] },
    { turn: 3, talk: [record(null, '그 때문에 한나라 기병이 뒤따라 이르렀다.'), adapted('guanying', '늪에 빠졌다! 천 금의 목이 저기 있다!')] },
  ],
  focus: 'xiangyu',
};

// 오강. 말에서 내려 짧은 무기로 싸워 혼자 수백 명을 죽이고 십여 군데 다쳤다. 버티는 목표는 각색이며 역사의 결과는 바뀌지 않는다.
export const wujiangLast = {
  title: '오강의 마지막 싸움',
  goal: '목표: 5턴이 끝날 때까지 버티기 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '끝까지 싸웠다', verb: '버팀', report: '오강에서 끝까지 싸움' },
  theme: 'night',
  rows: [
    'rrrrrrrrrrrr',
    'rrrrrrrrrrrr',
    '...rrrrr....',
    '.f........f.',
    '............',
    '...f....f...',
    '............',
    '.f...f....f.',
    '......f.....',
  ],
  sides: ['chu', 'han'],
  units: [
    ...own('chu', 1, ['xiangyu', 5, 4]),
    ...foes('han', 1, hanNames, [
      ['lumatong', 5, 7, 1], ['wangyi', 8, 7, 1], ['cavalry', 1, 5], ['cavalry', 10, 5], ['infantry', 3, 7], ['archer', 7, 8],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[4, 4], [6, 4], [5, 3]], choose: pick('xiangzhuang huanchu zhonglimo jibu') },
  win: [{ type: 'after', turn: 5 }, { type: 'rout', side: 'han' }],
  lose: fall('xiangyu'),
  bonus: alive('chu'),
  turns: [
    { turn: 1, talk: [
      record(null, '항우는 기병들에게 모두 말에서 내려 짧은 무기를 들게 하고, 뒤쫓아 온 한군과 맞붙었다.'),
      guideBy('xiangyu')('강을 등지고 싸운다. 다섯 턴이다. 항적이 어떻게 싸우다 갔는지 저들에게 똑똑히 보여 주자!'),
    ] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'xiangyu', rate: 0.15 }], talk: [record(null, '항우 혼자서 죽인 한군이 수백 명이었다. 그의 몸에도 십여 군데 상처가 났다.'), adapted('wangyi', '저, 저것이 정말 사람인가….')] },
  ],
  focus: 'xiangyu',
};
