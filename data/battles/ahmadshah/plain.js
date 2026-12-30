import { A, G, M, NORTH, P, PLAIN, X, come, fight, startle, weaken } from './kit.js';
// 1759~1761년. 마라타와 맞선 세 번의 싸움
export const taraori = fight('세 갈래로 도는 말', 'maratha', `
  f.............f
  ...............
  ....f.....f....
  ...............
  ...............
  ww..........www
  ...............
  ..f.........f..
  ...............
  ...............
  f.............f`, {
  me: [['ahmadshah', 7, 8], ['pasandAH', 5, 8]],
  foe: [['bhoiteAH', 7, 3, 2], ['turkAH', 11, 1, 1, 'guard'], ['cavalry', 10, 3], ['cavalry', 9, 1], ['cavalry', 3, 2], ['spear', 6, 1], ['musket', 4, 4], ['infantry', 8, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [6, 9], [7, 9], [8, 9]], choose: NORTH.replace(' najibAH', '').replace(' rahmatAH dundiAH', ''), // 로힐라 사람들은 이날 밤 강을 건넌 뒤에 만난다
  names: { cavalry: '마라타 기병' },
  win: 'bhoiteAH turkAH',
  turns: [
    [1, [], M(null, '1759년 12월 24일, 타라오리 들판. 마라타의 선봉 보이테가 먼저 달려들어 아프간의 앞줄을 밀어냈다.'), X('pasandAH', '저쪽이 이긴 줄 알고 뜁니다. 뛰는 말은 옆을 못 봅니다.'), G('사천을 데리고 돌아가게. 나는 여기서 진 척하고 있겠네.')],
    [3, [come('cavalry-1', 'cavalry-2', 'bhoiteAH', 'turkAH')], X('bhoiteAH', '밀린다! 저것들이 밀린다! …왜 옆에서도 먼지가 나지?')],
    [5, [startle('maratha'), weaken(0.8, 'bhoiteAH', 'turkAH')], M(null, '샤 파산드 칸의 기병이 세 방향에서 에워쌌다. 마라타 사백 명이 쓰러졌다. 그날 밤 아흐마드는 야무나강을 건너 나지브의 군대와 만났다.'), G('이긴 자리에 천막 치지 마라. 오늘 밤에 강을 건넌다.')],
  ],
});
export const barari = fight('갈대가 우는 나루', 'maratha', `
  ...............
  .f...........f.
  ...............
  ff...........ff
  ...............
  rrrwwwrrrwwwrrr
  ff...........ff
  ...............
  rrrwwwrrrwwwrrr
  ...............
  f.............f`, {
  me: [['ahmadshah', 7, 10], ['najibAH', 7, 7]],
  foe: [['dattajiAH', 7, 2, 2], ['jankojiAH', 10, 2, 1], ['cavalry', 4, 2], ['cavalry', 11, 4], ['cavalry', 3, 1], ['spear', 6, 4], ['spear', 1, 4], ['musket', 8, 1], ['infantry', 13, 4]],
  size: [5, 7], spots: [[6, 7], [8, 7], [5, 7], [9, 7], [6, 10], [8, 10], [6, 9], [8, 9]], choose: NORTH,
  win: 'dattajiAH jankojiAH',
  turns: [
    [1, [], M(null, '1760년 1월 9일, 델리 북쪽의 바라리 나루. 나지브의 로힐라 보병이 갈대가 우거진 섬으로 건너갔다. 다타지 신데의 군대가 강가를 지키고 있었다.'), X('najibAH', '전하, 이 갈대밭은 제가 압니다. 어릴 때부터는 아니고 어제부터요.'), G('어제부터면 충분하지. 뒤에서 대포를 밀어 주겠네.')],
    [3, [come('cavalry-1', 'cavalry-2', 'dattajiAH')], X('dattajiAH', '강가가 밀린다고? 내 말을 가져와라. 갈대가 얼마나 높든 내가 간다!')],
    [5, [startle('maratha'), weaken(0.8, 'dattajiAH', 'jankojiAH')], M(null, '되받아치러 앞장선 다타지는 총알에 맞아 말에서 떨어졌다. 조카 잔코지도 팔을 다쳤다.'), X('jankojiAH', '숙부! …숙부를 두고 어떻게 갑니까! 놓으시오, 이 팔은 아직 됩니다!')],
  ],
});
export const panipat = fight('가득 찬 잔', 'maratha', `
  ..c...c.c...c..
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  f.............f`, {
  build: 'timber',
  me: [['ahmadshah', 7, 10], ['shahwaliAH', 7, 7], ['najibAH', 11, 8]],
  foe: [['bhauAH', 7, 1, 2, 'guard'], ['vishwasAH', 9, 1, 1, 'guard'], ['ibrahimAH', 3, 4, 2], ['malharAH', 12, 2, 1, 'guard'], ['musket', 2, 4], ['musket', 4, 4], ['cannon', 5, 2], ['cavalry', 9, 3], ['cavalry', 6, 2], ['elephant', 7, 3]],
  size: [6, 8], spots: [[5, 8], [6, 8], [8, 8], [9, 8], [3, 8], [4, 8], [6, 9], [8, 9], [2, 8]], choose: PLAIN,
  names: { musket: '가르디 총병' },
  win: 'ibrahimAH bhauAH',
  turns: [
    [1, [], P(null, '1761년 1월 14일, 파니파트. 굶주린 마라타군이 진영을 나왔다. 바우의 쪽지에는 “잔이 가득 차 한 방울도 더 담을 수 없다”고 적혀 있었다. 왕은 자던 옷차림으로 말에 올라 물담배를 물고 대포 소리를 들었다.'), X('shahwaliAH', '전하, 갑옷은요?'), G('급히 나오느라. …저 포소리를 들으니 소식이 참이었군.')],
    [3, [come('ibrahimAH', 'musket-1', 'musket-2', 'bhauAH')], P(null, '이브라힘 칸의 총병이 오른쪽을, 바우의 기병이 가운데를 뚫었다. 재상은 말에서 내려 먼지 속에서 소리쳤다.'), X('shahwaliAH', '우리 나라는 멀다, 친구들아! 어디로 달아나느냐!')],
    [5, [come('cavalry-1', 'cavalry-2')], P(null, '정오가 지났다. 왕은 명령을 거부한 병사들을 죽여 달아나던 이들을 돌려세우고 예비대도 보냈다.'), G('지금이다. 오른쪽 날개를 받쳐라. 재상이 칠 때 양옆도 함께 덮쳐라!')],
    [7, [startle('maratha'), weaken(0.8, 'ibrahimAH', 'bhauAH')], P(null, '오후 두 시가 지나 페슈와의 아들 비슈와스 라오가 총에 맞아 쓰러졌다. 바우는 코끼리에서 내려 말에 올랐다.'), X('bhauAH', '집으로 갈 길은 저 앞뿐이다. 하르 하르 마하데브!')],
  ],
});
