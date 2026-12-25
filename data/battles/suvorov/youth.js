import { A, B, BAR, G, X, YOUNG, come, fight, startle, weaken } from './kit.js';

// 7년 전쟁과 첫 번째 폴란드 전쟁(1761~1772년)

// 1761년 가을. 코사크 백 명과 헤엄쳐 강을 건너 밤새 달린 뒤 란츠베르크의 문을 부수었다.
export const landsbergGate = fight('란츠베르크의 몽둥이', 'prussia', `
  rrrrrrrrrrrrr
  f............
  f......cc.ccc
  .......c....c
  ............c
  ...f........c
  .......c....c
  f......cc.ccc
  ff...........`, {
  theme: 'night', us: '코사크 백 기', names: { infantry: '란츠베르크 수비병' },
  me: [['suvorov', 1, 4]],
  foe: [['landsbergHussar', 11, 4, 3, 'hold'], ['infantry', 7, 4], ['infantry', 8, 5], ['cavalry', 9, 3], ['cavalry', 9, 6], ['musket', 10, 5, 0, 'guard']],
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 3], [1, 5]], choose: YOUNG,
  win: 'landsbergHussar', bonus: 9,
  turns: [
    [1, [], A(null, '코사크 백 명과 네체강을 헤엄쳐 건넌 수보로프는 밤새 달려 바르타강 가의 란츠베르크에 닿았다.'), G('대포는 없다. 대신 통나무가 있다. 문은 누가 두드리든 열리기만 하면 된다!')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2')], A(null, '커다란 몽둥이로 성문을 두들겨 부수고 거리로 뛰어들었다.')],
    [5, [startle('prussia')], X('landsbergHussar', '러시아군이라고? 어제까지 강 건너에 있었는데!')],
  ],
});

// 1761년 가을. 플라텐의 군대가 지나간 골나우. 대포로도 열리지 않은 문을 중위 타우브린이 열었다.
export const gollnowDoor = fight('골나우의 작은 문', 'prussia', `
  ....f....cccc
  .........c..c
  ...f.....c..c
  .........c..r
  ............r
  ............r
  .........c..r
  ...f.....c..c
  .........c..c
  ....f....cccc`, {
  us: '파닌의 척탄병', names: { infantry: '골나우 수비병' },
  me: [['suvorov', 2, 4], ['taubrin', 2, 5]],
  foe: [['gollnowCaptain', 11, 5, 4, 'hold'], ['infantry', 9, 4, 0, 'guard'], ['infantry', 9, 5, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['infantry', 10, 2], ['infantry', 10, 7], ['musket', 11, 4, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [1, 5], [2, 3], [2, 6]], choose: YOUNG,
  win: 'gollnowCaptain',
  turns: [
    [1, [], A(null, '날이 밝기 전부터 성문을 포로 쏘았으나 안에서 단단히 막아 꿈쩍도 하지 않았다. 파닌은 척탄병을 수보로프에게 맡겼다.')],
    [3, [weaken(0.85, 'infantry-1', 'infantry-2'), come('infantry-3')], A(null, '중위 타우브린이 맨손으로 작은 문을 잠근 총검을 빼냈다. 척탄병들이 거리로 쏟아져 들어갔다.'), X('taubrin', '열렸습니다! 큰 문은 두고 이쪽으로!')],
    [6, [startle('prussia')], A(null, '앞만 보고 달리던 수보로프가 돌아보니 곁에는 타우브린뿐이었다. 말은 이미 총에 맞아 쓰러졌고, 몸에도 멍이 들었다.')],
  ],
});

// 1769년. 브레스트에서 밤새 걸어 오르제호보에서 풀라스키 형제의 기병을 만났다.
export const orzechowoFire = fight('불타는 오르제호보', 'poland', `
  ffff......ffff
  ff..........ff
  f..........c.f
  ......r....c..
  ......r.......
  ..............
  ......r....c..
  f.....r....c.f
  ff..........ff
  ffff......ffff`, {
  theme: 'night', us: '수즈달 연대', name: '바르 연맹', names: { cavalry: '연맹 기병', musket: '연맹 용기병' },
  me: [['suvorov', 2, 5]],
  foe: [['fpulaski', 11, 4, 3, 'hold'], ['orzeszko', 11, 5, 2, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 7], ['musket', 10, 4, 0, 'guard'], ['musket', 10, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 5], [1, 6]], choose: BAR,
  win: 'fpulaski orzeszko',
  turns: [
    [1, [], B(null, '연맹군은 이천, 모두 기병이었다. 수보로프는 브레스트에서 쉬지 않고 밤길 백팔십 리를 걸어와 따라잡았다.'), G('말 탄 자들은 총검을 싫어한다. 줄을 붙여라. 가까이 올수록 우리 편이 커 보인다!')],
    [3, [weaken(0.86, 'musket-1', 'musket-2')], A(null, '곡사포로 쏜 유탄에 마을이 불타기 시작했다. 보병은 불빛 속으로 총검을 겨누고 달려들었다.')],
    [6, [startle('poland')], A(null, '숲에서는 계속 총을 쏘게 했다. 메아리 때문에 연맹군은 러시아군이 몇인지 끝내 알지 못했다.')],
  ],
});

// 1770년 4월. 클리몬투프. 작은 네모꼴로 늘어선 기병 천 명
export const klimontowSquares = fight('클리몬투프의 새벽', 'poland', `
  fff.....ffffff
  f..........fff
  ............ff
  .............f
  ..............
  ..............
  .............f
  ............ff
  f..........fff
  fff.....ffffff`, {
  us: '루블린 수비대', name: '바르 연맹', names: { cavalry: '연맹 기병', cannon: '연맹 포대' },
  me: [['suvorov', 1, 5]],
  foe: [['moszczynski', 12, 5, 4, 'hold'], ['cavalry', 8, 2], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cavalry', 8, 8], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 11, 4, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6]], choose: BAR,
  win: 'moszczynski', bonus: 10,
  turns: [
    [1, [], A(null, '밤길에 잘못 쏜 총소리에 놀란 농부들이 나오자, 수보로프는 그들에게 길잡이를 맡겼다. 동틀 녘 숲가에 연맹군 천 명이 말을 타고 기다렸다.')],
    [3, [come('cavalry-1', 'cavalry-4')], A(null, '쏘지 말라고 했는데도 앞의 기병이 총을 쏘고 멈춰 섰다. 연맹군은 꿈쩍하지 않았다.'), G('말 위에서 쏘는 총은 하늘의 새나 놀라게 하지! 보병, 뛰어라! 총검으로 간다!')],
    [6, [startle('poland'), weaken(0.87, 'cannon-1', 'cannon-2')], A(null, '총검이 다가오자 연맹군은 대포 여섯 문을 쏘며 물러났다.')],
  ],
});

// 1771년 5월. 란츠코로나. 프랑스 장교 뒤무리에의 높은 진지를 기병으로 곧장 쳤다.
export const lanckoronaRidge = fight('란츠코로나의 산등성이', 'poland', `
  .......mm..cccc
  .......f...c..c
  .........f.c..c
  ..........f...c
  ...........f...
  ...............
  ..........f....
  .........f....f
  .......f.....ff
  .......mm...fff`, {
  us: '수보로프와 드레비츠', name: '바르 연맹', names: { infantry: '연맹 보병', musket: '프랑스인 추격병', cavalry: '연맹 기병', cannon: '성의 포대' },
  me: [['suvorov', 1, 5]],
  foe: [['dumouriez', 13, 5, 3, 'hold'], ['miaczynski', 12, 4, 2], ['sapiehaBar', 11, 7, 2], ['musket', 9, 5, 0, 'guard'], ['musket', 10, 4, 0, 'guard'], ['cavalry', 11, 5], ['cavalry', 12, 6], ['cannon', 13, 2, 0, 'guard'], ['infantry', 12, 3, 0, 'guard']],
  size: [5, 7], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [1, 7]], choose: BAR,
  win: 'dumouriez', bonus: 10,
  turns: [
    [1, [], B(null, '산등성이를 따라 연맹군이 늘어섰고, 그 왼쪽 끝의 성에는 대포 서른 문이 있었다. 뒤무리에가 보기에 자리는 나무랄 데가 없었다.'), B('dumouriez', '꼭대기에 닿을 때까지 쏘지 마라. 다 올라온 뒤에 한꺼번에 친다.')],
    [3, [weaken(0.84, 'musket-1', 'musket-2')], B(null, '수보로프는 보병을 기다리지 않고 코사크와 기병을 비탈로 곧장 올려 보냈다. 흩어져 오른 기병이 꼭대기에서 다시 줄을 맞추었다.')],
    [5, [startle('poland'), weaken(0.86, 'dumouriez', 'miaczynski', 'sapiehaBar')], B(null, '연맹군은 싸우지도 않고 말을 돌렸다. 홧김에 뒤무리에는 얼마 뒤 프랑스로 돌아가 버렸다.')],
  ],
});

// 이어서 자모시치. 성을 나온 풀라스키가 줄을 세우기도 전에 덮쳤다.
export const zamoscGate = fight('자모시치의 들판', 'poland', `
  ff.......cccc
  f........c..c
  .........c..c
  ............c
  ............c
  ............c
  .........c..c
  f........c..c
  ff.......cccc`, {
  us: '루블린 수비대', name: '바르 연맹', names: { cavalry: '연맹 기병', infantry: '연맹 보병', musket: '연맹 용기병' },
  me: [['suvorov', 1, 4]],
  foe: [['pulaski', 9, 4, 4], ['cavalry', 7, 3], ['cavalry', 7, 5], ['cavalry', 8, 1], ['cavalry', 8, 7], ['musket', 10, 3], ['musket', 10, 5], ['infantry', 11, 4, 0, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5]], choose: BAR,
  win: 'pulaski', bonus: 9,
  turns: [
    [1, [], A(null, '이천 명으로 자모시치를 차지한 풀라스키는 기다리지 않고 성 밖으로 나와 싸움을 걸었다.'), G('줄을 세우는 중이로군. 다 세울 때까지 기다려 주는 건 예의지만, 나는 예의가 없다!')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], A(null, '러시아 기병이 느닷없이 덮쳤다. 연맹군은 이백 명을 잃었다.')],
    [6, [startle('poland')], X('pulaski', '오늘은 졌다. 그래도 나는 다시 온다. 다른 하늘 아래서라도!')],
  ],
});

// 1771년 9월. 스타워비체의 밤. 수도원의 등불 하나를 보고 걸었다.
export const stolowiczeLamp = fight('종탑의 등불', 'poland', `
  rrrrrrr.ccccccc
  rrrrrr..c..c..c
  rrrrr..........
  rrrrr...c..c..c
  ...............
  ...............
  rrrrr...c..c..c
  rrrrr..........
  rrrrrr..c..c..c
  rrrrrrr.ccccccc`, {
  theme: 'night', us: '팔백 명', name: '리투아니아군', names: { infantry: '리투아니아 보병', musket: '대원수의 예니체리', cannon: '리투아니아 포대' },
  me: [['suvorov', 1, 4], ['kiselevS', 2, 5]],
  foe: [['stolowiczeGuard', 12, 5, 4, 'hold'], ['infantry', 7, 4, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['musket', 9, 2], ['musket', 9, 7], ['infantry', 11, 3], ['infantry', 11, 6], ['musket', 13, 4, 0, 'hold']],
  size: [6, 7], spots: [[0, 4], [0, 5], [1, 5], [2, 4], [3, 4]], choose: BAR,
  win: 'stolowiczeGuard',
  turns: [
    [1, [], B(null, '오긴스키의 군대는 오천, 수보로프는 팔백이십이 명이었다. 달도 없는 밤, 수도원 종탑의 등불 하나가 길잡이였다.'), G('늪 사이의 둑길은 이백 걸음. 북도 치지 말고, 기침도 하지 마라.')],
    [3, [weaken(0.84, 'infantry-1', 'infantry-2', 'cannon-1')], A(null, '들키자마자 대포와 총알이 쏟아졌다. 키셀료프의 척탄병이 둑길을 그대로 달려 가운데를 뚫었다.')],
    [5, [startle('poland')], A(null, '마을의 집에 갇혀 있던 러시아 포로 오백 명이 창문으로 뛰어내려 함께 싸웠다.')],
  ],
});

// 이튿날 새벽. 마을 밖 언덕의 오긴스키와 뒤늦게 달려온 벨라크의 창기병
export const stolowiczeDawn = fight('천 명의 창기병', 'poland', `
  ff......f...mm
  f...........mm
  .......f......
  ..............
  ..............
  .......f......
  ..............
  f...........mm
  ff......f...mm
  fff....fff..mm`, {
  us: '팔백 명', name: '리투아니아군', names: { infantry: '리투아니아 보병', musket: '리투아니아 총병', cavalry: '벨라크의 창기병', cannon: '리투아니아 포대' },
  me: [['suvorov', 1, 4]],
  foe: [['oginski', 12, 4, 3, 'hold'], ['belak', 11, 8, 3, 'hold'], ['infantry', 9, 3], ['infantry', 9, 5], ['musket', 10, 4, 0, 'guard'], ['cannon', 11, 3, 0, 'guard'], ['cavalry', 10, 8, 0, 'hold'], ['cavalry', 10, 7, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold']],
  size: [6, 7], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [1, 6]], choose: BAR,
  win: 'oginski belak',
  turns: [
    [1, [], A(null, '날이 밝자 보병이 마을에서 줄을 맞추어 나와 언덕의 오긴스키를 쳤다.')],
    [4, [come('belak', 'cavalry-1', 'cavalry-2', 'cavalry-3')], A(null, '늦게 달려온 벨라크가 창기병 천 명으로 세차게 들이받아 많은 병사가 쓰러졌다.'), X('belak', '대원수님의 깃발이 아직 서 있다. 저리로 뚫어라!')],
    [7, [startle('poland'), weaken(0.86, 'oginski', 'belak')], A(null, '코사크가 벨라크를 막아 냈다. 대포 열두 문과 대원수의 지휘봉까지 러시아군의 손에 들어왔다.')],
  ],
});

// 1772년 2월. 크라쿠프 성의 문. 역사에서는 이기지 못하고 물러났다. 밤새 버틴 것으로 옮겼다.
export const krakowPetard = fight('크라쿠프 성문의 폭약', 'poland', `
  cccccccccccccc
  c....c..c....c
  c............c
  c....c..c....c
  ccccc....ccccc
  ..............
  ......f.......
  ..............
  ..f........f..
  ..............`, {
  theme: 'night', us: '포위군', name: '성안의 연맹군', names: { infantry: '연맹 보병', musket: '프랑스인 총병', cannon: '성의 포대' },
  me: [['suvorov', 6, 8]],
  foe: [['choisy', 7, 2, 3, 'hold'], ['galibert', 6, 4, 2], ['infantry', 5, 5], ['infantry', 8, 5], ['musket', 5, 3, 0, 'guard'], ['musket', 8, 3, 0, 'guard'], ['cannon', 3, 4, 0, 'guard'], ['cannon', 10, 4, 0, 'guard'], ['infantry', 6, 2, 0, 'hold'], ['musket', 7, 3, 0, 'hold']],
  size: [6, 7], spots: [[5, 8], [7, 8], [5, 7], [7, 7], [6, 9], [7, 9]], choose: BAR,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '쓰레기 구멍으로 숨어든 슈아지에게 크라쿠프의 성을 빼앗겼다. 2월의 밤, 수보로프는 성문에 폭약을 달고 총공격을 했다.')],
    [3, [come('infantry-3')], X('choisy', '문 하나를 부수면 그 뒤에 우리가 있다. 총구멍마다 두 사람씩 서라!')],
    [5, [come('musket-3'), weaken(0.86, 'galibert', 'infantry-1', 'infantry-2')], B(null, '문은 깨졌으나 그 안에서 쏟아지는 총알을 뚫지 못했다. 백 명이 죽고, 공격은 실패로 끝났다.'), G('총검으로 돌을 찌를 수는 없군. 물러선다. 다음에는 돌부터 부술 것을 가져오겠다.')],
  ],
});
