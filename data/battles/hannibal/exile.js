import { alive, beat, come, fall, foes, own, pick, weaken } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 카르타고를 떠난 뒤의 바다 싸움. 함께 배에 탄 장수들은 각색이다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-hannibal.js)에서 정한다.
const livy = (by, text) => record('리비우스 로마사 37권', by, text);
const nepos = (by, text) => record('네포스 한니발전', by, text);

// 시데. 안티오코스 왕의 함대를 이끌고 로도스 함대와 싸워 졌다.
export const side = {
  title: '시데 앞바다 해전',
  goal: '목표: 에우다모스 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { carthage: '왕의 함대', greek: '로도스 함대' },
  sea: true,
  ship: 'quinquereme',
  rows: [
    '...ssssssssssss',
    '..sssssssssssss',
    '.ssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
  ],
  sides: ['carthage', 'greek'],
  units: [
    ...own('carthage', 1, ['hannibal', 2, 6], ['hanno', 2, 4]),
    ...foes('greek', 1, { trireme: '로도스 배' }, [
      ['eudamos', 12, 6, 2, 'hold'], ['trireme', 8, 3], ['trireme', 8, 5], ['trireme', 8, 7], ['trireme', 9, 4], ['trireme', 9, 8], ['trireme', 12, 4, 0, 'hold'], ['trireme', 12, 8, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 5], [3, 7], [2, 3], [2, 7]], choose: pick('magilus carthalo himilco tychaeus synhalus maharbal') },
  win: beat('eudamos'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [livy(null, '기원전 190년, 한니발은 안티오코스 왕의 함대를 이끌고 시데 앞바다에서 로도스 함대를 만났다. 왼쪽을 맡은 한니발은 로도스 제독 에우다모스와 마주 섰다.'), guideBy('hanno')('배는 우리가 더 크지만 저들은 노를 귀신같이 젓습니다. 흩어지지 말고 붙어서 싸우시지요.')] },
    { turn: 4, effects: [come('eudamos', 'trireme-6', 'trireme-7')], talk: [livy(null, '한니발은 에우다모스를 거의 에워쌌다. 그러나 다른 쪽에서 큰 배 한 척이 작은 로도스 배의 한 번 들이받기에 가라앉자, 이긴 배들이 모두 이쪽으로 달려왔다.'), adapted('hannibal', '바다에서는 내가 풋내기로구나. 땅에서 잃은 것을 물에서 찾을 수는 없는 법인가.')] },
  ],
  focus: 'hannibal',
};

// 에우메네스와의 해전. 살아 있는 독뱀을 넣은 항아리를 던졌다. 싸움에 앞서 사신을 보내 왕의 배를 알아냈다.
export const serpents = {
  title: '뱀 항아리 해전',
  goal: '목표: 에우메네스 왕 격파 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { carthage: '비티니아 함대', greek: '페르가몬 함대' },
  sea: true,
  ship: 'trireme',
  rows: [
    'ssssssssssss..',
    'sssssssssssss.',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'sssssssssssss.',
    'ssssssssssss..',
  ],
  sides: ['carthage', 'greek'],
  units: [
    ...own('carthage', 1, ['hannibal', 1, 5], ['synhalus', 1, 6]),
    ...foes('greek', 1, { trireme: '페르가몬 배', quinquereme: '페르가몬 큰 배' }, [
      ['eumenesKing', 11, 5, 2, 'hold'], ['trireme', 7, 3], ['trireme', 7, 5], ['trireme', 7, 7], ['quinquereme', 9, 4], ['quinquereme', 9, 6], ['trireme', 11, 3, 0, 'hold'], ['trireme', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [4, 5], level: 1, spots: [[2, 5], [2, 4], [2, 6]], choose: pick('hanno magilus himilco carthalo tychaeus') },
  win: beat('eumenesKing'),
  lose: fall('hannibal'),
  bonus: alive('carthage'),
  turns: [
    { turn: 1, talk: [nepos(null, '비티니아 왕을 위해 싸우게 된 한니발은 배가 적었다. 그는 살아 있는 독뱀을 되도록 많이 잡아 항아리에 넣게 하고, 모두 에우메네스 왕의 배만 치라고 했다.'), nepos(null, '왕의 배를 알아내려고 편지를 든 사신을 보냈다. 뱃사람들이 왕에게 데려다주어 왕의 배가 드러났다. 편지에는 왕을 놀리는 말만 적혀 있었다.'), guideBy('synhalus')('제가 뱀에 물린 사람을 고치는 의사이지, 뱀을 던지는 사람은 아닌데 말입니다. 셋째 턴에 항아리를 던지겠습니다.')] },
    { turn: 3, effects: [{ type: 'confuse', side: 'greek' }, weaken(0.9, 'trireme-1', 'trireme-2', 'trireme-3', 'quinquereme-1', 'quinquereme-2')], talk: [nepos(null, '날아온 항아리를 보고 페르가몬 사람들은 웃었다. 그러나 배 안이 뱀으로 가득한 것을 보고는 무엇부터 피해야 할지 몰라 뱃머리를 돌렸다.')] },
    { turn: 5, effects: [come('eumenesKing', 'trireme-4', 'trireme-5')], talk: [adapted('eumenesKing', '왕의 싸움에 항아리라니! 이게 무슨 짓인가!'), adapted('hannibal', '늙은이는 있는 것으로 싸우는 법이오.')] },
  ],
  focus: 'hannibal',
};
