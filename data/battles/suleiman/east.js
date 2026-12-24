import { G, L, M, W, X, come, fight, startle, weaken } from './kit.js';

// 1534년 바그다드로 가는 산길부터 1548년 반까지, 그리고 그 사이에 다시 간 헝가리

// 1534년 가을. 하마단을 넘는 눈길
export const snowPass = fight('자그로스의 눈길', 'safavid', `
  mmm...f..mmmmm
  mm.........mmm
  m...m...m....m
  ....mm..mm....
  ..............
  .....m...m....
  m...mm..mm...m
  mm...........m
  mmm...f....mmm
  mmmm....mmmmmm`, {
  names: { cavalry: '키질바시 기병', horsearcher: '키질바시 궁기병', archer: '산길의 활잡이' }, theme: 'snow', build: 'islam',
  me: [['suleiman', 1, 4], ['ibrahimP', 2, 3], ['nasuhM', 2, 5]],
  foe: [['mountainKhan', 9, 4, 7], ['horsearcher', 6, 2], ['horsearcher', 6, 7], ['cavalry', 7, 4], ['cavalry', 7, 5], ['archer', 8, 1, 0, 'guard'], ['archer', 9, 8, 0, 'guard'], ['cavalry', 11, 3], ['horsearcher', 11, 5], ['cavalry', 10, 7]],
  size: [7, 8], spots: [[2, 4], [3, 7], [3, 4], [1, 5], [3, 3]], choose: 'ilyasY ulamaP hamonM sinanM skenderC ayasP husrevB behramP',
  win: { reach: [[13, 3], [13, 4], [13, 5]], to: '산을 내려가는 길' }, bonus: 13,
  turns: [
    [1, [], M(null, '1534년 가을. 타브리즈에서 바그다드로 가는 길은 산과 눈과 진흙이었다. 짐승이 쓰러졌고, 끌 수 없게 된 대포는 바퀴를 태우고 땅에 묻었다.'), G('ibrahimP')('샤는 싸우러 나오지 않고 길목마다 기병만 보냅니다. 쫓지 말고 동쪽 끝의 내리막까지 가십시오.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('mountainKhan', '겨울이 우리 군대다. 굶고 얼게 두고, 뒤처지는 자만 베어라!')],
    [7, [come('mountainKhan', 'cavalry-3', 'horsearcher-3')], X('nasuhM', '지나온 곳마다 그려 두었습니다. 이 고개도 그릴 것입니다. 살아서 내려간다면요.')],
    [10, [weaken(0.85, 'mountainKhan'), startle('safavid')], M(null, '고개를 넘자 길이 열렸다. 바그다드의 사파비 총독은 싸우지 않고 도시를 떠났다.')],
  ],
});

// 1541년 8월. 강을 건너 달아나는 로겐도르프
export const riverNight = fight('부다, 강가의 밤', 'habsburg', `
  f....rrr...f..
  .....rrr......
  ..f...rr...cc.
  ......rr...c..
  ......cc......
  ......cc......
  ......rr...c..
  ..f...rr...cc.
  .....rrr......
  f....rrr...f..`, {
  theme: 'night', names: { spear: '독일 장창병', infantry: '독일 보병', musket: '독일 총병', cavalry: '독일 기병' },
  me: [['suleiman', 1, 5], ['yahyaoglu', 3, 2], ['sokolluM', 2, 4]],
  foe: [['rogendorf', 9, 5, 7, 'guard'], ['fieldGunner', 10, 4, 6, 'hold'], ['spear', 5, 4], ['spear', 5, 5], ['infantry', 4, 6], ['infantry', 5, 3], ['musket', 5, 6], ['infantry', 8, 4, 0, 'guard'], ['cavalry', 9, 3], ['cavalry', 9, 7], ['cannon', 10, 6, 0, 'hold']],
  size: [8, 9], spots: [[2, 5], [2, 6], [1, 4], [3, 3], [2, 3], [1, 6]], choose: 'ilyasY orhanT nasuhM hadimSP hamonM rustemP ulamaP karaAhmed',
  win: 'rogendorf fieldGunner', bonus: 13,
  turns: [
    [1, [], M(null, '1541년 8월. 늙은 빌헬름 폰 로겐도르프가 부다를 에워싸고 보름을 머뭇거리는 사이 술탄의 본대가 닿았다. 로겐도르프는 밤을 타고 강 건너 페슈트로 군대를 옮기기 시작했다.'), G('yahyaoglu')('기병과 대포가 먼저 건넜습니다. 이쪽에는 보병만 남았습니다. 다리 위의 두 칸으로 건너십시오.')],
    [3, [startle('habsburg')], M(null, '기다리던 오스만군이 강가에 남은 보병에게 달려들었다. 거의 다 쓰러졌다.')],
    [6, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('rogendorf', '열두 해 전에는 빈의 벽 위에서 저들을 내려다보았는데, 오늘은 내가 물가에 서 있군.')],
    [9, [weaken(0.85, 'rogendorf', 'fieldGunner')], M(null, '오스만군은 페슈트까지 따라 건넜다. 로겐도르프는 상처를 입고 얼마 뒤 숨졌다.')],
  ],
});

// 1543년 여름. 에스테르곰
export const esztergom = fight('에스테르곰, 강 위의 바위', 'habsburg', `
  rrrrrrrrrrrrr
  rrr..cccc.rrr
  r...cc..cc..r
  ....c....c...
  ..f..........
  ....c....c...
  ....cc..cc...
  ..f...cc.....
  .f.........f.
  ....f....f...`, {
  names: { infantry: '이탈리아 보병', spear: '독일 장창병', musket: '에스파냐 총병' },
  me: [['suleiman', 1, 5], ['sokolluM', 2, 6], ['orhanT', 1, 7]],
  foe: [['salamancaF', 7, 3, 7, 'guard'], ['musket', 5, 3], ['musket', 5, 5], ['infantry', 5, 4], ['spear', 6, 5], ['infantry', 6, 3], ['infantry', 8, 5], ['spear', 8, 4], ['musket', 7, 6], ['cannon', 8, 3, 0, 'hold']],
  size: [8, 9], spots: [[3, 5], [3, 4], [2, 5], [2, 4], [3, 7], [1, 4]], choose: 'ilyasY nasuhM karaAhmed ulamaP hamonM rustemP hadimSP yahyaoglu',
  win: 'salamancaF', bonus: 12,
  turns: [
    [1, [], M(null, '1543년, 술레이만이 다시 헝가리로 왔다. 첫 번째 목표는 강가의 바위 위에 앉은 대주교의 도시 에스테르곰이었다.'), G('orhanT')('대포는 강과 산에 들어가지 못합니다. 앞에 선 부대가 총병의 눈길을 끌어 주면 제가 세 칸 밖에서 벽을 때리겠습니다.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1')], X('salamancaF', '이탈리아 사람도 독일 사람도 에스파냐 사람도 오늘은 한 벽을 지킨다. 물통을 채워라!')],
    [7, [startle('habsburg')], L(null, '포탄 하나가 대성당의 금빛 십자가를 떨어뜨렸다고 전한다. 이를 본 술탄이 에스테르곰은 우리 것이라고 말했다는 이야기가 있다.')],
    [9, [weaken(0.85, 'salamancaF')], W(null, '두 주일쯤 지나 수비대는 떠나도 좋다는 약속을 받고 문을 열었다. 8월 10일이었다.')],
  ],
});

// 왕들의 도시 세케슈페헤르바르
export const fehervar = fight('왕들의 도시', 'hungary', `
  .f..rr.cccccc.
  ....rrrcc...cc
  ..f..rrc.....c
  .....rrc.....c
  .............c
  .....rrc.....c
  ..f..rrc.....c
  ....rrrcc...cc
  .f..rr.cccccc.
  ..f..rr......f`, {
  names: { infantry: '도시 민병', spear: '독일 장창병', musket: '이탈리아 총병', cavalry: '후사르 기병' },
  me: [['suleiman', 1, 4], ['sokolluM', 2, 3], ['karaAhmed', 2, 5]],
  foe: [['varkocs', 8, 4, 7], ['cavalry', 7, 4], ['cavalry', 9, 4], ['infantry', 8, 3], ['infantry', 8, 5], ['spear', 9, 3], ['spear', 9, 5], ['musket', 8, 2, 0, 'guard'], ['musket', 8, 6, 0, 'guard'], ['infantry', 10, 4, 0, 'guard'], ['cannon', 11, 4, 0, 'hold']],
  size: [8, 9], spots: [[3, 4], [3, 3], [3, 5], [1, 3], [1, 5], [3, 6]], choose: 'ilyasY nasuhM orhanT ulamaP hamonM rustemP hadimSP yahyaoglu',
  win: 'varkocs', bonus: 12,
  turns: [
    [1, [], W(null, '1543년 9월 2일. 헝가리 왕들이 왕관을 쓰고 묻히던 늪 속의 도시. 마지막 돌격이 도시의 문 앞까지 밀려왔다.'), G('sokolluM')('늪이 깊습니다. 둑길 하나가 문으로 이어집니다. 수비대장이 문밖으로 나온 지금 잡아야 합니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('varkocs', '벽 안에서 죽기는 싫다. 문을 열어라, 내가 길을 치우고 오마!')],
    [6, [], L(null, '바르코치가 돌아왔을 때 겁먹은 시민들이 문을 이미 닫은 뒤였다고 전한다. 그는 닫힌 문 앞에서 끝까지 싸우다 쓰러졌다.')],
    [8, [weaken(0.84, 'varkocs', 'cavalry-1', 'cavalry-2'), startle('hungary')], L(null, '이튿날 도시는 항복했다. 바르코치의 용기를 들은 술탄이 그를 예를 갖추어 묻게 했다는 이야기도 전한다.')],
  ],
});

// 1548년 8월. 호숫가 바위산의 반
export const van = fight('호숫가의 바위산, 반', 'safavid', `
  rrr...f...mmm.
  rr....cccccmm.
  rr...cc...ccm.
  r....c.....cm.
  r..........cm.
  r....c.....cm.
  rr...cc...ccm.
  rr....cccccmm.
  rrr..f....mmm.
  rrr....f...mm.`, {
  names: { infantry: '반의 수비병', cavalry: '키질바시 기병', archer: '벽 위의 활잡이', musket: '벽 위의 총병' }, build: 'islam',
  me: [['suleiman', 2, 4], ['ulamaP', 3, 3], ['elkasM', 3, 6]],
  foe: [['vanWarden', 9, 4, 7, 'guard'], ['infantry', 6, 4], ['infantry', 6, 3], ['infantry', 6, 5], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['musket', 8, 3], ['musket', 8, 5], ['cavalry', 8, 4], ['cavalry', 9, 3], ['cannon', 10, 4, 0, 'hold']],
  size: [8, 9], spots: [[3, 4], [3, 5], [4, 3], [4, 5], [4, 2], [4, 6]], choose: 'ilyasY orhanT rustemP nasuhM karaAhmed hamonM semsiA',
  win: 'vanWarden', bonus: 12,
  turns: [
    [1, [], M(null, '1548년. 샤 타흐마스프의 아우 엘카스 미르자가 오스만으로 넘어왔다. 술레이만은 그를 앞세우고 두 번째로 동쪽 원정에 나섰다.'), G('ulamaP')('저 바위산 위가 반 성입니다. 호수 쪽에서는 오를 길이 없으니 서쪽 문을 두드려야 합니다.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('vanWarden', '엘카스 미르자, 형님의 빵을 먹고 자란 사람이 형님의 성을 치러 왔소?')],
    [6, [], X('elkasM', '그 빵에는 늘 독이 들었을까 살펴야 했다. 너는 모른다.')],
    [9, [weaken(0.84, 'vanWarden', 'musket-1', 'musket-2'), startle('safavid')], W(null, '열흘 가까운 포격 끝에 8월 25일 반이 문을 열었다. 이때부터 반은 오스만의 동쪽 끝이 되었다.')],
  ],
});
