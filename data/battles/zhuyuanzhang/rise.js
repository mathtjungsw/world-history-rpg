import { G, M, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 1352년 겨울에서 이듬해 봄. 가로가 호주를 에워쌌고, 다투던 다섯 원수도 다섯 달 동안은 함께 성을 지켰다.
export const haozhou = fight('호주의 다섯 달', 'yuan', `
  ff....f......
  f............
  cc.c.......f.
  ccc.......ff.
  cccc.........
  cccc.........
  ccc.......f..
  cc.c.........
  f...........f
  ff....f.....f`, {
  me: [['zhuyuanzhang', 4, 5], ['guozixing', 2, 4]],
  foe: [['jialu', 11, 5, 4, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['spear', 8, 5], ['archer', 10, 4], ['archer', 10, 6, 0, 'hold'], ['spear', 11, 7, 0, 'hold']],
  size: [4, 5], spots: [[4, 4], [3, 2], [3, 7], [2, 6]], choose: 'tanghe mashi pengda zhoudexing feiju',
  win: { hold: 9 },
  turns: [
    [1, [], M(null, '이해 겨울 원의 장수 가로가 호주를 에워쌌다. 태조는 곽자흥과 함께 힘껏 막았다.'), T('곽자흥')(null, '원의 군대가 오자 그제야 묵은 다툼을 풀고 다섯 달 동안 함께 성을 지켰다.'), G('guozixing')('성벽을 등지고 버텨라. 성 안에 서면 다친 군사도 조금씩 기운을 차린다.')],
    [4, [come('archer-2', 'spear-2')], X('jialu', '황하의 물길도 내가 돌려놓았다. 흙으로 쌓은 성 하나를 못 무너뜨리겠느냐!')],
    [7, [come('jialu'), weaken(0.86, 'jialu')], M(null, '봄이 되자 가로가 죽고 포위가 풀렸다.')],
  ],
});

// 1353년. 새로 모은 군사를 이끌고 횡간산의 큰 진영을 밤에 쳤다.
export const hengjian = fight('횡간산의 밤', 'yuan', `
  mmff.....ffmm
  mf.........fm
  f....ff.....f
  ............f
  .......c.c...
  .......c.c...
  ............f
  f....ff.....f
  mf.........fm
  mmff.....ffmm`, {
  theme: 'night',
  me: [['zhuyuanzhang', 2, 5]],
  foe: [['zhangzhiyuan', 10, 5, 4, 'hold'], ['miaodaheng', 9, 3, 3], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 8, 5], ['archer', 7, 2], ['archer', 7, 7], ['cavalry', 10, 3, 0, 'hold'], ['cavalry', 10, 7, 0, 'hold']],
  size: [4, 5], spots: [[2, 4], [1, 5], [3, 6], [1, 4]], choose: 'xuda tanghe mashi feiju zhoudexing fengguoyong fengsheng',
  win: 'zhangzhiyuan',
  turns: [
    [1, [startle('yuan')], M(null, '밤에 횡간산에서 원의 장수 장지원을 쳐서 군사 이만을 거두었다.'), G('zhuyuanzhang')('자다가 깬 군대는 수가 많아도 한 덩어리가 아니다. 어둠이 걷히기 전에 장지원의 막사까지 밀고 가자.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('miaodaheng', '등불을 켜라! 저쪽은 몇 사람 되지 않는다!')],
    [6, [weaken(0.88, 'zhangzhiyuan', 'miaodaheng')], X('zhuyuanzhang', '저들도 우리처럼 굶다가 창을 든 사람들이다. 창을 버리면 베지 마라.')],
  ],
});

// 1353년. 이선장을 만난 뒤 곧바로 저주를 얻었다. 화운이 홀로 적진을 뚫었다.
export const chuzhou = fight('저주로 가는 길', 'yuan', `
  mmmf....fmmmm
  mmf......ffmm
  mf.........cc
  f.........ccc
  ..........c.c
  ............c
  ..........c.c
  f.........ccc
  mf.........cc
  mmf......ffmm
  mmmf....fmmmm`, {
  me: [['zhuyuanzhang', 1, 5], ['huayun', 3, 5]],
  foe: [['chuKeeper', 11, 5, 4, 'hold'], ['infantry', 6, 4], ['infantry', 6, 6], ['spear', 7, 5], ['cavalry', 7, 3], ['cavalry', 7, 7], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['spear', 9, 5]],
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 5], [2, 4]], choose: 'xuda tanghe lishanchang mashi feiju fengguoyong zhoudexing fengsheng',
  win: 'chuKeeper',
  turns: [
    [1, [], T('화운')(null, '태조가 몇 기만 데리고 앞서 가다가 갑자기 적 수천을 만났다. 화운이 태조를 가리고, 칼을 뽑아 말을 달려 적진을 뚫었다.'), G('huayun')('제가 앞길을 뚫겠습니다. 뒤처지지 말고 한 덩어리로 따라오십시오.')],
    [3, [startle('yuan')], T('화운')(null, '적이 놀라 말했다. “저 검은 장군은 몹시 사나워 맞설 수 없다.”')],
    [6, [come('archer-1', 'archer-2'), weaken(0.88, 'chuKeeper')], M(null, '이선장을 만나 이야기하고 크게 기뻐했다. 함께 저주를 쳐서 얻었다.')],
  ],
});

// 1354년. 육합을 구하러 간 와량루. 이기려는 싸움이 아니라 사람들을 저주로 보내는 싸움이었다.
export const waliang = fight('와량루의 저녁', 'yuan', `
  ff....rr.....f
  f.....rr......
  ......rr......
  ..cc..........
  .ccc..........
  .ccc..........
  ..cc..........
  ......rr......
  f.....rr......
  ff....rr.....f`, {
  me: [['zhuyuanzhang', 4, 5], ['gengzaicheng', 3, 4]],
  foe: [['tuotuoVan', 12, 5, 5, 'hold'], ['cavalry', 9, 4], ['cavalry', 9, 5], ['spear', 8, 4], ['spear', 8, 5], ['horsearcher', 10, 3], ['horsearcher', 10, 6], ['infantry', 11, 4], ['archer', 12, 3, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold']],
  size: [5, 6], spots: [[4, 4], [3, 3], [3, 6], [2, 5]], choose: 'xuda tanghe huayun mashi lishanchang zhaodesheng feiju fengguoyong',
  win: { hold: 9 },
  turns: [
    [1, [], M('zhuyuanzhang', '육합이 깨지면 저주도 무사하지 못하다.'), M(null, '태조는 경재성과 함께 와량루에 진을 치고 육합을 구했다.'), G('gengzaicheng')('탈탈의 군대는 끝이 보이지 않습니다. 노인과 아이들이 저주로 떠날 때까지만 버티십시오.')],
    [4, [come('archer-1', 'cavalry-3')], X('tuotuoVan', '고우의 소금장수도 성에 갇혔다. 이런 보루 하나가 우리를 붙잡느냐!')],
    [7, [come('tuotuoVan')], M(null, '힘껏 싸우며 늙고 약한 사람들을 지켜 저주로 돌아왔다.')],
  ],
});

// 1354년. 뒤쫓아 온 원군을 저주의 시냇가 매복으로 끌어들였다.
export const chuAmbush = fight('시냇가의 매복', 'yuan', `
  mmffff.....fff
  mff..........f
  ff......f.....
  ....rr........
  ....rr........
  ..............
  ....rr........
  ....rr........
  ff......f.....
  mff..........f
  mmffff.....fff`, {
  me: [['zhuyuanzhang', 3, 1], ['gengzaicheng', 6, 5]],
  foe: [['tuotuoVan', 12, 5, 4], ['cavalry', 9, 4], ['cavalry', 9, 5], ['cavalry', 9, 6], ['horsearcher', 11, 3], ['horsearcher', 11, 7], ['spear', 10, 5], ['infantry', 13, 4, 0, 'hold'], ['infantry', 13, 6, 0, 'hold']],
  size: [5, 7], spots: [[3, 9], [2, 2], [2, 8], [4, 2], [4, 8]], choose: 'xuda huayun tanghe zhaodesheng mashi lishanchang feiju fengguoyong fengsheng',
  win: 'tuotuoVan', bonus: 10,
  turns: [
    [1, [], T('경재성')(null, '원의 군대가 뒤쫓아 오자 태조는 시냇가에 군사를 숨기고 경재성에게 적을 끌어들이게 했다. 크게 이겼다.'), G('gengzaicheng')('제가 미끼입니다. 적이 시내를 건너오면 숲 양쪽에서 덮치십시오.')],
    [3, [startle('yuan')], X('zhuyuanzhang', '지금이다. 북을 쳐라!')],
    [6, [come('infantry-1', 'infantry-2'), weaken(0.88, 'tuotuoVan')], X('tuotuoVan', '숲이 모두 붉다. 저 수건이 몇이냐?')],
  ],
});

// 1355년 봄. 원군 십만이 화주를 에워싸고 식량길을 끊었다. 태조가 나가 세 진영을 깨뜨렸다.
export const hezhou = fight('화주의 석 달', 'yuan', `
  mmmf......cc.f
  mm........cc..
  f.............
  cc............
  ccc.........cc
  ccc.........cc
  cc............
  f.............
  ff........cc..
  fff...f...cc.f`, {
  me: [['zhuyuanzhang', 3, 5]],
  foe: [['tujian', 12, 4, 4, 'hold'], ['banzhuma', 10, 1, 4, 'hold'], ['chenyexian', 10, 8, 4, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['spear', 11, 5], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 7, 0, 'hold']],
  size: [6, 7], spots: [[3, 4], [2, 3], [2, 6], [3, 3], [3, 6], [2, 5]], choose: 'xuda huayun zhaodesheng tanghe mashi dengyu fengguoyong gengzaicheng lishanchang fengsheng',
  win: 'tujian banzhuma chenyexian',
  turns: [
    [1, [], M(null, '원군 십만이 화주를 쳤다. 석 달을 막아 지키니 먹을 것이 거의 떨어졌다. 독견 태자와 반주마, 진야선이 신당과 고망, 계롱산에 나누어 진을 치고 식량길을 끊었다.'), G('zhuyuanzhang')('성 안에서 굶으나 나가서 싸우나 마찬가지다. 세 진영을 하나씩 깨뜨리자. 한꺼번에 상대하면 안 된다.')],
    [4, [weaken(0.88, 'banzhuma')], X('chenyexian', '굶은 군대가 문을 열고 나왔다. 오래 못 버틸 것이다!')],
    [7, [come('chenyexian'), weaken(0.88, 'tujian', 'chenyexian')], M(null, '태조가 군사를 이끌고 깨뜨리자 원의 군대가 모두 강을 건너 달아났다.')],
  ],
});

// 1355년 5월. 소호의 수군이 큰비로 불어난 샛강을 타고 나와 원의 누선을 깨뜨렸다.
export const yuxikou = sail('비가 터 준 물길', 'yuan', `
  mmmsssssssmmmm
  mmssssssssssmm
  mssssssssssssm
  ssssssssssssss
  sssssfssssssss
  ssssssssssssss
  ssssssssfsssss
  mssssssssssssm
  mmssssssssssmm
  mmmmssssssmmmm`, {
  me: [['zhuyuanzhang', 1, 5], ['yutonghai', 3, 4]],
  foe: [['manzihaiya', 11, 5, 4, 'hold'], ['nuseon', 8, 3], ['nuseon', 8, 5], ['nuseon', 9, 7], ['kwaeseon', 7, 2], ['kwaeseon', 7, 7], ['nuseon', 10, 4], ['nuseon', 11, 3, 0, 'hold'], ['kwaeseon', 11, 7, 0, 'hold']],
  size: [5, 7], spots: [[2, 5], [2, 3], [1, 4], [2, 6], [3, 6]], choose: 'liaoyongan liaoyongzhong zhangdesheng changyuchun xuda lishanchang mashi tanghe',
  win: 'manzihaiya', bonus: 11,
  turns: [
    [1, [], M('zhuyuanzhang', '하늘이 나를 돕는구나!'), M(null, '갑자기 큰비가 내렸다. 물이 불어난 틈에 작은 물길로 배를 몰고 나와 욕계구에서 만자해아를 크게 깨뜨렸다.'), G('yutonghai')('저쪽 누선은 덩치가 커서 돌지를 못합니다. 빠른 배로 옆구리에 붙으십시오.')],
    [4, [come('nuseon-5', 'kwaeseon-3')], T('요영안')(null, '원의 군대는 누선을 몰아 나아가고 물러나기가 어려웠다. 요영안의 무리는 배를 나는 듯이 부렸다.')],
    [6, [weaken(0.86, 'manzihaiya')], X('manzihaiya', '저 물길은 말라 있었다. 어디로 나온 것이냐!')],
  ],
});
