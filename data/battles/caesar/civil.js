import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 기원전 49년과 48년. 카이사르의 『내전기』 1권과 3권을 따른다. 맞은편의 말은 많지 않아 플루타르코스로 보탠다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const one = (by, text) => record('내전기 1권', by, text);
const three = (by, text) => record('내전기 3권', by, text);
const names = { pompey: '폼페이우스군' };

// 브룬디시움. 항구 입구를 둑으로 막던 것, 탑을 올린 배, 배 두 척이 둑에 걸려 붙잡힌 것은 25~28장
export const brundisium = {
  title: '브룬디시움 항구',
  goal: '목표: 폼페이우스 격파 · 카이사르가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  victory: { title: '항구를 차지했다', verb: '몰아냄', report: '폼페이우스가 배를 타고 이탈리아를 떠남' },
  sideNames: names,
  sea: true,
  ship: 'trireme',
  rows: [
    'mmcccc..ssssss',
    'f..ccc..ssssss',
    '........ssssss',
    '..f...ssssssss',
    '....sssswsssss',
    '....ssswwsssss',
    '....sssswsssss',
    '..f...ssssssss',
    '........ssssss',
    'f...f...ssssss',
    'mm.f...sssssss',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 4, 5], ['antonius', 4, 4]),
    ...foes('pompey', 1, { trireme: '폼페이우스의 배', quinquereme: '탑을 올린 배' }, [
      ['pompey', 12, 5, 2, 'hold'], ['quinquereme', 8, 4], ['quinquereme', 8, 6], ['trireme', 9, 3], ['trireme', 9, 7], ['trireme', 10, 5], ['quinquereme', 12, 3, 0, 'hold'], ['trireme', 12, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[5, 4], [5, 5], [5, 6], [6, 6]], choose: pick('decimus trebonius antistius curio pollio hirtius volusenus') },
  win: beat('pompey'),
  lose: fall('caesar'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [one(null, '카이사르는 항구 입구 양쪽에서 둑을 쌓고, 깊은 곳에는 뗏목을 띄워 이었다. 폼페이우스는 큰 상선에 삼 층 탑을 올려 그것을 부수려 했다.'), guideBy('antonius')('저 배들이 떠나면 쫓아갈 배가 없습니다. 뗏목 가까이 온 배부터 붙잡읍시다.')] },
    { turn: 5, effects: [come('pompey', 'quinquereme-3', 'trireme-4'), weaken(0.9, 'quinquereme-1', 'quinquereme-2')], talk: [one(null, '성 사람들이 지붕 위에서 폼페이우스가 떠난다고 알려 왔다. 군사들은 숨겨진 구덩이를 피해 돌아 항구로 달렸다.')] },
  ],
  focus: 'caesar',
};

// 일레르다. 성과 진영 사이의 언덕을 두고 다섯 시간을 싸운 것, 9군단이 너무 깊이 쫓아간 것은 43~46장
export const ilerda = {
  title: '일레르다의 언덕',
  goal: '목표: 아프라니우스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: names,
  rows: [
    'mmf....fmmccccm',
    'm........cccccm',
    '..........ccccm',
    '...f......m.mmm',
    '......mm.......',
    '......mmm......',
    '.......m.......',
    '...f......ff...',
    '..........cccc.',
    'f.........cccc.',
    'ff...f....cccc.',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 2, 5], ['fabiusGaius', 2, 3]),
    ...foes('pompey', 1, { infantry: '에스파냐 군단병', archer: '에스파냐 투창병', cavalry: '에스파냐 기병' }, [
      ['afranius', 11, 9, 2, 'hold'], ['petreius', 9, 5, 2], ['infantry', 8, 3], ['infantry', 8, 6], ['infantry', 9, 7], ['archer', 9, 4], ['archer', 9, 6], ['cavalry', 9, 2], ['infantry', 11, 7, 0, 'guard'], ['infantry', 10, 1, 0, 'guard'], ['archer', 12, 8, 0, 'hold'], ['infantry', 13, 9, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 4], [3, 5], [3, 6], [2, 4], [2, 6], [3, 2]], choose: pick('plancus basilus antistius hirtius scaeva crastinus calvinus sullaPublius') },
  win: beat('afranius'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [one(null, '성과 적의 진영 사이에 낮은 언덕이 솟아 있었다. 그곳을 차지하면 적은 성에도, 다리에도, 쌓아 둔 곡식에도 갈 수 없었다.'), guideBy('fabiusGaius')('적은 줄을 지키지 않고 달려들었다 물러나는 법에 익숙합니다. 쫓지 말고 언덕부터 차지하시지요.')] },
    { turn: 3, talk: [one(null, '9군단이 기세를 타고 너무 멀리 쫓아가 성벽 아래에 닿았다. 셋이 나란히 서면 꽉 차는 비탈에서 내려올 길이 막혔다.')] },
    { turn: 6, effects: [weaken(0.88, 'petreius', 'infantry-1', 'infantry-2', 'archer-1'), come('afranius', 'infantry-6', 'archer-3')], talk: [one(null, '다섯 시간을 쉬지 않고 싸워 창이 떨어지자, 군사들은 칼을 뽑아 들고 산으로 달려 올라가 적을 성안까지 밀어 넣었다.')] },
  ],
  focus: 'caesar',
};

// 시코리스강을 건너 달아나는 적을 쫓아 산길을 먼저 막은 것, 싸우지 않고 항복을 받은 것은 63~72장과 84~85장
export const sicoris = {
  title: '시코리스강 추격',
  goal: '목표: 카이사르가 북동쪽 끝의 산길에 도착하거나 적의 두 장군 격파 · 카이사르가 퇴각하거나 13턴이 끝나면 패배 · 도전: 장수 전원 생존',
  victory: { title: '산길을 막았다', verb: '앞지름', report: '산길을 먼저 막아 적의 두 장군이 항복함' },
  sideNames: names,
  rows: [
    'mmmmmmmf....',
    'mmmmmmf.....',
    'mmm..f......',
    'mm........mm',
    'm....f...mmm',
    '.........mmm',
    '..f.......mm',
    'rr......f..m',
    'rrrr.......m',
    '.rrrrr...f.m',
    '...rrrrrr..m',
    '.....rrrrrrr',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 1, 10], ['fabiusGaius', 2, 10]),
    ...foes('pompey', 1, { infantry: '에스파냐 군단병', archer: '에스파냐 투창병', cavalry: '에스파냐 기병' }, [
      ['afranius', 8, 3, 2, 'guard'], ['petreius', 5, 5, 2], ['infantry', 4, 6], ['infantry', 6, 6], ['cavalry', 8, 6], ['archer', 7, 4], ['infantry', 9, 2, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['cavalry', 3, 5],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 11], [0, 10], [2, 11], [0, 9]], choose: pick('basilus plancus antistius scaeva crastinus calvinus hirtius') },
  win: [{ type: 'reach', unit: 'caesar', cells: [[10, 0], [11, 0], [11, 1]] }, ...beat('afranius', 'petreius')],
  lose: [...fall('caesar'), { type: 'after', turn: 13 }],
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [one(null, '군사들이 백인대장을 붙들고 외쳤다. “카이사르께 전해 주시오. 우리는 기병이 건넌 그 물을 건널 수 있소!” 물은 어깨까지 차올랐다.'), guideBy('fabiusGaius')('다 쓰러뜨릴 필요가 없습니다. 북동쪽 끝의 산길에 먼저 닿으면 적은 갈 곳이 없습니다.')] },
    { turn: 4, effects: [weaken(0.88, 'petreius', 'infantry-1', 'infantry-2')], talk: [one('caesar', '싸우지 않고도 이길 수 있는데, 왜 내 군사를 한 사람이라도 잃어야 하겠는가?')] },
  ],
  focus: 'caesar',
};

// 디라키움 둘레의 언덕 싸움. 물러나는 척하던 9군단이 돌아서서 언덕을 달려 내려간 것은 45~46장
export const dyrrhachiumHill = {
  title: '9군단의 언덕',
  goal: '목표: 5턴이 지나 돌아서서 적 전멸 · 카이사르나 안토니우스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: names,
  rows: [
    'mm...f...mmmm',
    'm.........mmm',
    '...f.......mm',
    '..mmm.....f..',
    '.fccm........',
    '.fccm...f....',
    '..mmm........',
    '...f......f..',
    'm..........mm',
    'mm..f...mmmmm',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 1, 5], ['antonius', 3, 4]),
    ...foes('pompey', 1, { infantry: '폼페이우스 군단병', archer: '폼페이우스 궁병', cavalry: '폼페이우스 기병' }, [
      ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 8, 4], ['archer', 8, 6], ['infantry', 6, 6], ['cavalry', 9, 2], ['infantry', 10, 5, 0, 'guard'], ['archer', 11, 4, 0, 'guard'], ['cavalry', 10, 7],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [3, 5], [1, 4]], choose: pick('scaeva sullaPublius antistius calvinus basilus crastinus pollio') },
  win: [{ type: 'rout', side: 'pompey' }],
  lose: fall('caesar', 'antonius'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [three(null, '폼페이우스는 “카이사르의 군단이 저 무모한 자리에서 큰 피해 없이 물러난다면, 나를 쓸모없는 장군이라 불러도 좋다”고 큰소리쳤다고 한다.'), guideBy('antonius')('겁내어 물러나는 꼴은 보일 수 없습니다. 바싹 따라오게 두었다가 한꺼번에 돌아섭시다!')] },
    { turn: 4, effects: [weaken(0.85, 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1')], talk: [three(null, '나팔이 울리자 9군단이 갑자기 돌아서서 언덕 위에서 투창을 던지고 달려 내려갔다. 적은 걸쳐 둔 울타리와 도랑에 걸려 허둥댔다.')] },
  ],
  focus: 'caesar',
};

// 디라키움의 패배. 작은 요새를 치다가 폼페이우스가 직접 오자 무너진 것은 66~71장. 기수들이 카이사르에게 깃대 끝을 들이댔다는 것은 수에토니우스 62장
export const dyrrhachium = {
  title: '디라키움의 패배',
  goal: '목표: 카이사르가 남서쪽 끝의 문에 도착 · 카이사르가 퇴각하거나 10턴이 끝나면 패배 · 도전: 장수 전원 생존',
  victory: { title: '군대를 건졌다', verb: '빠져나감', report: '디라키움에서 크게 지고 남은 군대를 건져 나옴' },
  sideNames: names,
  rows: [
    'fff....ssssss',
    'ff.....ssssss',
    'f.ccccc.sssss',
    '..ccccc.sssss',
    '..ccccc..ssss',
    '..........sss',
    '.mmm.mmm..sss',
    '..........sss',
    '..f....f...ss',
    '............s',
    '...mm..mm...s',
    '..mmm..mmm..s',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 5, 3], ['sullaPublius', 4, 4]),
    ...foes('pompey', 1, { infantry: '폼페이우스 군단병', archer: '폼페이우스 궁병', cavalry: '폼페이우스 기병' }, [
      ['pompey', 8, 4, 2], ['infantry', 3, 1], ['infantry', 7, 3], ['cavalry', 8, 5], ['cavalry', 9, 6], ['archer', 8, 7], ['infantry', 1, 3], ['infantry', 4, 7, 0, 'guard'], ['archer', 3, 8, 0, 'guard'], ['infantry', 1, 8, 0, 'guard'], ['cavalry', 9, 9],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 3], [4, 3], [6, 3], [3, 4], [5, 4], [4, 2]], choose: pick('antonius scaeva antistius calvinus basilus plancus pollio crastinus') },
  win: [{ type: 'reach', unit: 'caesar', cells: [[0, 11], [1, 11], [0, 10]] }],
  lose: [...fall('caesar'), { type: 'after', turn: 10 }],
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [three(null, '오른쪽 날개가 강으로 이어진 둑을 요새의 벽으로 잘못 알고 멀리 돌아갔다. 그 사이 폼페이우스가 군단을 이끌고 직접 나타났다.'), guideBy('sullaPublius')('기병이 먼저 무너졌습니다. 이겨서 될 싸움이 아닙니다. 남서쪽 문으로 빠져나가야 합니다!')] },
    { turn: 3, talk: [record('수에토니우스 카이사르', null, '카이사르는 달아나는 군사의 목덜미를 잡아 적 쪽으로 돌려세웠다. 겁에 질린 기수 하나는 카이사르에게 깃대 끝을 들이댔고, 다른 하나는 깃발을 그의 손에 남겨 둔 채 달아났다.')] },
    { turn: 5, effects: [weaken(0.92, 'pompey')], talk: [record('플루타르코스 카이사르', 'caesar', '오늘 승리는 적의 것이었다. 저들에게 이길 줄 아는 장군이 있었더라면.')] },
  ],
  focus: 'caesar',
};

// 곰피. 문을 닫아건 성을 오후에 치기 시작해 해가 지기 전에 빼앗은 것은 80장. 성을 군사들에게 약탈하게 한 것도 함께 적혀 있다.
export const gomphi = {
  title: '곰피 공성전',
  goal: '목표: 안드로스테네스 격파 · 카이사르가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { greek: '곰피' },
  rows: [
    'ff....mmmmmmm',
    'f....fmccccmm',
    '......mccccmm',
    '......cccccmm',
    '..f...cccccmm',
    '......cccccmm',
    '......mccccmm',
    'f....fmccccmm',
    'ff....mmmmmmm',
    'fff..f....fmm',
  ],
  sides: ['rome', 'greek'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['calvinus', 1, 5]),
    ...foes('greek', 1, { infantry: '곰피 보병', archer: '성벽의 궁병', spear: '테살리아 창병' }, [
      ['androsthenes', 9, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['spear', 6, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['spear', 8, 5, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['infantry', 8, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 4], [2, 5], [2, 6]], choose: pick('antonius scaeva antistius basilus crastinus sullaPublius pollio') },
  win: beat('androsthenes'),
  lose: fall('caesar'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [three(null, '디라키움 소식이 부풀려져 퍼지자, 테살리아의 첫 성 곰피는 카이사르에게 문을 닫아걸고 폼페이우스에게 구원을 청했다.'), guideBy('calvinus')('구원군이 오기 전에 끝내야 합니다. 사다리와 울타리가 준비되었습니다.')] },
    { turn: 4, effects: [weaken(0.88, 'spear-1', 'archer-1', 'archer-2'), come('spear-2', 'archer-3', 'infantry-3')], talk: [three(null, '성벽이 매우 높았지만, 아홉째 시간이 지나 시작한 싸움은 해가 지기 전에 끝났다. 카이사르는 성을 군사들의 약탈에 맡겼다.')] },
  ],
  focus: 'caesar',
};

// 파르살루스. 숨겨 둔 여섯 대대, 멈추어 숨을 고른 군사들, 크라스티누스의 말은 88~95장과 99장
export const pharsalus = {
  title: '파르살루스 전투',
  goal: '목표: 폼페이우스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: names,
  rows: [
    'rrrrrrrrrrrrrrr',
    '.rrr.rrr.rrrr.r',
    '..............c',
    '.............cc',
    '............ccc',
    '............ccc',
    '............ccc',
    '.............cc',
    '..............c',
    '.....f......f..',
    'f..........fmmm',
    'mm....f..ffmmmm',
  ],
  sides: ['rome', 'pompey'],
  units: [
    ...own('rome', 1, ['caesar', 2, 8], ['crastinus', 4, 7]),
    ...foes('pompey', 1, { infantry: '폼페이우스 군단병', archer: '폼페이우스 궁병', cavalry: '폼페이우스 기병' }, [
      ['pompey', 13, 5, 3, 'hold'], ['labienus', 9, 9, 2], ['ahenobarbus', 9, 7, 1], ['scipioMetellus', 9, 5, 1], ['infantry', 8, 3], ['infantry', 8, 4], ['infantry', 8, 6], ['cavalry', 8, 9], ['cavalry', 8, 10], ['archer', 10, 10], ['archer', 10, 4], ['infantry', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 8], [3, 6], [3, 5], [3, 4], [2, 9], [2, 6]], choose: pick('antonius calvinus sullaPublius antistius basilus scaeva pollio plancus') },
  win: beat('pompey'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [three('crastinus', '장군, 오늘은 살아서든 죽어서든 고맙다는 말씀을 듣도록 싸우겠습니다!'), guideBy('crastinus')('적의 기병이 오른쪽으로 몰려올 겁니다. 단단한 부대를 오른쪽 뒤에 숨겨 두십시오.')] },
    { turn: 3, talk: [three(null, '적이 움직이지 않는 것을 본 군사들은 달리던 가운데서 스스로 멈추어 숨을 골랐다. 그리고 다시 달려가 투창을 던지고 칼을 뽑았다.')] },
    { turn: 4, effects: [startle('pompey'), weaken(0.86, 'labienus', 'cavalry-1', 'cavalry-2', 'archer-1')], talk: [three(null, '카이사르가 숨겨 둔 넷째 줄에 신호를 보냈다. 여섯 대대가 맹렬히 달려들자 적의 기병은 한 명도 버티지 못하고 산으로 달아났다.')] },
    { turn: 6, effects: [come('pompey', 'infantry-4')], talk: [record('플루타르코스 폼페이우스', null, '제 기병이 무너지는 것을 본 폼페이우스는 자기가 누구인지도 잊은 사람 같았다. 그는 한마디도 없이 진영으로 걸어갔다.')] },
  ],
  focus: 'caesar',
};
