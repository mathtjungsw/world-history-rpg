import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record as recordOf } from '../lines.js';

// 황제가 된 뒤 몸소 나간 싸움. 따로 적지 않은 기록은 『사기』 고조본기를 줄여 옮겼다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario.js)에서 정한다.
const record = (by, text) => recordOf('고조본기', by, text);

// 연왕 장도. 고조본기에는 몸소 쳐서 사로잡았다고만 적혔다.
export const zangtu = {
  title: '연왕 장도 토벌',
  goal: '목표: 연왕 장도 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { xiongnu: '연군' },
  rows: [
    'mmmf...f..mmmm',
    'mm..........mm',
    '....f...f.....',
    '.f........cc..',
    '.........cccc.',
    '....f....cccc.',
    '.f........cc..',
    '......f.....f.',
    'mm....f....fmm',
    'mmmf.....fmmmm',
  ],
  sides: ['han', 'xiongnu'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['luwan', 1, 4]),
    ...foes('xiongnu', 1, { cavalry: '연나라 기병', infantry: '연나라 보병', archer: '연나라 궁병' }, [
      ['zangtu', 11, 5, 2, 'hold'], ['cavalry', 8, 2], ['cavalry', 8, 7], ['infantry', 8, 4], ['archer', 10, 4, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'], ['cavalry', 12, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 5], [2, 3], [2, 6]], choose: pick('fankuai guanying zhoubo lishang xiahouying chenping') },
  win: beat('zangtu'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '유방이 황제가 된 해에 연왕 장도가 배반해 대나라 땅을 빼앗았다. 유방은 몸소 군사를 이끌고 나갔다.'),
      guideBy('luwan')('연나라는 말이 좋은 땅입니다. 기병이 먼저 달려올 것이니 보병을 앞에 두십시오.'),
    ] },
    { turn: 4, effects: [come('zangtu', 'cavalry-3', 'infantry-2', 'archer-1')], talk: [record(null, '유방은 장도를 사로잡고, 어릴 적 벗인 태위 노관을 연왕으로 세웠다.'), adapted('zangtu', '항우가 세운 왕을 유방이 그냥 두겠느냐. 싸울 수밖에 없다!')] },
  ],
  focus: 'liubang',
};

// 이기. 항우의 장수였다가 항복해 영천에 봉해졌으나, 제후들을 부른다는 말에 겁을 먹고 배반했다.
export const liji = {
  title: '이기의 반란',
  goal: '목표: 이기 격파 · 유방이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  sideNames: { chu: '이기군' },
  rows: [
    '..f....f....',
    '......f...f.',
    '.f..rr......',
    '...rrr...ccc',
    '.....r...ccc',
    '..f..r...ccc',
    '....rr......',
    '.f..r...f...',
    '....r.....f.',
  ],
  sides: ['han', 'chu'],
  units: [
    ...own('han', 1, ['liubang', 1, 4], ['xiahouying', 2, 3]),
    ...foes('chu', 1, { infantry: '영천 보병', cavalry: '영천 기병', archer: '영천 궁병' }, [
      ['liji', 10, 4, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['cavalry', 8, 1], ['archer', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 5], [1, 3]], choose: pick('fankuai zhoubo guanying chenping') },
  win: beat('liji'),
  lose: fall('liubang'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [
      record(null, '이기는 항우의 장수였다가 유방에게 항복해 영천에 봉해졌다. 유방이 낙양에 와서 제후들을 모두 부르자, 겁을 먹고 배반했다.'),
      guideBy('xiahouying')('겁에 질려 일어난 군사입니다. 강을 빨리 건너 성문으로 달리시지요.'),
    ] },
    { turn: 3, effects: [come('liji', 'archer-1')], talk: [adapted('liji', '부른 다음에는 벨 것 아닌가! 앉아서 죽느니 싸우겠다.')] },
  ],
  focus: 'liubang',
};

// 동제. 한왕 신의 장수 왕희를 베고 신을 흉노로 쫓아 보냈다(한신노관열전).
export const tongdi = {
  title: '동제 전투',
  goal: '목표: 한왕 신 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { xiongnu: '한왕 신의 군대' },
  theme: 'snow',
  rows: [
    'mmmm...f.mmmmm',
    'mmf.......fmmm',
    'm...f.........',
    '......m...f...',
    '.f...mm.......',
    '......m...cc..',
    '...f......cc..',
    'm.......f.....',
    'mmf...f.....mm',
    'mmmm.....mmmmm',
  ],
  sides: ['han', 'xiongnu'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['guanying', 2, 6]),
    ...foes('xiongnu', 1, { cavalry: '한왕 신의 기병', infantry: '한왕 신의 보병', archer: '한왕 신의 궁병' }, [
      ['hanwangxin', 12, 5, 2, 'hold'], ['wangxi', 9, 4, 1], ['cavalry', 9, 2], ['infantry', 8, 6], ['infantry', 9, 7], ['archer', 10, 5, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 5], [2, 4], [3, 7], [1, 6]], choose: pick('fankuai zhoubo xiahouying lishang chenping zhangliang') },
  win: beat('hanwangxin'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      recordOf('한신노관열전', null, '유방은 몸소 나아가 동제에서 한왕 신의 군대를 깨뜨리고 그 장수 왕희를 베었다. 신은 흉노로 달아났다.'),
      guideBy('guanying')('눈이 깊어 말이 산을 못 오릅니다. 가운데 바위 양쪽 길을 나누어 막고, 앞서 나온 왕희부터 치겠습니다.'),
    ] },
    { turn: 4, effects: [come('hanwangxin', 'cavalry-2', 'archer-1')], talk: [adapted('hanwangxin', '흉노에 사람을 보냈다고 나를 꾸짖더니, 이제는 베러 왔느냐!')] },
  ],
  focus: 'liubang',
};

// 동원. 진희의 장수 조리가 지킨 성으로, 한 달 넘게 버티며 유방을 욕했다.
export const dongyuan = {
  title: '동원 공성전',
  goal: '목표: 조리 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { xiongnu: '진희군' },
  rows: [
    '..f....f..mmmm',
    '.........mcccm',
    '.f....f..mcccm',
    '.........ccccm',
    '...f....cccccm',
    '........cccccm',
    '.f.......ccccm',
    '......f..mcccm',
    '..f......mcccm',
    '......f...mmmm',
  ],
  sides: ['han', 'xiongnu'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['fankuai', 3, 4]),
    ...foes('xiongnu', 1, { infantry: '동원 수비대', archer: '욕하는 군사들', cavalry: '진희의 기병' }, [
      ['zhaoli', 11, 4, 2, 'hold'], ['chenxi', 7, 2, 1], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 7, 7], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: pick('guanying lishang caocan xiahouying zhoubo chenping') },
  win: beat('zhaoli'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '기원전 197년, 대나라를 지키던 진희가 배반했다. 유방은 한단에 이르러 기뻐했다. “진희가 한단을 차지해 장수를 막지 않으니, 별수 없는 사람임을 알겠다.”'),
      guideBy('fankuai')('진희의 장수들은 장사치 출신이라 금에 약하다 하셨지요. 셋째 턴이면 흔들릴 테니 성문을 막고 기다립시다.'),
    ] },
    { turn: 3, effects: [weaken(0.88, 'chenxi', 'cavalry-1', 'infantry-1', 'infantry-2')], talk: [record(null, '유방이 금을 많이 풀어 진희의 장수들을 꾀자 항복하는 사람이 많았다. 그러나 조리가 지키는 동원은 한 달 넘게 떨어지지 않았다.')] },
    { turn: 5, effects: [come('infantry-3', 'archer-1', 'archer-2')], talk: [record(null, '성 위의 군사들이 유방을 욕하자 유방은 크게 노했다. 성이 항복하자 욕한 사람은 벌하고, 욕하지 않은 사람은 용서했다.'), adapted('liubang', '저 입들을 다 기억해 두어라!')] },
  ],
  focus: 'liubang',
};
