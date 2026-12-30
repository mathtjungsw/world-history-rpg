import { EAST, G, H, LAKE, P, SOUTH, V, X, come, fight, startle, weaken } from './kit.js';
// 1270~1273년. 크라인과 헝가리의 싸움
export const laibach = fight('사흘 만에 열린 문', 'krain', `
  mm...c...c...mm
  m.............m
  cccc.ccccc.cccc
  ...............
  ...............
  m..f.......f..m
  ...............
  dddddBdddBddddd
  ...............
  ...............
  m.............m`, {
  region: 'highland',
  me: [['ottokar', 7, 9], ['ulriOT', 5, 9]],
  foe: [['laibOT', 7, 1, 2, 'guard'], ['landOT', 9, 4, 1], ['cavalry', 11, 4], ['cavalry', 3, 4], ['spear', 6, 3], ['infantry', 8, 3], ['infantry', 4, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[6, 9], [8, 9], [9, 9], [5, 8], [6, 8], [8, 8], [9, 8]], choose: SOUTH,
  win: 'laibOT landOT',
  turns: [
    [1, [], P(null, '1270년 11월. 헝가리 왕과 휴전을 맺은 왕은 곧장 남쪽으로 내려갔다. 사촌 필리프가 케른텐과 크라인을 내놓지 않고 있었다.'), X('ulriOT', '폐하, 필리프 공은 여기 없답니다. 성만 있습니다.'), G('늘 그랬지. 약속한 자리에 안 오는 사람이야.')],
    [3, [come('cavalry-1', 'cavalry-2', 'landOT')], X('landOT', '다리를 끊어라! …톱은 누가 가져갔나? 톱!')],
    [5, [startle('krain'), weaken(0.82, 'laibOT', 'landOT')], P(null, '에워싼 지 사흘, 라이바흐가 강한 공격 끝에 떨어졌다. 란트슈트로스트와 슈타인도 뒤따랐고, 다른 고을은 스스로 문을 열었다.'), G('빵과 장작부터 물어봐라. 이 성은 우리도 겨울을 나야 할 성이다.')],
  ],
});
export const pressb = fight('첫 시간과 셋째 시간 사이', 'arpad', `
  m...c.....c...m
  m.............m
  cccc.ccccc.cccc
  ...............
  .m...........m.
  ...............
  ...............
  f.............f
  ...............
  ...............
  dddddddBddddddd
  f.............f`, {
  region: 'highland',
  me: [['ottokar', 7, 8], ['paltOT', 8, 8]],
  foe: [['posOT', 7, 1, 2, 'guard'], ['gateOT', 4, 3, 1], ['cavalry', 11, 4], ['cavalry', 3, 4], ['spear', 10, 3], ['infantry', 6, 3], ['infantry', 8, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[6, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9], [5, 9]], choose: EAST,
  win: 'gateOT posOT',
  turns: [
    [1, [], P(null, '1271년 4월. 겨울에 끌려간 이만 가까운 사람의 일로 온 나라가 일어섰다. 13일, 왕은 모라바강에 새 다리를 놓고 건넜다.'), X('paltOT', '폐하, 저 언덕의 포조니성은 튼튼합니다. 저희 빈 사람들이 장사하러 자주 와서 압니다.'), G('그럼 어느 문이 제일 덜 닫히는지도 알겠군.')],
    [3, [come('cavalry-1', 'gateOT')], X('gateOT', '빈 장사꾼이 왜 투구를 썼나! 어제는 솥을 팔더니!')],
    [5, [startle('arpad'), weaken(0.82, 'gateOT', 'posOT')], V(null, '포조니는 첫 시간과 셋째 시간 사이에 떨어졌다. 싸우지 않은 주민은 다치지 않았다. 왕은 이 도시를 빈 시민과 기병 천오백에게 맡겼다.'), G('아침 미사가 끝나기 전에 끝났군. …미사는 처음부터 다시 하자.')],
  ],
});
export const wiesel = fight('두 강 사이', 'arpad', `
  f....c...c....f
  ...............
  ...............
  .f...........f.
  ...............
  drrdddBBddddrrd
  drrdddBBddddrrd
  ...............
  f.............f
  ...............
  .f...........f.`, {
  build: 'timber',
  me: [['ottokar', 7, 9], ['milotaOT', 6, 9]],
  foe: [['wiesOT', 7, 1, 2, 'guard'], ['kumOT', 3, 3, 1], ['horsearcher', 11, 3], ['horsearcher', 5, 4], ['cavalry', 9, 3], ['cavalry', 4, 2], ['spear', 7, 4], ['infantry', 8, 3], ['archer', 9, 2]],
  size: [5, 7], spots: [[5, 9], [8, 9], [9, 9], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8]], choose: EAST,
  names: { horsearcher: '쿠만 궁기병' },
  win: 'kumOT wiesOT',
  turns: [
    [1, [], P(null, '1271년 5월 8일. 도나우강을 건넌 왕은 라이타강 앞에 섰다. 강 건너 비젤부르크에 헝가리군이 다시 모여 있었다.'), X('milotaOT', '폐하, 건널 데가 셋입니다. 셋 다 활이 닿습니다.'), G('활이 셋을 한꺼번에 볼 수는 없지. 다 같이 들어가.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'kumOT')], X('kumOT', '또 저 쇠 덩어리들이다! 물에 가라앉아라, 좀!')],
    [5, [startle('arpad'), weaken(0.82, 'kumOT', 'wiesOT')], P(null, '일부가 먼저 강을 건너 길을 열었다. 이튿날 헝가리군은 밀려났다. 알텐부르크는 고쳐 쓰고, 비젤부르크는 무너뜨렸다.'), G('다 헐어 버리면 다음에 쉴 데가 없는데. …이미 헐었다고?')],
  ],
});
export const rabnitz = fight('거짓으로 달아난 날', 'arpad', `
  dddrrddddddrrdd
  f..............
  ..............f
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  f.............f
  ...............
  .f...........f.`, {
  me: [['ottokar', 7, 8], ['ulriOT', 5, 8]],
  foe: [['istvanBE', 7, 1, 2, 'guard'], ['rivOT', 10, 3, 1], ['rolandBE', 4, 2, 1], ['horsearcher', 2, 4], ['horsearcher', 12, 4], ['horsearcher', 7, 4], ['cavalry', 5, 3], ['cavalry', 9, 4], ['infantry', 7, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: EAST,
  names: { horsearcher: '쿠만 궁기병' },
  win: 'istvanBE rivOT',
  turns: [
    [1, [], P(null, '1271년 5월 21일. 이슈트반은 큰 싸움을 피하기만 했다. 왕은 군대에게 달아나는 척하라고 했다.'), X('ulriOT', '폐하, 저희 병사들은 달아나는 연습을 안 해 봤습니다.'), G('뮐도르프에서 해 봤다. …나만 웃는군. 뒤로 돌아!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'rivOT')], X('rivOT', '저놈들이 달아난다! …이상하네. 저건 우리가 하는 건데.')],
    [5, [startle('arpad'), weaken(0.82, 'istvanBE', 'rivOT', 'rolandBE')], P(null, '왕이 직접 이끈 군대가 이기고, 라브니츠강까지 3마일을 뒤쫓았다. 많은 사람이 강에 빠졌다.'), G('이겼다. 그런데 저녁은? …없어? 이긴 군대가 저녁이 없어?')],
  ],
});
export const sopron = fight('투석기 열네 대', 'arpad', `
  f...c.....c...f
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ..............r
  ..............d
  .f...........rd
  .............dd
  f...........rdd`, {
  me: [['ottokar', 7, 8], ['mikulOT', 6, 8]],
  foe: [['sopOT', 7, 1, 2, 'guard'], ['ivanOT', 11, 4, 1], ['cavalry', 3, 4], ['cavalry', 10, 5], ['horsearcher', 12, 5], ['spear', 4, 3], ['spear', 10, 3], ['infantry', 7, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[5, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: LAKE,
  win: 'ivanOT sopOT',
  turns: [
    [1, [], V(null, '1273년 7월, 귀싱의 하인리히가 라의 진영을 습격해 뒤른홀츠의 울리히가 죽었다. 왕은 바흐강까지 뒤쫓은 뒤, 네 번째 배다리로 도나우강을 건넜다. 9월, 쇼프론을 투석기 열네 대로 에워쌌다.'), X('mikulOT', '아버지, 저 라브에서 기사가 되었는데 첫 일이 돌 나르기입니다.'), G('돌을 안 날라 본 기사는 성을 못 지킨다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'ivanOT')], H(null, '이반이 둑을 터뜨려 보헤미아 진영을 물에 잠기게 하려 했다고 노래한다.'), X('ivanOT', '둑을 텄다! …물이 왜 우리 쪽으로 오지?')],
    [5, [startle('arpad'), weaken(0.82, 'ivanOT', 'sopOT')], V(null, '도시는 오래 버티지 않고 볼모를 내놓으며 충성을 맹세했다. 왕은 아홉 주 만에 무사히 돌아갔다.'), G('문을 먼저 연 도시다. 빵집 하나 건드리지 마라.')],
  ],
});
