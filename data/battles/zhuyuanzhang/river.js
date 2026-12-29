import { G, M, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 1355년 6월. 장강을 건너 우저의 바위 물가에 올랐다. 상우춘이 맨 먼저 뛰어내렸다.
export const niuzhu = fight('우저의 바위 물가', 'yuan', `
  rrr...f....fmm
  rrr..mm.....fm
  rr...mm......f
  rr............
  r.....m....cc.
  r.....m....cc.
  rr............
  rr...mm......f
  rrr..mm.....fm
  rrr...f....fmm`, {
  me: [['zhuyuanzhang', 2, 6], ['changyuchun', 4, 5]],
  foe: [['caishiKeeper', 11, 4, 5, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['archer', 7, 3], ['archer', 7, 6], ['infantry', 9, 4], ['infantry', 9, 5], ['cavalry', 10, 2], ['archer', 11, 6, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 3], [3, 6], [3, 4], [2, 3]], choose: 'liaoyongan xuda huayun yutonghai zhangdesheng mashi lishanchang tanghe dengyu zhaodesheng fengguoyong',
  win: 'caishiKeeper', bonus: 10,
  turns: [
    [1, [], T('상우춘')(null, '배와 물가 사이가 세 길이 넘어 아무도 오르지 못했다. 상우춘이 창을 휘두르며 뛰어들었고, 적이 그 창을 잡자 그 힘을 타고 뛰어올랐다.'), G('changyuchun')('제가 자리를 만들어 놓겠습니다. 바위 사이 좁은 길에서 몰리지 않게 셋씩 올라오십시오.')],
    [4, [come('archer-3', 'cavalry-2')], M(null, '채석의 군대도 무너지고, 강가의 보루가 모두 따라 항복했다.')],
    [6, [weaken(0.87, 'caishiKeeper')], X('caishiKeeper', '저 자는 사람이냐, 원숭이냐? 물러서지 마라!')],
  ],
});

// 1355년. 막 얻은 태평을 원군이 사방에서 에워쌌다. 진야선이 앞에서 치고 별동대가 뒤로 돌았다.
export const taiping = fight('태평성의 앞과 뒤', 'yuan', `
  fff......f..rr
  ff..........rr
  cc...........r
  ccc...........
  ccc...........
  ccc...........
  ccc...........
  cc...........r
  ff..........rr
  fff......f..rr`, {
  me: [['zhuyuanzhang', 4, 4], ['dengyu', 8, 8]],
  foe: [['chenyexian', 8, 4, 5], ['kangmaocai', 12, 5, 4, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 9, 2], ['cavalry', 9, 6], ['archer', 11, 3, 0, 'hold'], ['infantry', 11, 7, 0, 'hold']],
  size: [6, 8], spots: [[3, 3], [3, 5], [4, 5], [7, 9], [3, 6], [3, 2]], choose: 'xuda tanghe changyuchun huayun mashi lishanchang zhaodesheng taoan fengguoyong yutonghai',
  win: 'chenyexian', bonus: 9,
  turns: [
    [1, [], M(null, '이때 태평의 사방이 모두 원의 군대였다. 진야선과 수군을 거느린 강무재가 수만으로 성을 쳤다.'), M(null, '태조는 서달과 등유, 탕화를 보내 맞서게 하고, 다른 장수를 몰래 그 뒤로 돌렸다.'), G('dengyu')('제가 앞에서 붙들 테니 뒤로 돌아간 병사가 보이면 진야선을 노리십시오.')],
    [3, [startle('yuan')], X('chenyexian', '뒤에서 북소리가 난다. 누가 뒤를 비워 두었느냐!')],
    [6, [come('kangmaocai', 'archer-1', 'infantry-3'), weaken(0.88, 'chenyexian')], M(null, '앞뒤에서 쳐서 진야선을 사로잡고 그 무리의 항복을 받았다.')],
  ],
});

// 1356년 2월. 만자해아의 배가 다시 채석을 막았다. 상우춘이 그 가운데를 갈랐다.
export const caishiFleet = sail('둘로 갈린 배다리', 'yuan', `
  mmsssssssssmmm
  msssssssssssmm
  sssssssssssssm
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssssssssssssm
  msssssssssssmm
  mmsssssssssmmm`, {
  me: [['zhuyuanzhang', 1, 5], ['changyuchun', 3, 5]],
  foe: [['manzihaiya', 11, 4, 5, 'hold'], ['nuseon', 7, 2], ['nuseon', 7, 3], ['nuseon', 7, 4], ['nuseon', 7, 5], ['nuseon', 7, 6], ['kwaeseon', 9, 2], ['kwaeseon', 9, 7], ['nuseon', 11, 6, 0, 'hold'], ['kwaeseon', 11, 2, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [2, 6], [2, 3], [1, 3], [1, 7], [2, 7]], choose: 'yutonghai liaoyongan liaoyongzhong zhangdesheng xuda taoan lishanchang tanghe zhaodesheng dengyu',
  win: 'manzihaiya', bonus: 10,
  turns: [
    [1, [], T('상우춘')(null, '장수와 군사의 처자식은 모두 화주에 있었는데, 만자해아가 다시 수군으로 채석을 차지해 길이 끊겼다. 태조가 직접 가서 쳤다.'), G('zhuyuanzhang')('우리 식구들이 저 건너에 있다. 상우춘이 가운데를 가르면 양쪽으로 벌려서 쳐라.')],
    [3, [weaken(0.86, 'nuseon-3', 'nuseon-4')], T('상우춘')(null, '상우춘이 가벼운 배를 저어 만자해아의 배들을 부딪쳐 둘로 갈랐다. 왼쪽과 오른쪽에서 함께 쳐서 그 배를 모두 얻었다.')],
    [6, [come('nuseon-6', 'kwaeseon-3'), weaken(0.88, 'manzihaiya')], X('manzihaiya', '욕계구의 그 깃발이로구나. 또 저놈이냐!')],
  ],
});

// 1356년 3월. 집경으로 가는 길목의 방산에서 진조선의 진영을 깨뜨렸다.
export const fangshan = fight('방산의 큰 진영', 'yuan', `
  mmff....ffmmmm
  mf........ffmm
  f...........fm
  .......cc.cc..
  .......c...c..
  ..............
  .......c...c..
  .......cc.cc..
  f...........fm
  mf........ffmm
  mmff....ffmmmm`, {
  me: [['zhuyuanzhang', 2, 5]],
  foe: [['chenzhaoxian', 10, 5, 5, 'hold'], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 6, 5], ['infantry', 8, 4], ['infantry', 8, 6], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['cavalry', 11, 2], ['cavalry', 11, 8]],
  size: [6, 8], spots: [[2, 4], [2, 6], [3, 5], [1, 5], [3, 3], [3, 7], [1, 4]], choose: 'changyuchun fengguoyong xuda zhaodesheng taoan tanghe huayun dengyu lishanchang gengzaicheng yutonghai',
  win: 'chenzhaoxian',
  turns: [
    [1, [], M(null, '진야선의 조카 진조선이 남은 무리를 거두어 방산에 진을 쳤다. 만자해아와 서로 의지하며 태평을 엿보았다.'), G('zhuyuanzhang')('강 쪽 팔은 이미 끊었다. 이제 남은 팔이다. 네 귀퉁이의 문으로 들어가자.')],
    [4, [come('archer-1', 'archer-2')], X('chenzhaoxian', '숙부는 저 자를 믿었다가 돌아오지 못했다. 나는 창으로 묻겠다!')],
    [7, [weaken(0.87, 'chenzhaoxian')], M(null, '나아가 집경을 치면서 진조선을 사로잡고, 그 무리 삼만 육천의 항복을 받았다.')],
  ],
});

// 1356년 3월. 장산에서 복수의 군대를 다시 깨뜨리고 집경에 들어갔다.
export const jiqing = fight('장산 아래 집경', 'yuan', `
  mmmmf....ccccc
  mmmf.....c.c.c
  mmf......ccccc
  f........c...c
  ..........c.cc
  ..........c.cc
  f........c...c
  rr.......ccccc
  rrr......c.c.c
  rrrr.....ccccc`, {
  me: [['zhuyuanzhang', 1, 4]],
  foe: [['fushou', 11, 4, 5, 'hold'], ['spear', 8, 4], ['spear', 8, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['cavalry', 6, 4], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['spear', 10, 4, 0, 'hold'], ['cavalry', 6, 6]],
  size: [7, 8], spots: [[2, 4], [2, 5], [3, 4], [3, 6], [3, 3], [1, 5], [4, 5]], choose: 'fengguoyong changyuchun xuda taoan zhaodesheng lishanchang tanghe dengyu huayun gengzaicheng yutonghai liaoyongan',
  win: 'fushou', bonus: 11,
  turns: [
    [1, [], M(null, '장산에서 원의 군대와 다시 마주쳤다. 어사대부 복수가 힘껏 싸웠다.'), T('풍승')(null, '전에 풍국용이 말했다. “금릉은 용이 서리고 범이 웅크린 제왕의 도읍입니다. 먼저 빼앗아 뿌리로 삼으십시오.”'), G('zhuyuanzhang')('성문 앞에 멈추면 위에서 화살이 쏟아진다. 문이 열린 두 줄로 한꺼번에 밀어라.')],
    [4, [come('spear-3')], X('fushou', '나는 이 나라의 대신이다. 성이 남으면 살고, 성이 깨지면 함께 죽는다.')],
    [7, [weaken(0.88, 'fushou')], M(null, '복수는 싸우다 죽었다. 태조는 그 충성을 기려 예를 갖추어 장사 지냈다.')],
  ],
});

// 1357년 4월. 상우춘도 화살을 맞고 물러난 영국성에 태조가 직접 갔다.
export const ningguo = fight('영국성의 주양조', 'yuan', `
  fff....f..mmmm
  ff.........cmm
  f.......ccccc.
  ........c...cc
  ........c.c..c
  ..........c..c
  ........c.c..c
  ........c...cc
  f.......ccccc.
  ff.........cmm
  fff....f..mmmm`, {
  me: [['zhuyuanzhang', 1, 5]],
  foe: [['zhuliangzu', 7, 5, 5], ['yangzhongying', 11, 6, 3, 'hold'], ['biebuhua', 11, 4, 4, 'hold'], ['spear', 6, 3], ['spear', 6, 7], ['infantry', 7, 4], ['infantry', 7, 6], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['cavalry', 5, 5]],
  size: [6, 8], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [3, 3], [3, 7], [0, 5]], choose: 'xuda changyuchun zhaodesheng taoan dengyu hudahai fengguoyong fengsheng zhangdesheng lishanchang gengzaicheng',
  win: 'zhuliangzu biebuhua', us: '응천',
  turns: [
    [1, [], T('주양조')(null, '서달의 군대가 에워싸자 주양조가 뚫고 나와 싸웠다. 상우춘이 다치고 돌아가니 장수들이 감히 나아가지 못했다. 태조가 직접 가서 싸움을 살폈다.'), G('zhuyuanzhang')('저 사람은 한 번 항복했다가 돌아선 장수다. 성 밖에 있을 때 먼저 잡자.')],
    [4, [come('archer-1', 'archer-2')], X('zhuliangzu', '응천의 주인이 제 발로 왔다! 저 목 하나면 끝난다!')],
    [7, [weaken(0.88, 'zhuliangzu', 'biebuhua')], M(null, '여름 사월에 직접 영국을 쳐서 얻으니 별불화가 항복했다.')],
  ],
});

// 1358년 12월. 무주를 구하러 온 수레 부대를 매화문 밖에서 깨뜨렸다.
export const meihuamen = fight('매화문의 수레 부대', 'yuan', `
  mmmf....ccccc
  mmf.....c...c
  mf......cc.cc
  f............
  .............
  ....mm.......
  ....mmm......
  .....mm......
  f............
  mf.........fm
  mmf.......fmm
  mmmf....ffmmm`, {
  me: [['zhuyuanzhang', 1, 4], ['hudeji', 4, 8]],
  foe: [['jimizhang', 9, 8, 5], ['simohousun', 10, 1, 4, 'hold'], ['chariot', 8, 7], ['chariot', 8, 9], ['chariot', 10, 7], ['spear', 7, 8], ['infantry', 8, 4], ['infantry', 10, 4], ['archer', 8, 2, 0, 'hold'], ['archer', 12, 2, 0, 'hold']],
  names: { chariot: '원의 수레 부대' },
  size: [6, 8], spots: [[2, 4], [2, 3], [3, 8], [3, 9], [1, 5], [3, 4], [2, 8]], choose: 'hudahai changyuchun gengzaicheng fengguoyong taoan zhaodesheng guoying lishanchang liaoyongzhong miaodaheng',
  win: 'jimizhang simohousun', us: '응천',
  turns: [
    [1, [], M('zhuyuanzhang', '길이 좁다. 수레로 싸우면 스스로 지려는 것이다.'), M(null, '석말의손이 장수를 보내 수레 부대를 이끌고 송계로 구하러 왔다. 태조는 호덕제에게 매화문에서 맞서 싸우게 했다.'), G('hudeji')('산기슭으로 끌어들이면 수레가 줄을 짓지 못합니다. 산을 끼고 싸우십시오.')],
    [4, [startle('yuan')], T('호대해')(null, '호덕제는 적을 꾀어내는 군사가 되어 매화문 밖에서 크게 이기고 장수 계미장을 사로잡았다. 이로써 이름이 알려졌다.')],
    [7, [weaken(0.87, 'simohousun', 'jimizhang')], X('simohousun', '형님의 수레가 하룻밤에 땔감이 되었구나.')],
  ],
});
