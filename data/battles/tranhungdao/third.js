import { D, G, K, L, W, X, come, fight, sail, startle, weaken } from './kit.js';

// 1287년 12월부터 1288년 3월까지. 원의 세 번째 침입

// 1287년 12월. 물러나며 싸운 포구
export const maoLa = fight('마오라 포구', `
  mm..f...rr..mm
  m........r...m
  ....f....rr...
  ..........r...
  ..............
  ..............
  ..........r...
  ...f.....rr...
  m........r...m
  mm...f..rr..mm`, {
  me: [['tranhungdao', 2, 4], ['hienT', 3, 6]],
  foe: [['abachiY', 12, 4, 5], ['cavalry', 7, 3], ['cavalry', 7, 6], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['spear', 13, 5, 0, 'hold']],
  size: [6, 8], spots: [[2, 5], [3, 4], [1, 4], [2, 3], [2, 6], [1, 5]], choose: 'phamngulao thucN nghienT tangT luonguat dialo hatatnang datuong yetkieu thikien hansieuT thienthanh lanRung',
  win: 'abachiY', bonus: 12,
  turns: [
    [1, [], W(null, '1287년 11월, 토곤이 사명에 이르러 군사를 나누었다. 아바치가 만 명을 이끌고 앞장섰다. 12월, 토곤이 마오라 포구에 닿았다.'), D('tranhungdao', '올해 적은 다루기 쉽습니다.'), G('hienT')('아버님은 쉽다고 하시는데 제 눈에는 많아 보입니다. 아바치를 꺾고 강을 등지기 전에 물러나시지요.')],
    [3, [come('archer-1', 'archer-2')], X('abachiY', '군사 태반이 북쪽 사람이다. 봄이 오면 더운 병이 돈다. 그 전에 끝내야 한다.')],
    [6, [come('spear-1'), weaken(0.86, 'abachiY')], X('tranhungdao', '지난번에는 놀라서 물러났다. 이번에는 세어 가며 물러난다. 저들의 말이 몇 필인지, 짐수레가 몇 대인지.')],
    [9, [], W(null, '흥도왕은 자리를 비우고 떠났다.')],
  ],
});

// 1287년 12월. 푸선의 울타리
export const phuSon = fight('푸선 산채', `
  mmmm.....f....
  mmm...........
  mm.cc....f....
  m.cccc........
  ..cccc........
  ..cccc........
  m.cccc........
  mm.cc....f....
  mmm...........
  mmmm.....f....`, {
  me: [['tranhungdao', 3, 4], ['tangT', 5, 5]],
  foe: [['aoluchiY', 12, 4, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['spear', 8, 4], ['spear', 8, 5], ['archer', 10, 2], ['archer', 10, 7], ['cavalry', 9, 1], ['cavalry', 9, 8], ['horsearcher', 13, 3, 0, 'hold'], ['horsearcher', 13, 6, 0, 'hold']],
  size: [6, 8], spots: [[5, 4], [4, 3], [4, 6], [4, 4], [4, 5], [5, 3]], choose: 'phamngulao nghienT hienT thucN dialo hatatnang luonguat datuong yetkieu thikien hansieuT thienthanh lanRung',
  win: { hold: 9 },
  turns: [
    [1, [], W(null, '원군이 푸선의 산채를 쳤다.'), G('tangT')('울타리가 높지는 않아도 비탈이 가파릅니다. 아홉 턴만 버티면 곡식을 다 옮깁니다. 저들에게는 쌀 한 톨도 남기지 마십시오.')],
    [3, [], X('tranhungdao', '빈 들과 빈 창고를 남겨라. 칼보다 배고픔이 멀리 쫓아간다.')],
    [5, [come('horsearcher-1', 'horsearcher-2')], X('aoluchiY', '산채 하나에 며칠을 쓰는가. 안에 무엇이 있기에 저렇게 버티나?')],
    [8, [weaken(0.88, 'aoluchiY')], W(null, '산채가 무너졌다. 토곤은 정붕비에게 이만 명을 주어 반끼엡을 지키고, 파라이와 찌린 두 산에 울타리를 쌓게 했다.')],
  ],
});

// 1287년 12월 26일. 성익군이 막은 어귀
export const daiThan = fight('다이탄 어귀', `
  mm...rrr....mm
  m.....rr.....m
  ..f...rrr.....
  .......rr..f..
  ..............
  ..............
  .......rr.....
  ..f...rrr..f..
  m.....rr.....m
  mm...rrr....mm`, {
  me: [['tranhungdao', 2, 5], ['thucN', 4, 4]],
  foe: [['vanguardY', 11, 5, 5], ['cavalry', 9, 4], ['cavalry', 9, 5], ['infantry', 9, 2], ['infantry', 9, 7], ['spear', 10, 4], ['spear', 10, 6], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['horsearcher', 13, 4, 0, 'hold']],
  size: [6, 8], spots: [[3, 4], [4, 5], [3, 5], [2, 4], [3, 6], [3, 3]], choose: 'phamngulao khoaiN nghienT tangT hienT dialo hatatnang datuong yetkieu thikien hansieuT thienthanh lanRung',
  win: 'vanguardY', bonus: 11,
  turns: [
    [1, [], D(null, '12월 16일, 임금이 응우옌특에게 성익 의용군을 주어 흥도왕에게 보냈다. 두 사람은 다이탄 어귀를 지켰다.'), G('thucN')('건널 만한 데는 가운데 두 줄뿐입니다. 저희 성익군이 그 앞에 서겠습니다. 만호 하나만 꺾으면 오늘은 못 건넙니다.')],
    [4, [come('archer-1', 'archer-2')], X('tranhungdao', '군사는 날랜 것이 귀하지 많은 것이 귀한 게 아니다. 너희 천 명이 저들 만 명보다 이 물을 잘 안다.')],
    [6, [come('horsearcher-1'), weaken(0.86, 'vanguardY')], D(null, '26일, 적을 만나 싸워 물리쳤다.')],
  ],
});

// 1288년 3월 7일. 바익당으로 내려가는 길
export const trucDong = sail('쭉동 물굽이', `
  mmmmsssssmmmmm
  mmsssssssssmmm
  msssssmmssssmm
  sssssmmmmsssss
  ssssssmmssssss
  ssssssssssssss
  mssssssssssssm
  mmsssfssssssmm
  mmmssssssssmmm
  mmmmmsssssmmmm`, {
  me: [['tranhungdao', 2, 5], ['khoaiN', 3, 6]],
  foe: [['liuguiY', 10, 5, 5], ['kwaeseon', 7, 1], ['kwaeseon', 7, 6], ['nuseon', 8, 5], ['nuseon', 9, 7], ['nuseon', 10, 3], ['kwaeseon', 11, 6, 0, 'hold'], ['nuseon', 12, 4, 0, 'hold'], ['nuseon', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [1, 5], [3, 5], [1, 4], [2, 3], [2, 6]], choose: 'yetkieu khanhduT nghienT tangT hienT thucN phamngulao dialo datuong thikien hansieuT thienthanh lanRung',
  win: 'liuguiY', bonus: 11,
  turns: [
    [1, [], L(null, '양식을 실은 배가 두 번 다 들어오지 못했다. 원군은 돌아가기로 했다. 3월 7일, 물길로 떠난 배들이 쭉동에 이르렀다. 대월 군사가 뒤쫓아 싸웠다.'), G('khoaiN')('유규가 맨 뒤에서 큰 배를 지킵니다. 저 자를 밀어내야 앞의 배들이 서두르다 바익당으로 들어갑니다.')],
    [4, [come('kwaeseon-3')], X('liuguiY', '바다로 돌아가자고 그렇게 말했는데. 강은 좁고, 좁은 데는 늘 저들 편이다.')],
    [6, [come('nuseon-4', 'nuseon-5'), weaken(0.86, 'liuguiY')], L(null, '유규가 쫓아온 배를 물리치고 스무 척을 빼앗았다. 오마르는 바다로 돌아가지 않고 바익당강으로 들어섰다.')],
    [9, [], X('tranhungdao', '스무 척은 비싼 미끼였다. 그래도 물었다.')],
  ],
});

// 1288년 3월 8일. 밀물에 싸움을 걸고 지는 척 물러난다
export const thuyTrieu = sail('밀물, 지는 척', `
  mmsssssssssmmm
  msssssssssssmm
  sssssssssssssm
  ssssmsssssssss
  ssssssssssssss
  sssssssssmssss
  ssssssssssssss
  msssssssssssss
  mmsssssmssssss
  mmmmssmmsssssm`, {
  me: [['tranhungdao', 10, 4], ['yetkieu', 11, 6]],
  foe: [['omarY', 13, 4, 6], ['nuseon', 13, 3], ['nuseon', 13, 6], ['kwaeseon', 12, 2], ['kwaeseon', 12, 7], ['kwaeseon', 6, 2, 0, 'hold'], ['kwaeseon', 6, 7, 0, 'hold'], ['nuseon', 4, 5, 0, 'hold'], ['kwaeseon', 3, 2, 0, 'hold']],
  size: [5, 7], spots: [[10, 3], [10, 6], [9, 4], [10, 7], [9, 3]], choose: 'khoaiN khanhduT lanRung nghienT tangT hienT dialo phamngulao thienthanh thikien',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '말뚝 너머' },
  turns: [
    [1, [], D(null, '이보다 앞서 흥도왕은 바익당에 말뚝을 박고 그 위에 풀을 덮어 두었다. 이날 밀물이 차오르자 싸움을 걸었다가 지는 척 달아났다.'), G('yetkieu')('서쪽 끝, 말뚝을 지난 곳까지 배를 빼십시오! 물이 아직 높아서 말뚝은 저희 배 밑에 잠겨 있습니다. 앞에 흩어진 적의 배만 헤치면 됩니다.')],
    [3, [come('kwaeseon-3', 'kwaeseon-4')], X('omarY', '저 깃발이 흥도왕이다! 노를 젓는 자에게 은을 주마! 쫓아라!')],
    [5, [come('nuseon-3', 'kwaeseon-5')], X('tranhungdao', '노를 더 서툴게 저어라. 겁먹은 것처럼. 옳지, 그만하면 겁쟁이 같구나.')],
    [8, [], D(null, '적이 모두 쫓아왔다.')],
  ],
});

// 1288년 3월 8일. 썰물
export const bachDang = sail('썰물, 바익당의 말뚝', `
  mmsssssssssmmm
  mssswssssssssm
  ssssswssssssss
  sssswsssssssss
  ssssswssssssss
  sssswsssssssss
  ssssswssssssss
  sssswsssssssss
  msssswsssssssm
  mmmssssssssmmm`, {
  me: [['tranhungdao', 1, 4], ['khoaiN', 2, 2], ['nhantongT', 1, 7]],
  foe: [['omarY', 9, 4, 6], ['fanjiY', 9, 6, 5], ['siregiY', 11, 5, 5], ['nuseon', 6, 3], ['nuseon', 6, 6], ['kwaeseon', 7, 2], ['kwaeseon', 7, 7], ['nuseon', 8, 5], ['nuseon', 12, 3, 0, 'hold'], ['nuseon', 12, 7, 0, 'hold'], ['kwaeseon', 11, 2, 0, 'hold']],
  size: [7, 9], spots: [[2, 4], [2, 5], [1, 3], [2, 6], [1, 5], [1, 6]], choose: 'yetkieu khanhduT nghienT lanRung phamngulao tangT hienT dialo datuong thucN thikien hansieuT thienthanh',
  win: 'omarY fanjiY siregiY', bonus: 15,
  turns: [
    [1, [], D(null, '물이 빠지자 적의 배가 모두 걸렸다. 응우옌코아이가 성익군을 이끌고 달려들었다.'), G('khoaiN')('배가 말뚝에 걸려 돌지 못합니다! 오마르와 번집, 시레기 세 장수를 잡으십시오. 물이 더 빠지면 저들은 땅에 선 것이나 같습니다.')],
    [3, [weaken(0.9, 'omarY', 'fanjiY', 'siregiY', 'nuseon-1', 'nuseon-2', 'nuseon-3')], W(null, '물이 빠지자 번집의 배가 바닥에 붙었다. 대월의 배가 크게 모여들고 화살이 비처럼 쏟아졌다. 아침 여섯 시 무렵부터 저녁 여섯 시 무렵까지 힘껏 싸웠다.')],
    [5, [come('nuseon-4', 'nuseon-5', 'kwaeseon-3'), startle('yuan')], D(null, '두 임금의 군사가 뒤이어 닿아 크게 싸웠다. 물에 빠져 죽은 원의 군사를 헤아릴 수 없었고, 강물이 온통 붉어졌다.')],
    [8, [weaken(0.9, 'omarY', 'fanjiY', 'siregiY')], W(null, '번집은 다쳐 물에 뛰어들었으나 갈고리에 걸려 끌려 나왔다.'), D(null, '빼앗은 배가 사백여 척이었다. 도하인이 오마르와 시레기를 사로잡았다.')],
  ],
});

// 1288년 3월. 네 해 만의 관문
export const noiBangReturn = fight('다시 노이방에서', `
  mmmm..f....mmm
  mm..........mm
  ......f.......
  ...m.......ccc
  ...m.......ccc
  ...........ccc
  ...m.......ccc
  ......f.......
  mm..........mm
  mmmm..f....mmm`, {
  me: [['tranhungdao', 2, 4], ['nghienT', 4, 6]],
  foe: [['zhangjunY', 11, 4, 6], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 4], ['infantry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 7], ['archer', 11, 3, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['horsearcher', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[2, 5], [4, 5], [4, 4], [2, 3], [2, 6], [4, 3]], choose: 'phamngulao luonguat hatatnang dialo tangT hienT quoctungT thucN datuong yetkieu thikien hansieuT thienthanh lanRung',
  win: 'zhangjunY', bonus: 12,
  turns: [
    [1, [], W(null, '토곤이 뭍길로 노이방 관문에 이르렀다. 대월의 군사가 크게 모여 길을 막았다. 만호 장균이 날랜 군사 삼천 명으로 뒤를 맡았다.'), G('nghienT')('네 해 전에는 우리가 저 문 안에 있었습니다. 이번에는 저들이 문으로 뛰어듭니다. 장균을 떼어 놓으십시오.')],
    [4, [come('archer-1', 'archer-2')], X('tranhungdao', '도안타이가 저 문에서 끌려갔다. 문짝에 난 칼자국이 아직 그대로구나.')],
    [6, [come('horsearcher-1'), weaken(0.86, 'zhangjunY')], W(null, '장균이 죽을힘을 다해 싸워 관문을 빠져나갔다.')],
    [9, [startle('yuan')], X('zhangjunY', '삼천 명이 들어와 몇이 나가는가. 세지 마라. 세지 말고 걸어라.')],
  ],
});

// 1288년 3월. 백 리에 걸친 고개
export const nuNhi = fight('느니 고개, 백 리의 길', `
  mmmm.mmm..mmmm
  mm.....m....mm
  m...f......f..
  .......m......
  ....m.........
  ..........m...
  ...........f..
  m...f..m......
  mm....mm....mm
  mmmm.mmm..mmmm`, {
  me: [['tranhungdao', 2, 4], ['phamngulao', 3, 6]],
  foe: [['abachiY', 9, 4, 6], ['zhangyuY', 8, 6, 5], ['toghanY', 13, 5, 7, 'guard'], ['spear', 6, 3], ['spear', 6, 5], ['infantry', 8, 3], ['infantry', 7, 6], ['cavalry', 10, 3], ['cavalry', 10, 7], ['archer', 11, 4, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['horsearcher', 12, 4, 0, 'guard']],
  size: [6, 8], spots: [[2, 5], [3, 4], [2, 3], [1, 4], [3, 5], [2, 6], [1, 5]], choose: 'dialo hatatnang luonguat nghienT quoctungT khoaiN thucN datuong yetkieu hansieuT thienthanh lanRung',
  win: 'abachiY zhangyuY', bonus: 14,
  turns: [
    [1, [], W(null, '원의 염탐꾼이 알렸다. 임금과 흥도왕의 군사가 느니 관문과 구급령을 지키며 백여 리에 늘어서 있다는 것이다.'), G('phamngulao')('저들은 싸우면서 걷습니다. 앞을 여는 아바치와 장옥을 쓰러뜨리십시오. 높은 데는 저희 활잡이가 먼저 올라가 있습니다.')],
    [3, [come('archer-1')], W(null, '대월 군사가 높고 험한 데서 독화살을 쏘았다. 원의 군사는 상처를 싸매고 싸웠다. 하루에도 수십 번을 맞붙었다.')],
    [6, [come('archer-2'), weaken(0.86, 'abachiY', 'zhangyuY')], W(null, '아바치는 독화살 세 대를 맞았다. 목과 다리가 모두 부어올라 끝내 숨졌다.')],
    [9, [startle('yuan')], K(null, '토곤은 딴기로 빠지는 샛길을 찾아 사명으로 돌아갔다.'), X('tranhungdao', '쫓는 것은 여기까지다. 저 너머는 저들의 집이고, 여기부터는 우리 집이다.')],
  ],
});
