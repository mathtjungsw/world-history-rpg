import { G, GOLD, J, K, L, Q, RISE, X, come, fight, reign, startle, weaken } from './kit.js';

// 1114년 9월, 요나라의 경계. 도랑을 메우고 건너자 발해 군대가 왼쪽 날개를 쳤다.
export const boundaryDitch = fight('경계의 도랑', 'khitan', `
  mm.........mm
  m....f......m
  .............
  ..f......f...
  .............
  rrrr.rrr.rrrr
  .............
  .............
  ....f....f...
  m...........m`, {
  name: '요나라', names: { spear: '발해 창병', infantry: '발해 보병' }, me: [['aguda', 6, 8], ['zonggan', 4, 7], ['xieye', 8, 7]],
  foe: [['xieshi', 6, 2, 2], ['bohaiCaptain', 3, 3, 1], ['spear', 4, 4], ['spear', 3, 4], ['infantry', 5, 4], ['cavalry', 7, 3], ['cavalry', 9, 4], ['cavalry', 8, 2], ['horsearcher', 5, 2], ['horsearcher', 10, 3], ['archer', 6, 1]],
  size: [6, 8], spots: [[5, 7], [7, 7], [5, 8], [7, 8], [6, 9]], choose: RISE,
  win: 'xieshi bohaiCaptain',
  turns: [
    [1, [], J(null, '알본에게 군사를 이끌고 도랑을 메우게 했다. 건너자마자 발해 군대가 왼쪽 날개의 일곱 모극을 쳐 군사들이 조금 물러났고, 적은 곧바로 한가운데로 달려들었다.'), X('xieye', '형님, 제가 먼저 나가겠습니다!'), J('aguda', '싸움은 쉽게 볼 것이 아니다. 알본, 가서 말려라.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], J(null, '야율사십이 말에서 떨어지자 요나라 군사가 구하러 왔다. 태조가 구하는 자를 쏘아 죽이고 아울러 사십을 맞혔다. 알본이 몇 기와 함께 적진에 갇히자 태조가 투구를 벗고 싸워 구했다.')],
    [7, [weaken(0.84, 'xieshi', 'bohaiCaptain')], J(null, '옆에서 쏜 화살이 태조의 이마를 스쳤다. 태조가 돌아보고 쏜 자를 한 발에 쓰러뜨렸다.'), J('aguda', '적이 다할 때까지 멈추지 마라!')],
  ],
});

// 1114년 10월 초하루, 영강주. 해자를 메우고 성을 쳤다.
export const ningjiangFall = fight('영강주의 동쪽 문', 'khitan', `
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  ....c..cc....
  ....cc.c.....
  ...rrr.rrr...
  .............
  ..f.......f..
  .............
  m...........m`, {
  name: '요나라', names: { infantry: '발해 보병' }, me: [['aguda', 6, 8], ['zonghan', 8, 7]],
  foe: [['dayaoshinu', 6, 1, 1, 'guard'], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 5, 3], ['spear', 10, 4], ['cavalry', 9, 4], ['cavalry', 11, 3], ['cavalry', 2, 4], ['horsearcher', 10, 2], ['archer', 5, 1, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['archer', 5, 4, 0, 'hold']],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [7, 7], [6, 9], [4, 8], [8, 8]], choose: RISE,
  win: 'dayaoshinu',
  turns: [
    [1, [], J(null, '나아가 영강주에 이르러 군사들이 해자를 메우고 성을 쳤다.'), Q(null, '영강주의 시장에서는 여진의 진주와 인삼, 잣과 꿀을 헐값에 빼앗다시피 했다.'), G('저 시장에서 값을 깎이고 얻어맞은 사람이 우리 가운데 얼마나 되느냐? …오늘은 값을 치르고 들어간다.')],
    [4, [come('spear-2', 'cavalry-1', 'cavalry-2', 'horsearcher-1')], J(null, '영강주 사람들이 동쪽 문으로 나왔다. 온적흔과 아도한이 맞받아쳐 모두 무찔렀다.')],
    [8, [weaken(0.86, 'dayaoshinu')], X('dayaoshinu', '임금님께서는 사슴을 쏘고 계신다. 우리 소식은 사슴보다 늦게 도착하겠구나.'), Q(null, '성이 떨어지자 죽여서 남은 이가 드물었다.')],
  ],
});

// 1114년 11월 새벽, 압자하. 얼음길을 깨던 요나라 군사를 장사 열 명이 쫓았다.
export const duckRiver = fight('깨지는 얼음길', 'khitan', `
  .....f.......
  ..f......f...
  .............
  .............
  rrrr.rrrr.rrr
  rrrr.rrrr.rrr
  rrrr.rrrr.rrr
  .............
  ....f...f....
  .............`, {
  theme: 'snow', me: [['aguda', 6, 8], ['loushi', 4, 7]],
  foe: [['xingying', 6, 2, 1], ['infantry', 4, 5], ['infantry', 9, 5], ['infantry', 4, 3], ['spear', 9, 3], ['spear', 5, 2], ['archer', 3, 3], ['archer', 8, 3], ['cavalry', 11, 1], ['cavalry', 1, 1], ['horsearcher', 7, 1]],
  size: [6, 8], spots: [[5, 7], [8, 7], [9, 7], [5, 8], [7, 8], [8, 8], [4, 9]], choose: RISE,
  win: { reach: [[4, 0], [5, 0], [6, 0], [7, 0], [8, 0]], to: '강 건너 언덕' }, bonus: 11,
  turns: [
    [1, [], J(null, '북을 울리고 횃불을 들고 나아가 새벽에 강에 닿았다. 요나라 군사가 얼음길을 깨고 있었다. 장사 열 명을 뽑아 쳐서 쫓았다.'), X('loushi', '얼음이 웁니다. 한 줄로 서지 말고 벌려서 뛰십시오!')],
    [4, [come('spear-1', 'spear-2', 'archer-1', 'archer-2')], G('뒤를 보지 마라! 얼음은 뒤에서부터 깨진다!')],
    [6, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], J(null, '큰 군대가 이어 나아가 언덕에 올랐다. 갑옷 입은 군사 삼천칠백 가운데 닿은 이는 셋 가운데 하나였다.')],
  ],
});

// 같은 날, 출하점. 큰바람이 일었다.
export const chuhedianWind = fight('출하점의 큰바람', 'khitan', `
  ....ff....f...
  ..............
  ..f.......f...
  ..............
  ......f.......
  ..............
  ...f......f...
  ..............
  ..............
  mm..........mm`, {
  theme: 'snow', me: [['aguda', 6, 8], ['zongxiong', 8, 8], ['cibushi', 4, 8]],
  foe: [['xiaosixian', 7, 0, 1, 'guard'], ['xiaotabuye', 5, 2, 2], ['cuigongyi', 9, 2, 1], ['yelufoliu', 3, 3, 1], ['spear', 5, 3], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 7, 2], ['infantry', 9, 3], ['cavalry', 11, 3], ['cavalry', 12, 2], ['cavalry', 2, 2], ['archer', 6, 1], ['archer', 8, 1]],
  size: [6, 8], spots: [[5, 7], [7, 7], [5, 8], [7, 8], [9, 7]], choose: RISE,
  win: 'xiaosixian xiaotabuye',
  turns: [
    [1, [], L(null, '소봉선의 아우 소사선이 도통이 되어 거란과 해의 군사 삼천과 중경의 금군, 여러 길의 용사를 이끌고 출하점에 진을 쳤다. 여진 군대가 몰래 혼동강을 건너 덮쳤다.'), K('사불실')(null, '출하점의 싸움에서 오직 사불실의 꾀가 태조와 맞았다.')],
    [3, [startle('khitan'), weaken(0.86, 'xiaosixian', 'xiaotabuye', 'spear-1', 'spear-2', 'spear-3')], J(null, '마침 큰바람이 일어 먼지가 하늘을 덮었다. 바람을 타고 치니 요나라 군사가 무너졌다.'), G('바람이 우리 등을 민다! 등을 떠밀린 김에 끝까지 가자!')],
    [7, [weaken(0.86, 'cuigongyi', 'yelufoliu')], L(null, '소사선의 군대가 무너지고 최공의와 형영, 야율불류가 죽었다. 소봉선이 아우를 감싸 벼슬만 떼니 군사들이 말했다. “싸우면 죽기만 하고 공은 없고, 물러나면 살고 죄도 없다.”')],
  ],
});

// 같은 달, 알론락 동쪽. 소적리의 진영을 덮쳤다.
export const wolunCamp = fight('알론락의 모닥불', 'khitan', `
  mm....f....mm
  m...........m
  ...f.....f...
  .............
  ...f.....f...
  ......f......
  .............
  rrr.......rrr
  .............
  .............`, {
  theme: 'night', build: 'stockade', me: [['aguda', 6, 9], ['yinshuke', 4, 8]],
  foe: [['xiaodiliLiao', 6, 2, 2, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 4, 4], ['infantry', 8, 4], ['cavalry', 10, 3], ['cavalry', 2, 3], ['cavalry', 6, 1], ['horsearcher', 10, 5], ['horsearcher', 2, 5], ['archer', 5, 1], ['archer', 7, 1]],
  size: [6, 8], spots: [[5, 8], [6, 8], [7, 8], [8, 8], [5, 9], [7, 9], [8, 9]], choose: RISE,
  win: 'xiaodiliLiao',
  turns: [
    [1, [startle('khitan')], L(null, '도통 소적리 들이 알린락 동쪽에 진을 쳤다가 또 여진에게 덮쳐져 죽은 군사가 매우 많았다.'), G('이긴 날 밤이 가장 위험하다고들 하지. 진 쪽도 마찬가지다. 불 끄고 간다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1', 'horsearcher-2')], X('xiaodiliLiao', '또 왔다! 저것들은 잠도 자지 않느냐!')],
    [7, [weaken(0.86, 'xiaodiliLiao')], J(null, '얻은 사람과 말, 갑옷과 보물을 셀 수 없었다. 두루 나누어 주고 여러 날 잔치를 했다. 요나라 사람들은 여진의 군사가 만 명이 차면 당할 수 없다고 했는데, 이때 비로소 만 명이 찼다.')],
  ],
});

// 1115년 정월, 달로고성. 나라를 세우고 처음 치른 큰 싸움이었다.
export const daluguCity = reign('달로고성의 관목 숲', `
  ..ccccc.......
  ..c...c....f..
  ..cc.cc.......
  ..............
  ....f.........
  ..............
  .........f....
  ..............
  mmm........mmm
  mmmmm....mmmmm`, {
  theme: 'snow', me: [['aguda', 7, 8], ['zongxiong', 10, 7], ['loushi', 5, 7], ['yinshuke', 6, 7]],
  foe: [['yelueliduo', 6, 3, 2], ['xiaoyixue', 11, 3, 1], ['zhangnu', 3, 4, 1], ['xiefoliu', 4, 1, 1, 'hold'], ['cavalry', 10, 4], ['cavalry', 12, 4], ['cavalry', 11, 2], ['cavalry', 2, 4], ['horsearcher', 8, 2], ['horsearcher', 9, 3], ['spear', 5, 4], ['spear', 6, 4], ['spear', 7, 4], ['infantry', 8, 4], ['archer', 5, 2], ['archer', 7, 2]],
  size: [7, 9], spots: [[8, 7], [9, 7], [7, 7], [4, 7], [8, 8]], choose: GOLD,
  win: 'yelueliduo xiaoyixue zhangnu',
  turns: [
    [1, [], J(null, '요나라가 기병 이십만과 보병 칠만으로 변방을 지켰다. 태조가 높은 데 올라 바라보니 요나라 군사가 이어진 구름과 우거진 떨기나무 같았다.'), J('aguda', '요나라 군사는 마음이 갈리고 겁을 먹었다. 많다 해도 두려울 것이 없다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2', 'spear-3')], J(null, '모량호가 오른쪽 날개로 먼저 달려 나가니 요나라의 왼쪽 군대가 물러났다. 누실과 은출가는 가장 굳센 한가운데를 들이쳤다. 무릇 아홉 번 뛰어들어 모두 힘껏 싸우고 나왔다.')],
    [6, [], X('loushi', '이번이 여섯 번째입니다! 말이 먼저 저를 원망합니다!'), J(null, '점한이 가운데 군대로 돕기를 청했다. 태조는 알본을 보내 군사가 있는 척하게 했다.')],
    [8, [weaken(0.84, 'yelueliduo', 'xiaoyixue', 'zhangnu')], J(null, '모량호가 이긴 기세로 요나라의 오른쪽 군대 뒤를 치니 마침내 요나라 군사가 졌다.')],
  ],
});

// 이튿날 새벽, 아루강. 에워싸인 진영이 뚫고 나왔다. 쟁기가 수천 벌이었다.
export const aluRidge = reign('쟁기를 버린 새벽', `
  mmm........mmm
  mm..........mm
  ......f.......
  ..f...........
  .........f....
  ....ffff......
  ....f..f......
  ....ff.f...f..
  ..............
  ..............`, {
  build: 'stockade', theme: 'snow', me: [['aguda', 6, 1], ['zongxiong', 9, 2]],
  foe: [['xiefoliu', 6, 6, 2], ['spear', 6, 4], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 8, 5], ['infantry', 3, 5], ['infantry', 8, 6], ['infantry', 3, 6], ['cavalry', 10, 5], ['cavalry', 1, 5], ['archer', 5, 6], ['archer', 6, 7], ['horsearcher', 11, 6]],
  size: [7, 8], spots: [[5, 1], [7, 1], [8, 1], [4, 2], [7, 2], [5, 2]], choose: GOLD,
  win: 'xiefoliu', bonus: 12,
  turns: [
    [1, [], J(null, '이긴 기세로 그 진영까지 뒤쫓으니 해가 저물어 에워쌌다. 날이 밝을 무렵 요나라 군사가 포위를 뚫고 나왔다.'), G('밤새 불을 셌다. 자정부터 불이 하나씩 줄더구나. 나올 것이다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('xiefoliu', '농사도 짓고 싸움도 하라더니, 쟁기를 버려야 하나 창을 버려야 하나!')],
    [7, [weaken(0.84, 'xiefoliu')], J(null, '아루강까지 뒤쫓아 요나라의 보병이 모두 쓰러졌다. 요나라는 본디 여기서 밭을 갈며 지키려 했으므로, 쟁기 수천 벌을 얻어 군사들에게 나누어 주었다.')],
  ],
});
