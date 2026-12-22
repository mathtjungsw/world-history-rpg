import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record as recordOf } from '../lines.js';

// 관중을 되찾은 뒤 해하까지 늘린 전투. 따로 적지 않은 기록은 『사기』 고조본기를 줄여 옮겼다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario.js)에서 정한다.
const record = (by, text) => recordOf('고조본기', by, text);
const chu = { infantry: '초군 보병', cavalry: '초군 기병', archer: '초군 궁병' };

// 호치. 진창에서 진 장한이 돌아서서 다시 싸운 곳이다.
export const haozhi = {
  title: '호치 전투',
  goal: '목표: 장한 격파 · 유방이 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { qin: '옹군' },
  rows: [
    'mmf.....f..mm',
    'm...f.......f',
    '........f....',
    '..f...cc.....',
    '......cc..f..',
    '.f...........',
    '....f....f...',
    '.........cc..',
    'f..f.....cc..',
    'mm.....f....m',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 6], ['fankuai', 3, 6]),
    ...foes('qin', 1, { infantry: '옹군 보병', cavalry: '옹군 기병', archer: '옹군 궁병' }, [
      ['zhanghan', 11, 4, 1, 'hold'], ['zhangping', 9, 7, 1, 'hold'], ['infantry', 7, 3], ['cavalry', 8, 5], ['infantry', 7, 8], ['archer', 7, 4, 0, 'hold'], ['cavalry', 10, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 7], [1, 5], [1, 7]], choose: pick('hanxin caocan xiahouying zhoubo guanying luwan') },
  win: beat('zhanghan'),
  lose: fall('liubang'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [
      record(null, '진창에서 진 옹왕 장한은 달아나다가 호치에서 멈추어 다시 싸웠다.'),
      guideBy('fankuai')('저번에 도망친 놈이 돌아섰소! 장한의 아우 장평도 함께 있으니, 둘이 모이기 전에 치고 들어갑시다.'),
    ] },
    { turn: 4, effects: [come('zhanghan', 'zhangping', 'cavalry-2', 'archer-1')], talk: [recordOf('번역등관열전', null, '번쾌는 호치에서 가장 먼저 성에 올랐다.'), adapted('zhanghan', '폐구까지 밀리면 끝이다. 여기서 막아라!')] },
  ],
  focus: 'liubang',
};

// 폐구. 열 달을 버틴 성에 물을 끌어들여 항복을 받았다.
export const feiqiu = {
  title: '폐구 수공',
  goal: '목표: 장한 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { qin: '옹군' },
  rows: [
    'rrrrrrrrrrrrr',
    '..rr...rr....',
    '...r.mcccccm.',
    '.f...mcccccm.',
    '......cccccm.',
    '......cccccm.',
    '.f...mcccccm.',
    '.....mcccccm.',
    '...f.........',
    '.f.....f...f.',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['fankuai', 3, 5]),
    ...foes('qin', 1, { infantry: '폐구 수비대', archer: '성벽의 궁병', cavalry: '옹군 기병' }, [
      ['zhanghan', 9, 4, 2, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['cavalry', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: pick('caocan zhoubo guanying xiahouying zhangliang luwan') },
  win: beat('zhanghan'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '팽성에서 돌아온 유방은 아직 버티고 있던 폐구를 다시 쳤다. 물을 끌어들여 성에 부었다.'),
      guideBy('fankuai')('물길을 텄소. 셋째 턴이면 성안이 물바다가 될 테니, 성문 앞에서 버티다가 적이 약해지면 들어갑시다.'),
    ] },
    { turn: 3, effects: [weaken(0.8, 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1', 'archer-2', 'cavalry-1', 'zhanghan'), come('infantry-3', 'archer-1', 'archer-2', 'cavalry-1')], talk: [
      record(null, '물이 성에 차자 폐구는 항복했고, 장한은 스스로 목숨을 끊었다.'),
      adapted('zhanghan', '항우를 따라 옛 주인을 버린 값이 이것인가…. 남은 자는 끝까지 싸워라!'),
    ] },
  ],
  focus: 'liubang',
};

// 경현과 삭정 사이. 관영이 새로 모은 기병대로 초나라 기병을 깨뜨린 일은 번역등관열전에 있다. 종리매가 초군을 이끈 것은 각색이다.
export const jingsuo = {
  title: '경현·삭정 전투',
  goal: '목표: 종리매 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '....f......f...',
    '.f......f......',
    '...............',
    '....f.....f....',
    '.f.............',
    '.......ff......',
    '...f.........f.',
    '...............',
    '.f.....f....f..',
    '....f..........',
  ],
  sides: ['han', 'chu'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['guanying', 4, 4]),
    ...foes('chu', 1, chu, [
      ['zhonglimo', 13, 5, 2, 'hold'], ['cavalry', 9, 2], ['cavalry', 9, 4], ['cavalry', 9, 7], ['infantry', 11, 5], ['archer', 12, 4, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 6], [3, 3], [3, 7], [2, 4]], choose: pick('fankuai caocan xiahouying lishang zhoubo chenping zhangliang') },
  win: beat('zhonglimo'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      recordOf('번역등관열전', null, '초나라 기병이 많이 몰려오자 유방은 기병을 이끌 사람을 골랐다. 관영은 젊었지만 여러 번 힘껏 싸웠으므로 그를 기병 장수로 삼았다.'),
      guideBy('guanying')('초나라 기병을 막을 사람은 보병입니다. 앞을 단단히 세워 주시면 제가 뒤로 돌아 궁병을 치겠습니다.'),
    ] },
    { turn: 4, effects: [come('zhonglimo', 'infantry-2', 'archer-1')], talk: [record(null, '한군은 경현과 삭정 사이에서 초군을 깨뜨렸다. 초군은 형양을 지나 서쪽으로 나아가지 못했다.')] },
  ],
  focus: 'liubang',
};

// 사수. 대엿새를 욕하자 조구가 참지 못하고 강을 건넜고, 반쯤 건넜을 때 한군이 쳤다.
export const sishui = {
  title: '사수 전투',
  goal: '목표: 조구와 사마흔을 모두 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '..f...rr...f..',
    '......rr......',
    '.f...rrr......',
    '.....rr....cc.',
    '..f..rr....ccc',
    '.....rr....ccc',
    '......rr...cc.',
    '.f....rr......',
    '......rrr...f.',
    '..f....rr.....',
  ],
  sides: ['han', 'chu'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['zhangliang', 1, 4]),
    ...foes('chu', 1, chu, [
      ['caojiu', 8, 4, 2], ['simaxin', 9, 6, 1], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 7], ['cavalry', 8, 2], ['archer', 9, 5], ['archer', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 5], [3, 3], [3, 6]], choose: pick('fankuai guanying zhoubo xiahouying chenping luwan') },
  win: beat('caojiu', 'simaxin'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '항우는 조구에게 성고를 맡기며, 한나라가 싸움을 걸어도 나가지 말고 보름만 지키라고 했다. 한군이 대엿새를 욕하자 조구는 화를 참지 못했다.'),
      guideBy('zhangliang')('적이 강을 건너기 시작했습니다. 물 위의 군사는 제대로 막지 못하니, 뭍에 오르기 전에 치십시오!'),
    ] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3', 'caojiu'), come('archer-2')], talk: [
      record(null, '군사가 반쯤 건넜을 때 한군이 쳐서 초군을 크게 깨뜨렸다. 조구와 사마흔은 사수 가에서 스스로 목을 찔렀다.'),
      adapted('caojiu', '보름만 참으라 하셨거늘…. 내가 대왕의 명을 어겼구나.'),
    ] },
  ],
  focus: 'liubang',
};

// 고릉. 한신과 팽월이 오지 않아 크게 진 싸움이다. 벽 안으로 들어가 지킨 일을 버티는 목표로 삼았다.
export const guling = {
  title: '고릉의 벽',
  goal: '목표: 7턴이 끝날 때까지 버티기 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '벽을 지켰다', verb: '버팀', report: '항우의 공격을 벽 안에서 버팀' },
  rows: [
    'mmmm..f.....f',
    'mccc.........',
    'mcccc...f....',
    '.cccc.......f',
    '.ccccc..f....',
    '.cccc........',
    'mcccc...f....',
    'mccc.......f.',
    'mmmm..f......',
  ],
  sides: ['han', 'chu'],
  units: [
    ...own('han', 1, ['liubang', 1, 4], ['zhangliang', 1, 3]),
    ...foes('chu', 1, chu, [
      ['xiangyu', 9, 4, 1], ['cavalry', 9, 2], ['cavalry', 9, 6], ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 10, 5],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 4], [4, 3], [4, 5], [3, 4]], choose: pick('fankuai zhoubo guanying xiahouying chenping luwan') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'chu' }],
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '유방은 고릉에 이르렀으나 한신과 팽월이 오지 않았다. 초군이 돌아서서 한군을 크게 무찔렀고, 유방은 다시 벽 안으로 들어가 골을 깊이 팠다.'),
      guideBy('zhangliang')('지금은 이길 수 없는 싸움입니다. 성벽 칸에 서면 덜 다치고 병력도 조금씩 돌아오니, 일곱 턴만 버티십시오.'),
    ] },
    { turn: 4, talk: [adapted('xiangyu', '유방! 약속을 어기고 뒤를 치더니 고작 벽 뒤에 숨느냐!'), adapted('liubang', '한신은, 팽월은 어찌 아직도 오지 않는가….')] },
  ],
  focus: 'liubang',
};
