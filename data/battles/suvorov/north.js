import { A, B, G, POLISH, STORM, X, come, fight, startle, weaken } from './kit.js';

// 이즈마일과 두 번째 폴란드 전쟁(1790년, 1794년)

// 1790년 12월 22일 새벽. 이즈마일의 성벽
export const izmailWall = fight('이즈마일의 성벽', 'ottoman', `
  ....rccccccccc
  ...rcc......cc
  ...rc........c
  ....c........c
  ....c........c
  ....c........c
  ....c........c
  ...rc........c
  ...rcc......cc
  ....rccccccccc
  sssssssssssss.`, {
  theme: 'night', us: '이즈마일 포위군', name: '이즈마일 수비대', names: { cavalry: '타타르 기병' },
  me: [['suvorov', 1, 5]],
  foe: [['izmailAgha', 7, 5, 4, 'hold'], ['musket', 4, 3, 0, 'guard'], ['musket', 4, 4, 0, 'guard'], ['musket', 4, 6, 0, 'guard'], ['cannon', 4, 5, 0, 'guard'], ['cannon', 5, 1, 0, 'guard'], ['cannon', 5, 8, 0, 'guard'], ['infantry', 5, 4], ['infantry', 5, 6], ['infantry', 7, 3], ['infantry', 7, 7], ['cavalry', 9, 4, 0, 'hold'], ['cavalry', 9, 6, 0, 'hold']],
  size: [7, 8], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [2, 3], [2, 7]], choose: STORM,
  win: 'izmailAgha',
  turns: [
    [1, [], B('suvorov', '생각할 시간 스물네 시간, 자유. 내가 첫 포를 쏘면 이미 자유는 없다. 돌격하면 죽음이다.'), B('aidosMehmed', '다뉴브강이 흐름을 멈추고 하늘이 땅에 무너지기 전에는 이즈마일은 항복하지 않는다.')],
    [3, [weaken(0.85, 'musket-1', 'musket-2', 'musket-3', 'cannon-1')], B(null, '새벽 다섯 시 반, 안개 속에서 아홉 줄기로 달려들었다. 사다리가 짧아 두 개씩 이어 묶었다.')],
    [6, [startle('ottoman'), come('cavalry-1', 'cavalry-2')], B(null, '코사크의 긴 창이 칼에 잘려 나가고, 장교가 모두 쓰러진 줄도 있었다. 사제가 십자가를 들고 앞장섰다.')],
  ],
});

// 같은 날 낮. 거리의 싸움. 항복한 군사와 주민까지 죽은 일을 숨기지 않는다.
export const izmailStreets = fight('이즈마일의 거리', 'ottoman', `
  ccccccccccccccc
  c..cc...cc....c
  ...c.....c..c.c
  .............cc
  c...cc.cc.....c
  c.............c
  ....cc.cc....cc
  .............c.
  c..c.....c....c
  c..cc...cc..c.c
  ccccccccccccccc`, {
  us: '이즈마일 포위군', name: '이즈마일 수비대', names: { cavalry: '타타르 기병' },
  me: [['suvorov', 1, 5]],
  foe: [['aidosMehmed', 12, 5, 4, 'hold'], ['kaplanGiray', 8, 5, 4], ['infantry', 6, 3], ['infantry', 6, 7], ['cavalry', 7, 5], ['cavalry', 9, 3], ['cavalry', 9, 7], ['musket', 8, 1, 0, 'guard'], ['musket', 8, 9, 0, 'guard'], ['infantry', 11, 3], ['infantry', 11, 7], ['cannon', 12, 4, 0, 'guard'], ['musket', 12, 6, 0, 'guard']],
  size: [7, 8], spots: [[2, 5], [2, 3], [2, 7], [1, 3], [1, 7], [3, 5], [1, 4]], choose: STORM,
  win: 'kaplanGiray aidosMehmed',
  turns: [
    [1, [], B(null, '성벽은 여덟 시에 넘었지만 싸움은 이제 시작이었다. 집집마다, 여관마다 문을 부수며 나아갔다.')],
    [4, [come('infantry-3', 'infantry-4')], A(null, '칸의 아우 카플란 기라이가 이천 명을 모아 길을 뚫으려 했다. 항복하라는 말을 듣지 않고 총검 앞에 쓰러졌다.')],
    [7, [startle('ottoman'), weaken(0.86, 'aidosMehmed')], B(null, '큰 여관의 군사들이 무기를 내려놓던 때 총성이 한 발 울렸다. 그 뒤로는 아무도 살리지 않았다. 약탈은 사흘이나 이어졌다.'), G('이겼다. 그런데 거리에 서 있는 사람이 보이지 않는다. …이런 싸움은 평생에 한 번이면 된다.')],
  ],
});

// 1794년 9월. 코브린의 새벽
export const kobrynDawn = fight('수탉이 우는 새벽', 'poland', `
  ff.......f....
  f.............
  ....f....cc...
  .........c....
  ..............
  ..............
  .........c....
  ....f....cc...
  f.............
  ff.......f....`, {
  theme: 'night', us: '수보로프 군단', name: '시에라코프스키의 앞선 부대',
  me: [['suvorov', 1, 5]],
  foe: [['kobrynCaptain', 12, 5, 4, 'hold'], ['cavalry', 7, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 8, 8], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['cavalry', 10, 4], ['cavalry', 10, 5]],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6]], choose: POLISH,
  win: 'kobrynCaptain', bonus: 9,
  turns: [
    [1, [], B(null, '한밤중에 어디선가 수탉이 울었다. 수탉이 아니라 예순네 살의 수보로프였다. 병사들은 웃으며 일어나 배낭을 멨다.'), G('꼬끼오! 닭이 울면 새벽이고, 새벽이면 행군이다. 진짜 닭은 아직 자고 있으니 깨우지 마라.')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3')], B(null, '코사크가 앞서 달려, 잠이 덜 깬 폴란드 기병을 덮쳤다.')],
    [6, [startle('poland')], X('kobrynCaptain', '수보로프라고? 튀르크 땅에 있다던 그 노인이? 말도 안 된다!')],
  ],
});

// 1794년 9월. 크루프치체의 늪. 대포를 어깨에 메고 건넜다.
export const krupczyceMarsh = fight('크루프치체의 늪', 'poland', `
  mm....r.r....f
  m....rrrr...cc
  .....r..rr...c
  ....rr.rr....c
  .....rrrr.....
  ..............
  .....rrrr.....
  ....rr.rr....c
  .....r.rr....c
  m....rrrr...cc
  mm....r.r....f`, {
  us: '수보로프 군단', name: '시에라코프스키의 군대',
  me: [['suvorov', 1, 5], ['buxhoeveden', 2, 4]],
  foe: [['serakowski', 12, 5, 4, 'hold'], ['infantry', 9, 4], ['infantry', 9, 6], ['spear', 10, 3], ['spear', 10, 7], ['cannon', 10, 5, 0, 'guard'], ['cannon', 12, 3, 0, 'guard'], ['cannon', 12, 8, 0, 'guard'], ['musket', 11, 4, 0, 'guard'], ['musket', 11, 6, 0, 'guard'], ['cavalry', 11, 1], ['cavalry', 11, 9]],
  size: [6, 8], spots: [[2, 5], [2, 6], [1, 4], [1, 6], [3, 5], [2, 3]], choose: POLISH,
  win: 'serakowski',
  turns: [
    [1, [], B(null, '시에라코프스키는 수도원을 등지고 늪 뒤에 줄을 섰다. 다리는 끊었고, 언덕에는 대포를 올렸다.'), X('buxhoeveden', '마을의 오두막을 헐어 널빤지를 모았습니다. 주인에게는 지붕 값을 치르고요.')],
    [4, [weaken(0.86, 'cannon-1', 'musket-1', 'musket-2')], B(null, '병사들은 널빤지와 문짝을 늪에 깔고, 가벼운 대포를 어깨에 메고 건넜다.')],
    [7, [startle('poland'), come('cavalry-1', 'cavalry-2')], B(null, '폴란드군은 끝까지 줄을 흐트러뜨리지 않고 물러났다. 그날 밤 수보로프는 나무 아래에서 비스킷 하나를 먹고 망토를 덮었다.')],
  ],
});

// 1794년 9월 19일. 브레스트. 두 강을 걸어서 건너 옆을 쳤다.
export const brestFords = fight('브레스트의 두 강', 'poland', `
  rrr.....ffffff
  r.........ffff
  ...........fff
  ....f.......rr
  .............r
  ..............
  .............r
  ....f.......rr
  ...........fff
  r.........ffff
  rrr.....ffffff`, {
  us: '수보로프 군단', name: '시에라코프스키의 군대',
  me: [['suvorov', 1, 5], ['shevich', 2, 7]],
  foe: [['serakowski', 12, 5, 4, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 8, 7], ['cavalry', 9, 1], ['cavalry', 9, 9], ['musket', 10, 4], ['musket', 10, 6], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 6, 0, 'guard'], ['musket', 12, 4, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [1, 3]], choose: POLISH,
  win: 'serakowski', bonus: 12,
  turns: [
    [1, [], B(null, '새벽 두 시, 무하베츠강과 부크강을 허리까지 잠겨 건넜다. 성의 종이 요란하게 울렸다.'), X('shevich', '저쪽이 세 줄로 나뉘어 물러납니다. 걸어가는 산 같습니다. 기병으로 막아 보겠습니다!')],
    [4, [weaken(0.86, 'spear-1', 'spear-2', 'cannon-1', 'cannon-2')], B(null, '낫을 든 농부들이 대포 앞에 마주 서서 물러나지 않았다. 기병은 세 번 네 번 되풀이해 들이받았다.')],
    [7, [startle('poland'), weaken(0.87, 'serakowski')], B(null, '숲으로 가는 둑길의 다리마저 끊겼다. 빼앗은 깃발에는 ‘자유, 평등, 독립’이라고 적혀 있었다.')],
  ],
});

// 1794년 10월. 코빌카의 숲. 말에서 내려 칼로 싸운 기병
export const kobylkaWood = fight('코빌카의 숲', 'poland', `
  fff..ffff..fff
  ff....ff....ff
  f...........ff
  ....f....f...f
  ..............
  .............r
  ....f....f...f
  f...........ff
  ff....ff....ff
  fff..ffff..fff`, {
  us: '수보로프의 기병', name: '비셰프스키의 뒤쪽 부대',
  me: [['suvorov', 1, 4], ['isaevCossack', 2, 6]],
  foe: [['bischewski', 12, 5, 4, 'hold'], ['infantry', 8, 3], ['infantry', 8, 6], ['musket', 9, 2], ['musket', 9, 7], ['cavalry', 7, 4], ['cavalry', 7, 5], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 5, 0, 'guard'], ['infantry', 11, 3], ['infantry', 11, 7], ['musket', 12, 4, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 5], [1, 5], [1, 6], [1, 3]], choose: POLISH,
  win: 'bischewski',
  turns: [
    [1, [], B(null, '늪길에 보병과 대포는 뒤처지고, 숲에 닿은 것은 거의 기병뿐이었다.'), X('isaevCossack', '나무가 빽빽해 말로는 못 갑니다. 내려서 갈까요? 코사크가 걷는 건 십 년에 한 번입니다만.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-2')], B(null, '용기병과 흉갑기병이 말에서 내려 칼을 들고 숲으로 뛰어들었다.')],
    [7, [startle('poland')], B(null, '사로잡힌 이들은 며칠을 굶었다. 러시아 병사들은 제 빵을 반으로 갈라 나누어 주었다.')],
  ],
});

// 1794년 11월 4일. 프라가. 싸움이 끝난 뒤 많은 주민이 죽었다.
export const pragaLines = fight('프라가의 방어선', 'poland', `
  ..c....c....rrr
  ..c.........rrr
  ..c....c....rrr
  .......c....rrr
  ..c.........rrr
  ..c....c.......
  ..c.........rrr
  .......c....rrr
  ..c....c....rrr
  ..c.........rrr
  ..c....c....rrr`, {
  theme: 'night', us: '일곱 줄기의 돌격대', name: '프라가 수비대',
  me: [['suvorov', 0, 5]],
  foe: [['zajaczek', 10, 5, 4, 'hold'], ['jasinskiJ', 7, 3, 4, 'guard'], ['berek', 7, 7, 3, 'guard'], ['musket', 2, 4, 0, 'guard'], ['musket', 2, 6, 0, 'guard'], ['spear', 4, 3], ['spear', 4, 7], ['infantry', 5, 4], ['infantry', 5, 6], ['cannon', 7, 5, 0, 'guard'], ['cannon', 7, 2, 0, 'guard'], ['cannon', 7, 8, 0, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 8]],
  size: [7, 8], spots: [[0, 4], [0, 6], [1, 5], [1, 4], [1, 6], [0, 3], [0, 7]], choose: POLISH,
  win: 'jasinskiJ berek zajaczek',
  turns: [
    [1, [], B('suvorov', '민가로 뛰어들지 마라. 무기 없는 사람을 치지 마라. 여자와 싸우지 말고, 아이를 건드리지 마라.')],
    [4, [weaken(0.85, 'musket-1', 'musket-2', 'spear-1', 'spear-2')], B(null, '늑대 구덩이에 발을 내리고 울타리를 넘었다. 유대인 자원병 오백 명은 물러나지 않고 거의 모두 쓰러졌다.'), X('berek', '이 도시는 우리가 태어난 곳이다. 여기 말고 어디에서 죽겠는가!')],
    [7, [startle('poland'), weaken(0.88, 'zajaczek')], B(null, '집에서 총알이 날아오자 명령은 잊혔다. 군사와 주민, 남자와 여자와 아이가 가리지 않고 죽었다. 강을 건너려던 배도 가라앉았다.'), G('명령서에 적었다. 분명히 적었다. …그런데 아무도 읽지 않았구나.')],
  ],
});
