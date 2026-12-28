import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record as recordOf } from '../lines.js';

// 풍읍을 잃은 뒤 진나라가 무너지기까지 늘린 전투. 따로 적지 않은 기록은 『사기』 고조본기를 줄여 옮겼다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario.js)에서 정한다.
const record = (by, text) => recordOf('고조본기', by, text);
const names = { infantry: '진군 보병', cavalry: '진군 기병', archer: '진군 궁병' };
const qin = (list, more) => foes('qin', 1, { ...names, ...more }, list);

// 탕현. 소현 서쪽에서 진 뒤 유현에서 군사를 추슬러, 사흘 만에 탕현을 빼앗았다. 사마 이가 성에 있었다는 것은 각색이다.
export const dang = {
  title: '탕현 공성전',
  goal: '목표: 진나라 별장 사마 이 격파 · 유방이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sideNames: { han: '패공군', qin: '진군' },
  rows: [
    '.f....f..mmm',
    '....f....ccc',
    '.f.....f.ccc',
    '......f..ccc',
    '..f.......cc',
    '....f..f.ccc',
    'f.....f..ccc',
    '..f......ccc',
    '....f..f.mmm',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 4], ['fankuai', 3, 4]),
    ...qin([['simayiQin', 10, 4, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 9, 5, 0, 'hold'], ['cavalry', 8, 1]]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 3], [2, 5]], choose: pick('caocan zhoubo xiahouying luwan') },
  win: beat('simayiQin'),
  lose: fall('liubang'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [
      record(null, '진나라 장수 사마 이가 탕현까지 밀고 올라왔다. 소현 서쪽에서 패한 유방은 흩어진 군사를 유현에 모아 다시 탕현으로 나아갔다.'),
      guideBy('fankuai')('형님, 저번 싸움의 빚을 갚을 때요. 성문 앞의 적부터 하나씩 쓰러뜨리고 들어갑시다!'),
    ] },
    { turn: 3, effects: [come('archer-1', 'simayiQin')], talk: [record(null, '유방은 사흘 만에 탕현을 빼앗고, 그곳의 군사 5, 6천 명을 얻었다.'), adapted('simayiQin', '성 하나를 두고 이리 끈질기게 구는가. 나가서 쫓아 버려라!')] },
  ],
  focus: 'liubang',
};

// 풍읍 탈환. 고조본기에는 항량에게 군사 5천을 얻어 다시 쳤다고만 적혔고, 옹치가 위나라로 달아난 일은 같은 책의 연표를 따랐다.
export const fengAgain = {
  title: '풍읍 탈환전',
  goal: '목표: 옹치 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { han: '패공군', qi: '위나라 편' },
  rows: [
    'mmmfmmmfmmmmm',
    'mf....f....fm',
    '...f....cccc.',
    '.f......cccc.',
    '......f.ccccc',
    '..f......cccc',
    '.....f..cccc.',
    '.f......cccc.',
    'mf..f.....f.m',
    'mmmfmmmfmmmmm',
  ],
  sides: ['han', 'qi'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['caocan', 2, 4]),
    ...foes('qi', 1, { infantry: '풍읍 젊은이들', archer: '성벽의 궁병', cavalry: '위나라 기병' }, [
      ['yongchi', 10, 4, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 8, 5, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'], ['cavalry', 9, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 6], [1, 3], [1, 7]], choose: pick('fankuai zhoubo xiahouying luwan') },
  win: beat('yongchi'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '유방은 기병 백여 명을 데리고 설현의 항량을 찾아갔다. 항량은 군사 5천 명과 장수 열 명을 보태 주었고, 유방은 돌아와 풍읍을 쳤다.'),
      guideBy('caocan')('성을 지키는 것도 풍읍 젊은이들입니다. 옹치만 몰아내면 싸움은 끝납니다.'),
    ] },
    { turn: 3, effects: [come('infantry-3', 'cavalry-1')], talk: [adapted('yongchi', '유계 밑에서 평생 굽신거릴 줄 알았나! 위나라가 나를 제후로 삼았다!'), adapted('liubang', '고향이 나를 등지다니…. 옹치, 네놈만은 용서 못 한다!')] },
  ],
  focus: 'liubang',
};

// 복양 동쪽. 항우와 함께 싸웠지만 이 전투에서는 유방의 군사만 다룬다.
export const puyang = {
  title: '복양 동쪽 전투',
  goal: '목표: 장한 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { han: '패공군', qin: '진군' },
  rows: [
    'rrrr....f....',
    '..rrrr.....f.',
    '....rrr......',
    '.f....rr.f...',
    '.......rr....',
    '...f....rr..f',
    '.........rr..',
    '.f...f....rr.',
    '...........rr',
    '..f....f.....',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 2, 7], ['caocan', 4, 6]),
    ...qin([['zhanghan', 11, 3, 1, 'hold'], ['infantry', 8, 6], ['cavalry', 9, 3], ['infantry', 7, 3], ['archer', 10, 5, 0, 'hold'], ['cavalry', 11, 1, 0, 'hold']]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[4, 7], [3, 5], [3, 8]], choose: pick('fankuai xiahouying zhoubo luwan') },
  win: beat('zhanghan'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '풍읍을 다시 친 유방은 항량의 군대에 합류했다. 항량이 동아에서 진군을 꺾고 추격하는 사이, 유방과 항우는 별동대를 이끌고 성양을 거쳐 복양 동쪽으로 나아갔다.'),
      guideBy('caocan')('저쪽 물가에 선 장수가 장한입니다. 물 위에서는 갑옷이 무거워지니, 건너오는 적을 뭍에서 맞으십시오.'),
    ] },
    { turn: 3, effects: [come('zhanghan', 'cavalry-2', 'archer-1')], talk: [adapted('zhanghan', '초나라 놈들이 여기까지 왔느냐. 복양으로 물러나기 전에 한번 눌러 주마.')] },
  ],
  focus: 'liubang',
};

// 창읍. 팽월과 함께 쳤으나 이기지 못하고 서쪽으로 떠났다(고조본기, 위표팽월열전). 물러나는 싸움으로 만든 것은 각색이다.
export const changyi = {
  title: '창읍의 후퇴',
  goal: '목표: 서쪽 길을 막은 진군 둘을 모두 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '서쪽으로', verb: '빠져나감', report: '서쪽 길을 뚫고 창읍을 떠남' },
  sideNames: { han: '패공군', qin: '진군' },
  rows: [
    'mmf...f..mmmm',
    'm....f....ccc',
    '...f......ccc',
    '.f....f..cccc',
    '........ccccc',
    '...f.....cccc',
    '.f....f...ccc',
    '....f.....ccc',
    'mmf...f..mmmm',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 7, 4], ['pengyue', 7, 5]),
    ...foes('qin', 1, { ...names, infantry: '창읍 수비대' }, [
      ['qinCaptain', 9, 4, 2, null, '창읍 수비대장'], ['infantry', 2, 3, 1, 'guard', '길목의 진군'], ['infantry', 2, 5, 1, 'guard', '길목의 진군'],
      ['cavalry', 9, 2], ['infantry', 9, 6], ['archer', 10, 5], ['cavalry', 1, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[6, 4], [6, 5], [6, 3]], choose: pick('fankuai xiahouying caocan zhoubo guanying') },
  win: beat('infantry-1', 'infantry-2'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '창읍 공격에 나선 유방은 팽월과 힘을 합쳤다. 처음 싸움이 불리해지자 군사를 모아 다시 성을 쳤다.'),
      guideBy('pengyue')('성이 단단합니다. 패공께서는 서쪽으로 갈 길이 머니 여기서 군사를 잃지 마십시오. 길을 막은 두 부대만 치우면 됩니다.'),
    ] },
    { turn: 3, talk: [recordOf('위표팽월열전', null, '유방이 떠난 뒤 팽월은 무리를 이끌고 거야의 늪에 머물며, 흩어진 위나라 군사를 거두었다.'), adapted('pengyue', '저는 거야의 늪에 남겠습니다. 언젠가 다시 만납시다!')] },
  ],
  focus: 'liubang',
};

// 곡우. 백마에서 한 번, 곡우 동쪽에서 다시 싸워 양웅을 크게 이겼다.
export const quyu = {
  title: '곡우 전투',
  goal: '목표: 양웅 격파 · 유방이 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { han: '패공군', qin: '진군' },
  rows: [
    '..f....f....f.',
    '.....f........',
    'f........f....',
    '...f.......f..',
    '..............',
    '.f....ff......',
    '..............',
    '...f......f...',
    'f......f......',
    '..f.........f.',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['lishang', 3, 4]),
    ...qin([['yangxiong', 12, 5, 2, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 7], ['infantry', 8, 5], ['infantry', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['archer', 10, 1]]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 6], [3, 5], [2, 3], [2, 7]], choose: pick('fankuai caocan guanying zhoubo xiahouying zhangliang luwan') },
  win: beat('yangxiong'),
  lose: fall('liubang'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [
      record(null, '유방은 역상에게 진류의 군사를 맡겨 함께 개봉을 쳤으나 빼앗지 못했다. 서쪽으로 가 진나라 장수 양웅과 백마에서 싸우고, 다시 곡우 동쪽에서 맞섰다.'),
      guideBy('lishang')('앞이 탁 트인 들판입니다. 적의 기병을 보병으로 막고, 저는 옆으로 돌아 궁병을 치겠습니다.'),
    ] },
    { turn: 4, effects: [come('yangxiong', 'infantry-2', 'archer-1')], talk: [record(null, '크게 진 양웅은 형양으로 달아났다. 진나라 이세황제는 사자를 보내 그를 베어 돌려 보였다.'), adapted('yangxiong', '여기서 지면 돌아갈 곳이 없다. 모두 나가 싸워라!')] },
  ],
  focus: 'liubang',
};

// 주현 동쪽. 낙양 동쪽에서 진 뒤 기병을 모아 남양 태수 의를 깨뜨렸다.
export const chou = {
  title: '주현 동쪽 전투',
  goal: '목표: 남양 태수 의 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { han: '패공군', qin: '남양군' },
  rows: [
    'mmmf..f..mmmm',
    'mf........fmm',
    '...f...m.....',
    '......mm..f..',
    '.f.....m.....',
    '....f........',
    '.f.....mm..f.',
    '......mm.....',
    'mf...f.....fm',
    'mmmf....fmmmm',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['zhangliang', 1, 4]),
    ...foes('qin', 1, { infantry: '남양 보병', cavalry: '남양 기병', archer: '남양 궁병' }, [
      ['luyi', 11, 5, 2, 'hold'], ['infantry', 8, 5], ['cavalry', 9, 2], ['infantry', 9, 7], ['archer', 10, 4, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[3, 5], [2, 3], [2, 7]], choose: pick('caocan fankuai guanying lishang zhoubo') },
  win: beat('luyi'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '유방은 낙양 동쪽에서 싸웠으나 이롭지 않자 양성으로 물러나 군중의 말 탄 군사를 모았다. 그리고 남양 태수 의와 주현 동쪽에서 싸웠다.'),
      guideBy('zhangliang')('가운데 바위를 사이에 두고 둘로 나뉘어 옵니다. 한쪽을 먼저 무너뜨리고 나머지를 맞으십시오.'),
    ] },
    { turn: 4, effects: [come('luyi', 'cavalry-2', 'archer-1')], talk: [adapted('luyi', '남양은 큰 고을이다. 도적 떼에게 길을 내줄 수 없다!')] },
  ],
  focus: 'liubang',
};

// 무관. 역이기와 육가를 보내 장수를 달래고, 마음을 놓은 틈에 쳤다. 장량의 계책이었다.
export const wuguan = {
  title: '무관 습격',
  goal: '목표: 무관 수비대장 격파 · 유방이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  sideNames: { han: '패공군', qin: '진군' },
  rows: [
    'mmmmmmmmmmmmm',
    'mm..f.mcmmmmm',
    'm.....mcc..mm',
    '...f...ccc..m',
    '......cccc...',
    '...f...ccc..m',
    'm.....mcc..mm',
    'mm.f..mcmmmmm',
    'mmmmmmmmmmmmm',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 4], ['fankuai', 3, 4]),
    ...foes('qin', 1, { ...names, infantry: '무관 수비대' }, [
      ['qinCaptain', 10, 4, 2, 'hold', '무관 수비대장'], ['infantry', 6, 4], ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 3], [2, 5], [1, 3]], choose: pick('caocan zhangliang guanying zhoubo lishang') },
  win: beat('qinCaptain'),
  lose: fall('liubang'),
  bonus: within(6),
  turns: [
    { turn: 1, effects: [startle('qin')], talk: [
      record(null, '유방은 장량의 계책대로 역이기와 육가를 보내 진나라 장수를 이익으로 달래고, 마음을 놓은 틈에 무관을 쳤다.'),
      guideBy('fankuai')('저놈들, 싸움이 끝난 줄 알고 있소. 이번 차례에는 꼼짝 못 하니 바로 들이칩시다!'),
    ] },
    { turn: 3, effects: [come('archer-1', 'archer-2')], talk: [adapted('qinCaptain', '속았다! 관문을 닫아라, 관문을!')] },
  ],
  focus: 'liubang',
};

// 남전. 요관을 깨뜨린 뒤 남쪽과 북쪽에서 두 번 싸워 모두 이겼다. 백성을 해치지 않아 진나라 사람들이 기뻐했다.
export const lantian = {
  title: '남전 전투',
  goal: '목표: 진나라의 마지막 장수 격파 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { han: '패공군', qin: '진군' },
  rows: [
    'mmf....f...fmm',
    'm...f.........',
    '......f...f...',
    '..f...........',
    '.......f...cc.',
    '...........cc.',
    '..f..f........',
    '.........f....',
    'm...f.......f.',
    'mmf....f...fmm',
  ],
  sides: ['han', 'qin'],
  units: [
    ...own('han', 1, ['liubang', 1, 5], ['zhangliang', 1, 4]),
    ...qin([['qinCaptain', 12, 5, 2, 'hold', '남전의 진나라 장수'], ['cavalry', 9, 2], ['infantry', 8, 5], ['infantry', 9, 7], ['cavalry', 10, 8], ['archer', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold']]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 6], [2, 3], [2, 7]], choose: pick('fankuai caocan xiahouying guanying zhoubo lishang') },
  win: beat('qinCaptain'),
  lose: fall('liubang'),
  bonus: alive('han'),
  turns: [
    { turn: 1, talk: [
      record(null, '유방은 다시 남전 남쪽에서 진군과 싸웠다. 깃발을 더 세워 군사가 많아 보이게 하고, 지나는 곳마다 빼앗지 못하게 했다.'),
      guideBy('zhangliang')('함양을 지키는 마지막 군대입니다. 셋째 턴이면 우리 깃발을 보고 흔들릴 것이니, 그때까지 대열을 지키십시오.'),
    ] },
    { turn: 3, effects: [weaken(0.88, 'cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2'), come('qinCaptain', 'infantry-3', 'archer-1')], talk: [record(null, '진나라 사람들은 기뻐했고 진군은 흐트러졌다. 유방은 북쪽에서 다시 싸워 크게 이겼다.')] },
  ],
  focus: 'liubang',
};
