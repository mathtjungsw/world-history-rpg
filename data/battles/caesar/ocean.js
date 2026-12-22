import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 기원전 56년부터 54년까지. 『갈리아 원정기』 3권부터 5권을 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const book = (number) => (by, text) => record(`갈리아 원정기 ${number}권`, by, text);
const three = book(3);
const four = book(4);
const five = book(5);

// 베네티. 카이사르는 군대와 함께 바닷가 언덕에서 지켜보았고 함대는 데키무스 브루투스가 이끌었다. 카이사르가 배에 탄 것은 각색이다.
// 낫을 단 장대로 돛줄을 끊은 것과 갑자기 바람이 멎은 것은 13~16장
export const veneti = {
  title: '베네티 해전',
  goal: '목표: 베네티 함장 격파 · 카이사르나 데키무스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '베네티' },
  sea: true,
  ship: 'trireme',
  rows: [
    'mm.fsssssssssss',
    'm..ssssssssssss',
    'f.sssssssssssss',
    '..sssssssssssss',
    '.sssssssssssscc',
    'ssssssssssssscc',
    'sssssssssssssmc',
    '.ssssssssssssmm',
    '..sssssssssssss',
    'f..ssssssssssss',
    'mmf.sssssssssss',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 2, 5], ['decimus', 3, 5]),
    ...foes('gaul', 1, { quinquereme: '베네티 돛배', trireme: '베네티의 작은 배' }, [
      ['venetianCaptain', 12, 5, 2, 'hold'], ['quinquereme', 8, 3], ['quinquereme', 8, 5], ['quinquereme', 8, 7], ['trireme', 9, 2], ['trireme', 9, 8], ['quinquereme', 11, 4, 0, 'hold'], ['quinquereme', 11, 6, 0, 'hold'], ['trireme', 12, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 6], [3, 3], [3, 7]], choose: pick('volusenus galbaServius antistius procillus cotta trebonius labienus') },
  win: beat('venetianCaptain'),
  lose: fall('caesar', 'decimus'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [three(null, '베네티의 배는 통째로 참나무로 지어 들이받아도 끄떡없었다. 고물이 높아 우리 탑에서도 창이 닿지 않았다. 돛은 가죽이고 닻줄은 쇠사슬이었다.'), guideBy('decimus')('들이받아서는 소용없습니다. 장대 끝에 낫을 달아 왔으니, 바싹 붙어 돛줄을 끊겠습니다.')] },
    { turn: 4, effects: [weaken(0.85, 'quinquereme-1', 'quinquereme-2', 'quinquereme-3')], talk: [three(null, '낫에 걸린 돛줄이 끊어지자 활대가 떨어졌다. 돛만 믿던 갈리아의 배는 쓸모를 잃었고, 나머지는 우리 군사의 용기에 달린 일이었다.')] },
    { turn: 6, effects: [startle('gaul'), come('quinquereme-4', 'quinquereme-5', 'trireme-3')], talk: [three(null, '적이 바람을 타고 달아나려 할 때, 갑자기 바람이 뚝 멎고 바다가 잠잠해졌다. 배들은 그 자리에서 꼼짝하지 못했다.')] },
  ],
  focus: 'caesar',
};

// 우시페테스와 텡크테리. 휴전 중에 기병이 습격당한 뒤, 이튿날 진영을 들이쳤다. (12~15장) 카토는 이 일을 두고 카이사르를 적에게 넘기자고 했다. (플루타르코스 22장)
export const mosa = {
  title: '모사강의 진영',
  goal: '목표: 우시페테스 족장 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '게르만' },
  rows: [
    'ff.....f..rrrr',
    'f........rrr..',
    '..f.....rrr...',
    '........rrr...',
    '......f...rrrr',
    '..........rrrr',
    '...f......rrrr',
    '.......f.rrrrr',
    'f........rrrrr',
    'ff...f..rrrrrr',
  ],
  sides: ['rome', 'tribe'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['volusenus', 1, 6]),
    ...foes('tribe', 1, { infantry: '게르만 전사', cavalry: '게르만 기병', archer: '게르만 투창병' }, [
      ['usipeteChief', 9, 5, 2, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 6], ['infantry', 6, 5], ['infantry', 7, 2], ['archer', 7, 6], ['infantry', 8, 4, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 7, 8, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 5], [2, 7], [1, 5]], choose: pick('labienus cotta trebonius antistius sabinus galbaServius procillus') },
  win: beat('usipeteChief'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [four(null, '휴전을 청해 놓고 적의 기병 팔백이 우리 기병 오천을 흩어 버렸다. 그들은 말에서 뛰어내려 우리 말의 배를 찔렀다. 일흔네 명이 쓰러졌다.'), guideBy('volusenus')('적의 기병은 먹이를 구하러 떠나 많이 비었습니다. 돌아오기 전에 끝내야 합니다.')] },
    { turn: 4, effects: [come('usipeteChief', 'infantry-3', 'archer-2', 'cavalry-3')], talk: [four(null, '무기를 잡은 이들은 수레와 짐 사이에서 버텼다. 강이 만나는 곳까지 쫓긴 무리는 두려움과 지침, 거센 물살에 휩쓸렸다.')] },
  ],
  focus: 'caesar',
};

// 기원전 55년의 상륙. 머뭇거리는 군사들 앞에서 10군단의 독수리 기수가 먼저 뛰어내린 것은 24~26장
export const britannia = {
  title: '브리타니아 상륙',
  goal: '목표: 브리타니아 족장 격파 · 카이사르가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { gaul: '브리타니아' },
  rows: [
    'rrrrr....fmmm',
    'rrrrr......mm',
    'rrrr........m',
    'r..r.....f...',
    'r..r.........',
    'r.........f..',
    'r..rr........',
    'r..rr...f...m',
    'rrrr.......mm',
    'rrrr.....fmmm',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['volusenus', 1, 6]),
    ...foes('gaul', 1, { cavalry: '브리타니아 전차', infantry: '브리타니아 전사', archer: '브리타니아 투창병' }, [
      ['britonChief', 10, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['cavalry', 6, 2], ['cavalry', 6, 7], ['archer', 6, 4], ['infantry', 9, 3, 0, 'hold'], ['cavalry', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 5], [2, 7], [1, 5]], choose: pick('decimus trebonius commius antistius labienus galbaServius cotta') },
  win: beat('britonChief'),
  lose: fall('caesar'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [four(null, '물이 깊어 군사들이 머뭇거리자, 10군단의 독수리 기수가 외쳤다. “뛰어내려라, 전우들이여! 독수리를 적에게 넘겨줄 셈이 아니라면!”'), guideBy('volusenus')('물속에서는 느리고 방어도 약합니다. 멀리 가는 부대부터 뭍에 자리를 잡으십시오.')] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'archer-1', 'cavalry-1')], talk: [four(null, '카이사르는 군선을 적의 옆으로 돌려 투석기와 활을 쏘게 했다. 처음 보는 배와 노의 움직임에 놀란 적이 멈칫하며 물러섰다.')] },
    { turn: 5, effects: [come('britonChief', 'infantry-3', 'cavalry-3')], talk: [adapted('britonChief', '바다가 토해 낸 자들이다. 도로 바다에 밀어 넣어라!')] },
  ],
  focus: 'caesar',
};

// 7군단이 곡식을 베다가 전차에 에워싸이자 카이사르가 달려간 것은 32~34장
export const chariots = {
  title: '밀밭의 전차',
  goal: '목표: 적 전멸 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '브리타니아' },
  rows: [
    'fff...f....ff',
    'ff..........f',
    'f............',
    '......f......',
    '.............',
    '...........f.',
    '....f........',
    'f............',
    'ff.......f..f',
    'ffff...f...ff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 5], ['trebonius', 4, 5]),
    ...foes('gaul', 1, { cavalry: '브리타니아 전차', infantry: '브리타니아 전사', archer: '숲 속의 투창병' }, [
      ['cavalry', 9, 3], ['cavalry', 9, 6], ['cavalry', 8, 1], ['infantry', 9, 5], ['archer', 10, 4], ['infantry', 11, 7], ['cavalry', 11, 2, 0, 'guard'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [2, 6]], choose: pick('volusenus commius antistius decimus') },
  win: [{ type: 'rout', side: 'gaul' }],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [four(null, '곡식을 베러 나간 군단 쪽에서 여느 때보다 큰 먼지가 일었다. 카이사르는 문을 지키던 대대를 이끌고 곧장 달려갔다.'), guideBy('trebonius')('전차는 멀리서 달려와 사람을 내려놓습니다. 보병으로 길을 막으면 더 달리지 못합니다!')] },
    { turn: 4, effects: [weaken(0.9, 'cavalry-1', 'cavalry-2', 'cavalry-3')], talk: [four(null, '카이사르가 오자 적은 멈추었고, 우리 군사는 두려움에서 벗어났다. 저들은 비탈에서도 달리는 말을 멈춰 세우고, 채를 밟고 달려 멍에 위에 설 만큼 능숙했다.')] },
  ],
  focus: 'caesar',
};

// 기원전 54년. 목까지 차는 템스강을 건너 말뚝을 박은 강둑을 빼앗은 것은 18장
export const tamesis = {
  title: '타메시스강 도하',
  goal: '목표: 적 전멸 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '카시벨라우누스군' },
  rows: [
    'f....rrr...ff',
    '.....rrr.....',
    '..f..rrr..f..',
    '.....rrr.....',
    '....rrr......',
    '....rrr...f..',
    '....rrr......',
    '..f..rrr.....',
    '.....rrr..f..',
    'f....rrr....f',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 2, 4], ['trebonius', 2, 6]),
    ...foes('gaul', 1, { cavalry: '브리타니아 전차', infantry: '강둑의 전사', archer: '강둑의 투창병' }, [
      ['infantry', 8, 3], ['infantry', 7, 5], ['infantry', 8, 7], ['archer', 9, 2], ['archer', 9, 4], ['archer', 8, 6], ['cavalry', 10, 3], ['cavalry', 10, 7], ['cavalry', 11, 5, 0, 'guard'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 3], [3, 5], [3, 7], [1, 5]], choose: pick('volusenus mandubracius commius antistius decimus procillus ciceroQuintus') },
  win: [{ type: 'rout', side: 'gaul' }],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [five(null, '걸어서 건널 곳은 하나뿐이었다. 강둑에는 끝을 깎은 말뚝이 늘어섰고, 물속에도 말뚝이 숨어 있었다.'), guideBy('trebonius')('물속에서 오래 버티면 안 됩니다. 활과 책략으로 강둑을 비우고 한꺼번에 건너시지요.')] },
    { turn: 4, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], talk: [five(null, '군사들은 머리만 물 위로 내놓은 채 나아갔다. 그 기세가 어찌나 빠르고 거센지 적은 강둑을 버리고 달아났다.')] },
  ],
  focus: 'caesar',
};

// 숲과 늪에 둘러싸인 카시벨라우누스의 요새를 두 쪽에서 친 것은 21장. 길을 알려 준 것은 트리노반테스 등 항복한 부족들이다.
export const stronghold = {
  title: '카시벨라우누스의 요새',
  goal: '목표: 카시벨라우누스 격파 · 카이사르가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { gaul: '카시벨라우누스군' },
  rows: [
    'fffff..ffffff',
    'ff...ffffrrff',
    'f...f.fccc.rf',
    '...f..ccccc.f',
    '..f...ccccc.f',
    '......ccccc.f',
    '...f..fccc.rf',
    'f...f..ffrrff',
    'ff.......ffff',
    'ffff...ffffff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['mandubracius', 1, 5]),
    ...foes('gaul', 1, { cavalry: '브리타니아 전차', infantry: '브리타니아 전사', archer: '요새의 투창병' }, [
      ['cassivellaunus', 9, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['cavalry', 5, 8], ['archer', 6, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 8, 3, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['archer', 9, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 5], [2, 6], [1, 3]], choose: pick('trebonius volusenus commius antistius procillus decimus ciceroQuintus') },
  win: beat('cassivellaunus'),
  lose: fall('caesar'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [five(null, '브리타니아 사람들은 빽빽한 숲에 흙벽과 도랑을 두르고 그곳을 성이라 불렀다. 카이사르는 두 쪽에서 들이치기로 했다.'), guideBy('mandubracius')('제 아버지를 죽인 자가 저 안에 있습니다. 요새 위에 있는 적은 단단하니 책략으로 먼저 흔드십시오.')] },
    { turn: 5, effects: [weaken(0.9, 'archer-1', 'archer-2'), come('cassivellaunus', 'infantry-3', 'infantry-4', 'archer-3')], talk: [five(null, '적은 오래 버티지 못하고 요새의 다른 쪽으로 몰려 나갔다. 안에는 소 떼가 가득했다.')] },
  ],
  focus: 'caesar',
};

// 네르비 땅에 갇힌 퀸투스 키케로를 구하러 간 싸움. 겁먹은 척 작은 진영에 웅크렸다가 모든 문으로 뛰쳐나간 것은 49~51장
export const relief = {
  title: '키케로 구원',
  goal: '목표: 암비오릭스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '네르비와 에부로네스' },
  theme: 'snow',
  rows: [
    'ff..f...rr..ff',
    'f......rrr...f',
    '.......rr.....',
    '.cccc..rr..f..',
    '.cccc.rrr.....',
    '.cccc.rr......',
    '......rr...f..',
    '..f...rrr.....',
    'f......rr....f',
    'ff...f.rr...ff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 2, 4], ['trebonius', 3, 5]),
    ...foes('gaul', 1, { cavalry: '네르비 기병', infantry: '네르비 전사', archer: '에부로네스 투창병' }, [
      ['ambiorix', 11, 4, 2, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 7], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 8, 6], ['archer', 9, 2], ['archer', 9, 6], ['infantry', 11, 5, 0, 'hold'], ['infantry', 10, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [2, 5], [2, 3], [1, 4]], choose: pick('fabiusGaius volusenus antistius basilus procillus antonius mamurra') },
  win: beat('ambiorix'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [five(null, '적은 육만, 우리는 두 군단에 칠천 명도 되지 않았다. 카이사르는 진영을 일부러 작게 치고, 문을 막으며 허둥대는 꼴을 보이게 했다.'), guideBy('trebonius')('겁먹은 척하라 하셨지요. 적이 냇물을 건너 흙벽 앞에 몰릴 때까지 진영에서 기다립시다.')] },
    { turn: 4, effects: [startle('gaul'), weaken(0.9, 'infantry-1', 'infantry-2', 'infantry-3')], talk: [five(null, '적은 우리를 얕보아 손으로 흙벽을 헐기 시작했다. 그때 모든 문에서 군사가 쏟아져 나오고 기병이 달려 나갔다.')] },
    { turn: 6, effects: [come('ambiorix', 'infantry-4', 'infantry-5')], talk: [adapted('ambiorix', '속았다! 그래도 우리가 훨씬 많다. 물러서지 마라!')] },
  ],
  focus: 'caesar',
};
