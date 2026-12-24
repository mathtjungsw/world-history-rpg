import { G, M, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 1360년 윤5월. 거짓 편지를 믿고 온 진우량을 용만에서 맞았다. 태조는 노룡산 위에서 깃발로 지휘했다.
export const longwan = fight('비 그친 용만', 'chenhan', `
  mmm.....f.srrr
  mmmm......srrr
  mmm........rrr
  .m..........rr
  ............rr
  ff..........rr
  ff.........rrr
  ............rr
  f..........rrr
  ff....ff..rrrr
  fff...ff.rrrrr`, {
  me: [['zhuyuanzhang', 3, 3], ['kangmaocai', 7, 4]],
  foe: [['chenyouliang', 11, 5, 5, 'hold'], ['zhangzhixiong', 9, 3, 4], ['zhangdingbian', 10, 7, 4], ['infantry', 8, 5], ['infantry', 8, 6], ['spear', 9, 5], ['spear', 9, 7], ['archer', 10, 4], ['archer', 10, 6], ['infantry', 11, 3, 0, 'hold']],
  size: [7, 8], spots: [[2, 5], [4, 5], [4, 7], [3, 8], [5, 3], [5, 6], [4, 1]], choose: 'changyuchun xuda liuji fengsheng zhangdesheng taoan zhaodesheng liaoyongzhong yutonghai lishanchang guoying',
  win: 'zhangzhixiong zhangdingbian', bonus: 10,
  turns: [
    [1, [], M('zhuyuanzhang', '곧 비가 온다. 어서 밥을 먹고, 비를 타고 쳐라.'), T('강무재')(null, '진우량이 다리에 와서 “강 영감, 강 영감” 하고 거듭 불렀지만 대답이 없었다. 나무다리라던 다리는 돌다리였다.'), G('kangmaocai')('옛 친구에게 거짓말을 했으니 이제 끝까지 해야지요. 물가에 막 내린 군대는 줄이 없습니다. 지금 치십시오.')],
    [3, [startle('chenhan')], M(null, '과연 큰비가 내렸다. 군사들이 다투어 힘을 냈고, 비가 그치자 물과 뭍에서 함께 쳤다.')],
    [6, [come('infantry-3'), weaken(0.86, 'zhangzhixiong', 'zhangdingbian')], T('진우량')(null, '썰물에 배가 뻘에 얹혀 죽은 사람을 셀 수 없었다. 싸움배 수백 척을 잃고 가벼운 배로 달아났다.')],
  ],
});

// 1361년 8월. 안경에서 멈추지 않고 진우량의 도읍 강주로 거슬러 올라갔다.
export const jiangzhou = sail('강주로 거슬러', 'chenhan', `
  mmmmssssssmmmm
  mmsssssssssccm
  mssssssssssccc
  ssssssssssssss
  ssssssssssssss
  sssssmssssssss
  ssssmmssssssss
  ssssssssssssss
  mssssssssssssm
  mmssssssssssmm
  mmmmssssssmmmm`, {
  me: [['zhuyuanzhang', 1, 5], ['liaoyongzhong', 3, 4]],
  foe: [['chenyouliang', 11, 5, 5, 'hold'], ['nuseon', 8, 3], ['nuseon', 8, 5], ['nuseon', 8, 7], ['kwaeseon', 7, 2], ['kwaeseon', 7, 8], ['nuseon', 9, 4], ['nuseon', 10, 3, 0, 'hold'], ['nuseon', 11, 7, 0, 'hold'], ['kwaeseon', 10, 8]],
  size: [7, 8], spots: [[2, 4], [2, 3], [2, 7], [1, 4], [1, 7], [2, 8]], choose: 'yutonghai changyuchun liuji xuda dingpulang fuyoude kangmaocai taoan zhaodesheng guoying',
  win: 'chenyouliang', bonus: 11, us: '응천',
  turns: [
    [1, [], T('유기')(null, '안경을 쳤으나 아침부터 저녁까지 떨어지지 않았다. 유기가 곧바로 강주로 가서 진우량의 소굴을 치자고 청했고, 모든 군대가 서쪽으로 올라갔다.'), G('liaoyongzhong')('강주성은 물가에 바짝 붙어 있습니다. 배 꼬리에 다리를 얹어 거꾸로 저어 가면 성벽에 닿습니다.')],
    [4, [come('nuseon-5', 'nuseon-6')], T('조덕승')(null, '강주에서 오 리 떨어진 곳에 이르러서야 진우량이 알고 허둥지둥 달아났다.')],
    [7, [weaken(0.86, 'chenyouliang')], T('요영충')(null, '배 꼬리에 만든 다리를 하늘다리라고 불렀다. 바람을 타고 거꾸로 저어 다리를 성에 붙이고 마침내 성을 얻었다.')],
  ],
});

// 1363년 3월. 유기가 말렸지만 안풍으로 갔다. 좌우의 군대가 모두 밀린 싸움을 상우춘이 옆에서 뒤집었다.
export const anfeng = fight('안풍을 구하러', 'zhangwu', `
  ff.....f.....f
  f............f
  ........ccc...
  .......cc.cc..
  .......c...c..
  ...........c..
  .......c...c..
  .......cc.cc..
  ........ccc...
  f............f
  ff.....f.....f`, {
  me: [['zhuyuanzhang', 1, 5]],
  foe: [['luzhen', 9, 5, 5, 'hold'], ['zuojunbi', 7, 9, 4], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 5, 3], ['infantry', 5, 7], ['cavalry', 7, 1], ['cavalry', 6, 9], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 7, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 6], [2, 5], [1, 3], [1, 7], [3, 2], [3, 8]], choose: 'changyuchun xuda fuyoude liuji taoan yutonghai guoying liaoyongzhong dingpulang hancheng fengsheng',
  win: 'luzhen zuojunbi', us: '응천',
  turns: [
    [1, [], M(null, '장사성의 장수 여진이 안풍을 깨뜨리고 유복통을 죽였다. 태조가 직접 안풍을 구하러 갔다.'), G('zhuyuanzhang')('여진은 성을 나와 진을 두껍게 쌓았다. 먼저 바깥의 좌군필을 떼어 내자.')],
    [4, [come('archer-1', 'archer-2')], T('상우춘')(null, '왼쪽과 오른쪽의 군대가 모두 밀렸다. 상우춘이 그 진을 옆에서 쳐서 세 번 싸워 세 번 깨뜨렸다.')],
    [7, [weaken(0.87, 'luzhen', 'zuojunbi')], M(null, '여진이 져서 달아났다. 한림아를 저주로 데려와 살게 하고 응천으로 돌아왔다.')],
  ],
});

// 1363년 7월 무자일. 파양호 강랑산. 태조의 배가 모래에 얹힌 때에 장정변이 곧바로 달려들었다.
export const kanglang = sail('모래에 얹힌 배', 'chenhan', `
  mmssssssssssmm
  mssssssssssssm
  ssssssssssssss
  sss.ssssssssss
  ss..ssssssssss
  sssssssssmssss
  ss.ssssssmmsss
  ssssssssssssss
  ssssssssssssss
  mssssssssssssm
  mmssssssssssmm`, {
  me: [['zhuyuanzhang', 2, 5], ['hancheng', 4, 5], ['yutonghai', 5, 8]],
  foe: [['zhangdingbian', 8, 4, 6], ['nuseon', 7, 3], ['nuseon', 7, 5], ['nuseon', 8, 7], ['nuseon', 10, 3], ['kwaeseon', 6, 2], ['kwaeseon', 6, 7], ['nuseon', 11, 4, 0, 'hold'], ['nuseon', 11, 6, 0, 'hold'], ['nuseon', 12, 5, 0, 'hold']],
  size: [7, 8], spots: [[3, 5], [4, 6], [4, 3], [3, 7], [5, 1]], choose: 'changyuchun xuda liuji liaoyongzhong dingpulang fuyoude guoying taoan kangmaocai zhangzhixiong',
  win: 'zhangdingbian', bonus: 10, us: '응천', names: { nuseon: '붉은 누선' },
  turns: [
    [1, [], M(null, '진우량의 군대는 육십만이라고 했다. 큰 배를 이어 진을 치니 누각의 높이가 열 길이 넘고 수십 리에 뻗쳐 산처럼 보였다. 태조는 군대를 열한 대로 나누어 막았다.'), M(null, '장정변이 곧바로 태조의 배로 달려들었다. 배가 모래에 얹혀 물러날 수 없었다. 몹시 위태로웠다.'), G('hancheng')('주공의 배가 움직이지 못합니다. 저희가 앞을 막는 동안 장정변만 노리십시오!')],
    [3, [weaken(0.86, 'zhangdingbian')], T('상우춘')(null, '상우춘이 장정변을 쏘아 맞혀 태조의 배가 벗어났다. 이번에는 상우춘의 배가 얹혔는데, 떠내려온 부서진 배에 부딪혀 벗어났다.')],
    [6, [come('nuseon-5', 'nuseon-6')], T('유통해')(null, '유통해가 나는 듯이 배를 몰아 구하러 오니 물결이 일어 태조의 배가 떠올랐다.'), X('yutonghai', '물이 밀려옵니다. 지금 노를 저으십시오!')],
  ],
});

// 1363년 7월 기축일. 저녁 무렵 동북풍이 불자 갈대와 화약을 실은 배 일곱 척을 보냈다.
export const northeast = sail('동북풍', 'chenhan', `
  mmssssssssssmm
  mssssssssssssm
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  mssssssssssssm
  mmssssssssssmm`, {
  theme: 'night',
  me: [['zhuyuanzhang', 11, 2], ['liaoyongzhong', 9, 3], ['dingpulang', 10, 5]],
  foe: [['chenyouren', 4, 5, 6, 'hold'], ['chenyougui', 3, 7, 4, 'hold'], ['nuseon', 6, 3], ['nuseon', 6, 4], ['nuseon', 6, 5], ['nuseon', 6, 6], ['nuseon', 6, 7], ['nuseon', 3, 4, 0, 'hold'], ['nuseon', 2, 6, 0, 'hold'], ['kwaeseon', 7, 8]],
  size: [7, 9], spots: [[10, 3], [10, 1], [12, 3], [11, 4], [9, 1], [12, 5]], choose: 'changyuchun yutonghai liuji fuyoude guoying taoan kangmaocai zhangzhixiong fengsheng',
  win: 'chenyouren chenyougui', us: '응천', names: { nuseon: '붉은 누선' },
  turns: [
    [1, [], M(null, '진우량이 큰 배를 모두 내보냈다. 우리 배는 작아서 올려다보고 쳐야 했으므로 장수들의 얼굴에 두려운 빛이 있었다.'), G('liaoyongzhong')('저 배들은 쇠사슬로 이어져 있습니다. 한 척에 불이 붙으면 줄줄이 탑니다. 조금만 버티면 바람이 바뀝니다.')],
    [4, [startle('chenhan'), weaken(0.84, 'nuseon-1', 'nuseon-2', 'nuseon-3', 'nuseon-4', 'nuseon-5', 'chenyouren')], M(null, '저물녘 큰 바람이 동북쪽에서 일었다. 죽음을 각오한 군사들이 화약과 갈대를 채운 배 일곱 척을 몰아 불을 놓았다. 불길이 하늘에 닿고 호수의 물이 온통 붉었다.')],
    [6, [], T('조덕승')(null, '정보랑은 열 군데 넘게 다치고 목숨을 잃고도 선 채로 병기를 쥐고 있었다. 적이 놀라 신이라고 여겼다.')],
    [8, [come('nuseon-6', 'nuseon-7'), weaken(0.88, 'chenyougui')], T('진우량')(null, '아우 진우인 들이 모두 불에 타 죽었다. 한쪽 눈이 멀었으나 용맹하고 꾀가 있던 사람이어서, 진우량의 기운이 꺾였다.')],
  ],
});

// 1363년 8월. 먹을 것이 떨어진 진우량이 호구를 뚫고 나오자 경강구에서 막았다.
export const jingjiang = sail('경강구의 화살', 'chenhan', `
  mmmssssssssmmm
  mmsssssssssssm
  mmssssssssssss
  msssssssssssss
  ssssssssssssss
  ssssssmsssssss
  sssssmmsssssss
  ssssssssssssss
  mssssssssssssm
  mmssssssssssmm
  mmmmssssssmmmm`, {
  me: [['zhuyuanzhang', 2, 4], ['changyuchun', 3, 7]],
  foe: [['chenyouliang', 11, 4, 6], ['zhangdingbian', 11, 6, 4], ['nuseon', 8, 3], ['nuseon', 8, 4], ['nuseon', 8, 6], ['nuseon', 9, 2], ['kwaeseon', 7, 2], ['kwaeseon', 7, 8], ['nuseon', 12, 3, 0, 'hold'], ['nuseon', 12, 7, 0, 'hold']],
  size: [7, 8], spots: [[3, 3], [1, 5], [2, 7], [3, 5], [2, 2], [4, 3]], choose: 'yutonghai liaoyongzhong liuji fuyoude guoying kangmaocai taoan fengsheng',
  win: 'chenyouliang', bonus: 11, us: '응천', names: { nuseon: '붉은 누선' },
  turns: [
    [1, [], T('상우춘')(null, '장수들은 배를 풀어 동쪽으로 내려가려 했다. 태조가 물목의 위쪽을 막으라고 하자 상우춘이 먼저 거슬러 올라갔고, 장수들이 뒤따랐다.'), G('changyuchun')('굶은 군대가 마지막 힘으로 나옵니다. 물목에서 줄을 지어 막고 진우량의 배만 쫓으십시오.')],
    [4, [come('nuseon-5', 'nuseon-6')], T('진우량')(null, '한의 군대는 싸우면서 달아났다. 해가 저물어도 풀리지 않았다.')],
    [7, [startle('chenhan'), weaken(0.86, 'chenyouliang')], T('진우량')(null, '진우량이 무엇을 이르려고 배에서 머리를 내밀다가 갑자기 날아온 화살에 맞아 죽었다.')],
  ],
});

// 1364년 2월. 다시 무창에 간 태조가 구원군 장필선을 홍산에서 사로잡게 했다.
export const wuchang = fight('무창성 밖 홍산', 'chenhan', `
  ccccc....fmmmm
  c...cc....ffmm
  c.c..c......fm
  c....c........
  ccc.cc........
  cc.cc.........
  ..............
  f.........mm..
  ff.......mmm..
  fff.....fmm...`, {
  me: [['zhuyuanzhang', 7, 6], ['guoying', 7, 4]],
  foe: [['zhangbixian', 12, 5, 6], ['chentongqian', 4, 4, 4], ['cavalry', 10, 4], ['cavalry', 10, 5], ['cavalry', 11, 3], ['spear', 11, 6], ['infantry', 4, 2], ['spear', 2, 3], ['archer', 5, 2, 0, 'hold'], ['archer', 3, 5, 0, 'hold']],
  size: [7, 9], spots: [[8, 5], [8, 6], [6, 6], [7, 2], [8, 3], [6, 8], [7, 8]], choose: 'changyuchun fuyoude liuji liaoyongzhong taoan kangmaocai fengsheng yutonghai xuda',
  win: 'zhangbixian chentongqian', us: '응천',
  turns: [
    [1, [], M(null, '이월에 태조가 다시 직접 무창으로 갔다.'), T('상우춘')(null, '한의 승상 장필선이 악주에서 구하러 왔다. 상우춘은 군사가 다 모이기 전에 급히 쳤다.'), G('guoying')('성 안의 진동첨도 창을 들고 뛰쳐나올 겁니다. 밖의 구원군부터 끊되 등을 비우지 마십시오.')],
    [3, [startle('chenhan')], T('곽영')(null, '날랜 장수 진동첨이 긴 창을 들고 막사로 뛰어들었다. 태조가 곽영을 불러 찌르게 하고, 자기의 싸움옷을 벗어 입혀 주었다.')],
    [7, [come('archer-1', 'archer-2'), weaken(0.87, 'zhangbixian', 'chentongqian')], T('진우량')(null, '장필선은 군대에서 ‘물불 안 가리는 장가’라 불리던 장수였다. 그를 묶어 성 아래에 보이자 성 안이 크게 두려워했다.')],
  ],
});
