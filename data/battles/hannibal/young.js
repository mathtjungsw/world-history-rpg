import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 총사령관이 된 뒤 사군툼을 빼앗기까지, 그리고 알프스에서 겨울까지 늘린 전투.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-hannibal.js)에서 정한다.
const poly = (by, text) => record('폴리비오스 역사 3권', by, text);
const livy = (by, text) => record('리비우스 로마사 21권', by, text);
const byMago = guideBy('mago');
const roman = { infantry: '로마 군단병', cavalry: '로마 기병', archer: '로마 투창병' };

// 올카데스족의 가장 강한 도시 알탈리아. 리비우스는 카르탈라라고 적었다.
export const althia = {
  title: '알탈리아 공성전',
  goal: '목표: 올카데스 족장 격파 · 한니발이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sideNames: { tribe: '올카데스족' },
  rows: [
    '.f....f.mmmm',
    '........mccm',
    '..f.....cccm',
    '.....f..cccm',
    '.f.....ccccm',
    '........cccm',
    '...f....cccm',
    '.f....f.mccm',
    '........mmmm',
  ],
  sides: ['carthage', 'tribe'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 4], ['mago', 3, 5]),
    ...foes('tribe', 1, { infantry: '올카데스 전사', archer: '돌팔매꾼' }, [
      ['tribeChief', 10, 4, 2, 'hold', '올카데스 족장'], ['infantry', 6, 3], ['infantry', 6, 5], ['archer', 8, 3, 0, 'hold'], ['infantry', 6, 7],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 4], [3, 3]], choose: pick('surus maharbal hanno himilco synhalus') },
  win: beat('tribeChief'),
  lose: fall('hannibal'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [
      poly(null, '지휘를 맡은 한니발은 곧바로 올카데스족을 쳤다. 그들의 가장 강한 도시 알탈리아 앞에 진을 쳤다.'),
      byMago('부대를 누르고 파란 칸으로 옮기거나, 붉게 보이는 적을 눌러 공격하세요. 성벽 위의 적은 덜 다치니 밖에 나온 놈부터요.'),
      byMago('져도 겪은 만큼 강해지니 다시 덤비면 됩니다. ‘자동 전투’도 있지만 형님이 직접 이끄는 편이 훨씬 낫지요.'),
    ] },
    { turn: 3, effects: [come('archer-1')], talk: [poly(null, '거세게 몰아친 끝에 도시는 오래지 않아 떨어졌다. 남은 부족은 겁을 먹고 스스로 따랐다.')] },
  ],
  focus: 'hannibal',
};

// 살만티카. 여자들이 옷 속에 칼을 숨겨 나온 이야기는 플루타르코스가 전한다.
export const salmantica = {
  title: '살만티카 전투',
  goal: '목표: 바카이이 족장 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '바카이이족' },
  rows: [
    'mmf....f....',
    'm....f...mcc',
    '..f......ccc',
    '......f..ccc',
    'rr......cccc',
    '.rrr.....ccc',
    '...rrr...ccc',
    '.f...rrr.mcc',
    '...f...rrrrr',
  ],
  sides: ['carthage', 'tribe'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 3], ['maharbal', 1, 2]),
    ...foes('tribe', 1, { infantry: '바카이이 전사', archer: '바카이이 투창병', cavalry: '바카이이 기병' }, [
      ['tribeChief', 10, 4, 2, 'hold', '바카이이 족장'], ['infantry', 7, 3], ['infantry', 7, 5], ['cavalry', 7, 1], ['archer', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 3], [3, 2]], choose: pick('mago surus hanno himilco hasdrubal synhalus') },
  win: beat('tribeChief'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [poly(null, '이듬해 여름 한니발은 바카이이족의 땅으로 들어가, 살만티카를 한 번에 몰아쳐 빼앗았다.'), guideBy('maharbal')('성문 앞의 전사들을 먼저 흩어 놓겠습니다. 기병은 투창병을 맡겨 주십시오.')] },
    { turn: 4, effects: [come('archer-1', 'infantry-3', 'tribeChief')], talk: [
      record('플루타르코스 여자들의 용기', null, '살만티카 사람들은 무기를 버리고 나가기로 약속했다. 여자들은 옷 속에 칼을 숨겨 나온 뒤, 지키는 군사들을 치고 남편들을 풀어 주었다. 한니발은 그 용기를 보고 도시를 돌려주었다.'),
      adapted('maharbal', '저 도시는 여자들이 더 무섭군요!'),
    ] },
  ],
  focus: 'hannibal',
};

// 사군툼. 여덟 달을 버틴 도시. 성 밖으로 치고 나오는 사람들과 불붙는 창 팔라리카는 리비우스를 따른다.
export const saguntumSiege = {
  title: '사군툼 공성전',
  goal: '목표: 사군툼 지휘관 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { greek: '사군툼' },
  rows: [
    '.f....f.mmmmm',
    '.......mccccm',
    '..f....cccccm',
    '.....f.cccccm',
    '.f.....cccccm',
    '......ccccccm',
    '..f....cccccm',
    '.....f.cccccm',
    '.f.....mccccm',
    '...f....mmmmm',
  ],
  sides: ['carthage', 'greek'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 5], ['hasdrubal', 1, 4]),
    ...foes('greek', 1, { infantry: '사군툼 시민군', archer: '팔라리카 투창병' }, [
      ['saguntine', 10, 5, 2, 'hold'], ['infantry', 6, 4], ['infantry', 6, 6], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['infantry', 9, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[3, 4], [3, 6], [2, 4]], choose: pick('mago hanno himilco surus maharbal synhalus') },
  win: beat('saguntine'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(null, '한니발은 군대를 셋으로 나누어 사군툼을 쳤다. 바닷가 쪽 성벽이 낮은 곳에는 큰 탑이 서서, 골라 뽑은 젊은이들이 지키고 있었다.'), guideBy('hasdrubal')('성벽의 투창병이 가장 성가십니다. 제 불로 끌어내겠습니다.')] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2'), come('infantry-3')], talk: [livy(null, '성을 부수는 기구가 벽을 흔들자 탑 셋과 그 사이의 성벽이 큰 소리를 내며 무너졌다. 그러나 사군툼 사람들은 무너진 틈에 몸으로 벽을 세웠다.')] },
    { turn: 5, effects: [come('archer-1', 'archer-2', 'infantry-4')], talk: [adapted('saguntine', '로마가 올 것이다. 그때까지 한 걸음도 내주지 마라!')] },
  ],
  focus: 'hannibal',
};

// 알프스의 두 번째 싸움. 화관을 들고 나왔던 부족이 골짜기에서 뒤를 쳤다. 흰 바위에서 밤을 지새운 일은 폴리비오스를 따른다.
export const whiteRock = {
  title: '흰 바위의 밤',
  goal: '목표: 산악 부족장 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '산악 부족' },
  theme: 'snow',
  rows: [
    'mmmmmmmmmmmmm',
    'mm.f..mmm.fmm',
    'm....m....f.m',
    '..f..........',
    '......f......',
    '....m.....f..',
    'm.f.mm.......',
    'mm...mm..f.mm',
    'mmmmmmmmmmmmm',
  ],
  sides: ['carthage', 'tribe'],
  units: [
    ...own('carthage', 1, ['hannibal', 5, 4], ['hanno', 5, 5]),
    ...foes('tribe', 1, { infantry: '산악 부족 전사', archer: '바위를 굴리는 전사' }, [
      ['tribeChief', 11, 3, 2, 'hold', '산악 부족장'], ['infantry', 9, 4], ['infantry', 9, 5], ['archer', 9, 2, 0, 'hold'], ['infantry', 0, 3], ['archer', 0, 5], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[4, 4], [4, 3], [6, 4]], choose: pick('mago himilco maharbal magilus hasdrubal synhalus surus') },
  win: beat('tribeChief'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [poly(null, '넷째 날, 나뭇가지와 화관을 들고 나온 부족이 길을 안내하겠다고 했다. 이틀 뒤 험한 골짜기에 들어섰을 때 그들이 뒤를 쳤다. 한니발은 미심쩍어 이미 짐과 기병을 앞에, 보병을 뒤에 세워 두었다.'), guideBy('hanno')('앞뒤에서 옵니다! 흩어지면 하나씩 당합니다. 저는 보병과 함께 뒤를 막겠습니다.')] },
    { turn: 4, effects: [come('tribeChief', 'archer-1', 'infantry-4')], talk: [poly(null, '적은 산비탈을 따라 움직이며 바위를 굴리고 돌을 던졌다. 한니발은 군대의 절반과 함께 드러난 흰 바위 곁에서 밤을 새우며, 말과 짐이 골짜기를 다 빠져나갈 때까지 지켰다.')] },
  ],
  focus: 'hannibal',
};

// 티키누스. 기병끼리 맞붙은 이탈리아에서의 첫 싸움이다.
export const ticinusRiver = {
  title: '티키누스강 전투',
  goal: '목표: 아버지 스키피오 격파 · 한니발이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  rows: [
    '..f.....f...rr',
    '.....f......rr',
    '...........rr.',
    '.f.....f...rr.',
    '...........rr.',
    '....f.....rr..',
    '........f.rr..',
    '.f........rrr.',
    '.....f.....rr.',
    '...f....f...rr',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 4], ['maharbal', 1, 6]),
    ...foes('rome', 1, { ...roman, cavalry: '로마와 갈리아 기병' }, [
      ['scipioElder', 9, 4, 2, 'hold'], ['archer', 6, 3], ['archer', 6, 5], ['cavalry', 8, 2], ['cavalry', 8, 6], ['cavalry', 9, 3, 0, 'hold'], ['cavalry', 9, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 5], [1, 3], [2, 3]], choose: pick('hanno mago magilus himilco hasdrubal synhalus') },
  win: beat('scipioElder'),
  lose: fall('hannibal'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [livy(null, '두 장군이 서로를 살피러 나왔다가, 말발굽에 이는 짙은 먼지를 보고서야 적이 가까운 줄 알았다. 스키피오는 투창병과 갈리아 기병을 앞에 세웠다.'), guideBy('maharbal')('누미디아 기병은 고삐도 없이 탑니다. 양쪽으로 크게 돌아 뒤를 치면 저들은 창 한 번 못 던질 겁니다.')] },
    { turn: 3, effects: [weaken(0.88, 'archer-1', 'archer-2', 'cavalry-1', 'cavalry-2'), come('scipioElder', 'cavalry-3', 'cavalry-4')], talk: [livy(null, '로마의 투창병은 첫 창을 던지자마자 뒤로 달아났고, 누미디아 기병이 뒤를 치자 로마 기병도 흔들렸다.')] },
  ],
  focus: 'hannibal',
};

// 플라켄티아 가까이의 창고 요새 엠포리움. 한니발이 다쳐 물러난 싸움이다.
export const emporium = {
  title: '엠포리움의 새벽',
  goal: '목표: 6턴이 끝날 때까지 버티기 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '무사히 물러났다', verb: '버팀', report: '엠포리움에서 로마 기병을 막고 물러남' },
  theme: 'night',
  rows: [
    '.f....f..mccm',
    '.....f...cccm',
    '..f......cccm',
    '........cccmm',
    '.f....f......',
    '...f.........',
    '........f....',
    '.f...f.....f.',
    '..f......f...',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 5, 4], ['maharbal', 5, 6]),
    ...foes('rome', 1, { ...roman, infantry: '요새 수비대' }, [
      ['sempronius', 12, 6, 1], ['cavalry', 11, 5], ['cavalry', 11, 7], ['infantry', 9, 3], ['archer', 9, 2], ['cavalry', 10, 8],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[6, 5], [5, 5]], choose: pick('himilco hanno magilus synhalus') },
  win: [{ type: 'after', turn: 6 }, { type: 'rout', side: 'rome' }],
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(null, '플라켄티아 가까이에 단단한 창고 요새가 있었다. 한니발은 밤에 몰래 다가갔으나 보초에게 들켰고, 외치는 소리가 플라켄티아까지 들렸다.'), guideBy('maharbal')('집정관이 기병을 몰고 옵니다! 여섯 턴만 버티면 뒤의 군사들과 만나 물러날 수 있습니다.')] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'hannibal', rate: 0.15 }], talk: [livy(null, '새벽에 기병끼리 맞붙었다. 한니발이 다쳐 싸움터를 떠나자 군사들의 기운이 꺾였고, 요새는 훌륭하게 지켜졌다.')] },
  ],
  focus: 'hannibal',
};

// 빅투물라이. 리비우스는 3만 5천의 무리를 적은 군사로 무너뜨렸다고 적었다.
export const victumulae = {
  title: '빅투물라이 전투',
  goal: '목표: 빅투물라이 지휘관 격파 · 한니발이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sideNames: { rome: '빅투물라이' },
  theme: 'snow',
  rows: [
    '..f....f...f.',
    '.f.......f...',
    '......f...mcc',
    '...f......ccc',
    '..........ccc',
    '.f.....f.cccc',
    '..........ccc',
    '....f.....ccc',
    '.f.....f..mcc',
    '...f......f..',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 5], ['mago', 2, 4]),
    ...foes('rome', 1, { infantry: '무기를 든 주민', archer: '돌을 던지는 주민', cavalry: '로마 기병' }, [
      ['romanCaptain', 11, 5, 2, 'hold', '빅투물라이 지휘관'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 7], ['infantry', 8, 4], ['archer', 8, 6], ['cavalry', 10, 6, 0, 'hold'], ['infantry', 10, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[3, 5], [2, 6], [1, 6]], choose: pick('hanno maharbal magilus himilco hasdrubal synhalus') },
  win: beat('romanCaptain'),
  lose: fall('hannibal'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [livy(null, '상처가 낫기도 전에 한니발은 빅투물라이로 갔다. 플라켄티아가 지켜 냈다는 소식에 힘을 얻은 주민들이 무기를 들고 마주 나왔다. 군대라기보다는 떼 지은 사람들이었다.'), byMago('수는 많지만 대열이 없어요. 한쪽부터 무너뜨리면 저희끼리 엉킬 겁니다.')] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3', 'infantry-4', 'archer-1'), come('romanCaptain', 'cavalry-1', 'infantry-5')], talk: [livy(null, '이튿날 도시는 항복하고 카르타고군을 받아들였다. 그러나 무기를 내놓은 뒤 약탈이 벌어졌고, 리비우스는 그곳에서 저지르지 않은 나쁜 짓이 없었다고 적었다.')] },
  ],
  focus: 'hannibal',
};

// 플라켄티아. 한쪽이 이긴 듯하다 뒤집히고, 밤이 되어 갈라졌다.
export const placentia = {
  title: '플라켄티아 전투',
  goal: '목표: 셈프로니우스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'mmcc..f...f..f',
    'mccc......f...',
    'cccc.f.......f',
    '.ccc.....f....',
    '.cccc.........',
    '.ccc...f......',
    'cccc......f...',
    'mccc.f.......f',
    'mmcc.....f....',
  ],
  sides: ['carthage', 'rome'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 4], ['magilus', 3, 3]),
    ...foes('rome', 1, roman, [
      ['sempronius', 11, 4, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 4], ['infantry', 6, 6], ['archer', 8, 5], ['cavalry', 9, 1], ['cavalry', 9, 7], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 5], [4, 4], [2, 3], [2, 5]], choose: pick('mago hanno maharbal himilco hasdrubal synhalus') },
  win: beat('sempronius'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(null, '두 군대가 다시 맞붙었다. 처음에는 로마군이 이겨 카르타고군의 진영까지 밀고 들어왔다. 한니발은 군사를 진영 한가운데 모아 두고 신호를 기다리게 했다.'), guideBy('magilus')('저들이 지칠 때까지 벽에서 버티다가 한꺼번에 뛰쳐나갑시다. 셋째 턴이면 숨이 찰 거요.')] },
    { turn: 3, effects: [weaken(0.85, 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1')], talk: [livy(null, '지친 로마군이 물러나려 할 때 한니발이 신호를 내렸다. 기병이 양쪽에서, 보병이 가운데에서 쏟아져 나왔다.')] },
    { turn: 5, effects: [come('sempronius', 'infantry-4')], talk: [livy(null, '그토록 사나운 싸움은 드물었다. 밤이 두 군대를 갈라놓았고, 죽은 사람은 양쪽이 비슷했다.')] },
  ],
  focus: 'hannibal',
};
