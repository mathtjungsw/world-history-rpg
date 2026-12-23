import { F, G, I, come, fight, startle, weaken } from './kit.js';

// 1777년. 뉴욕 북쪽. 버고인이 호수를 따라 내려오고, 서쪽에서는 세인트레저가 왔다. 워싱턴은 남쪽에 묶여 있어 군사와 장수를 떼어 보냈다.

// 1777년 4월 27일. 리지필드. 베네딕트 아널드
export const ridgefield = fight('리지필드의 짐수레 담', 'crown', `
  f....m......f
  ....mm....f..
  ...f.........
  .........f...
  ..........f..
  .............
  ...f.........
  ....mm...f...
  f....m......f`, {
  ours: '코네티컷 민병',
  me: [['arnold', 3, 4], ['wooster', 10, 1]],
  foe: [['tryon', 11, 5, 3, 'guard'], ['infantry', 8, 4], ['infantry', 8, 5], ['infantry', 7, 2], ['musket', 9, 3], ['musket', 9, 6], ['cannon', 11, 4, 0, 'hold'], ['infantry', 7, 7]],
  size: [6, 7], spots: [[3, 3], [3, 5], [2, 4], [4, 4], [2, 3]], choose: 'thacher lamb greeneC dearborn putnam heath glover weedon',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1777년 4월. 트라이언이 2천 명으로 코네티컷의 댄버리를 불태웠다. 예순여덟의 우스터 장군이 뒤를 쫓고, 마침 집에 들렀던 아널드가 5백 명으로 앞길을 막았다.'), G('arnold')('짐수레와 돌로 길을 막았다. 오른쪽은 집, 왼쪽은 바위다. 배로 돌아가려는 자들이니 오래 붙잡을수록 이긴다.')],
    [3, [weaken(0.88, 'wooster')], I('wooster', '가자, 내 아들들아! 저따위 되는대로 쏘는 총에 겁먹지 마라!'), I(null, '그 말을 하던 우스터가 총에 맞았다.')],
    [5, [come('tryon')], I(null, '아널드의 말이 쓰러지고 발이 등자에 걸렸다. 총검을 겨누고 달려온 왕당파가 “넌 내 포로다!” 하고 외쳤다. 아널드는 “아직 아니다!”라며 권총을 쏘고 숲으로 뛰어들었다.')],
  ],
});

// 1777년 7월 7일. 허버드턴. 세스 워너
export const hubbardton = fight('허버드턴의 뒷막이', 'crown', `
  mm...f.....mm
  m.....f....fm
  ...f.........
  .........f...
  ..f..........
  .......f.....
  f............
  m...f......fm
  mm......f.fmm`, {
  theme: 'fog', ours: '뒤를 맡은 군사',
  me: [['warnerS', 2, 3], ['francisE', 4, 4]],
  foe: [['fraserS', 10, 4, 3], ['riedesel', 11, 6, 2, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['musket', 9, 2], ['musket', 9, 6], ['infantry', 11, 5, 0, 'guard']],
  size: [5, 6], spots: [[3, 3], [3, 5], [2, 4], [2, 5]], choose: 'thacher stclair poor dearborn stark learned lamb',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1777년 7월. 버고인이 슈거힐 꼭대기에 대포를 올리자 타이컨더로가는 버틸 수 없게 되었다. 세인트클레어는 밤에 요새를 비웠다. 뒤를 맡은 워너와 프랜시스가 7일 아침 허버드턴에서 따라잡혔다.'), G('warnerS')('본대가 고개를 넘을 때까지만 막읍시다. 언덕의 통나무 담에 붙으면 저들도 쉽게 못 옵니다.')],
    [4, [weaken(0.88, 'francisE')], I(null, '통나무와 나무 뒤에서 쏘는 총에 프레이저가 밀리기 시작했다. 그때 앞장서 싸우던 프랜시스가 쓰러졌다.')],
    [6, [come('riedesel', 'infantry-3')], I(null, '북을 치고 깃발을 날리며 리데젤의 독일군이 숲에서 나왔다. 워너의 군사는 흩어져 산으로 들어갔다.')],
  ],
});

// 1777년 8월 6일. 오리스카니. 니컬러스 허키머
export const oriskany = fight('오리스카니의 너도밤나무', 'nations', `
  fffmmf.ffmmfff
  ff.ff.....ffff
  f...ff.....fff
  ff.........fff
  f......f.....f
  ff...........f
  fff......f..ff
  ff..ff.....fff
  ffmm.f..ffmmff`, {
  name: '모호크·왕당파', names: { infantry: '모호크 전사', musket: '왕당파 총병' }, ours: '트라이언 민병',
  me: [['herkimer', 6, 4]],
  foe: [['brant', 10, 2, 3], ['johnsonJ', 11, 4, 2], ['butlerJ', 10, 6, 1], ['infantry', 3, 2], ['infantry', 3, 6], ['infantry', 8, 1], ['infantry', 8, 7], ['musket', 11, 5], ['infantry', 1, 4]],
  size: [6, 7], spots: [[5, 4], [6, 3], [6, 5], [7, 5], [5, 5], [7, 3]], choose: 'thacher gansevoort willett clintonJ dearborn poor learned daytonE lamb',
  win: { hold: 9 },
  turns: [
    [1, [], F(null, '1777년 8월 6일. 허키머가 8백 농부를 이끌고 에워싸인 스탠윅스 요새를 도우러 갔다. 신호를 기다리자는 그를 젊은 장교들이 겁쟁이라 불렀다. 늪이 있는 골짜기에서 브랜트의 덫이 닫혔다.'), G('herkimer')('…그래서 기다리자고 했던 걸세. 둥글게 모여서 등을 맞대게. 나무 하나에 둘씩! 하나가 쏘면 하나는 재워 두게.')],
    [3, [weaken(0.92, 'herkimer')], F(null, '첫 사격에 허키머의 말이 죽고 다리가 부서졌다. 그는 안장을 너도밤나무 아래에 놓게 하고 기대앉아, 담배를 피우며 끝까지 지휘했다.')],
    [5, [], F(null, '천둥이 치고 비가 억수같이 쏟아졌다. 젖은 총을 쏠 수 없게 되자 도끼와 칼과 총검으로 싸웠다.')],
    [8, [], F(null, '양쪽 모두 셋에 하나를 잃었다. 전사들이 먼저 물러났다. 한편 오네이다와 투스카로라 사람들은 아메리카를 도왔다. 여섯 부족의 오랜 동맹이 이 전쟁에서 둘로 갈라졌다.')],
  ],
});

// 1777년 8월 6일. 스탠윅스 요새. 피터 간스보트와 마리너스 윌렛
export const stanwix = fight('스탠윅스 요새의 깃발', 'loyalist', `
  f...f......f..
  ....cccc......
  ....c..c...f..
  ...........f..
  ....c..c......
  ....cccc....f.
  f.......f.....
  ..f...........
  f....f.....f..`, {
  bonus: 7, name: '왕당파',
  me: [['willett', 7, 3], ['gansevoort', 5, 3]],
  foe: [['johnsonJ', 11, 6, 2, 'hold'], ['stleger', 12, 3, 3, 'guard'], ['infantry', 9, 4], ['infantry', 10, 5], ['musket', 10, 7], ['musket', 11, 4], ['infantry', 8, 7]],
  size: [5, 6], spots: [[6, 3], [6, 2], [6, 4], [8, 3]], choose: 'thacher lamb clintonJ dearborn poor learned greeneC',
  win: 'johnsonJ',
  turns: [
    [1, [], F(null, '같은 날, 숲에서 총성이 들리자 윌렛이 250명과 작은 대포로 요새 문을 나섰다. 존 존슨의 진영은 비어 있다시피 했다.'), G('willett')('저쪽 군사는 허키머를 치러 갔습니다. 돌아오기 전에 막사를 휩쓸고 물건을 싣고 옵시다!')],
    [3, [startle('loyalist')], F(null, '존슨의 군사는 강 건너로 쫓겨났다. 짐수레 일곱 대가 전리품을 가득 싣고 요새를 세 번 오갔다.')],
    [5, [], F(null, '요새에는 빼앗은 깃발 다섯이 걸렸다. 그 위에 흰 셔츠와 낡은 푸른 저고리, 어느 병사의 아내가 내놓은 붉은 치맛감으로 만든 새 깃발이 올라갔다. 별과 줄무늬의 깃발이 처음 싸움터에 걸린 날이었다고 피스크는 적었다.')],
  ],
});

// 1777년 8월 16일. 베닝턴. 존 스타크
export const bennington = fight('베닝턴, 몰리 스타크의 남편', 'hessian', `
  ff....rr..mmff
  f.....rr...mmf
  ......rr..ccc.
  ...f......c.c.
  ......rr..c.c.
  ......rr......
  ..f...rr...f..
  f.............
  ff...rr....f..
  fff..rr...ffff`, {
  bonus: 9, name: '브라운슈바이크군', names: { infantry: '브라운슈바이크 척탄병', musket: '왕당파 총병', cannon: '브라운슈바이크 포병' }, ours: '뉴햄프셔·그린산 민병',
  me: [['stark', 3, 4], ['warnerS', 3, 5]],
  foe: [['baum', 11, 3, 3, 'hold'], ['breymann', 13, 7, 4, 'guard'], ['infantry', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['cannon', 11, 4, 0, 'hold'], ['musket', 9, 7], ['infantry', 12, 8, 0, 'guard'], ['infantry', 13, 8, 0, 'guard']],
  size: [6, 7], spots: [[4, 3], [4, 4], [4, 6], [3, 3], [4, 7]], choose: 'thacher dearborn poor stclair learned allen salemPoor lamb',
  win: 'baum breymann',
  turns: [
    [1, [], F('stark', '저기 붉은 외투들이 있다! 밤이 되기 전에 저들이 우리 것이 되지 않으면, 몰리 스타크는 과부가 된다!'), G('warnerS')('바움은 언덕의 담 뒤에 있고, 뒤에서 브라이만이 올 겁니다. 앞의 것을 끝내고 숨을 골라 뒤의 것을 맞읍시다.')],
    [4, [], F(null, '농부 차림의 사람들이 셋씩 넷씩 언덕 뒤로 돌아갔다. 바움은 왕당파가 도우러 온 줄 알았다. 그들이 뒤에서 총을 쏘았다. 스타크는 두 시간의 소리가 끊임없는 천둥 같았다고 했다.')],
    [6, [come('breymann', 'infantry-2', 'infantry-3')], F(null, '바움이 쓰러지고 군사들이 흩어져 전리품을 줍던 때, 브라이만이 5백 명으로 나타났다. 지친 군사 앞에 워너의 연대가 때맞춰 달려왔다.')],
    [8, [], F(null, '천 명 가까운 적이 죽거나 잡혔다. 아군은 죽은 이가 열넷, 다친 이가 마흔둘이었다.')],
  ],
});

// 1777년 9월 19일. 프리먼 농장. 대니얼 모건
export const freeman = fight('프리먼 농장의 소총', 'crown', `
  ffff....ffff..
  ff........ff..
  f....cc.....f.
  ff...cc.......
  f.............
  ..............
  ff............
  f.......f...f.
  fff....ffff.ff`, {
  me: [['morgan', 2, 4], ['arnold', 2, 6]],
  foe: [['hamiltonJ', 9, 4, 3], ['burgoyne', 12, 4, 2, 'guard'], ['fraserS', 9, 1, 2, 'guard'], ['infantry', 7, 4], ['infantry', 7, 5], ['cannon', 10, 5, 0, 'hold'], ['musket', 8, 6], ['musket', 8, 2], ['infantry', 11, 6, 0, 'guard']],
  size: [7, 8], spots: [[2, 5], [3, 5], [2, 2], [3, 6], [2, 7], [3, 4]], choose: 'thacher dearborn poor learned kosciuszko gates stark lamb warnerS',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1777년 9월 19일. 워싱턴이 아껴 두던 모건의 소총 부대를 북쪽으로 보냈다. “그들에게 숲에서 원하는 만큼 싸우게 하시오.” 버고인이 프리먼 농장의 빈터로 나왔다.'), G('morgan')('나는 칠면조 부르는 피리를 붑니다. 흩어졌던 소총이 그 소리로 모이지요. 장교와 포병부터 겨누고, 총검이 오면 숲으로 들어가시오.')],
    [4, [], I(null, '모건의 소총이 적의 앞줄을 흩었지만 너무 신이 나 쫓다가 저희도 흩어졌다. 디어본의 보병과 다른 연대가 차례로 달려왔다.')],
    [7, [come('fraserS', 'burgoyne')], I(null, '해가 지자 리데젤이 강가에서 달려와 버고인을 구했다. 밤에 영국군이 빈터에 남았지만 많은 이를 잃고 한 걸음도 더 나아가지 못했다. 게이츠는 아널드에게 군사를 더 주지 않았고, 두 사람은 크게 다투었다.')],
  ],
});

// 1777년 10월 6일. 허드슨강의 두 요새. 조지 클린턴과 제임스 클린턴 형제
export const highlands = fight('허드슨강의 두 클린턴', 'crown', `
  mm...rr.mm..mm
  m..f......f..m
  ..ccc....ccc..
  ..c.c....c.c..
  ..c.c.rr.c.c..
  ...........f..
  f...f.rr.f...f
  m.....rr.....m
  mm..f.rr..f.mm`, {
  me: [['clintonG', 3, 3], ['clintonJ', 10, 3]],
  foe: [['clintonH', 9, 7, 3, 'guard'], ['campbellA', 3, 7, 2], ['vaughan', 11, 7, 2], ['infantry', 2, 6], ['infantry', 5, 7], ['musket', 4, 7], ['infantry', 10, 6], ['musket', 12, 6]],
  size: [6, 7], spots: [[3, 4], [10, 4], [3, 5], [10, 5], [7, 3]], choose: 'thacher lamb putnam mcdougall heath weedon kosciuszko greeneC dearborn',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1777년 10월 6일. 헨리 클린턴 경이 버고인을 도우러 허드슨강을 올라왔다. 퍼트넘을 속여 강 건너로 보내 놓고, 산길을 돌아 두 요새의 뒤로 왔다. 요새는 조지 클린턴 주지사와 동생이 아닌 형 제임스가 지켰다.'), G('clintonG')('이름은 같아도 저쪽 클린턴과는 남이오! 문이 뒤쪽이라 저들이 우리보다 가깝소. 해가 질 때까지만 버팁시다.')],
    [4, [come('vaughan')], I(null, '항복하라는 말을 거절하자 총검이 담을 넘어왔다. 대포 쏘는 사람이 모자랐다.')],
    [7, [], I(null, '날이 저물자 제임스는 넓적다리를 찔린 채 비탈을 미끄러져 달아났고, 조지는 배로 강을 건넜다. 요새는 빼앗겼지만 헨리 클린턴은 버고인에게 닿지 못했다.')],
  ],
});

// 1777년 10월 7일. 베미스 고지. 베네딕트 아널드
export const bemis = fight('베미스 고지의 미친 말', 'crown', `
  ff....fff...ff
  f.........c.cc
  ...f......c..c
  ..........c..c
  ....f.........
  ..............
  ..........c..c
  ...f......c..c
  f.........cccc
  ff....fff...ff`, {
  bonus: 9,
  me: [['arnold', 1, 5], ['morgan', 2, 1]],
  foe: [['breymann', 12, 3, 4, 'hold'], ['fraserS', 7, 2, 3], ['riedesel', 7, 6, 2], ['infantry', 6, 4], ['infantry', 6, 7], ['cannon', 8, 5], ['musket', 11, 7, 0, 'hold'], ['musket', 11, 2, 0, 'hold'], ['burgoyne', 12, 6, 2, 'hold'], ['infantry', 11, 5, 0, 'guard']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [3, 5], [1, 4], [3, 2]], choose: 'thacher dearborn poor learned kosciuszko gates stark lamb warnerS clintonJ',
  win: 'breymann',
  turns: [
    [1, [], I(null, '1777년 10월 7일. 게이츠와 다툰 아널드에게는 맡은 부대가 없었다. 대포 소리가 들리자 그는 참지 못하고 말에 뛰어올라 내달렸다. 군사들이 함성으로 맞았다.'), G('arnold')('나를 따르라! 모건은 오른쪽 언덕을, 푸어는 왼쪽을 친다. 가운데를 뚫으면 저 뒤의 보루까지 열린다!')],
    [3, [weaken(0.85, 'fraserS')], I(null, '회색 말을 탄 프레이저가 줄을 붙들고 있었다. 나무에 오른 소총병이 한 발은 껑거리끈을, 한 발은 갈기를, 마지막 한 발은 그를 맞혔다.')],
    [6, [], I(null, '아널드는 칼을 휘두르며 이쪽저쪽 미친 듯이 달렸다. 해 질 무렵 브라이만의 보루 옆문으로 뛰어들었다. 말이 쓰러지고, 퀘벡에서 다친 바로 그 다리에 또 총을 맞았다.')],
    [8, [], I(null, '브라이만이 쓰러지고 보루가 넘어왔다. 열흘 뒤인 17일, 버고인은 새러토가에서 군대를 통째로 내놓았다.')],
  ],
});
