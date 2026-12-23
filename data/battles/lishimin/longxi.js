import { J, T, X, come, fight, startle } from './kit.js';

// 618년. 농서의 설거와 설인고

// 이세민이 학질로 누운 사이 유문정과 은개산이 싸우러 나갔다가 크게 졌다. 게임은 물러나는 길을 다룬다.
export const gaozhi = fight('고척성에서 물러나다', 'xueqin', `
  mmff........ffm
  mf...........ff
  f......f......f
  ....f......f...
  ........f......
  ...............
  ........f......
  ....f......f...
  f......f......f
  mf...........ff
  mmff........ffm`, {
  me: [['lishimin', 13, 5], ['liuwenjing', 12, 6], ['yinkaishan', 11, 4]],
  foe: [['xueju', 7, 1, 4, 'hold'], ['zongluohou', 9, 9, 3, 'hold'], ['cavalry', 8, 5, 0, 'guard'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['horsearcher', 5, 4], ['horsearcher', 5, 6], ['spear', 4, 5, 1, 'guard'], ['spear', 2, 4, 1, 'guard'], ['spear', 2, 6, 1, 'guard'], ['cavalry', 13, 8], ['cavalry', 6, 9, 0, 'hold']],
  size: [6, 7], spots: [[11, 5], [12, 4], [11, 6], [13, 4]], choose: 'liuhongji pangyu fangxuanling dougui duanzhixuan houjunji zhangsunwuji',
  win: { reach: [[0, 4], [0, 5], [0, 6], [1, 5], [1, 4], [1, 6], [0, 3], [0, 7]], to: '장안으로 가는 길' },
  turns: [
    [1, [], T('lishimin', '설거는 홀로 깊이 들어와 양식이 적고 군사가 지쳤다. 싸움을 걸어오거든 부디 응하지 마라. 내 병이 나으면 그대들을 위해 깨뜨려 주겠다.'), T(null, '은개산이 유문정에게 말했다. “왕은 공이 해내지 못할까 걱정하신 것입니다. 무력을 보여 겁을 줍시다.” 둘은 고척 서남쪽에 진을 치고 지키는 군사도 두지 않았다.')],
    [2, [], T(null, '설거가 군사를 숨겨 뒤를 쳤다. 여덟 총관이 모두 졌고 병사 열에 대여섯이 죽었다.'), X('yinkaishan', '제 탓입니다. 왕께서는 먼저 가십시오. 길은 저희가 엽니다!')],
    [6, [come('xueju', 'zongluohou', 'cavalry-5')], X('xueju', '병든 왕이 말 위에 있다! 놓치지 마라!')],
  ],
});

// 천수원. 예순 날을 참은 끝의 하루
export const qianshui = fight('천수원의 종나후', 'xueqin', `
  mmmff......ffmm
  mmf..........fm
  mf....f.......f
  f..........f...
  ....f..........
  ...............
  .......ff......
  ....f......f...
  f.....rr.......
  f....rr.......f
  ff..rr......fff`, {
  bonus: 13,
  me: [['lishimin', 2, 4], ['pangyu', 5, 7]],
  foe: [['zongluohou', 12, 6, 4, 'hold'], ['spear', 7, 5], ['spear', 8, 7], ['cavalry', 8, 4], ['cavalry', 9, 5], ['cavalry', 9, 8], ['horsearcher', 9, 6], ['horsearcher', 10, 3], ['cavalry', 11, 5, 0, 'hold'], ['spear', 11, 7, 0, 'hold'], ['horsearcher', 12, 4, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold'], ['cavalry', 13, 8, 0, 'hold']],
  size: [6, 7], spots: [[4, 6], [3, 5], [2, 5], [3, 3], [3, 6]], choose: 'liuhongji duanzhixuan qututong fangxuanling yinkaishan houjunji dougui duruhui',
  win: 'zongluohou',
  turns: [
    [1, [], T('lishimin', '우리 군대는 막 져서 기운이 꺾였고 적은 이겨서 교만하다. 문을 닫고 기다려야 한다. 감히 싸우자고 말하는 자는 벤다!'), J(null, '예순 날이 넘게 맞섰다. 적의 양식이 떨어지고 장수 둘이 항복해 왔다. “저들의 기운이 쇠했다. 이제 내가 잡겠다.”')],
    [3, [], T(null, '방옥이 천수원에 진을 치자 종나후가 온 힘을 모아 쳤다. 방옥이 거의 버티지 못할 때, 세민이 큰 군사를 이끌고 북쪽에서 뜻밖에 나타났다.'), X('pangyu', '왕께서 오셨다! 한 걸음만 더 버텨라!')],
    [5, [come('zongluohou', 'cavalry-4', 'spear-3', 'horsearcher-3')], X('zongluohou', '예순 날을 숨어 있더니 이제야 나왔구나! 말머리를 돌려라!')],
    [8, [startle('xueqin')], T(null, '세민이 날랜 기병 수십을 이끌고 먼저 적진에 뛰어들었다. 안팎에서 함께 치니 외치는 소리가 땅을 흔들었다.')],
  ],
});

// 절척성. 보병을 기다리지 않고 성 밑까지 내달렸다.
export const zhezhi = fight('절척성 아래', 'xueqin', `
  ff......cccccc
  f.......c....c
  .....f..c....c
  .....rr.cc...c
  .....rr.......
  ..............
  .....rr.cc...c
  .....rr.c....c
  .....f..c....c
  f.......c....c
  ff......cccccc`, {
  bonus: 11,
  me: [['lishimin', 2, 5], ['liuhongji', 2, 4]],
  foe: [['xuerengao', 11, 5, 4, 'hold'], ['hungan', 7, 5, 3, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['horsearcher', 8, 4, 0, 'hold'], ['spear', 8, 5, 0, 'hold'], ['horsearcher', 8, 6, 0, 'hold'], ['spear', 9, 4, 0, 'hold'], ['spear', 9, 6, 0, 'hold'], ['horsearcher', 10, 3, 0, 'guard'], ['cavalry', 10, 5, 0, 'hold'], ['spear', 12, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 6], [3, 5], [1, 5], [1, 4], [1, 6]], choose: 'pangyu duanzhixuan qututong fangxuanling yinkaishan houjunji dougui duruhui',
  win: 'xuerengao',
  turns: [
    [1, [], T(null, '두궤가 말고삐를 잡고 말렸다. “설인고가 아직 굳은 성에 있습니다. 가벼이 나아가지 마시고 군사를 멈추어 살피십시오.”'), T('lishimin', '오래 생각한 일이다. 대나무를 쪼개는 기세를 놓칠 수 없다. 외삼촌은 더 말씀하지 마십시오!')],
    [3, [come('hungan', 'cavalry-1', 'cavalry-2')], T(null, '세민이 경수를 끼고 내려다보자 설인고의 날랜 장수 혼간을 비롯한 여럿이 진 앞에 와서 항복했다. 게임에서는 한 번 겨룬다.')],
    [6, [come('xuerengao', 'cavalry-3', 'spear-4')], J('lishimin', '적은 모두 농서 사람이라 한번 지면 뒤도 돌아보지 않고 흩어져 돌아간다. 성은 저절로 비었다.')],
  ],
});
