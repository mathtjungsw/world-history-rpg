import { D, G, K, L, W, X, come, fight, sail, startle, weaken } from './kit.js';

// 1284년 12월부터 1285년 3월까지. 원의 두 번째 침입 앞부분. 대월이 국경에서 바다까지 밀려난 석 달이다.
// 이 싸움들에서 대월은 땅을 잃었다. 게임에서는 적의 앞장을 꺾고 군사를 살려 물러나면 이긴 것으로 친다.

// 1284년 12월. 국경의 첫 싸움
export const khaLy = fight('카리 고개의 첫 화살', `
  mmm...mm...mmm
  mm...mmm....mm
  m....mm..f...m
  ...f..........
  .........m....
  ..........f...
  ...f..m.......
  m....mm......m
  mm..mmm..f..mm
  mmmmmm...mmmmm`, {
  me: [['tranhungdao', 2, 4], ['luonguat', 3, 5]],
  foe: [['sunyouY', 11, 4, 4], ['cavalry', 8, 3], ['cavalry', 8, 5], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['infantry', 10, 3], ['infantry', 10, 6], ['horsearcher', 12, 5, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [2, 3], [2, 6], [1, 5], [3, 3]], choose: 'phamngulao dialo yetkieu thikien thienthanh lanRung',
  win: 'sunyouY', bonus: 10,
  turns: [
    [1, [], W(null, '1284년 12월. 원의 황자 토곤이 참파를 치러 간다며 길을 열라고 했다. 국경에 다가온 원군은 임금의 사촌 형 흥도왕이 군사를 이끌고 나와 있다는 말을 들었다.'), G('luonguat')('길을 빌려 달라는 군사가 저렇게 많을 리 없습니다. 앞장선 손우부터 떨어뜨리십시오. 고개가 좁아 한꺼번에 덤비지 못합니다.')],
    [3, [come('archer-1', 'archer-2')], W(null, '카리 고개에서 손우가 대월 군사와 맞붙었다. 붙잡은 군관의 입에서 흥도왕이 정말로 와 있다는 말이 나왔다.')],
    [5, [come('horsearcher-1'), weaken(0.86, 'sunyouY')], X('tranhungdao', '저들은 불처럼 왔다가 바람처럼 간다. 빠른 자와 빠르기를 겨루지 마라. 나무 뒤에서 기다려라.')],
    [8, [], W(null, '원군은 카리 고개를 넘었다.'), X('tranhungdao', '고개 하나를 내주고 저들의 걸음을 보았다. 다음 고개로 간다.')],
  ],
});

// 1284년 12월. 떤섬이 쓰러진 고개
export const dongBan = fight('동반 고개의 떤섬', `
  mmmm..mmmm..mm
  mmm....mm....m
  mm..f......f..
  m.............
  ....m....m....
  ....m....m....
  ..............
  m..f.....f....
  mm....mm.....m
  mmm..mmmm..mmm`, {
  me: [['tranhungdao', 2, 5], ['tansam', 5, 4]],
  foe: [['libangxianY', 11, 4, 5], ['cavalry', 8, 3], ['cavalry', 8, 6], ['horsearcher', 10, 3], ['horsearcher', 10, 6], ['infantry', 7, 2, 0, 'hold'], ['infantry', 7, 7, 0, 'hold'], ['archer', 12, 4, 0, 'hold'], ['archer', 12, 5, 0, 'hold']],
  size: [5, 7], spots: [[2, 4], [3, 4], [3, 5], [2, 3], [3, 6], [1, 5]], choose: 'phamngulao luonguat dialo yetkieu thikien thienthanh lanRung',
  win: 'libangxianY', bonus: 11,
  turns: [
    [1, [], W(null, '원군은 카리를 지나 동반 고개에 이르렀다. 다시 흥도왕의 군사가 막아섰다. 앞장선 장수는 떤섬이었다.'), G('tansam')('바위가 둘 서 있는 데가 이 고개의 목입니다. 제가 그 사이를 막지요. 왕께서는 이방헌을 노리십시오.')],
    [3, [come('infantry-1', 'infantry-2')], X('tansam', '저희 어머니가 저 아래 마을에 삽니다. 오늘 하루만 더 늦게 도착하게 해 주십시오.')],
    [6, [come('archer-1', 'archer-2'), weaken(0.86, 'libangxianY')], W(null, '떤섬은 이 싸움에서 다쳐 숨을 거두었다. 군사들은 노이방으로 물러났다.')],
    [9, [startle('yuan')], X('tranhungdao', '떤섬의 이름을 적어 두어라. 이기는 날에 맨 먼저 부를 이름이다.')],
  ],
});

// 1284년 12월 27일. 여섯 갈래의 공격
export const noiBang = fight('노이방 관문, 여섯 갈래', `
  mmmm......f...
  mm........f...
  ....ccc.......
  ...cccc..f....
  ...cccc.......
  ...cccc.......
  ...cccc..f....
  ....ccc.......
  mm........f...
  mmmm......f...`, {
  me: [['tranhungdao', 4, 5], ['doanthai', 6, 4]],
  foe: [['boroqadarY', 12, 5, 4], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 9, 4], ['infantry', 9, 5], ['archer', 11, 3], ['archer', 11, 7], ['spear', 12, 2, 0, 'hold'], ['spear', 12, 8, 0, 'hold'], ['horsearcher', 13, 4, 0, 'hold'], ['horsearcher', 13, 6, 0, 'hold']],
  size: [6, 8], spots: [[5, 4], [6, 5], [5, 6], [5, 3], [4, 4], [6, 6]], choose: 'phamngulao nghienT luonguat dialo datuong yetkieu thikien thienthanh lanRung',
  win: { hold: 8 },
  turns: [
    [1, [], L(null, '12월 27일. 흥도왕 쩐꾸옥뚜언이 노이방 관문을 지켰다.'), W(null, '토곤은 사람을 보내 군사를 거두고 길을 열라고 했다. 흥도왕은 듣지 않았다. 원군은 여섯 갈래로 나뉘어 쳐들어왔다.'), G('doanthai')('문이 여섯이면 여섯 군데를 다 막아야지요. 성벽 안에서 싸우면 여덟 턴은 버팁니다. 그사이 짐과 사람을 뒤로 빼겠습니다.')],
    [3, [come('spear-1', 'spear-2')], X('tranhungdao', '활은 성벽 위에서, 창은 문 뒤에서! 아무도 문밖으로 쫓아 나가지 마라.')],
    [5, [come('horsearcher-1', 'horsearcher-2')], W(null, '원군은 장수 도안타이를 사로잡았다. 흥도왕은 관문을 내주고 떠났다.')],
    [7, [weaken(0.88, 'boroqadarY')], K(null, '배를 지키던 군사들이 모두 흩어졌다. 흥도왕은 산길로 물러나려 했다.')],
  ],
});

// 1284년 12월. 옛끼에우가 기다리던 나루
export const baiTan = fight('옛끼에우의 배', `
  mmm...f....rrr
  mm.........rrr
  m....f......rr
  ............rr
  ..............
  ..............
  ....m.......rr
  m....f......rr
  mm.........rrr
  mmm..f....rrrr`, {
  me: [['tranhungdao', 2, 4], ['datuong', 3, 5], ['yetkieu', 12, 5]],
  foe: [['kuanchetY', 7, 5, 3], ['cavalry', 6, 3], ['cavalry', 0, 4], ['cavalry', 0, 5], ['horsearcher', 8, 6], ['horsearcher', 8, 2, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 10, 5], ['archer', 10, 2, 0, 'hold']],
  size: [5, 7], spots: [[3, 4], [2, 5], [2, 3], [3, 3]], choose: 'nghienT phamngulao dialo thikien thienthanh',
  win: { reach: [[13, 4], [13, 5]], to: '나루' },
  turns: [
    [1, [], D('datuong', '옛끼에우는 대왕을 뵙기 전에는 절대로 배를 옮기지 않을 겁니다.'), G('datuong')('나루는 동쪽 끝입니다. 뒤에서는 기병이 따라붙고 앞에서는 길을 끊으려 합니다. 다 이길 것 없이 대왕께서 나루에 닿기만 하면 됩니다.')],
    [3, [come('horsearcher-2', 'infantry-1')], X('yetkieu', '배가 다 떠났습니다! 그래도 이 배는 여기 있습니다. 대왕 오시는 데가 여기니까요!')],
    [5, [come('archer-1')], D('tranhungdao', '큰 새가 높이 나는 것은 여섯 개의 깃대가 있어서다. 깃대가 없으면 여느 새와 다를 바 없다.')],
    [7, [], D(null, '말을 마치고 배를 띄웠다. 원의 기병이 뒤따라왔지만 미치지 못했다.')],
  ],
});

// 1284년 12월 말. 만호 예윤이 쓰러진 마을
export const luuThon = fight('예윤이 쓰러진 마을', `
  ....f...rr....
  ..f......r...f
  .........rr...
  ...ccc....r...
  ...ccc........
  ...ccc........
  .........rr...
  ..f.....rr..f.
  ....f...r.....
  .......rr..f..`, {
  theme: 'night',
  me: [['tranhungdao', 2, 5], ['nghienT', 4, 6]],
  foe: [['nirunY', 11, 4, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 4], ['spear', 8, 5], ['cavalry', 12, 2, 0, 'hold'], ['cavalry', 12, 8, 0, 'hold'], ['archer', 11, 5, 0, 'hold'], ['horsearcher', 12, 5, 0, 'hold']],
  size: [5, 7], spots: [[3, 4], [4, 4], [3, 6], [5, 5], [2, 4], [4, 3]], choose: 'phamngulao tangT hienT dialo datuong yetkieu thikien thienthanh lanRung',
  win: 'nirunY', bonus: 11,
  turns: [
    [1, [], W(null, '원군은 달아나는 흥도왕을 쫓아 반끼엡까지 왔다. 앞서 길을 살피던 만호 예윤이 강가의 유촌이라는 마을에 들어섰다.'), G('nghienT')('아버님, 저 만호가 너무 앞서 왔습니다. 뒤따르는 기병이 닿기 전에 마을에서 잡을 수 있습니다.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('nirunY', '불이 다 꺼진 마을이다. 개도 짖지 않는군. 이상하다. 물러서라!')],
    [5, [come('archer-1', 'horsearcher-1'), weaken(0.85, 'nirunY')], X('tranhungdao', '우리 마을이다. 우물이 어디 있고 담이 어디서 끊기는지 우리가 안다. 불을 켜지 말고 싸워라.')],
    [8, [], W(null, '만호 예윤이 유촌에서 싸우다 죽었다.')],
  ],
});

// 1285년 1월. 배로 날개를 편 진
export const vanKiep = sail('반끼엡, 날개를 편 배', `
  mmmsssssssmmmm
  mmsssssssssmmm
  mssssssssssssm
  ssssssssssssss
  ssssfsssssssss
  sssssssssfssss
  ssssssssssssss
  mssssssssssssm
  mmsssssssssmmm
  mmmmssssssmmmm`, {
  me: [['tranhungdao', 2, 5], ['nghienT', 3, 3]],
  foe: [['omarY', 11, 5, 5], ['kwaeseon', 8, 3], ['kwaeseon', 8, 6], ['nuseon', 9, 4], ['nuseon', 9, 6], ['kwaeseon', 10, 2, 0, 'hold'], ['kwaeseon', 10, 7, 0, 'hold'], ['nuseon', 12, 4, 0, 'hold'], ['nuseon', 12, 6, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [3, 6], [2, 3], [2, 6], [1, 5], [3, 5]], choose: 'yetkieu tangT hienT phamngulao dialo datuong thikien thienthanh lanRung',
  win: 'omarY', bonus: 11,
  turns: [
    [1, [], D(null, '아들 응이엔과 땅, 히엔이 여러 고을의 군사 이십만을 모아 반끼엡으로 왔다. 모두 흥도왕의 지휘를 받았다.'), K(null, '반끼엡에서 십 리 떨어진 곳에 배를 벌여 놓았다. 그 진을 익수진, 물 위에 편 날개라고 불렀다.'), G('nghienT')('가운데가 몸통이고 양쪽이 날개입니다. 오마르가 가운데로 들어오면 날개를 접으십시오.')],
    [3, [come('kwaeseon-3', 'kwaeseon-4')], W(null, '원군은 강가에서 배를 구하고, 널빤지와 못을 모아 배를 새로 만들었다. 물에 익은 군사를 뽑아 오마르에게 맡겼다.')],
    [5, [come('nuseon-3', 'nuseon-4'), weaken(0.86, 'omarY')], X('omarY', '초원에서 난 사람도 배를 탈 줄 안다! 노를 더 저어라!')],
    [8, [startle('yuan')], D(null, '정월 초엿새, 오마르가 반끼엡과 파라이산을 쳤다. 관군이 무너져 흩어졌다.')],
  ],
});

// 1285년 1월 9일. 임금의 배와 함께
export const baiThan = sail('빈탄, 임금의 배', `
  mmssssssssssmm
  mssssssssssssm
  ssssssssssssss
  sssfffssssssss
  ssssffssssssss
  ssssssssssfsss
  ssssssssssssss
  ssssssssssssss
  mssssssssssssm
  mmsssssssssmmm`, {
  me: [['tranhungdao', 2, 6], ['nhantongT', 1, 5]],
  foe: [['omarY', 11, 5, 5], ['nohaiY', 10, 7, 4], ['nuseon', 8, 3], ['nuseon', 8, 6], ['kwaeseon', 7, 2], ['kwaeseon', 7, 8], ['kwaeseon', 9, 4], ['nuseon', 12, 3, 0, 'hold'], ['nuseon', 12, 7, 0, 'hold'], ['kwaeseon', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[3, 5], [3, 7], [2, 7], [1, 6], [2, 5], [1, 7]], choose: 'yetkieu nghienT tangT hienT khoaiN phamngulao datuong dialo thikien thienthanh lanRung',
  win: 'omarY nohaiY', bonus: 13,
  turns: [
    [1, [], W(null, '임금이 성익군과 배 천여 척을 보내 흥도왕을 도왔다.'), L(null, '정월 초아흐레, 임금이 몸소 십만 군사를 거느리고 크게 싸웠다. 오마르와 노카이는 빼앗은 배를 타고 왔다.'), G('nhantongT')('숙부, 저 배들은 어제까지 우리 배였습니다. 두 장수만 물리치면 남은 배는 노를 거꾸로 저을 겁니다.')],
    [4, [come('nuseon-3', 'nuseon-4')], W(null, '토곤이 동쪽 언덕까지 나와 싸움을 지켜보았다.')],
    [6, [come('kwaeseon-4'), weaken(0.86, 'omarY', 'nohaiY')], X('tranhungdao', '폐하, 배를 뒤로 물리십시오. 왕은 다시 세울 수 있어도 나라가 흩어지면 모으지 못합니다.')],
    [9, [], W(null, '배 스무 척 남짓을 빼앗겼다. 흥도왕은 물러났고, 원군은 뗏목을 엮어 다리를 놓고 강을 건넜다.')],
  ],
});

// 1285년 3월. 두 임금을 모시고 바다로
export const tamTri = sail('땀찌 앞바다의 일곱 척', `
  mmmssssssmmsss
  mmsssssssmmsss
  mssssssssmssss
  sssssmssssssss
  ssssmmssssssss
  ssssssssssmsss
  sssssssssmmsss
  mssssssssmssss
  mmsssssssssss.
  mmmssssmmssss.`, {
  theme: 'fog',
  me: [['tranhungdao', 2, 5], ['nhantongT', 2, 4], ['tangT', 3, 6]],
  foe: [['lihengY', 7, 4, 4], ['kwaeseon', 6, 2], ['kwaeseon', 6, 7], ['nuseon', 8, 3], ['nuseon', 8, 6], ['kwaeseon', 0, 4], ['kwaeseon', 0, 6], ['kwaeseon', 11, 3, 0, 'hold'], ['nuseon', 11, 7, 0, 'hold']],
  size: [5, 7], spots: [[1, 5], [3, 4], [3, 5], [2, 7]], choose: 'nghienT hienT yetkieu dialo phamngulao datuong thienthanh lanRung',
  win: { reach: [[13, 2], [13, 3], [13, 4], [13, 5]], to: '넓은 바다' },
  turns: [
    [1, [], W(null, '붙잡힌 사람이 말했다. “상황과 임금에게는 배가 네 척뿐이고, 흥도왕과 아들들에게 세 척이 있습니다.”'), G('tangT')('아버님, 이항의 배가 앞을 막았습니다. 맞서 이길 숫자가 아닙니다. 섬 사이로 돌아 넓은 바다로 나가셔야 합니다.')],
    [3, [come('kwaeseon-5')], D(null, '임금의 큰 배는 일부러 옥산 쪽으로 보내 적을 속였다. 두 임금은 작은 배를 탔다.')],
    [5, [come('nuseon-3')], L(null, '배들이 바다로 들어가 땀찌에서 임금을 에워쌌다. 거의 잡을 뻔했다.')],
    [8, [], D(null, '3월 초하루, 두 임금은 배를 버리고 걸어서 물길을 옮겨 갔다. 다시 배를 얻어 타인호아로 내려갔다.')],
  ],
});
