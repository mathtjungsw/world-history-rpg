import { G, J, N, S, X, come, fight, sail, startle, weaken } from './kit.js';

// 211년부터 215년까지. 유장을 도우러 들어가 그 땅을 빼앗았다.
// 『삼국지』 선주전·방통전·곽준전·장비전·조운전·장예전·황권전·감녕전, 배송지 주의 조운별전과 익부기구잡기를 따른다.
const SHU = 'huangzhong weiyan fazheng pangtong zhuoying mengda jianyong';

// 장강. 손부인이 데려가던 아두를 되찾았다.
export const riverAdou = sail('강 위의 아두', 'wu', `
  mmmssssssmmm
  mmsssssssssm
  mssssssssss.
  ssssssssssss
  ssssssssssss
  ssssssssssss
  mssssssssss.
  mmsssssssssm
  mmmssssssmmm`, {
  me: [['zhaoyun', 1, 4]],
  foe: [['zhoushan', 7, 4, 3], ['kwaeseon', 5, 3], ['kwaeseon', 5, 5], ['nuseon', 8, 3], ['nuseon', 8, 5], ['kwaeseon', 9, 4], ['kwaeseon', 6, 2]],
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 3], [1, 5]], choose: 'zhangfei liufeng guanping mifang huangzhong',
  win: 'zhoushan', bonus: 9,
  turns: [
    [1, [], S('조운별전')(null, '손권은 유비가 서쪽으로 갔다는 말을 듣고 배를 크게 보내 누이를 맞았다. 부인은 후주를 데리고 돌아가려 했다. 조운이 장비와 함께 강을 막았다.')],
    [3, [], N(61)('zhoushan', '부인을 모시고 돌아가는 길이다. 누가 감히 뱃길을 막느냐!'), X('zhaoyun', '부인은 가셔도 좋습니다. 그러나 주공의 핏줄은 이 아이 하나뿐입니다.')],
  ],
});

// 백수관. 유장의 장수 양회와 고패를 베고 군사를 돌렸다.
export const baishui = fight('백수관의 두 장수', 'warlord', `
  mmmmm..mmmmm
  mmmf....fmmm
  mmf......fmm
  mf..cc.cc..f
  m...c...c...
  ............
  ............
  m...c...c...
  mf..cc.cc..f
  mmf......fmm
  mmmm....mmmm`, {
  name: '유장', me: [['liubei', 1, 5], ['pangtong', 2, 5]],
  foe: [['yanghuai', 8, 5, 3], ['gaopei', 8, 6, 3], ['spear', 5, 5], ['spear', 5, 6], ['infantry', 6, 4], ['infantry', 6, 7], ['archer', 9, 3], ['archer', 9, 8]],
  size: [5, 6], spots: [[2, 6], [1, 6], [2, 4], [2, 7]], choose: 'huangzhong weiyan fazheng zhuoying mengda jianyong',
  win: 'yanghuai gaopei', bonus: 9,
  turns: [
    [1, [], J(null, '장송의 편지가 드러나 유장이 그를 베었다. 유장이 관문마다 유비와 통하지 말라 하자, 유비는 크게 노해 백수군독 양회를 불러 무례함을 꾸짖고 베었다.'), G('pangtong')('양회와 고패는 이름난 장수로 여러 번 글을 올려 장군을 돌려보내라 했습니다. 이 둘을 잡고 나아가는 것이 중간 꾀입니다.')],
    [4, [], X('gaopei', '손님으로 와서 주인의 칼을 뺏는구나!'), X('liubei', '……그 말은 두고두고 들을 것이다.')],
  ],
});

// 부성. 유괴, 냉포, 장임, 등현을 깨뜨렸다.
export const fucheng = fight('부수의 네 장수', 'warlord', `
  mmf....rr....f
  mf.....rr.....
  f......rr.....
  ..............
  ....f.........
  .......rr.....
  .......rr..f..
  ..............
  f......rr.....
  mf.....rr.....
  mmf....rr....f`, {
  name: '유장', me: [['liubei', 1, 5]],
  foe: [['zhangren', 11, 5, 4, 'hold'], ['lingbao', 9, 3, 2], ['liugui', 9, 7, 2], ['dengxian', 10, 5, 2], ['spear', 6, 3], ['spear', 6, 7], ['infantry', 8, 4], ['archer', 10, 2], ['archer', 10, 8]],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [3, 5]], choose: SHU,
  win: 'lingbao liugui dengxian',
  turns: [
    [1, [], J(null, '유비가 부성을 차지하자 유장은 유괴, 냉포, 장임, 등현 들을 보내 부에서 막게 했다. 모두 깨져 면죽으로 물러났다.')],
    [5, [come('zhangren')], X('zhangren', '물러난다. 그러나 면죽도 낙성도 그냥 내주지는 않는다.')],
  ],
});

// 면죽. 이엄과 비관이 항복했다.
export const mianzhuYan = fight('면죽의 이엄', 'warlord', `
  mmmf....fmmmm
  mmf......fmmm
  mf...f....fmm
  f...........f
  ........cc...
  .........c...
  ........cc...
  f...........f
  mf...f....fmm
  mmf......fmmm
  mmmf....fmmmm`, {
  name: '유장', me: [['liubei', 1, 5], ['huangzhong', 2, 4], ['fazheng', 2, 5]],
  foe: [['liyan', 8, 5, 4], ['feiguan', 10, 5, 2, 'hold'], ['spear', 7, 3], ['spear', 7, 7], ['infantry', 7, 5], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 10, 4, 0, 'hold'], ['archer', 10, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 6], [1, 4], [1, 6], [3, 5]], choose: 'weiyan pangtong zhuoying mengda jianyong wuyi',
  win: 'liyan', bonus: 9,
  turns: [
    [1, [], J(null, '유장이 다시 이엄을 보내 면죽의 군사들을 거느리게 했으나, 이엄은 무리를 이끌고 유비에게 항복했다. 유비의 군사는 더욱 강해졌다.')],
    [4, [weaken(0.88, 'liyan')], X('fazheng', '정방, 유계옥 밑에서는 그대의 재주가 녹슬 뿐이오.')],
  ],
});

// 가맹관. 곽준이 수백 명으로 한 해를 지켰다.
export const jiameng = fight('곽준의 한 해', 'warlord', `
  mmmmm..mmmmm
  mmmf....fmmm
  mmf......fmm
  m...cc.cc..m
  ....c...c...
  ....c...c...
  m...cc.cc..m
  mf........fm
  rrrr....rrrr
  rrrrrrrrrrrr`, {
  name: '유장', me: [['huojun', 6, 4]],
  foe: [['fujin', 10, 5, 3, 'hold'], ['xiangcun', 9, 4, 3], ['infantry', 6, 7], ['infantry', 5, 1], ['infantry', 7, 1], ['spear', 10, 4], ['spear', 1, 4], ['archer', 9, 7], ['archer', 2, 7]],
  size: [2, 3], spots: [[6, 5], [5, 5], [7, 5]], choose: 'zhuoying xiahoulan jianyong',
  win: 'xiangcun',
  turns: [
    [1, [], S('곽준전')(null, '유장의 장수 부금과 향존이 만여 명을 이끌고 낭수를 거슬러 와서 곽준을 에워쌌으나, 한 해가 되도록 함락하지 못했다. 성안의 군사는 겨우 수백이었다.'), S('곽준전')('huojun', '내 머리는 얻을 수 있어도 성은 얻을 수 없다.')],
    [5, [startle('warlord'), weaken(0.86, 'xiangcun')], S('곽준전')(null, '적이 게을러진 틈을 엿보아 날랜 군사를 골라 치고 나가, 크게 깨뜨리고 향존의 머리를 베었다.')],
  ],
});

// 낙성. 방통이 화살에 맞았다.
export const luocheng = fight('방통이 쓰러진 낙성', 'warlord', `
  mmf......ccccc
  mf.......c...c
  f........c...c
  ....f....cc.cc
  ..............
  ..............
  ....f....cc.cc
  f........c...c
  mf.......c...c
  mmf......ccccc`, {
  name: '유장', me: [['liubei', 1, 4], ['pangtong', 3, 5]],
  foe: [['zhangren', 9, 4, 4], ['liuxun', 11, 4, 3, 'hold'], ['spear', 7, 3], ['spear', 7, 6], ['infantry', 8, 5], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['archer', 8, 1], ['archer', 8, 8], ['cavalry', 10, 5]],
  size: [6, 7], spots: [[2, 4], [2, 5], [1, 5], [2, 3], [2, 6]], choose: 'huangzhong weiyan fazheng zhuoying liyan wuyi mengda',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '유비가 낙성을 에워쌌다. 유장의 아들 유순이 지켰는데 한 해가 가깝도록 버티었다.')],
    [4, [weaken(0.45, 'pangtong')], S('방통전')(null, '방통이 무리를 이끌고 성을 치다 날아온 화살에 맞아 죽었다. 나이 서른여섯이었다.')],
    [6, [], S('방통전')(null, '유비는 몹시 아파하며 말만 나오면 눈물을 흘렸다.'), X('liubei', '물러서라! 오늘은 성보다 사람을 데리고 돌아간다.')],
  ],
});

// 안교. 장임을 사로잡았다.
export const yanqiao = fight('안교의 장임', 'warlord', `
  ff...rr.....f
  f....rr......
  .....rr...f..
  .....rr......
  .............
  .....rr......
  .....rr...f..
  f....rr......
  ff...rr.....f`, {
  name: '유장', me: [['liubei', 1, 4]],
  foe: [['zhangren', 8, 4, 5], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 4, 3], ['infantry', 4, 5], ['cavalry', 9, 2], ['cavalry', 9, 6], ['archer', 9, 3], ['archer', 9, 5]],
  size: [5, 6], spots: [[2, 4], [2, 3], [2, 5], [1, 3], [1, 5]], choose: 'huangzhong weiyan fazheng zhuoying liyan mengda wuyi',
  win: 'zhangren', bonus: 10,
  turns: [
    [1, [], S('주 익부기구잡기')(null, '장임은 군사를 이끌고 안교로 나와 싸웠다. 여러 대를 가난하게 산 집안에서 났으나 담력과 지조가 있었다.')],
    [5, [weaken(0.88, 'zhangren')], S('주 익부기구잡기')('zhangren', '늙은 신하는 끝내 두 임금을 섬기지 않는다.')],
    [7, [], S('주 익부기구잡기')(null, '유비는 그 충성과 용맹을 듣고 항복시키려 했으나 듣지 않으니 죽였다. 유비가 탄식하며 아까워했다.')],
  ],
});

// 강주. 장비가 엄안을 사로잡았다.
export const jiangzhou = fight('강주의 엄안', 'warlord', `
  mmmf..rrrrrr
  mmf....rrrrr
  mf......rrrr
  ....cccc....
  ....c..c....
  .......c....
  .......c....
  ....c..c....
  ....cccc....
  mf......rrrr
  mmf....rrrrr`, {
  name: '유장', me: [['zhangfei', 1, 5]],
  foe: [['yanyan', 6, 5, 5, 'hold'], ['spear', 4, 5], ['spear', 4, 6], ['infantry', 3, 3], ['infantry', 3, 8], ['archer', 5, 4, 0, 'hold'], ['archer', 5, 7, 0, 'hold'], ['cavalry', 9, 4], ['cavalry', 9, 7]],
  size: [4, 5], spots: [[2, 5], [2, 6], [1, 6], [1, 4]], choose: 'liufeng zhugeliang chendao mifang leitong',
  win: 'yanyan', bonus: 10,
  turns: [
    [1, [], S('장비전')(null, '유비가 유장을 치자 장비는 제갈량 들과 물을 거슬러 올라가 나뉘어 고을을 평정했다. 강주에 이르러 유장의 장수 파군태수 엄안을 쳤다.')],
    [5, [come('yanyan', 'archer-1', 'archer-2')], S('장비전')('yanyan', '우리 고을에는 머리 잘리는 장군만 있을 뿐 항복하는 장군은 없다!')],
  ],
});

// 강양. 조운은 바깥 물길로 돌아갔다.
export const jiangyang = sail('조운의 바깥 물길', 'warlord', `
  mmmmssssssmm
  mmmssssssssm
  mmssssssssss
  mssssssssss.
  sssssssssss.
  sssssssssss.
  mssssssssss.
  mmssssssssss
  mmmssssssssm
  mmmmssssssmm`, {
  name: '유장', me: [['zhaoyun', 1, 4]],
  foe: [['jiangyangCaptain', 9, 4, 4, 'hold'], ['nuseon', 7, 3], ['nuseon', 7, 6], ['kwaeseon', 5, 2], ['kwaeseon', 5, 7], ['kwaeseon', 6, 4], ['nuseon', 9, 6, 0, 'hold']],
  size: [3, 4], spots: [[1, 5], [2, 4], [2, 5], [2, 3]], choose: 'liufeng chendao mifang liaohua',
  win: 'jiangyangCaptain', bonus: 10,
  turns: [
    [1, [], S('조운전')(null, '강주에 이르러 조운을 나누어 보내니, 바깥 물길로 강양에 올라가 제갈량과 성도에서 만나게 했다.')],
    [4, [come('jiangyangCaptain', 'nuseon-3')], X('zhaoyun', '고을을 빼앗는 것이지 백성을 빼앗는 것이 아니다. 뭍에 오르거든 밭을 밟지 마라.')],
  ],
});

// 덕양의 맥아래. 장비가 장예를 물리쳤다.
export const deyang = fight('덕양 길의 장예', 'warlord', `
  mmmf......fmm
  mmf........fm
  mf....f.....f
  f............
  .............
  ......f......
  .............
  f............
  mf....f.....f
  mmf........fm
  mmmf......fmm`, {
  name: '유장', me: [['zhangfei', 1, 5], ['yanyan', 2, 5]],
  foe: [['zhangyi', 10, 5, 4, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 9, 5], ['archer', 11, 4]],
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 4], [2, 6]], choose: 'zhugeliang liufeng chendao leitong mifang',
  win: 'zhangyi', bonus: 9,
  turns: [
    [1, [], S('장예전')(null, '장비가 형주에서 점강을 지나 들어오니, 유장이 장예에게 군사를 주어 덕양의 맥 아래에서 막게 했다. 장예는 져서 성도로 돌아갔다.')],
    [4, [come('zhangyi')], X('yanyan', '저 사람은 싸움보다 살림에 밝은 이요. 몰아내되 다치게는 마시오.')],
  ],
});

// 낙성 함락
export const luochengFall = fight('한 해 만의 낙성', 'warlord', `
  ff.......ccccc
  f........c...c
  .........c...c
  ....f....cc.cc
  ..............
  ..............
  ....f....cc.cc
  .........c...c
  f........c...c
  ff.......ccccc`, {
  name: '유장', me: [['liubei', 1, 4], ['huangzhong', 2, 4]],
  foe: [['liuxun', 12, 4, 4, 'hold'], ['liugui', 9, 4, 3], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 7, 4], ['infantry', 7, 5], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['spear', 11, 4, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [1, 5], [2, 3], [2, 6], [1, 3]], choose: 'weiyan fazheng zhuoying liyan mengda wuyi leitong',
  win: 'liugui liuxun',
  turns: [
    [1, [], J(null, '건안 19년 여름, 낙성을 깨뜨리고 나아가 성도를 에워쌌다.'), X('huangzhong', '사원 선생의 화살 자국이 아직 저 벽에 있습니다. 제가 먼저 오르겠습니다.')],
    [4, [come('archer-1', 'archer-2')], S('황충전')(null, '황충은 늘 먼저 올라 진을 무너뜨리니 그 용맹이 삼군에서 으뜸이었다.')],
  ],
});

// 성도. 마초가 와서 성 밑에 섰다.
export const chengduSiege = fight('성도에 온 마초', 'warlord', `
  f....ccccc....f
  .....c...c.....
  .....c...c.....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  f......f......f
  ff...........ff`, {
  name: '유장', me: [['liubei', 7, 8], ['machao', 3, 8]],
  foe: [['zhangyi', 7, 4, 4], ['liuzhang', 7, 1, 2, 'guard'], ['spear', 6, 3, 0, 'hold'], ['spear', 8, 3, 0, 'hold'], ['infantry', 5, 5], ['infantry', 9, 5], ['cavalry', 3, 4], ['cavalry', 11, 4], ['archer', 6, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold']],
  size: [7, 8], spots: [[6, 8], [8, 8], [6, 7], [8, 7], [7, 7], [9, 8]], choose: 'zhangfei zhaoyun zhugeliang huangzhong weiyan fazheng madai yanyan liyan',
  win: 'zhangyi',
  turns: [
    [1, [], S('마초전')(null, '유비가 성도를 에워쌌다는 말을 듣고 마초가 몰래 항복하는 글을 보냈다. 유비가 사람을 보내 맞으니 군사를 이끌고 성 아래에 이르렀다. 성안이 두려워 떨었다.')],
    [4, [startle('warlord')], S('유이목전')(null, '성안에는 날랜 군사가 아직 3만이 있고 곡식과 비단이 한 해를 버틸 만했다. 관리와 백성이 모두 죽기로 싸우려 했다.')],
    [6, [], S('유이목전')('liuzhang', '우리 부자가 스무 해 넘게 이 고을에 있으면서 백성에게 은덕을 베푼 것이 없소. 백성이 세 해를 싸워 들판에 살과 기름을 뿌린 것은 나 때문이니, 어찌 마음이 편하겠소.')],
  ],
});

// 익양. 관우와 감녕이 여울을 사이에 두고 밤을 새웠다.
export const guanyuShallows = fight('관우의 여울', 'wu', `
  ff....rrr...ff
  f.....rrr....f
  ......rrr.....
  ..............
  .......r......
  .......r......
  ..............
  ......rrr.....
  f.....rrr....f
  ff....rrr...ff`, {
  theme: 'night', me: [['guanyu', 2, 4]],
  foe: [['ganning', 9, 4, 4, 'hold'], ['lusu', 12, 5, 3, 'hold'], ['spear', 9, 3], ['spear', 9, 6], ['infantry', 10, 4], ['archer', 10, 3], ['archer', 10, 6], ['cavalry', 11, 1], ['cavalry', 11, 8]],
  size: [5, 6], spots: [[2, 5], [3, 4], [1, 4], [1, 5], [3, 5]], choose: 'guanping zhoucang liaohua mifang liufeng xiahoulan',
  win: 'ganning',
  turns: [
    [1, [], S('감녕전')(null, '관우는 날랜 군사 5천을 골라 상류 십여 리의 얕은 여울로 밤에 건너려 했다. 감녕은 3백 명이 있었는데 5백을 더 얻어 막겠다고 했다.')],
    [4, [come('ganning')], S('감녕전')('ganning', '내 기침 소리만 들어도 관우는 건너지 못할 것이오. 건너면 바로 내게 잡히리다.')],
    [7, [], S('감녕전')(null, '관우는 듣고 건너지 않고 나무를 엮어 영채를 만들었다. 지금도 이곳을 관우뢰라 부른다.')],
  ],
});
