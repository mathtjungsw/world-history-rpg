import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 초원의 부족들과 싸운 전투. 지명과 싸움의 흐름은 『원조비사』 권4~8을 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-genghis.js)에서 정한다.
const secret = (by, text) => record('원조비사', by, text);

// 1196년 무렵. 금나라에 쫓긴 타타르의 메구진 세울투를 옹 칸과 함께 쳤다.
export const ulja = {
  title: '울자강 전투',
  goal: '목표: 메구진 세울투 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '타타르' },
  rows: [
    'fff..f.....fff',
    'ff.......ccccf',
    'f....f...c..cf',
    '.........c..c.',
    '..f......c.cc.',
    '......f.....f.',
    'rr..........ff',
    'rrrrwrr...f..f',
    '...rrrrrwrrrrr',
    'f......rrrrrrr',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 2, 4], ['toghril', 3, 5]),
    ...foes('steppe', 1, { cavalry: '타타르 기병', archer: '타타르 궁병', infantry: '타타르 군사' }, [
      ['megujin', 11, 3, 2, 'guard'], ['cavalry', 7, 2], ['cavalry', 7, 4], ['archer', 8, 3], ['infantry', 11, 4, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 3], [3, 3], [2, 5], [1, 5]], choose: pick('boorchu khasar jurchedei jelme belgutei subutai khubilai huildar dodai') },
  win: beat('megujin'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '금나라 승상 왕경이 말을 듣지 않는 타타르를 치러 왔다. 메구진 세울투는 울자강을 거슬러 달아나, 쿠수투 시투엔이라는 솔숲에 나무로 울타리를 세웠다.'), secret('genghis', '타타르는 우리 할아버지들과 아버지를 죽게 한 원수다. 이 틈에 양쪽에서 칩시다.'), secret('toghril', '내 아들의 말이 옳다. 사흘 만에 군사를 모아 왔으니 어서 가자.')] },
    { turn: 4, effects: [come('infantry-1', 'infantry-2', 'cavalry-3'), weaken(0.15, 'megujin')], talk: [guideBy('toghril')('울타리가 흔들린다. 숲에 기댄 궁병부터 몰아내라!')] },
  ],
  focus: 'genghis',
};

// 1197년 무렵. 타타르를 치는 사이 뒤에 남은 식구들을 약탈한 친척 부족
export const jurkin = {
  title: '주르킨 전투',
  goal: '목표: 세체 베키 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sideNames: { steppe: '주르킨' },
  rows: [
    'mmfm......fmmm',
    'mf....f.....fm',
    'f....c........',
    '...f.....c..f.',
    '........c.c...',
    '.f.......c....',
    '.....f......f.',
    'f.......f.....',
    '..rrwrrrr...f.',
    'rrrr..rrrrwrrr',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 4], ['belgutei', 2, 5]),
    ...foes('steppe', 1, { cavalry: '주르킨 기병', archer: '주르킨 궁병', infantry: '주르킨 장사' }, [
      ['sachabeki', 11, 3, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['cavalry', 8, 2], ['archer', 9, 6, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[1, 3], [1, 6]], choose: pick('khasar boorchu jelme jurchedei khubilai subutai') },
  win: beat('sachabeki'),
  lose: fall('genghis'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [secret(null, '타타르를 치러 간 사이, 주르킨 사람들이 뒤에 남은 식구들을 덮쳐 쉰 명의 옷을 벗기고 열 명을 죽였다. 함께 원수를 갚자고 엿새나 기다렸지만 오지 않던 친척들이었다.'), adapted('belgutei', '잔치 자리에서 제 어깨를 벤 것도 저들입니다. 그때는 참자고 했지만, 이번에는 못 참겠습니다.')] },
    { turn: 3, effects: [come('sachabeki', 'archer-1', 'infantry-3')], talk: [secret(null, '주르킨은 힘세고 용맹하여 가는 곳마다 당할 사람이 없다고 이름난 부족이었다. 케룰렌강 가의 돌로안 볼다우트에서 맞붙었다.')] },
  ],
  focus: 'genghis',
};

// 1201년. 쿠이텐에서 이긴 뒤 타이치우드를 뒤쫓아 오논강 가에서 하루 종일 싸웠다.
export const onan = {
  title: '오논강 전투',
  goal: '목표: 코돈 오르창 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '타이치우드' },
  rows: [
    'f..f......f..ff',
    '......f......ff',
    '.f.........f...',
    '...rr..........',
    'rrrrrrwrr......',
    '.....rrrrrwrrrr',
    '..........rrrrr',
    '...f...........',
    '.......f.....f.',
    'f...........fff',
    'ff..f....f..fff',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 2, 8], ['jelme', 1, 7]),
    ...foes('steppe', 1, { cavalry: '타이치우드 기병', archer: '타이치우드 궁병', horsearcher: '타이치우드 궁기병' }, [
      ['khodun', 11, 2, 2, 'hold'], ['auchu', 9, 7, 0], ['cavalry', 7, 7], ['cavalry', 8, 9], ['horsearcher', 9, 8], ['archer', 10, 4, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 7], [3, 8], [2, 9], [1, 8]], choose: pick('boorchu mukhali khasar jurchedei subutai huildar khubilai belgutei borokhul dodai') },
  win: beat('khodun'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '타이치우드의 아우추와 코돈 오르창은 오논강 건너에 군사를 늘어세우고 기다렸다. 어린 테무친에게 칼을 씌웠던 바로 그 부족이었다.'), adapted('jelme', '물이 얕은 데가 두 곳 있습니다. 나무다리처럼 돌이 드러난 자리로 건너시지요.')] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'genghis', rate: 0.15 }, come('khodun', 'cavalry-3', 'archer-1', 'archer-2')], talk: [secret(null, '엎치락뒤치락 하루 종일 싸웠다. 칭기즈 칸이 목의 핏줄을 다쳐 피가 멈추지 않았다.'), secret('genghis', '아직 해가 지지 않았다. 물러서지 마라!')] },
  ],
  focus: 'genghis',
};

// 1202년 가을
export const nemurges = {
  title: '달란 네무르게스 전투',
  goal: '목표: 타타르의 네 부족장 부대를 모두 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '타타르' },
  rows: [
    'ff...f......fff',
    'f.......f....ff',
    '...f.........f.',
    '......f..f.....',
    '..f............',
    '..........f....',
    '.....f.......f.',
    '..f.......f....',
    '.......f.......',
    'f...f......f..f',
    'ff......f...fff',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['boorchu', 2, 6]),
    ...foes('steppe', 1, { cavalry: '타타르 기병', archer: '타타르 궁병', horsearcher: '타타르 궁기병', infantry: '타타르 군사' }, [
      ['tatarChief', 11, 5, 2, 'hold'], ['horsearcher', 10, 2, 1, 'hold', '알치 타타르'], ['horsearcher', 10, 8, 1, 'hold', '두타우트 타타르'], ['infantry', 13, 5, 1, 'hold', '알루카이 타타르'],
      ['cavalry', 7, 4], ['cavalry', 7, 6], ['archer', 9, 5], ['cavalry', 8, 2], ['cavalry', 8, 9], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 4], [1, 4], [1, 6], [2, 5], [1, 7], [0, 5]], choose: pick('jebe mukhali khasar jurchedei subutai huildar khubilai chilaun borokhul belgutei jelme dodai') },
  win: beat('tatarChief', 'horsearcher-1', 'horsearcher-2', 'infantry-1'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '개의 해(1202년) 가을, 차간과 알치, 두타우트와 알루카이의 네 타타르와 달란 네무르게스에서 맞섰다.'), secret('genghis', '이기더라도 재물을 탐내지 마라. 싸움이 끝난 뒤에 똑같이 나누겠다. 밀려나거든 처음 나아간 자리로 돌아와 다시 싸워라. 돌아오지 않는 자는 벤다!')] },
    { turn: 4, effects: [come('tatarChief', 'horsearcher-1', 'horsearcher-2', 'infantry-1', 'archer-2', 'archer-3')], talk: [adapted('boorchu', '재물 수레를 버려두고 갔는데도 아무도 줍지 않습니다. 우리 군사들이 달라졌습니다!')] },
  ],
  focus: 'genghis',
};

// 1202년 무렵. 옹 칸과 함께 나이만의 한 갈래를 이끌던 부이루크 칸을 알타이산 너머까지 쫓았다.
export const buyiruk = {
  title: '키질바시 호수 전투',
  goal: '목표: 부이루크 칸 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '나이만' },
  rows: [
    'mmmf...mmmmmmm',
    'mm.......fmmmm',
    'm...f......fmm',
    '......m......f',
    '..f..mmf......',
    '......f..f....',
    '.f..........rr',
    '.......f..rrrr',
    'm....f...rrrrr',
    'mmf.....rrrrrr',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['toghril', 1, 7]),
    ...foes('steppe', 1, { cavalry: '나이만 기병', archer: '나이만 궁병', horsearcher: '나이만 궁기병' }, [
      ['buyirukKhan', 11, 5, 2, 'hold'], ['horsearcher', 6, 2, 1, undefined, '예디 투블루크의 척후'], ['cavalry', 7, 6], ['cavalry', 8, 4], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [2, 6], [3, 7], [2, 3]], choose: pick('jebe boorchu mukhali khasar subutai jurchedei chilaun borokhul khubilai huildar') },
  win: beat('buyirukKhan'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '부이루크 칸은 맞서 싸우지 못하고 알타이산을 넘어 달아났다. 칭기즈 칸과 옹 칸은 울룽구강을 따라 내려가며 쫓았다.'), secret(null, '나이만의 척후 예디 투블루크는 산으로 달아나려다 말의 뱃대끈이 끊어져 붙잡혔다.')] },
    { turn: 4, effects: [come('buyirukKhan', 'archer-1', 'archer-2', 'cavalry-3')], talk: [secret(null, '키질바시 호수에 이르러 부이루크 칸은 더 달아날 길이 없었다.'), adapted('toghril', '물가로 몰아라. 이제 갈 데가 없다!')] },
  ],
  focus: 'genghis',
};

// 1202년 무렵. 옹 칸의 부탁으로 네 용사를 보냈다는 기록이다. 게임에서는 칭기즈 칸도 함께 싸운다.
export const hulaan = {
  title: '홀라안 쿠트 구원전',
  goal: '목표: 코크세우 사브라크 격파 · 칭기즈 칸이나 셍굼이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '나이만' },
  rows: [
    'mmf....mmf..mm',
    'mf........f..m',
    '....f.......f.',
    '..........f...',
    '.f............',
    '......f.......',
    '...f.......f..',
    '........f.....',
    'mf....f.....fm',
    'mmm......mmmmm',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['boorchu', 2, 4], ['senggum', 6, 4]),
    ...foes('steppe', 1, { cavalry: '나이만 기병', archer: '나이만 궁병', infantry: '나이만 군사' }, [
      ['kokseu', 11, 4, 2, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['infantry', 9, 5], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [3, 5], [3, 3]], choose: pick('mukhali borokhul chilaun jebe khasar jurchedei') },
  win: beat('kokseu'),
  lose: fall('genghis', 'senggum'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '나이만의 코크세우 사브라크는 옹 칸의 뒤를 쫓아 아들 셍굼의 식구와 백성을 빼앗았다. 옹 칸은 칭기즈 칸에게 사람을 보냈다. “그대의 네 용사를 보내 내 백성을 구해 다오.”'), secret(null, '보오르추와 무칼리, 보로쿨과 칠라운이 닿기 전에 셍굼은 홀라안 쿠트에서 싸우다 말 넓적다리에 화살을 맞고 붙잡힐 뻔했다.'), adapted('senggum', '이쪽이다! 여기서 나를 버리고 가면 가만두지 않겠다!')] },
    { turn: 3, effects: [come('kokseu', 'archer-1', 'archer-2', 'infantry-2')], talk: [adapted('boorchu', '살려 드리러 온 사람에게 말씀이 참 고우십니다. 제 뒤로 오십시오!')] },
  ],
  focus: 'genghis',
};

// 1204년 가을
export const karadal = {
  title: '카라달 후자우르 전투',
  goal: '목표: 톡토아 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '메르키트' },
  rows: [
    'ffmmf....mmfff',
    'ff.........fff',
    'f....rr.....ff',
    '....rrrr.....f',
    '..f..rrw......',
    '.......rr..f..',
    '..f.....rr....',
    '.....f...wrr..',
    'f..........rrr',
    'ff...f...f..rr',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['chilaun', 2, 7]),
    ...foes('steppe', 1, { cavalry: '메르키트 기병', archer: '메르키트 궁병', horsearcher: '메르키트 궁기병', infantry: '메르키트 군사' }, [
      ['tokhtoa', 11, 3, 2, 'hold'], ['cavalry', 6, 6], ['cavalry', 6, 7], ['horsearcher', 7, 8], ['archer', 9, 3, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['cavalry', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 5], [1, 6], [2, 3], [1, 3]], choose: pick('jebe boorchu subutai mukhali jurchedei borokhul khasar khubilai jelme belgutei dodai') },
  win: beat('tokhtoa'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '그해 가을 칭기즈 칸은 카라달 후자우르에서 메르키트의 톡토아와 맞섰다. 스무 해 전 보르테를 빼앗아 간 부족의 우두머리였다.'), adapted('chilaun', '이 늪은 여름내 불어나 있습니다. 마른 길목은 두 군데뿐입니다.')] },
    { turn: 4, effects: [come('tokhtoa', 'infantry-1', 'archer-1', 'archer-2', 'cavalry-3')], talk: [secret(null, '톡토아의 군대는 밀려나 사아리 들판에서 백성을 모두 잃었다. 톡토아는 아들들과 몇 사람만 데리고 달아났다.')] },
  ],
  focus: 'genghis',
};

// 1205년 봄(『원조비사』). 『원사』는 1208년 겨울의 일로 적었다.
export const irtysh = {
  title: '이르티시강 전투',
  goal: '목표: 톡토아와 쿠출루크를 모두 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '나이만·메르키트' },
  theme: 'snow',
  rows: [
    'mmmf..mmmm.rrrr',
    'mm......f..rrrr',
    'm...f.....rrrr.',
    '..........rrr..',
    '..f....f..rrr..',
    '......f..rrrr..',
    '..........rrr..',
    '.f.........rrr.',
    'm....f.....rrrr',
    'mm......f...rrr',
    'mmmf.mmm....rrr',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    ...own('mongol', 1, ['genghis', 1, 5], ['jebe', 2, 6]),
    ...foes('steppe', 1, { cavalry: '나이만 기병', archer: '메르키트 궁병', horsearcher: '메르키트 궁기병', infantry: '나이만 군사' }, [
      ['tokhtoa', 9, 3, 1, 'hold'], ['kuchlug', 10, 7, 2, 'hold'], ['cavalry', 6, 3], ['cavalry', 6, 8], ['horsearcher', 7, 2], ['horsearcher', 7, 7], ['infantry', 7, 5], ['archer', 9, 4, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 9, 8, 0, 'hold'], ['infantry', 9, 1, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 5], [2, 4], [1, 4], [1, 6], [2, 7], [1, 3]], choose: pick('subutai boorchu mukhali jurchedei khasar khubilai chilaun borokhul jelme belgutei dodai') },
  win: beat('tokhtoa', 'kuchlug'),
  lose: fall('genghis'),
  bonus: alive('mongol'),
  turns: [
    { turn: 1, talk: [secret(null, '알타이산에서 겨울을 난 칭기즈 칸은 봄에 고개를 넘었다. 타양 칸의 아들 쿠출루크와 톡토아가 힘을 합쳐 이르티시강의 부크두르마에서 군사를 가다듬고 있었다.'), adapted('jebe', '등 뒤가 강입니다. 밀어붙이면 저들이 갈 곳은 얼음물뿐입니다.')] },
    { turn: 4, effects: [come('tokhtoa', 'kuchlug', 'archer-1', 'archer-2', 'cavalry-3', 'infantry-2')], talk: [secret(null, '톡토아는 어지러이 날아온 화살에 맞아 쓰러졌다. 쿠출루크는 서쪽 카라 키타이 땅으로 달아났다. 강을 건너던 사람이 수없이 빠져 죽었다.')] },
  ],
  focus: 'genghis',
};
