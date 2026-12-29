import { G, S, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 909년부터 914년까지. 나주와 서해. 『고려사』 태조세가를 따른다.
const ours = '태봉';
const SEA = 'ieom taepyeong gangseonhil gimjaewon heuksang sinsunggyeom baehyeongyeong bokjigyeom hongyu wangsingnyeom baksulhui';

// 염해현. 견훤이 오월로 보내던 배를 잡았다.
export const yeomhae = sail('염해현, 오월로 가는 배', 'hubaekje', `
  mmfsssssssssss
  mf.sssssssssss
  f.ssssssssssss
  ..ssssssssssss
  .sssssssssssss
  ssssssssssssss
  .sssssssssssss
  ..ssssssssssss
  f.sssssssssmss
  mf.ssssssssmms`, {
  ours, bonus: 9,
  me: [['wanggeon', 2, 5]],
  foe: [['envoyCaptain', 11, 5, 3, 'hold'], ['kwaeseon', 7, 4], ['kwaeseon', 7, 6], ['nuseon', 8, 5], ['kwaeseon', 8, 2], ['kwaeseon', 8, 8], ['nuseon', 11, 4, 0, 'hold'], ['nuseon', 11, 6, 0, 'hold']],
  size: [4, 5], spots: [[2, 4], [2, 6], [3, 5], [1, 5]], choose: `jonghui gimeon geomsik ${SEA}`,
  win: 'envoyCaptain',
  turns: [
    [1, [], T(null, '개평 3년. 왕건은 날로 사나워지는 궁예를 보고 다시 바깥으로 나갈 뜻을 두었다. 마침 나주가 걱정되던 궁예가 그를 해군대장군으로 삼아 보냈다.'), G('wanggeon')('바다에서는 저마다 배를 타오. 누각을 올린 누선은 두 칸까지 활을 쏘고, 쾌선은 빠르게 붙어 누선을 괴롭히오. 책략가와 의원은 배에서도 하던 일을 하오.')],
    [4, [come('nuseon-2')], X('envoyCaptain', '이 배에는 오월왕께 올릴 물건이 실려 있다. 북쪽 배를 떼어 놓아라!')],
    [6, [], T(null, '견훤이 오월로 보내던 배를 잡아 돌아가니, 궁예가 크게 기뻐하며 두텁게 칭찬했다.')],
  ],
});

// 진도. 종희와 김언이 부장이었고 군사는 2천5백이었다.
export const jindo = sail('진도와 고이도', 'warlord', `
  ssssssssmmffmm
  sssssssss....m
  ssssssssss....
  sssssssss..cc.
  ssssssssss..c.
  ssssssssss..c.
  sssssssss..cc.
  ssssssssss....
  sssssssss....m
  ssssssssmmffmm`, {
  ours, name: '진도', bonus: 11,
  me: [['wanggeon', 1, 4], ['jonghui', 1, 5], ['gimeon', 2, 4]],
  foe: [['jindoChief', 9, 4, 3, 'hold'], ['kwaeseon', 6, 3], ['kwaeseon', 6, 6], ['nuseon', 7, 4], ['nuseon', 7, 5], ['kwaeseon', 6, 1], ['kwaeseon', 6, 8], ['nuseon', 8, 3, 0, 'hold'], ['nuseon', 8, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [1, 3], [1, 6]], choose: `${SEA} geomsik`,
  win: 'jindoChief',
  turns: [
    [1, [], T(null, '정주에서 싸움배를 고치고, 알찬 종희와 김언을 부장으로 삼아 군사 2천5백으로 진도군을 쳤다.'), G('gimeon')('섬 사람들은 물길을 손금 보듯 압니다. 흩어지지 말고 배를 붙여 나아가시지요.')],
    [4, [come('nuseon-3')], X('jindoChief', '철원의 배라고 별수 있나. 물살 센 데로 끌고 나가라!')],
    [7, [], T(null, '진도를 빼앗고 고이도에 배를 대자, 성안 사람들이 군대의 모습이 엄정한 것을 바라보고 싸우지 않고 항복했다.')],
  ],
});

// 덕진포. 목포에서 덕진포까지 늘어선 견훤의 배를 바람을 타고 불태웠다.
export const deokjinpo = sail('덕진포의 불바다', 'hubaekje', `
  mfsssssssssssfm
  fssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  fssssssssssssss
  mfsssssssssss.f
  mmf.sssssss..fm`, {
  ours,
  me: [['wanggeon', 1, 5], ['gimeon', 1, 4]],
  foe: [['gyeonhwon', 13, 5, 3, 'hold'], ['nuseon', 8, 2], ['nuseon', 8, 5], ['nuseon', 8, 8], ['kwaeseon', 7, 3], ['kwaeseon', 7, 7], ['nuseon', 10, 3, 0, 'guard'], ['nuseon', 10, 7, 0, 'guard'], ['kwaeseon', 11, 1], ['kwaeseon', 11, 9], ['nuseon', 12, 4, 0, 'hold'], ['nuseon', 12, 6, 0, 'hold']],
  size: [6, 7], spots: [[1, 6], [2, 5], [2, 4], [2, 6], [1, 7]], choose: `jonghui ${SEA} geomsik`,
  win: 'gyeonhwon',
  turns: [
    [1, [], T(null, '견훤이 몸소 싸움배를 늘어세우니, 목포에서 덕진포까지 머리와 꼬리가 맞물리고 물과 뭍에 군사가 가로세로 가득했다. 장수들이 걱정했다.'), T('wanggeon', '걱정하지 마시오. 싸움에 이기는 것은 화합에 있지 수에 있지 않소.')],
    [3, [weaken(0.9, 'nuseon-1', 'nuseon-2', 'nuseon-3')], T(null, '먼저 밀어붙여 견훤의 배들이 조금씩 물러난 참이었다.'), G('gimeon')('바람이 우리 등 뒤로 돌았습니다! 책략가가 있으면 지금 불을 놓으십시오.')],
    [5, [startle('hubaekje'), come('nuseon-4', 'nuseon-5')], T(null, '바람을 타고 불을 놓으니, 타고 빠져 죽은 군사가 절반이 넘었다.')],
    [8, [come('nuseon-6')], X('gyeonhwon', '큰 배가 다 무슨 소용이냐. 작은 배를 대라!'), T(null, '견훤은 작은 배를 타고 달아났다. 이때 삼한 땅의 절반 넘게를 궁예가 차지했다.')],
  ],
});

// 압해현의 능창. 물에서 잘 싸워 수달이라 불렸다.
export const neungchang = sail('압해도의 수달', 'bandit', `
  ssssssmmssssss
  ssmssssmssssss
  smfmsssssssmms
  ssmssssssssmfm
  sssssssmssssms
  ssssssmfmsssss
  sssssssmssssss
  ssmsssssssmsss
  smfmsssssmfmss
  ssmsssssssmsss`, {
  ours, name: '해적', bonus: 9,
  me: [['wanggeon', 1, 5]],
  foe: [['neungchang', 12, 5, 3, 'guard'], ['kwaeseon', 6, 3], ['kwaeseon', 6, 7], ['kwaeseon', 9, 4], ['kwaeseon', 9, 6], ['kwaeseon', 5, 1], ['kwaeseon', 5, 9], ['kwaeseon', 13, 4, 0, 'guard'], ['kwaeseon', 12, 6, 0, 'guard']],
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 5], [0, 4], [0, 6]], choose: `jonghui gimeon ${SEA} geomsik`,
  win: 'neungchang',
  turns: [
    [1, [], T(null, '압해현의 도적 우두머리 능창은 섬에서 일어나 물싸움을 잘해 수달이라 불렸다. 달아난 자들을 모으고 갈초도의 작은 도적과 손잡아 왕건을 노렸다.'), T('wanggeon', '능창은 내가 온 것을 이미 알고 섬 도적과 일을 꾸밀 것이오. 무리가 작아도 앞을 막고 뒤를 끊으면 이길지 알 수 없소.')],
    [3, [weaken(0.9, 'neungchang')], T('wanggeon', '헤엄 잘 치는 이 열 남짓에게 갑옷을 입히고 창을 들려, 밤에 가벼운 배로 갈초 나루에 보내시오. 오가며 꾀를 전하는 자를 잡아 그 꾀를 막으면 되오.')],
    [6, [come('kwaeseon-7', 'kwaeseon-8')], X('neungchang', '이 바다에서 나보다 빠른 놈은 없다. 물속까지 따라와 보시지!')],
    [8, [], T(null, '작은 배 한 척을 잡고 보니 바로 능창이었다. 묶어서 궁예에게 보냈다.')],
  ],
});

// 910년. 견훤이 보병과 기병 3천으로 금성을 에워싸고 열흘이 지나도록 풀지 않았다.
export const najuSiege = fight('나주성의 열흘', 'hubaekje', `
  f.....rr.....f
  ......rr......
  ..cccccccccc..
  ..c........c..
  .............f
  ..c........c..
  ..c........c..
  ..cccc..cccc..
  f.............
  ....f....f....
  .f.........f..`, {
  ours,
  me: [['wanggeon', 6, 5], ['jonghui', 7, 5]],
  foe: [['gyeonhwon', 7, 10, 3, 'hold'], ['spear', 6, 9], ['spear', 7, 9], ['infantry', 5, 9], ['infantry', 8, 9], ['cavalry', 13, 5], ['cavalry', 0, 5], ['archer', 5, 10], ['archer', 8, 10], ['infantry', 13, 3], ['infantry', 0, 3], ['cavalry', 3, 10, 0, 'hold'], ['cavalry', 10, 10, 0, 'hold']],
  size: [6, 7], spots: [[6, 6], [7, 6], [3, 4], [10, 4], [6, 3]], choose: `gimeon ${SEA} geomsik`,
  win: { hold: 10 },
  turns: [
    [1, [], S(null, '개평 4년. 견훤이 금성이 궁예에게 붙은 것에 노하여 보병과 기병 3천으로 에워싸고 쳤다.'), G('jonghui')('문은 남쪽과 동쪽, 서쪽에 있습니다. 창을 든 장수를 문에 세우고 활은 안쪽에서 쏘게 하시지요. 열흘만 버티면 됩니다.')],
    [4, [come('cavalry-3')], X('gyeonhwon', '내 땅의 옆구리에 박힌 가시다. 뽑을 때까지 돌아가지 않는다!')],
    [6, [come('cavalry-4')], X('wanggeon', '성안 사람들이 돌을 나르고 있소. 이 사람들을 두고 배로 달아날 수는 없소.')],
    [8, [come('gyeonhwon')], S(null, '열흘이 지나도록 에워쌌으나 끝내 빼앗지 못했다.')],
  ],
});
