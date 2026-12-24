import { D, G, M, S, X, come, fight, sail, startle, weaken } from './kit.js';

// 1793년부터 1796년까지. 예순네 문의 아가멤논호를 타고 지중해에서 싸웠다.
const CREW = 'hintonM andrewsG hosteW nisbetJ jeffersonM';

// 1793년 10월 22일. 사르데냐 앞바다
export const melpomene = sail('사르데냐 앞바다의 네 척', 'france', `
  ssssssssssssss
  ssssssssssssss
  sssswsssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssswssss
  ssssssssssssss
  mmssssssssssss
  mmmsssssssssss`, {
  bonus: 9, ship: 'frigate', theme: 'night',
  me: [['nelson', 3, 4]],
  foe: [['perreeJB', 9, 4, 4], ['frigate', 8, 2, 0], ['frigate', 8, 6, 0], ['frigate', 11, 3, 0], ['frigate', 11, 5, 0, undefined, '프랑스 브리그'], ['gunboat', 10, 7, 0]],
  size: [4, 5], spots: [[2, 3], [2, 5], [3, 2], [4, 6]], choose: CREW, ships: { nelson: 'liner' },
  win: 'perreeJB',
  turns: [
    [1, [], D(null, '1793년 10월 22일. 사르데냐 동쪽 바다. 배에 남은 사람은 삼백사십오 명뿐인데, 어둠 속에서 튀니스를 떠나온 프랑스 배 다섯 척이 나타났다.'), X(null, '실제로는 아가멤논 한 척이 다섯 척과 싸웠다. 함께 나온 작은 배들은 게임을 위한 각색이다.'), G('nelson')('앞장선 멜포멘만 붙잡으면 됩니다. 나머지가 한꺼번에 모이기 전에 두들기시오!')],
    [4, [weaken(0.9, 'perreeJB')], D(null, '네 시간 가까운 포격 끝에 멜포멘은 가라앉을 듯이 되었다. 다른 배들은 제 짝을 돌보느라 다시 덤비지 못했다.')],
    [6, [], D('nelson', '우리 배도 산산이 찢겨 바람 쪽으로 돌릴 수가 없다. 그래도 저쪽이 먼저 물러섰다!')],
  ],
});

// 1794년 4월부터 5월까지. 코르시카의 바스티아
export const bastia = fight('바스티아의 언덕 포대', 'france', `
  mmmf....ccccss
  mmf.....c..css
  mf...m..c...cs
  m...mm.....css
  f....m..c..css
  .........c.css
  m...f...c..css
  mf......c.ccss
  mmf....f..csss
  mmmf......ssss`, {
  bonus: 13,
  me: [['nelson', 2, 5], ['villettesW', 2, 3]],
  foe: [['gentiliA', 10, 4, 4, 'guard'], ['cannon', 8, 1, 0, 'guard'], ['cannon', 8, 4, 0, 'guard'], ['cannon', 8, 7, 0, 'guard'], ['musket', 7, 3], ['musket', 7, 5], ['infantry', 6, 5, 0, undefined, '프랑스 보병'], ['infantry', 7, 7, 0, undefined, '프랑스 보병'], ['musket', 9, 3, 0, 'guard'], ['musket', 10, 6, 0, 'guard']],
  size: [5, 6], spots: [[1, 5], [3, 4], [1, 3], [3, 7], [2, 6]], choose: 'duncanJ paoliP hosteW andrewsG hintonM serocoldW jeffersonM',
  win: 'gentiliA',
  turns: [
    [1, [], S(null, '육군 장군은 바스티아 포위를 “꿈같은 무모한 짓”이라며 거절했다. 후드 제독은 그러면 바다의 힘만으로 하겠다고 했다. 넬슨과 수병들이 대포를 끌고 산으로 올랐다.'), S('nelson', '내 수병들은 이제 영국 수병다운 모습이 되었소. 거의 질 줄을 모르오. 포탄을 콩알만큼도 여기지 않습니다.'), G('villettesW')('성벽의 포대가 셋이오. 언덕을 돌아 하나씩 눌러야 문이 열리겠소.')],
    [5, [weaken(0.88, 'cannon-1', 'cannon-2', 'cannon-3')], M(null, '밤이면 영국의 작은 배들이 성벽 밑까지 기어들어 포를 쏘았다. 산에서는 코르시카 사람들이 길을 막았다. 성안에는 빵이 떨어져 갔다.')],
    [8, [], S(null, '성이 항복하겠다고 한 날 저녁에야 육군이 산등성이에 나타났다. 천이백 명이 사천 명의 항복을 받았다.')],
  ],
});

// 1794년 7월. 칼비
export const calvi = fight('칼비의 모래와 자갈', 'france', `
  ssssssssssmmss
  ssssss..cccc.s
  mm......c..ccs
  mmmf..c....cs.
  mmf...c.c..css
  mf....c.ccccss
  mm.f......ssss
  mmm...f..sssss
  mmmmf...ssssss`, {
  bonus: 11,
  me: [['nelson', 3, 5], ['stuartC', 3, 6]],
  foe: [['casabiancaR', 9, 3, 4, 'guard'], ['cannon', 6, 3, 1, 'guard', '모첼로 포대'], ['cannon', 6, 5, 1, 'guard', '모첼로 포대'], ['cannon', 8, 2, 0, 'guard'], ['musket', 6, 4, 0, 'guard'], ['musket', 8, 4, 0, 'guard'], ['infantry', 7, 3, 0, undefined, '프랑스 보병'], ['infantry', 7, 5, 0, undefined, '프랑스 보병'], ['musket', 7, 2], ['musket', 10, 3, 0, 'guard']],
  size: [5, 6], spots: [[4, 5], [4, 4], [2, 6], [4, 7], [3, 7]], choose: 'mooreJ hallowellB serocoldW duncanJ hosteW andrewsG jeffersonM',
  win: 'casabiancaR',
  turns: [
    [1, [], S(null, '1794년 여름, 칼비. 넬슨은 또 포를 끌고 산을 넘었다. 이번에는 함께 싸우는 스튜어트 장군이 밤마다 맨 앞의 포대에서 잤다. 군사의 절반은 더위와 열병으로 누웠다.'), G('stuartC')('바깥의 모첼로 포대가 열쇠요. 저것만 떨어지면 성은 벌거숭이가 되오.')],
    [3, [], S(null, '7월 12일 아침, 포탄이 코앞의 흙더미를 때렸다. 모래와 자갈이 넬슨의 오른쪽 눈으로 쏟아졌다.'), M('nelson', '오늘 아침 조금 다쳤습니다. 대단치 않습니다. 이 글씨를 보시면 아실 겁니다.')],
    [6, [weaken(0.88, 'cannon-1', 'cannon-2')], X(null, '7월 19일 새벽, 무어의 보병이 무너진 모첼로를 올라 빼앗았다. 칼비는 8월 10일에 문을 열었다. 넬슨의 오른쪽 눈은 끝내 돌아오지 않았다.')],
  ],
});

// 1795년 3월 13일과 14일. 제노바 앞바다
export const caIra = sail('제 키의 곱절인 배, 사이라', 'france', `
  ssssssssssssss
  ssssssssssssss
  ssssssswssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssswsssssswss
  ssssssssssssss
  ssssssssssssss`, {
  bonus: 10, ships: { andrewsG: 'frigate', hosteW: 'frigate', nisbetJ: 'frigate', fremantleT: 'frigate' },
  me: [['nelson', 2, 4], ['andrewsG', 2, 6]],
  foe: [['coudeL', 6, 4, 4], ['benoistC', 10, 3, 3, 'guard'], ['frigate', 7, 4, 0, undefined, '끌어 주는 프리깃'], ['frigate', 8, 6], ['liner', 9, 2, 0], ['liner', 11, 4, 0, 'guard'], ['frigate', 10, 6, 0, 'guard']],
  size: [4, 6], spots: [[1, 3], [1, 5], [3, 2], [3, 6], [2, 2]], choose: 'fremantleT hintonM hosteW nisbetJ cockburnG jeffersonM',
  win: 'coudeL benoistC',
  turns: [
    [1, [], S(null, '1795년 3월 13일. 프랑스의 큰 배 사이라가 제 짝과 부딪쳐 돛대를 잃었다. 도와줄 배가 몇 리 밖에 있는데도 아가멤논은 홀로 뒤쫓았다. 사이라는 아가멤논이 통째로 들어갈 만큼 큰 배였다.'), G('nelson')('뒤꽁무니에만 붙으시오. 옆구리의 포를 우리에게 돌리지 못하게! 한 번 쏘고, 비키고, 다시 붙는 겁니다.')],
    [4, [weaken(0.86, 'coudeL')], S(null, '두 시간 십오 분 동안 이 움직임을 되풀이했다. 사이라는 단 한 번도 옆 대포를 겨누지 못했고, 돛은 누더기가 되었다.')],
    [7, [weaken(0.92, 'benoistC')], S(null, '이튿날 사이라와 그를 끌던 상쇠르는 용감하게 버티다 깃발을 내렸다. 앤드루스 대위가 두 배에 올라 영국 깃발을 달았다.'), S('nelson', '열한 척 가운데 열 척을 잡고 한 척을 놓쳤다면, 나는 그것을 잘한 싸움이라 부르지 않겠소.')],
  ],
});

// 1795년 8월 26일. 알라시오만
export const alassio = sail('알라시오만의 보트들', 'france', `
  ssssssss......
  sssssssss..f..
  ssssssssss....
  ssssssssss.c..
  ssssssssss....
  sssssssssss...
  ssssssssss.c..
  sssssssss....f
  ssssssss...f..`, {
  bonus: 9, ship: 'gunboat', ships: { nelson: 'liner', alassioCaptain: 'frigate', cockburnG: 'frigate' }, ashore: 'cannon-1 cannon-2 musket-1 musket-2 musket-3',
  me: [['nelson', 2, 4], ['cockburnG', 2, 6]],
  foe: [['alassioCaptain', 9, 4, 4, 'guard'], ['cannon', 11, 3, 0, 'guard'], ['cannon', 11, 6, 0, 'guard'], ['musket', 10, 3, 0, 'guard'], ['musket', 11, 5, 0, 'guard'], ['musket', 10, 6, 0, 'guard'], ['gunboat', 8, 2], ['gunboat', 8, 6], ['gunboat', 7, 4], ['gunboat', 9, 5, 0, 'guard']],
  size: [5, 6], spots: [[3, 3], [3, 5], [1, 3], [1, 5], [3, 7]], choose: 'fremantleT hintonM andrewsG hosteW nisbetJ jeffersonM',
  win: 'alassioCaptain',
  turns: [
    [1, [], D(null, '1795년 8월 26일. 이탈리아로 가는 프랑스군의 화약과 식량을 실은 배들이 알라시오만에 숨었다. 바닷가에는 보병과 기병 이천 명이 깃발을 펴고 늘어섰다.'), G('nelson')('마을은 쏘지 마시오. 우리가 가져갈 것은 배입니다. 보트를 내려 닻줄을 끊고 끌고 나옵시다!')],
    [4, [come('gunboat-4')], D('nelson', '바닷가에서 쏜 총알 열다섯 발이 내 보트를 뚫고 지나갔다. 그래도 나는 마을에 불을 놓게 하지 않았다.')],
    [6, [], D(null, '프랑스 코르벳 한 척과 무장한 배 넷, 짐배 대여섯 척을 끌고 나왔다.')],
  ],
});

// 1796년 5월 31일. 오넬리아 앞. 보나파르트의 공성포
export const siegeTrain = sail('만토바로 가던 대포', 'france', `
  sssssssss.....
  ssssssssss.f..
  ssssssssss....
  sssssssssscc..
  ssssssssss....
  ssssssssss.f..
  sssssssss.....
  ssssssss...f..
  sssssssss....f`, {
  bonus: 11, ship: 'gunboat', ships: { nelson: 'liner', cockburnG: 'frigate', prestonDA: 'frigate', genieCaptain: 'frigate' }, ashore: 'cannon-1 cannon-2 musket-1',
  me: [['nelson', 3, 3], ['cockburnG', 3, 5]],
  foe: [['genieCaptain', 9, 4, 4, 'guard'], ['cannon', 10, 3, 1, 'guard', '바닷가 포대'], ['cannon', 10, 5, 0, 'guard', '바닷가 포대'], ['musket', 11, 4, 0, 'guard'], ['gunboat', 8, 3], ['gunboat', 8, 5], ['gunboat', 7, 2], ['gunboat', 7, 6], ['gunboat', 9, 2, 0, 'guard']],
  size: [5, 6], spots: [[2, 2], [2, 4], [2, 6], [1, 3], [1, 5]], choose: 'hosteW prestonDA hintonM andrewsG nisbetJ fremantleT',
  win: 'genieCaptain',
  turns: [
    [1, [], D(null, '1796년 5월. 바닷가를 따라 몰래 가는 배들이 보였다. 스물여섯 살의 보나파르트가 만토바 성을 부수려고 기다리던 대포가 거기 실려 있었다.'), G('cockburnG')('바람이 끊기기 전에 포대 밑에 닻을 내리겠습니다. 보트는 제 연기를 따라 들어오십시오!')],
    [4, [weaken(0.9, 'cannon-1')], D('nelson', '열여덟 근짜 대포 셋이 불을 뿜는 앞에서 우리 보트들이 적의 배에 올랐다. 이 작은 함대의 씩씩함은 다 적을 수가 없다.')],
    [6, [], X(null, '만토바는 그 뒤로도 여덟 달을 더 버텼다. 그 이야기는 나폴레옹 편에 있다.')],
  ],
});

// 1796년 12월 19일 밤. 미네르브와 산타 사비나
export const sabina = sail('한밤의 두 프리깃', 'spain', `
  ssssssssssssss
  ssssssssssssss
  sssssssswsssss
  ssssssssssssss
  ssssssssssssss
  ssswssssssssss
  ssssssssssssss
  ssssssssssswss
  ssssssssssssss`, {
  bonus: 9, ship: 'frigate', theme: 'night', ships: { nelson: 'frigate' },
  me: [['nelson', 3, 4], ['cockburnG', 3, 6]],
  foe: [['stuartJac', 7, 4, 4], ['frigate', 7, 6, 0, undefined, '세레스호'], ['frigate', 9, 2], ['frigate', 10, 5], ['frigate', 11, 3, 0, 'guard'], ['liner', 12, 5, 0, 'guard']],
  size: [4, 5], spots: [[2, 3], [2, 5], [2, 7], [4, 2]], choose: 'prestonDA hardyT culverhouseJ hosteW nisbetJ jeffersonM',
  win: 'stuartJac',
  turns: [
    [1, [], D(null, '1796년 12월 19일 밤 열한 시 이십 분 전. 엘바섬에 남은 군사를 데리러 가던 미네르브호가 불을 켠 에스파냐 프리깃 두 척과 마주쳤다.'), G('nelson')('이쪽 배는 내가 맡겠소. 블랑슈는 저쪽을! 날이 새기 전에 끝내야 합니다. 뒤에 더 큰 불빛이 있을지도 모르오.')],
    [4, [weaken(0.88, 'stuartJac')], X('stuartJac', '이 배는 에스파냐의 프리깃이고, 나는 하코보 스튜어트다. 싸우고 싶으면 언제든 싸우겠다!')],
    [6, [come('frigate-4', 'liner-1')], M(null, '칼을 내놓은 이는 옛 영국 왕가의 후손이었다. 넬슨은 뒤에 그 칼을 돌려주었다. 날이 밝자 에스파냐의 큰 배들이 나타났고, 빼앗은 배에 남아 영국 깃발을 올린 하디가 그들을 끌고 간 덕에 넬슨은 빠져나왔다.')],
  ],
});
