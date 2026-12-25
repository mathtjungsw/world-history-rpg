import { G, H, HAN, NORTH, S, T, X, by, come, fight, startle, weaken } from './kit.js';

// 1134년 5월. 영주. ‘만인적’ 경초가 성 위에서 버텼다.
export const yingzhouWall = fight('만 명을 당한다는 경초', 'daqi', `
  f.....rcccccc
  ......rc....c
  ......rc....c
  .......c....c
  .............
  .............
  .......c....c
  ......rc....c
  ......rc....c
  f.....rcccccc`, {
  me: [['yuefei', 2, 5]],
  foe: [['jingchao', 11, 4, 6, 'hold'], ['liujiQi', 11, 6, 3, 'hold'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 8, 4], ['infantry', 8, 5], ['infantry', 9, 3], ['cavalry', 9, 6]],
  size: [7, 8], spots: [[2, 4], [1, 4], [1, 5], [3, 4], [3, 5], [2, 3], [2, 6]], choose: HAN,
  win: 'jingchao',
  turns: [
    [1, [], S(null, '악비는 강을 건너다 가운데서 막료들을 돌아보며 말했다. “도적을 잡지 못하면 이 강을 다시 건너지 않겠다.”'), H(null, '양식을 물으니 두 끼가 남았다고 했다. “그만하면 되었다. 내일 아침 일찍 성을 깨뜨리겠다.”'), G('사다리가 모자라면 어깨를 밟고 올라가라!')],
    [4, [come('infantry-3', 'cavalry-1')], X('liujiQi', '오늘은 저마다 제 임금을 섬기는 것이오. 여러 말 마시오!')],
    [7, [startle('daqi'), weaken(0.86, 'jingchao', 'liujiQi')], S(null, '군사들이 북을 치며 성을 오르니, 경초는 벼랑에서 몸을 던져 죽고 영주를 되찾았다.')],
  ],
});

// 1134년 5월. 양양. 이성은 기병을 강가에, 보병을 들판에 세웠다.
export const xiangyangRiver = fight('강가에 세운 기병', 'daqi', `
  rrrrrrrrrrrrrr
  .rrrrrrrrrrrr.
  ..............
  ..............
  ......f.......
  ..............
  .......f......
  ..............
  ..............
  f...........ff`, {
  me: [['yuefei', 2, 5], ['wanggui', 3, 3], ['niugao', 3, 7]],
  foe: [['licheng', 12, 5, 6, 'hold'], ['cavalry', 9, 2], ['cavalry', 9, 3], ['cavalry', 10, 2], ['cavalry', 10, 3], ['infantry', 9, 6], ['infantry', 9, 7], ['spear', 10, 7], ['spear', 10, 6], ['archer', 11, 5, 0, 'guard'], ['archer', 11, 8, 0, 'hold']],
  size: [7, 9], spots: [[2, 4], [2, 6], [1, 5], [1, 4], [1, 6], [2, 3]], choose: HAN,
  win: 'licheng', bonus: 10,
  turns: [
    [1, [], S(null, '악비가 웃으며 말했다. “보병은 험한 곳이 좋고 기병은 너른 들이 좋은 법인데, 이성은 기병을 강가에, 보병을 들판에 세웠다. 십만이라도 무엇을 하겠느냐?”'), G('왕귀는 긴 창으로 저 기병을 쳐라. 우고는 기병으로 저 보병을 쳐라!')],
    [3, [weaken(0.84, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], S(null, '말이 창에 맞아 쓰러지자, 뒤의 기병은 모두 강물로 밀려 들어갔다.')],
    [6, [startle('daqi'), come('archer-2'), weaken(0.86, 'licheng')], X('licheng', '누자장에서도, 여기서도… 저 채찍 끝이 가리키면 꼭 그대로 되는구나.')],
  ],
});

// 1134년 6월. 신야의 청수하. 왕만이 미끼가 되고 악비가 옆을 쳤다.
export const xinyeBait = fight('청수하의 미끼', 'daqi', `
  ff....rr....ff
  f.....rr.....f
  ......rr......
  ..............
  ..............
  ..............
  ..............
  ......rr......
  f.....rr.....f
  ff....rr....ff`, {
  me: [['yuefei', 1, 7], ['wangwanYue', 4, 4]],
  foe: [['licheng', 13, 5, 6, 'hold'], ['spear', 9, 4], ['spear', 9, 5], ['infantry', 9, 2], ['infantry', 9, 7], ['cavalry', 10, 3], ['cavalry', 10, 6], ['cavalry', 11, 1], ['archer', 11, 4, 0, 'guard'], ['archer', 11, 5, 0, 'guard'], ['infantry', 12, 8, 0, 'hold']],
  size: [7, 8], spots: [[3, 4], [3, 5], [4, 5], [1, 6], [2, 7], [2, 6]], choose: HAN,
  win: 'licheng',
  turns: [
    [1, [], H(null, '유예가 이성에게 군사를 더해 삼십만이라고 떠들었다. 악비는 왕만을 청수하에 보내 먼저 미끼로 삼았다.'), by('wangwanYue')('미끼가 튼튼해야 고기가 뭅니다. 여기서 버티고 있을 테니 옆구리를 부탁합니다.')],
    [4, [come('infantry-3')], X('licheng', '저 앞의 부대는 얼마 되지 않는다. 한꺼번에 밟아 버려라!')],
    [6, [startle('daqi'), weaken(0.86, 'licheng')], S(null, '악비가 왕만과 함께 양쪽에서 쳐서, 그 무리를 잇달아 깨뜨렸다.')],
  ],
});

// 1134년 7월 17일. 등성에 숨은 고중. 악운이 먼저 성에 올랐다.
export const dengchengHammer = fight('두 자루 쇠망치', 'daqi', `
  ff.....ccccccc
  f......c.....c
  .......c.....c
  .......c.....c
  ..............
  ..............
  .......c.....c
  .......c.....c
  f......c.....c
  ff.....ccccccc`, {
  me: [['yuefei', 2, 5], ['yueyun', 3, 4]],
  foe: [['gaozhong', 12, 4, 6, 'hold'], ['liuheJin', 10, 5, 4], ['spear', 8, 4], ['spear', 8, 5], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 9, 3], ['infantry', 9, 6], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  size: [7, 8], spots: [[3, 5], [2, 4], [1, 4], [1, 5], [2, 3], [2, 6]], choose: HAN,
  win: 'gaozhong',
  turns: [
    [1, [], S(null, '이성과 금의 장수 유합이 진영을 줄지어 막았으나, 유합은 겨우 몸만 빠져나갔다. 고중은 남은 군사로 등성에 숨었다.'), by('yueyun')('아버지, 아니, 장군! 성에는 제가 먼저 오르겠습니다.')],
    [3, [weaken(0.86, 'liuheJin')], T('악비')(null, '악운은 싸울 때마다 무게 여든 근의 쇠망치 두 개를 쥐고 여러 군사보다 먼저 성에 올랐다.')],
    [6, [startle('daqi'), come('cavalry-1', 'cavalry-2'), weaken(0.87, 'gaozhong')], S(null, '군사를 이끌고 북 한 번에 성을 빼앗아 고중을 사로잡고, 등주를 되찾았다.')],
  ],
});

// 1134년 12월. 여주. ‘악’ 자와 ‘정충’ 깃발을 펴자 적이 달아났다.
export const luzhouBanner = fight('여주에 펼친 정충기', 'daqi', `
  ff.........fff
  f...........ff
  ..............
  cc....f.......
  cc............
  cc............
  cc....f.......
  ..............
  f...........ff
  ff.........fff`, {
  theme: 'snow', name: '금과 제의 군대',
  me: [['yuefei', 2, 3], ['niugao', 4, 5]],
  foe: [['luzhouCommander', 12, 5, 6, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 4], ['cavalry', 9, 5], ['cavalry', 9, 6], ['horsearcher', 11, 3], ['horsearcher', 11, 7], ['infantry', 11, 4, 0, 'guard'], ['infantry', 11, 6, 0, 'guard'], ['spear', 13, 4, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [3, 4], [3, 5], [2, 6], [3, 6]], choose: HAN,
  win: 'luzhouCommander', bonus: 9,
  turns: [
    [1, [], S(null, '올출과 유예가 군사를 합쳐 여주를 에워싸니, 황제가 친필로 악비에게 구하라고 명했다.'), H(null, '우고가 적에게 멀리 외쳤다. “우고가 여기 있다! 너희가 어찌 감히 왔느냐?”'), by('niugao')('저놈들 얼굴 좀 보십시오. 깃발을 펴기도 전에 벌써 말머리를 돌리려고 합니다.')],
    [3, [startle('daqi')], S(null, '‘악’ 자 깃발과 황제가 내린 ‘정충’ 깃발을 펼치자, 금군이 한 번 싸우고 무너졌다.')],
    [6, [come('spear-1', 'infantry-1', 'infantry-2'), weaken(0.86, 'luzhouCommander')], H(null, '악비가 우고에게 말했다. “반드시 쫓아라. 그냥 두면 다시 온다.” 우고가 삼십 리를 뒤쫓았다.')],
  ],
});

// 1140년 7월 8일. 언성. 말 세 필을 가죽끈으로 엮었다는 괘자마의 다리를 베었다.
export const yanchengHorses = fight('언성의 괘자마', 'jin', `
  f............f
  ..............
  ..............
  ......f.......
  ..............
  ..............
  .......f......
  ..............
  ..............
  f............f`, {
  names: { cavalry: '괘자마' },
  me: [['yuefei', 2, 5], ['yueyun', 4, 4]],
  foe: [['wuzhu', 13, 5, 7, 'hold'], ['longhuKing', 10, 3, 4], ['gaitianKing', 10, 7, 4], ['cavalry', 8, 4], ['cavalry', 8, 5], ['cavalry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['hanchang', 12, 3, 4, 'hold'], ['horsearcher', 12, 6, 0, 'hold'], ['spear', 12, 4, 0, 'guard']],
  size: [7, 9], spots: [[3, 5], [3, 4], [2, 4], [2, 6], [3, 6], [1, 5], [3, 3]], choose: NORTH,
  win: 'wuzhu',
  turns: [
    [1, [], S(null, '올출이 성을 내어 용호대왕, 개천대왕, 한상의 군대를 모아 언성으로 닥쳤다. 악비는 아들 악운을 보내며 말했다. “이기지 못하면 너부터 베겠다.”'), by('yueyun')('곧장 저 가운데를 뚫고 돌아오겠습니다. 보병들은 제 뒤를 따라 주십시오.')],
    [3, [weaken(0.83, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'cavalry-5')], S(null, '악비는 보병에게 마찰도를 들고 들어가 위를 보지 말고 말의 발만 베라고 했다. 한 마리가 쓰러지자 두 마리가 움직이지 못했다.')],
    [6, [come('hanchang', 'horsearcher-1')], S('wuzhu', '바다 위에서 군사를 일으킨 뒤로 모두 이것으로 이겼는데, 이제 끝이로구나!')],
    [8, [startle('jin'), weaken(0.86, 'wuzhu')], T('양재흥')(null, '양재흥은 홀로 말을 타고 적진에 들어가 올출을 사로잡으려다 찾지 못하고, 수백 명을 죽이고 돌아왔다.')],
  ],
});

// 1140년 7월 10일. 언성 북쪽 오리점. 누런 먼지를 보고 사십 기로 뛰쳐나갔다.
export const yellowDust = fight('오리점의 누런 먼지', 'jin', `
  ff...........f
  f.............
  .......f......
  ..............
  ..............
  ..............
  .......f......
  ..............
  f.............
  ff...........f`, {
  theme: 'sand',
  me: [['yuefei', 2, 4], ['huojian', 2, 5]],
  foe: [['alidaBeijin', 11, 4, 6, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 9, 4], ['cavalry', 9, 6], ['horsearcher', 10, 2], ['horsearcher', 10, 7], ['infantry', 11, 6, 0, 'hold'], ['spear', 12, 3, 0, 'hold'], ['spear', 12, 5, 0, 'hold']],
  size: [6, 7], spots: [[1, 4], [1, 5], [2, 3], [2, 6], [3, 4]], choose: NORTH,
  win: 'alidaBeijin', bonus: 9,
  turns: [
    [1, [], H(null, '누런 먼지가 하늘을 가리자 모두 조금 물러나려 했다. 악비가 직접 사십 기를 데리고 달려 나갔다.'), by('huojian')('상공께서는 나라의 무거운 신하이십니다. 어찌 적을 가볍게 보십니까! …정 가시겠다면 저도 갑니다.')],
    [3, [], X('yuefei', '고삐를 놓아라. 그대가 알 일이 아니다!')],
    [6, [startle('jin'), come('infantry-1', 'spear-1', 'spear-2'), weaken(0.86, 'alidaBeijin')], H(null, '말을 달리며 왼쪽과 오른쪽으로 활을 쏘니, 군사들의 기운이 몇 배로 올랐다. 북소리 한 번에 적을 깨뜨렸다.')],
  ],
});

// 1140년 7월. 주선진. 『송사』와 『행실편년』에만 나오는 싸움이라 실제로 있었는지 의심하는 학자가 많다.
export const zhuxianTown = fight('주선진의 오백 기', 'jin', `
  ff....rr....ff
  f.....rr.....f
  ......rr......
  ..............
  ..............
  ..............
  ..............
  ......rr......
  f.....rr.....f
  ff....rr....ff`, {
  me: [['yuefei', 2, 5]],
  foe: [['wuzhu', 13, 4, 7, 'hold'], ['longhuKing', 11, 5, 4, 'hold'], ['spear', 9, 4], ['spear', 9, 5], ['cavalry', 9, 2], ['cavalry', 9, 7], ['cavalry', 10, 3], ['cavalry', 10, 6], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 6, 0, 'guard'], ['horsearcher', 12, 7, 0, 'hold'], ['infantry', 12, 2, 0, 'hold']],
  size: [7, 9], spots: [[2, 4], [1, 4], [1, 5], [3, 4], [3, 5], [2, 3], [2, 6], [3, 3]], choose: NORTH,
  win: 'wuzhu',
  turns: [
    [1, [], S(null, '악비는 개봉에서 사십오 리 떨어진 주선진까지 나아가, 올출과 마주 진을 벌였다. 날랜 장수에게 배외군 오백 기를 주어 치게 했다.'), G('저 너머가 개봉이다. 열한 해 전에 버리고 온 땅이 보인다.')],
    [4, [come('longhuKing', 'infantry-1')], X('wuzhu', '산을 흔들기는 쉬워도, 악가군을 흔들기는 어렵다더니…!')],
    [7, [startle('jin'), weaken(0.86, 'wuzhu', 'longhuKing')], S(null, '크게 깨뜨리니 올출은 개봉으로 달아났다. 악비가 기뻐하며 말했다. “곧장 황룡부까지 가서, 그대들과 실컷 마시리라!”')],
  ],
});
