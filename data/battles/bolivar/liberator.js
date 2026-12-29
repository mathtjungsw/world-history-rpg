import { record, oral } from '../../stories/lines.js';
import { G, P, X, come, fight, startle, weaken } from './kit.js';

// 1812년 12월부터 1814년 6월까지. 막달레나강에서 카라카스까지 올라갔다가 다시 밀려난 싸움.

// 막달레나강을 거슬러 오르다 치리과나의 부대를 깨뜨린다.
export const chiriguana = fight('사파토사 늪의 추격', `
  ff..rr....ff
  f...rrr....f
  ....rrr..f..
  .f...rr.....
  .....rr...c.
  ..........cc
  .....rr...c.
  .f...rr.....
  f...rrr..f..
  ff..rr....ff`, {
  me: [['bolivar', 2, 5], ['ribas', 3, 4]],
  foe: [['magdalenaCaptain', 10, 5, 4], ['musket', 7, 4], ['infantry', 7, 5], ['infantry', 8, 3], ['infantry', 8, 7], ['musket', 9, 6], ['cannon', 11, 5, 0, 'hold']],
  size: [4, 5], spots: [[3, 5], [3, 6], [2, 4]], choose: 'palacios briceno montillaM carabano',
  win: 'magdalenaCaptain', bonus: 9,
  turns: [
    [1, [startle('spain')], record('콜롬비아 공화국은행 · 독립 전쟁과 막달레나강',null,'1813년 1월 1일. 볼리바르의 군대가 엘방코에서 물러난 왕당파를 따라잡았다. 치리과나로 가려던 병력은 사파토사 늪을 끼고 돌아가던 중이었다.'), G('ribas')('놀란 적은 한 차례 움직이지 못하네. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르게.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], X('magdalenaCaptain', '저 셔츠 바람의 무리가 군대라고? 강으로 도로 밀어 넣어라!')],
    [6, [weaken(0.9, 'magdalenaCaptain')], X('bolivar', '배와 총을 태우지 마라. 다음 마을까지 저것을 타고 간다.')],
  ],
});

// 코레아가 미사를 보다가 달려 나온다.
export const cucuta = fight('쿠쿠타의 언덕', `
  mm..f...f..mm
  m...........m
  ..f...mm.....
  .....mm....c.
  .........f.cc
  ............c
  .........f.cc
  .....mm....c.
  ..f...mm.....
  m...........m`, {
  me: [['bolivar', 2, 5], ['ribas', 3, 4]],
  foe: [['correa', 10, 5, 5], ['musket', 8, 4], ['infantry', 7, 5], ['infantry', 8, 6], ['cavalry', 9, 2], ['infantry', 9, 8], ['musket', 10, 3], ['cannon', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[3, 5], [3, 6], [2, 4], [2, 6]], choose: 'girardot palacios briceno elhuyar carabano montillaM',
  win: 'correa', bonus: 10,
  turns: [
    [1, [come('infantry-1', 'infantry-2', 'cavalry-1')], P(null, '1813년 2월 28일. 산호세 데 쿠쿠타에서 미사를 보던 코레아가 전초가 무너졌다는 소식을 듣고 달려 나왔다. 언덕 위의 적은 몇 명 되지 않아 보였다.'), X('correa', '저것은 앞서 온 부대일 뿐이다. 본대가 오기 전에 쓸어버려라!')],
    [2, [], X('bolivar', '본대라… 우리가 전부라는 것을 저 사람은 모르는군.')],
    [6, [weaken(0.86, 'correa', 'infantry-1', 'infantry-2'), startle('spain')], P(null, '싸움은 네 시간을 끌었다. 총검을 앞세운 돌격에 왕당파가 무너졌고, 다친 코레아는 가까스로 사로잡히는 것을 면했다.')],
  ],
});

// 들판에서 여섯 시간 동안 물러나는 이스키에르도를 쫓는다.
export const taguanes = fight('타과네스 들판의 여섯 시간', `
  ....f.......f..
  ..............f
  ...............
  ....f....f.....
  ...............
  ...............
  .....f.....f...
  ...............
  ..............f
  f....f.......ff`, {
  me: [['bolivar', 2, 5], ['girardot', 3, 4]],
  foe: [['izquierdo', 11, 5, 5], ['infantry', 8, 4], ['infantry', 8, 6], ['musket', 9, 5], ['infantry', 9, 3], ['musket', 10, 7], ['cavalry', 9, 1], ['cannon', 11, 4, 0, 'guard']],
  size: [6, 7], spots: [[3, 5], [3, 6], [2, 4], [2, 6], [2, 7]], choose: 'elhuyar urdaneta palacios briceno ricaurte ribas villapol',
  win: 'izquierdo', bonus: 11,
  turns: [
    [1, [], P(null, '1813년 7월 31일. 새벽 두 시에 기병이 적을 찾았다. 물러나던 이스키에르도의 천 명이 타과네스 들판에서 줄을 섰다.'), G('girardot')('들판이 넓습니다. 옆으로 돌아 발렌시아로 가는 길을 끊는 척하면 저들은 물러날 수밖에 없습니다.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('izquierdo', '줄을 흐트러뜨리지 마라. 발렌시아까지만 가면 된다. 한 발씩, 천천히!')],
    [7, [weaken(0.84, 'izquierdo', 'infantry-1', 'infantry-2', 'infantry-3'), startle('spain')], P(null, '왕당파는 여섯 시간 동안 줄을 지키며 물러났다. 그러다 옆에서 다시 나타난 기병에 줄이 깨졌고, 그 부대는 거의 사라졌다. 이스키에르도는 크게 다쳐 숨을 거두었다.')],
  ],
});

// 히라르도트가 깃발을 들고 언덕을 오른다.
export const barbula = fight('바르불라 언덕의 깃발', `
  ff..f..mm.m.f
  f......m...mm
  ....f...mc...
  ..........c..
  ......f.m....
  .........c...
  ......f.m....
  ..........c..
  ....f...mc...
  f......m...mm`, {
  me: [['bolivar', 1, 5], ['girardot', 3, 5]],
  foe: [['monteverde', 11, 5, 5, 'guard'], ['musket', 9, 5, 0, 'guard'], ['musket', 10, 3, 0, 'guard'], ['musket', 10, 7, 0, 'guard'], ['infantry', 9, 3], ['infantry', 9, 7], ['infantry', 7, 5], ['cannon', 11, 4, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 4], [3, 6], [2, 5]], choose: 'urdaneta elhuyar palacios briceno ricaurte ribas villapol',
  win: 'monteverde', bonus: 11,
  turns: [
    [1, [], record('베네수엘라 역사사전 · 바르불라 전투',null,'1813년 9월 30일. 몬테베르데 휘하 보바디야의 부대가 바르불라 언덕에 버티고 있었다. 적을 평지로 꾀어내려던 볼리바르는 세 부대를 올려보내기로 했다.'), X('girardot', '제가 가운데로 오르겠습니다. 깃발은 제가 들지요.')],
    [4, [startle('spain')], P(null, '왕당파는 한 차례 총을 쏘고는 달아나기 시작했다.')],
    [7, [weaken(0.88, 'monteverde')], X('bolivar', '언덕 꼭대기에 우리 깃발이 섰다. 그런데… 깃발을 든 사람이 보이지 않는다.')],
  ],
});

// 카라카스의 학생들이 버티던 비히리마로 간다.
export const vigirima = fight('비히리마 고지의 학생들', `
  mm..m..m...mm
  m...c...c...m
  .f.....m.....
  ......m....f.
  ..f.....c....
  .........c...
  ..f.....c....
  ......m....f.
  .f.....m.....
  m...c...c...m`, {
  me: [['bolivar', 1, 5], ['ribas', 3, 4]],
  foe: [['salomon', 10, 5, 5, 'guard'], ['musket', 8, 1, 0, 'guard'], ['musket', 8, 9, 0, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['musket', 9, 5, 0, 'guard'], ['infantry', 10, 3], ['infantry', 10, 7], ['cannon', 11, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [3, 5], [3, 6]], choose: 'elhuyar palacios briceno villapol ricaurte urdaneta montillaM',
  win: 'salomon', bonus: 12,
  turns: [
    [1, [], record('베네수엘라 역사사전 · 비히리마 전투',null,'1813년 11월 23일 저녁. 볼리바르가 증원군을 이끌고 비히리마에 닿았다. 리바스의 보병과 기병, 학생 부대가 살로몬의 왕당파를 막고 있었다.'), G('ribas')('이 아이들은 지난주까지 라틴어를 외웠네. 앞에는 우리가 서세.')],
    [4, [startle('spain')], record('베네수엘라 역사사전 · 비히리마 전투',null,'25일, 리바스가 최종 공격을 지휘했다. 그가 중앙에서 전진하는 동안 두 부대가 양쪽 고지로 올라갔다.')],
    [8, [weaken(0.86, 'salomon', 'infantry-1', 'infantry-2')], P(null, '양쪽 고지를 잃은 살로몬은 어둠을 타고 푸에르토카베요로 물러났다.')],
  ],
});

// 이름을 빼앗긴 부대가 이름을 얻는다.
export const araure = fight('아라우레의 이름 없는 부대', `
  ff..f....ff.fff
  f........f...ff
  ....f..rr......
  .......rrr..f..
  ....f..rrr.....
  ...............
  .......rr......
  ..f.........f..
  f........f...ff
  ff..f....ff.fff`, {
  me: [['bolivar', 1, 5], ['urdaneta', 3, 5]],
  foe: [['ceballos', 12, 5, 6, 'guard'], ['yanez', 11, 7, 6], ['infantry', 10, 5], ['infantry', 10, 7], ['musket', 11, 4, 0, 'guard'], ['cavalry', 9, 7], ['cavalry', 10, 1], ['cannon', 13, 5, 0, 'hold'], ['musket', 12, 6]],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [3, 4], [3, 6], [1, 6]], choose: 'elhuyar campoElias palacios briceno villapol ricaurte ribas montillaM',
  win: 'ceballos yanez', bonus: 13,
  turns: [
    [1, [], P(null, '1813년 12월 5일. 세바요스와 야녜스의 삼천오백 명이 숲을 등지고 연못을 앞에 두고 섰다. 싸우지 말라는 명령을 어긴 앞선 부대가 볼리바르가 오기도 전에 무너졌다.'), X('urdaneta', '저 뒤의 부대에는 깃발이 없습니다. 바르키시메토에서 달아났다고 장군께서 이름을 거두셨지요.'), X('bolivar', '이름을 찾고 싶다면 저 앞에 있다고 전하게.')],
    [4, [come('yanez', 'cavalry-1', 'cavalry-2')], X('yanez', '아푸레의 창기병아, 말발굽으로 밟아라!')],
    [8, [weaken(0.84, 'ceballos', 'yanez'), startle('spain')], P(null, '이름 없는 부대가 대포 앞으로 똑바로 걸어 들어갔다. 왕당파는 대포 열 문과 천 명을 잃고 흩어졌다. 그 부대는 이날 “아라우레의 승리자”라는 이름을 받았다.')],
  ],
});

// 볼리바르의 농장이 싸움터가 된다.
export const sanMateo = fight('산마테오 농장', `
  mmm..m...f....
  mm.........f..
  m.cc...rr.....
  ..cc...rr..f..
  .......r......
  .c............
  .......r......
  ..cc...rr..f..
  m.cc...rr.....
  mm.........f..`, {
  me: [['bolivar', 1, 5], ['villapol', 3, 3]],
  foe: [['boves', 11, 5, 6], ['cavalry', 9, 4, 0, 'advance'], ['cavalry', 9, 6, 0, 'advance'], ['cavalry', 10, 3, 0, 'advance'], ['cavalry', 10, 7], ['cavalry', 11, 1], ['infantry', 9, 5], ['cavalry', 12, 8], ['infantry', 12, 4]],
  size: [7, 8], spots: [[3, 5], [3, 7], [3, 8], [2, 4], [2, 6], [3, 4]], choose: 'campoElias palacios ricaurte briceno montillaM elhuyar cedeno marino', name: '보베스군', names: { cavalry: '야네로 기병', infantry: '보베스군 보병' },
  win: 'boves', bonus: 13,
  turns: [
    [1, [], P(null, '1814년 2월 28일. 볼리바르는 어릴 때 살던 산마테오 농장에 진을 쳤다. 말 탄 초원 사람들을 언덕으로 끌어들이려는 것이었다. 보베스의 칠천 명은 거의 다 기병이었다.'), G('villapol')('말은 산에 오르지 못합니다. 담장과 언덕을 끼고 기다리면 저들이 스스로 와서 부딪칩니다.')],
    [3, [come('boves', 'cavalry-4', 'cavalry-5')], X('boves', '저 집에 카라카스의 도련님이 있다! 먼저 넘는 자에게 집을 통째로 주마!')],
    [7, [weaken(0.85, 'boves', 'cavalry-1', 'cavalry-2')], P(null, '하루 종일 이어진 싸움 끝에 보베스가 다쳐서 언덕으로 물러났다. 볼리바르도 비야폴을 잃었고, 캄포 엘리아스는 다친 지 보름 만에 숨졌다.')],
  ],
});

// 화약고를 지키던 리카우르테
export const ingenio = fight('화약고의 리카우르테', `
  mmmcc..m..f...
  mm.cc.......f.
  m....m........
  ..f....rr..f..
  .cc....rr.....
  .c............
  .cc....rr.....
  ..f....rr..f..
  m.........f...
  mm...f......ff`, {
  me: [['bolivar', 1, 5], ['ricaurte', 4, 1]],
  foe: [['boves', 11, 5, 6], ['cavalry', 9, 5, 0, 'advance'], ['cavalry', 9, 3, 0, 'advance'], ['cavalry', 9, 7, 0, 'advance'], ['infantry', 8, 1], ['infantry', 9, 0], ['infantry', 9, 1], ['cavalry', 10, 8], ['cavalry', 12, 4], ['musket', 11, 2]],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 5], [3, 4], [3, 6]], choose: 'palacios montillaM briceno elhuyar cedeno marino bermudez', name: '보베스군', names: { cavalry: '야네로 기병', infantry: '화약고로 가는 보병', musket: '보베스군 총병' },
  win: 'boves', bonus: 13,
  turns: [
    [1, [], P(null, '1814년 3월 25일. 보베스가 온 줄을 두드리는 사이, 따로 뽑은 부대가 소리 없이 산을 돌았다. 다친 사람들이 누운 집과 화약고가 그 앞에 있었다. 지키는 사람은 보고타의 젊은 장교 리카우르테였다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], X('ricaurte', '다친 사람을 모두 옮겨라. 너희도 내려가라. 이 집에는 나 하나면 된다.')],
    [7, [{ type: 'hurt', unit: 'infantry-1', rate: 0.6 }, { type: 'hurt', unit: 'infantry-2', rate: 0.6 }, { type: 'hurt', unit: 'infantry-3', rate: 0.6 }, startle('spain'), weaken(0.85, 'boves')], oral('산마테오의 리카우르테 전승',null,'적이 집 안으로 밀려들 때 굉음이 골짜기를 흔들었다. 널리 알려진 이야기에서는 리카우르테가 화약에 직접 불을 붙였다고 전한다. 그의 마지막 순간은 다르게 전해지기도 한다.')],
  ],
});

// 첫 번째 카라보보
export const carabobo1814 = fight('카라보보의 첫 싸움', `
  ff....mm....mm
  f......m.....m
  ..........m...
  ....f......c..
  ..........m...
  ..............
  ..........m...
  ....f......c..
  ..........m...
  f......m.....m`, {
  me: [['bolivar', 1, 5], ['urdaneta', 3, 5]],
  foe: [['cajigal', 12, 5, 6, 'guard'], ['ceballos', 11, 3, 5], ['calzada', 11, 7, 5], ['infantry', 9, 5], ['infantry', 9, 3], ['infantry', 9, 7], ['musket', 11, 5, 0, 'guard'], ['cavalry', 8, 2], ['cavalry', 8, 8], ['cannon', 13, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [3, 4], [3, 6], [1, 6]], choose: 'marino palacios bermudez valdesM ribas briceno elhuyar cedeno',
  win: 'cajigal ceballos calzada',
  turns: [
    [1, [], P(null, '1814년 5월 28일. 볼리바르의 오천 명과 카히갈의 군대가 카라보보 들판에서 만났다. 오른쪽에 베르무데스, 왼쪽에 발데스, 가운데에 플로렌시오 팔라시오스가 섰다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1')], X('cajigal', '나는 보베스와 다르다. 줄을 지키고 군인답게 싸워라.')],
    [8, [weaken(0.85, 'cajigal', 'ceballos', 'calzada'), startle('spain')], P(null, '싸움은 오후 한 시에 시작해 네 시에 끝났다. 언덕으로 밀려난 카히갈은 대포와 깃발 아홉 개, 말 사천 필을 두고 달아났다.')],
  ],
});

// 불길한 라푸에르타. 이길 수 없는 싸움에서 빠져나온다.
export const laPuerta = fight('라푸에르타의 골짜기', `
  mmmm..mmm..mmm
  mm......m...mm
  m.f..........m
  ....f..f......
  ..............
  .........f....
  ....f.........
  m.f....f.....m
  mm......m...mm
  mmmm..mmm..mmm`, {
  me: [['bolivar', 9, 4], ['marino', 10, 5]],
  foe: [['boves', 12, 4, 7], ['moralesF', 11, 8, 5], ['cavalry', 11, 2, 0, 'advance'], ['cavalry', 12, 5, 0, 'advance'], ['cavalry', 7, 2], ['cavalry', 7, 7], ['cavalry', 5, 4], ['infantry', 3, 3, 0, 'guard'], ['infantry', 3, 6, 0, 'guard']],
  size: [6, 7], spots: [[8, 4], [8, 5], [9, 5], [8, 3], [9, 6]], choose: 'palacios ribas briceno bermudez cedeno valdesM montillaM', name: '보베스군', names: { cavalry: '야네로 기병', infantry: '보베스군 보병' },
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '카라카스로 가는 서쪽 길' }, bonus: 10,
  turns: [
    [1, [], P(null, '1814년 6월 15일. 마리뇨가 라푸에르타에서 보베스의 적은 군대를 보고 나아가려 할 때 볼리바르가 달려와 지휘를 맡았다. 물러나자고 했으나 이미 늦었다. 골짜기마다 기병이 숨어 있었다.'), G('marino')('적을 다 물리칠 수는 없네. 자네가 서쪽 길에 닿으면 이 전투는 끝나. 앞을 막은 자만 치우게!')],
    [3, [come('boves', 'moralesF', 'cavalry-3', 'cavalry-4')], X('boves', '카히갈이 카라보보에서 잃은 무기와 깃발과 명예를 내가 도로 찾아 주마!')],
    [6, [], P(null, '공화국 군대의 절반이 이 골짜기에서 사라졌다. 볼리바르의 비서 테바르도 돌아오지 못했다.')],
  ],
});
