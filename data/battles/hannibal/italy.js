import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 게루니움부터 크로톤까지, 이탈리아에서 보낸 열네 해에 늘린 전투.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-hannibal.js)에서 정한다.
const livy = (book, by, text) => record(`리비우스 로마사 ${book}권`, by, text);
const poly = (by, text) => record('폴리비오스 역사 3권', by, text);
const roman = { infantry: '로마 군단병', cavalry: '로마 기병', archer: '로마 투창병' };
const rome = (list, more) => foes('rome', 1, { ...roman, ...more }, list);

// 게루니움. 움푹한 곳마다 사람을 숨기고 언덕 하나를 미끼로 썼다. 파비우스가 내려와 미누키우스를 구했다.
export const geronium = {
  title: '게루니움의 언덕',
  goal: '목표: 미누키우스 격파 · 한니발이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'f....f....f..f',
    '...f.....f....',
    '.f....mm....f.',
    '.....mffm.....',
    '...f.ffff..f..',
    '.....mffm.....',
    '.f....mm......',
    '....f.....f..f',
    'f.......f.....',
    '..f...f....f..',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['maharbal', 8, 0]),
    ...rome([['minucius', 11, 4, 2, 'hold'], ['infantry', 9, 3], ['infantry', 9, 5], ['cavalry', 10, 7], ['archer', 9, 4], ['cavalry', 11, 1], ['fabius', 13, 5, 1, 'guard']]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 5], [3, 3], [4, 5], [2, 6]], choose: pick('mago hanno magilus himilco carthalo hasdrubal synhalus') },
  win: beat('minucius'),
  lose: fall('hannibal'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [poly(null, '기병대장 미누키우스는 파비우스와 똑같은 권한을 얻어 군대를 나누었다. 한니발은 두 진영 사이의 언덕을 차지하고, 나무 없는 땅의 움푹한 곳마다 밤새 군사를 숨겼다.'), guideBy('maharbal')('민둥산이라 아무도 매복을 의심하지 않습니다. 저는 뒤쪽 구덩이에 숨어 있었지요. 어서 신호를 주십시오!')] },
    { turn: 3, effects: [{ type: 'confuse', units: ['infantry-1', 'infantry-2', 'archer-1'] }, come('minucius')], talk: [poly(null, '신호가 오르자 숨어 있던 군사가 사방에서 나타나 로마군 전체가 큰 위험에 빠졌다.')] },
    { turn: 5, effects: [come('fabius')], talk: [poly(null, '이를 본 파비우스가 서둘러 군사를 이끌고 내려와 미누키우스를 구했다.'), adapted('hannibal', '그래, 늘 산꼭대기에 걸려 있던 구름이 마침내 비를 뿌렸구나.')] },
  ],
  focus: 'hannibal',
};

// 놀라. 마르켈루스가 세 성문을 한꺼번에 열고 나왔다. 칸나이 뒤 로마가 처음 기운을 차린 싸움이다.
export const nola = {
  title: '놀라의 세 성문',
  goal: '목표: 마르켈루스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '..f....f.mmmm',
    '.....f...cccm',
    '.f......ccccm',
    '...f.....cccm',
    '.........cccm',
    '.f...f..ccccm',
    '.........cccm',
    '...f.....cccm',
    '.f...f..ccccm',
    '..f....f.mmmm',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 5], ['hanno', 3, 4]),
    ...rome([['marcellus', 9, 5, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['infantry', 9, 2, 0, 'hold'], ['cavalry', 9, 1, 0, 'hold'], ['archer', 9, 8, 0, 'hold'], ['infantry', 9, 7, 0, 'hold']], { archer: '성벽의 투창병' }),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 6], [2, 4], [2, 6], [3, 3]], choose: pick('maharbal carthalo magilus himilco hasdrubal synhalus ducarius') },
  win: beat('marcellus'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(23, null, '날마다 성 앞에 늘어서던 한니발은, 어느 날 로마군이 성문도 열지 않고 성벽에도 사람이 없는 것을 보고 놀랐다. 그는 군사를 보내 성을 칠 준비를 하게 했다.'), guideBy('hanno')('너무 조용합니다. 가운데 문이 열리는군요! 대열을 갖출 때까지 제가 앞을 막겠습니다.')] },
    { turn: 3, effects: [come('infantry-3', 'cavalry-1', 'archer-1', 'infantry-4')], talk: [livy(23, null, '가운데 문에서 마르켈루스가 쏟아져 나오고, 이어 양쪽 문에서도 군사들이 뛰쳐나왔다. 리비우스는 이날 한니발에게 지지 않은 것이, 나중에 이기는 것보다 더 어려운 일이었다고 적었다.')] },
  ],
  focus: 'hannibal',
};

// 카실리눔. 프라이네스테 사람들이 가죽끈과 쥐까지 먹으며 겨울을 버텼고, 한니발은 순무 씨앗을 뿌리는 것을 보고 항복을 받아들였다.
export const casilinum = {
  title: '카실리눔 공성전',
  goal: '목표: 카실리눔 수비대장 아니키우스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '..f...rrmmmm',
    '....f.rrcccm',
    '.f...rrccccm',
    '.....rrccccm',
    '..f..cccccc.',
    '.....rrccccm',
    '.f...rrccccm',
    '....f.rrcccm',
    '.f....rrmmmm',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['hasdrubal', 1, 3]),
    ...rome([['anicius', 10, 4, 2, 'hold'], ['infantry', 6, 4, 0, 'hold'], ['infantry', 7, 3, 0, 'hold'], ['infantry', 7, 5, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 6, 0, 'hold']], { infantry: '프라이네스테 군사', archer: '성벽의 투창병' }),
  ],
  muster: { size: [4, 5], level: 1, spots: [[3, 4], [3, 3], [3, 5]], choose: pick('hanno himilco magilus carthalo maharbal synhalus') },
  win: beat('anicius'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(23, null, '볼투르누스강이 가운데로 흐르는 작은 도시 카실리눔을 프라이네스테 사람 5백여 명이 지키고 있었다. 한니발은 가장 먼저 성벽에 오르는 사람에게 금관을 주겠다고 했다.'), guideBy('hasdrubal')('들어갈 길은 다리 하나뿐입니다. 멀리서 불과 화살로 다리 앞을 비운 뒤 건너시지요.')] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1', 'archer-2'), come('infantry-1', 'infantry-2', 'infantry-3')], talk: [livy(23, null, '겨울이 되자 성안 사람들은 방패의 가죽을 더운물에 불려 먹고 쥐까지 잡아먹었다. 로마군은 강물에 곡식 통과 호두를 몰래 띄워 보냈다.')] },
    { turn: 5, effects: [come('anicius', 'archer-1', 'archer-2')], talk: [livy(23, null, '성 밖의 풀까지 갈아엎자 성안에서 순무 씨앗을 뿌렸다. 한니발은 소리쳤다. “순무가 자랄 때까지 내가 여기 앉아 있어야 한단 말이냐!” 그는 마침내 항복 조건을 받아들였다.')] },
  ],
  focus: 'hannibal',
};

// 타렌툼. 사냥꾼으로 꾸민 젊은이들이 밤에 문을 열었고, 로마군은 성채로 달아났다.
export const tarentum = {
  title: '타렌툼의 밤',
  goal: '목표: 수비대장 리비우스 격파 · 한니발이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  theme: 'night',
  rows: [
    'mmmmmmmmmmmmm',
    '..mcccccc.sss',
    '..mc.c.cc.sss',
    '...cccccccccs',
    '..........ccs',
    '...ccccccccss',
    '..mc.c.cc.sss',
    '..mcccccc.sss',
    'mmmmmmmmmmsss',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 4], ['carthalo', 1, 3]),
    ...rome([['liviusGaius', 11, 4, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 8, 4], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'hold']], { infantry: '로마 수비대', archer: '성채의 투창병' }),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 4], [1, 5], [0, 4]], choose: pick('magilus hanno himilco maharbal hasdrubal synhalus') },
  win: beat('liviusGaius'),
  lose: fall('hannibal'),
  bonus: within(6),
  turns: [
    { turn: 1, effects: [{ type: 'confuse', units: ['infantry-1', 'infantry-2', 'infantry-3'] }], talk: [livy(25, null, '타렌툼의 젊은이들이 밤마다 사냥을 나가는 척하며 한니발을 만났다. 약속한 밤, 멧돼지를 든 사냥꾼들에게 파수꾼이 문을 열어 주었다.'), guideBy('carthalo')('성문이 열렸습니다! 저들은 아직 잠에서 덜 깼습니다. 바닷가 성채로 달아나기 전에 길을 막으시지요.')] },
    { turn: 3, effects: [come('archer-1', 'archer-2')], talk: [livy(25, null, '잔치에서 술에 취해 잠든 수비대장 리비우스는 거리의 소란에 깨어 작은 배를 타고 성채로 달아났다.')] },
  ],
  focus: 'hannibal',
};

// 카푸아 앞. 두 집정관과 싸우다 멀리 나타난 군대를 서로 적의 도움으로 여겨 함께 물러났다.
export const capua = {
  title: '카푸아 앞 전투',
  goal: '목표: 풀비우스 플라쿠스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ccm..f....f..f',
    'cccm......f...',
    'cccc.f.......f',
    'ccc...........',
    '.......f......',
    '...f......f...',
    '.f............',
    '......f....f..',
    '..f......f....',
    'f....f.......f',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 5], ['maharbal', 2, 7]),
    ...rome([['fulvius', 11, 5, 2, 'hold'], ['appius', 11, 3, 1, 'hold'], ['infantry', 8, 4], ['infantry', 8, 6], ['cavalry', 9, 8], ['cavalry', 9, 1], ['archer', 10, 5], ['infantry', 11, 7, 0, 'hold']]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 5], [3, 4], [3, 6], [4, 6]], choose: pick('hanno carthalo magilus himilco hasdrubal synhalus') },
  win: beat('fulvius'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(25, null, '두 집정관이 카푸아의 들판을 태우자 한니발이 도우러 와 사흘 뒤 싸움에 나섰다. 싸움이 시작되자 로마군의 대열은 쏟아지는 기병의 창에 흔들렸다.'), guideBy('maharbal')('저희 기병의 창이 벌써 저들의 대열을 흔들고 있습니다. 가운데는 보병에게, 옆은 제게 맡기십시오.')] },
    { turn: 4, effects: [come('fulvius', 'appius', 'infantry-3')], talk: [livy(25, null, '멀리 새 군대가 나타났다. 양쪽 모두 적을 도우러 온 군대라고 여겨, 마치 약속한 것처럼 함께 물러났다.')] },
  ],
  focus: 'hannibal',
};

// 실라루스강. 켄테니우스가 한니발을 이기는 법을 안다며 군사를 얻어 왔다. 전투 이름은 뒷날 붙은 것이다.
export const silarus = {
  title: '켄테니우스의 장담',
  goal: '목표: 켄테니우스 격파 · 한니발이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  rows: [
    'mmf...f...f..',
    'm..........f.',
    '....f........',
    '.f......f....',
    '.............',
    '...f.........',
    '......f....f.',
    'm.f..........',
    'mm....f...f..',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 4], ['carthalo', 1, 5]),
    ...rome([['centenius', 9, 4, 3], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 8, 2], ['infantry', 8, 6], ['archer', 9, 5]], { infantry: '급히 모은 군사' }),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 4], [2, 3], [2, 5]], choose: pick('hanno maharbal magilus himilco synhalus hasdrubal') },
  win: beat('centenius'),
  lose: fall('hannibal'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [livy(25, null, '큰 몸집과 용기로 이름난 백인대장 켄테니우스가 원로원에서 장담했다. 한니발이 우리 장군들을 속인 바로 그 방법으로 그를 치겠다는 것이었다. 5천을 청한 그에게 8천이 주어졌다.'), guideBy('carthalo')('군사의 절반은 길에서 모은 사람들이라 합니다. 대장이 쓰러지면 곧바로 무너질 겁니다.')] },
    { turn: 4, effects: [weaken(0.85, 'infantry-1', 'infantry-2', 'infantry-3', 'infantry-4')], talk: [livy(25, null, '싸움은 두 시간 넘게 이어졌다. 켄테니우스는 지난날의 이름과 다가올 부끄러움을 생각해 적의 창 앞에 몸을 던졌다. 로마군은 그 자리에서 무너졌다.')] },
  ],
  focus: 'hannibal',
};

// 헤르도니아. 스스로 싸우자고 외친 군사들이 아무 데나 서서 싸우다 무너졌다. 두 해 뒤 같은 곳에서 다시 이겼다.
export const herdonea = {
  title: '헤르도니아 전투',
  goal: '목표: 법무관 풀비우스 격파 · 한니발이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'f...ff....f..f',
    '...f......ff..',
    '.f............',
    '......f....f..',
    '..............',
    '....f.........',
    '.f.......f....',
    '......f.....f.',
    '..f.......ff..',
    'f....ff......f',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['maharbal', 12, 1]),
    ...rome([['fulviusGnaeus', 9, 5, 2, 'hold'], ['infantry', 6, 2], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 6, 7], ['archer', 8, 4], ['cavalry', 9, 2], ['cavalry', 9, 8]]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 5], [3, 3], [2, 6], [3, 6]], choose: pick('hanno carthalo magilus himilco hasdrubal synhalus') },
  win: beat('fulviusGnaeus'),
  lose: fall('hannibal'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [livy(25, null, '로마 군사들은 명령도 없이 싸우자고 외쳤다. 한니발은 밤새 농가와 숲에 가볍게 무장한 3천 명을 숨기고, 달아날 길마다 기병을 두었다.'), guideBy('maharbal')('저는 벌써 뒷길에 와 있습니다. 앞에서 치시면 저쪽 장군이 어디로 달아나는지 지켜보지요.')] },
    { turn: 3, effects: [{ type: 'confuse', units: ['infantry-1', 'infantry-2', 'infantry-3', 'infantry-4'] }, come('fulviusGnaeus')], talk: [livy(25, null, '로마 군사들은 아무 데나 서고 싶은 자리에 섰다가 제멋대로 자리를 떠났다. 장군이 가장 먼저 기병 2백 명쯤과 달아났고, 1만 8천 가운데 살아남은 사람은 2천이 되지 않았다.')] },
  ],
  focus: 'hannibal',
};

// 카푸아의 포위선. 코끼리까지 흙벽을 넘었으나 뚫지 못했다.
export const capuaLines = {
  title: '카푸아의 포위선',
  goal: '목표: 아피우스와 풀비우스를 모두 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '.f....f.mccccm',
    '........mccccm',
    '..f.....c...cm',
    '.....f..c..ccc',
    '.f.....cc..ccc',
    '........c..ccc',
    '...f....c..ccc',
    '.....f..c...cm',
    '.f......mccccm',
    '...f..f.mccccm',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['hanno', 3, 5]),
    ...rome([['fulvius', 10, 4, 2, 'hold'], ['appius', 10, 6, 2, 'hold'], ['infantry', 7, 4, 0, 'hold'], ['infantry', 6, 3], ['infantry', 6, 6], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 9, 5, 0, 'hold'], ['infantry', 8, 5, 0, 'hold']]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 4], [3, 3], [3, 6], [2, 3], [2, 5]], choose: pick('carthalo magilus maharbal himilco hasdrubal synhalus') },
  win: beat('fulvius', 'appius'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(26, null, '카푸아를 구하려고 한니발은 짐을 두고 빠르게 달려왔다. 코끼리 서른세 마리가 뒤따랐다. 그는 성안과 때를 맞추어 로마군의 포위선을 밖에서 쳤다.'), guideBy('hanno')('성안의 카푸아 군사도 함께 나올 겁니다. 벽 앞에 모인 적부터 무너뜨리고 들어갑시다.')] },
    { turn: 3, effects: [weaken(0.9, 'fulvius', 'appius', 'cavalry-1', 'infantry-4')], talk: [livy(26, null, '흙벽을 기어오르다 죽은 코끼리들이 도랑을 메워 다리가 되었고, 그 위에서 끔찍한 싸움이 벌어졌다.')] },
    { turn: 5, effects: [come('fulvius', 'appius', 'archer-1', 'archer-2', 'infantry-1', 'cavalry-1', 'infantry-4')], talk: [adapted('hannibal', '벽이 두껍구나. 그렇다면 저들이 아끼는 것을 치는 수밖에 없다. 로마로 간다.')] },
  ],
  focus: 'hannibal',
};

// 헤르도니아 두 번째. 전직 집정관 켄투말루스가 쓰러졌다. 한니발은 보병을 앞에서 붙이고 기병을 뒤로 돌렸다.
export const herdoneaAgain = {
  title: '다시 헤르도니아',
  goal: '목표: 켄투말루스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '..f....f..mccm',
    '.f.........ccc',
    '.....f........',
    '..f......f....',
    '..............',
    '.f...f....f...',
    '..............',
    '...f....f...f.',
    '.f............',
    '....f....f..f.',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 5], ['carthalo', 2, 7]),
    ...rome([['centumalus', 11, 5, 2, 'hold'], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 7, 7], ['infantry', 9, 3], ['cavalry', 9, 8], ['archer', 10, 6], ['cavalry', 12, 7, 0, 'hold']]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 5], [3, 4], [3, 6], [2, 4]], choose: pick('hanno maharbal magilus himilco hasdrubal synhalus') },
  win: beat('centumalus'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(27, null, '두 해 뒤, 같은 성 아래에서 이름도 비슷한 풀비우스 켄투말루스가 진을 허술하게 치고 있었다. 한니발은 소문보다 먼저 닿으려고 짐 없이 달려왔다.'), guideBy('carthalo')('보병끼리 맞붙어 저들의 눈이 앞에 쏠리면, 저희 기병이 뒤로 돌아 진영을 치겠습니다.')] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3', 'centumalus'), come('centumalus', 'cavalry-2')], talk: [livy(27, null, '기병이 뒤에서 덮치며 외쳤다. 두 해 전 바로 이 자리에서 무너진 풀비우스의 이름이었다. 켄투말루스와 천인대장 열한 명이 쓰러졌다.')] },
  ],
  focus: 'hannibal',
};

// 누미스트로. 아침부터 밤까지 싸워 승부가 나지 않았고, 이튿날 밤 한니발이 떠났다.
export const numistro = {
  title: '누미스트로 전투',
  goal: '목표: 마르켈루스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmff..f..f.ccm',
    'mff........ccc',
    'ff...f.....ccc',
    '.f.......f..cc',
    '..............',
    '....f......f..',
    '.f............',
    '......f...f...',
    '..f........f..',
    'f....f..f....f',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['hanno', 3, 3]),
    ...rome([['marcellus', 11, 4, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 7, 6], ['archer', 9, 4], ['cavalry', 9, 8], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['cavalry', 12, 5, 0, 'hold']]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[4, 4], [4, 5], [3, 6], [2, 5], [2, 3]], choose: pick('magilus carthalo maharbal himilco hasdrubal synhalus') },
  win: beat('marcellus'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(27, null, '마르켈루스는 원로원에 편지를 보냈다. 칸나이에서 이겨 들뜬 한니발을 꺾은 사람이 바로 자신이니, 이번 기쁨도 오래가지 못하게 하겠다고 했다. 그는 먼저 싸움을 걸었다.'), guideBy('hanno')('또 저 사람입니다. 언덕에 오른쪽을 기대고 천천히 밀어붙이시지요.')] },
    { turn: 4, effects: [come('marcellus', 'infantry-4', 'infantry-5', 'cavalry-2')], talk: [livy(27, null, '아침 아홉 시부터 싸웠다. 앞줄이 지치면 새 군단이 자리를 바꾸었다. 밤이 되도록 승부가 나지 않았다.')] },
  ],
  focus: 'hannibal',
};

// 카누시움. 사흘 동안 싸워 하루는 이기고 하루는 졌다. 놀란 코끼리들이 제 편을 짓밟았다.
export const canusium = {
  title: '카누시움의 사흘',
  goal: '목표: 마르켈루스 격파 · 한니발이 퇴각하면 패배 · 도전: 8턴 안에 승리',
  rows: [
    '..f....f.....f',
    '.......f..f...',
    '.f............',
    '....f......f..',
    '..............',
    '..............',
    '.f....f....f..',
    '..............',
    '...f....f.....',
    'f.....f.....f.',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['magilus', 3, 5]),
    ...rome([['marcellus', 12, 4, 2, 'hold'], ['infantry', 8, 3], ['infantry', 8, 4], ['infantry', 8, 6], ['archer', 9, 5], ['cavalry', 10, 1], ['cavalry', 10, 8], ['infantry', 11, 5, 0, 'hold'], ['archer', 12, 6, 0, 'hold']], { infantry: '부끄러움을 씻으려는 군단병' }),
  ],
  muster: { size: [6, 7], level: 1, spots: [[4, 4], [3, 3], [3, 6], [2, 5], [2, 3]], choose: pick('hanno carthalo maharbal himilco hasdrubal synhalus') },
  win: beat('marcellus'),
  lose: fall('hannibal'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [livy(27, 'hannibal', '우리의 상대는 좋은 운도 나쁜 운도 참지 못하는 사람이다. 이기면 사납게 뒤쫓고, 지면 이긴 사람과 다시 싸우려 든다.'), guideBy('magilus')('어제 진 놈들이 오늘 더 사납게 덤빈답니다. 처음 부딪칠 때만 잘 버팁시다.')] },
    { turn: 4, effects: [come('marcellus', 'infantry-4', 'archer-2')], talk: [livy(27, null, '한니발이 코끼리를 앞세우자 로마군이 흔들렸다. 그때 천인대장 플라비우스가 깃발을 들고 달려가 코끼리에게 창을 퍼붓게 했다. 놀란 짐승들은 돌아서서 제 편을 짓밟았다.')] },
  ],
  focus: 'hannibal',
};

// 페텔리아 가까이의 언덕. 숲에 숨은 누미디아 기병이 두 집정관을 덮쳐 마르켈루스가 죽었다.
export const petelia = {
  title: '두 집정관의 정찰',
  goal: '목표: 마르켈루스와 크리스피누스를 모두 격파 · 한니발이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  rows: [
    'ffffmffff....',
    'fff.fff......',
    'ff..ff...f...',
    'f............',
    '..........f..',
    'f....f.......',
    'ff......f....',
    'fff.ff.......',
    'ffffmfff..f..',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 3], ['maharbal', 7, 0]),
    ...rome([['marcellus', 7, 4, 3], ['crispinus', 8, 3, 1], ['cavalry', 7, 3], ['cavalry', 8, 5], ['cavalry', 9, 4], ['archer', 9, 3]], { cavalry: '프레겔라이 기병' }),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 5], [3, 6]], choose: pick('carthalo hanno himilco magilus synhalus') },
  win: beat('marcellus', 'crispinus'),
  lose: fall('hannibal'),
  bonus: within(6),
  turns: [
    { turn: 1, effects: [{ type: 'confuse', units: ['cavalry-1', 'cavalry-2', 'cavalry-3'] }], talk: [livy(27, null, '두 진영 사이에 숲이 우거진 언덕이 있었다. 두 집정관이 기병 2백여 명만 데리고 몸소 살피러 나왔다. 숲에는 누미디아 기병이 숨어 있었다.'), guideBy('maharbal')('믿기지 않습니다. 두 집정관이 제 발로 걸어 들어왔습니다!')] },
    { turn: 3, talk: [livy(27, null, '에트루리아 기병은 달아났지만 프레겔라이 사람들은 끝까지 버텼다. 마르켈루스가 창에 찔려 쓰러지고 크리스피누스도 크게 다쳤다. 한니발은 마르켈루스의 시신을 찾아 장사 지냈다.'), adapted('hannibal', '저 사람과는 다섯 번을 싸웠다. 함부로 다루지 마라.')] },
  ],
  focus: 'hannibal',
};

// 로크리. 킨키우스가 배에서 공성 기구를 내려 에워쌌으나, 누미디아 기병이 나타나자 모두 버리고 달아났다.
export const locri = {
  title: '로크리 구원',
  goal: '목표: 킨키우스 격파 · 한니발이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    '.f....f..mmcm',
    '....f....cccm',
    '..f......cccm',
    '.f....f...ccm',
    '...........cc',
    '..f..f.......',
    '.............',
    '.f...f.......',
    '...ssssss....',
    'ssssssssssss.',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 4], ['maharbal', 2, 5]),
    ...rome([['cincius', 9, 6, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 8, 4], ['archer', 9, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['archer', 8, 7, 0, 'hold']], { infantry: '공성군', archer: '배에서 내린 투창병' }),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 4], [3, 4], [3, 6]], choose: pick('hanno carthalo magilus himilco synhalus') },
  win: beat('cincius'),
  lose: fall('hannibal'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [livy(27, null, '로마 장수 킨키우스가 시칠리아에서 공성 기구를 싣고 와 로크리를 에워쌌다. 성안의 지휘관은 한니발이 온다는 소식에 겨우 희망을 품고 있었다.'), guideBy('maharbal')('저희 기병의 깃발만 보여도 성안에서 뛰쳐나올 겁니다. 앞쪽부터 몰아치시지요.')] },
    { turn: 3, effects: [weaken(0.85, 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1'), come('cincius', 'infantry-4', 'archer-2')], talk: [livy(27, null, '성안의 군사가 치고 나오고 누미디아 기병이 다가오자, 로마군은 기구를 모두 버리고 앞다투어 바다의 배로 달아났다.')] },
  ],
  focus: 'hannibal',
};

// 그루멘툼. 이번에는 네로가 민둥산 뒤에 군사를 숨겨, 한니발의 방법으로 한니발을 쳤다.
export const grumentum = {
  title: '그루멘툼 전투',
  goal: '목표: 네로 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ccm..mm.mm....',
    'ccc.....mm.f..',
    'cc....f.......',
    '...f.......f..',
    '..............',
    '.f...f........',
    '.........f....',
    '...f.......f..',
    '.f....f.......',
    '....f....f..f.',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['carthalo', 3, 5]),
    ...rome([['nero', 12, 4, 2, 'hold'], ['cavalry', 8, 5], ['cavalry', 8, 7], ['infantry', 8, 3], ['infantry', 9, 4], ['archer', 10, 5], ['infantry', 4, 0], ['infantry', 7, 0], ['infantry', 11, 6, 0, 'hold']]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 3], [4, 4], [3, 6], [2, 5], [1, 4]], choose: pick('hanno maharbal magilus himilco hasdrubal synhalus') },
  win: beat('nero'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(27, null, '집정관 네로는 적의 방법을 배워, 아무도 의심하지 않는 민둥산 뒤에 밤새 군사를 숨겼다. 한니발의 군사들은 기병이 나오는 것을 보고 대열도 없이 뛰어나갔다.'), guideBy('carthalo')('산 위에서 함성이 들립니다! 우리가 늘 쓰던 수를 저들이 쓰는군요. 뒤로 도는 놈들부터 막겠습니다.')] },
    { turn: 4, effects: [come('nero', 'infantry-5')], talk: [adapted('nero', '당신에게 배운 것이오, 한니발!'), adapted('hannibal', '…좋은 학생을 두었구나, 로마는.')] },
  ],
  focus: 'hannibal',
};

// 크로톤. 기원전 204년, 걷던 두 군대가 길에서 부딪쳐 어지럽게 싸웠고 로마군이 물러났다.
export const croton = {
  title: '크로톤 전투',
  goal: '목표: 셈프로니우스 투디타누스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '..f...f..f..ss',
    '.f..........ss',
    '....f....f..ss',
    '.............s',
    '..f....f.....s',
    '.............s',
    '.f....f...f..s',
    '............ss',
    '...f....f...ss',
    'f....f.....sss',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 3, 4], ['hanno', 4, 5]),
    ...rome([['tuditanus', 11, 4, 2, 'hold'], ['infantry', 7, 3], ['cavalry', 7, 5], ['infantry', 8, 6], ['archer', 9, 4], ['cavalry', 9, 1], ['infantry', 11, 6, 0, 'hold'], ['infantry', 11, 2, 0, 'hold']]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 4], [4, 3], [3, 5], [3, 3]], choose: pick('maharbal carthalo magilus himilco hasdrubal synhalus') },
  win: beat('tuditanus'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(29, null, '집정관 셈프로니우스가 크로톤 가까이를 걷다가 한니발과 마주쳤다. 두 군대는 대열을 펴지도 못한 채 길 위에서 뒤엉켰다. 로마군이 밀려 진영으로 물러났다.'), guideBy('hanno')('서로 줄지어 걷던 참이라 아무도 준비가 안 됐습니다. 먼저 모이는 쪽이 이깁니다!')] },
    { turn: 4, effects: [come('tuditanus', 'infantry-3', 'infantry-4')], talk: [livy(29, null, '집정관은 다른 군대를 불러 다시 싸웠고, 이번에는 로마군이 이겼다. 한니발은 크로톤으로 물러났다. 이탈리아에서 그가 지킬 땅은 이제 발끝만큼 남았다.')] },
  ],
  focus: 'hannibal',
};
