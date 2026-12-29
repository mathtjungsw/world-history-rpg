import { A, N, X, come, fight, startle, weaken } from './kit.js';

// 1164년부터 1174년. 삼촌을 따라간 이집트에서 재상이 되기까지와 그 뒤

const NUR = '누르 앗딘의 군대';

// 빌베이스. 낮은 흙담 하나로 석 달을 버텼다.
export const bilbays = fight('빌베이스의 낮은 담', 'fatimid', `
  ...f......f...
  ..............
  ..ccccc....f..
  ..c...c.......
  ..c...c.......
  ..c...........
  ..c...c.......
  ..c...c....f..
  ..ccccc.......
  ..............
  ...f......f...`, {
  ours: NUR, name: '샤와르와 프랑크', names: { infantry: '이집트 보병', spear: '이집트 창병', archer: '이집트 궁병', cavalry: '프랑크 기사' },
  me: [['saladin', 5, 5], ['shirkuh', 4, 4]],
  foe: [['amalric', 12, 5, 2, 'hold'], ['shawar', 12, 7, 1, 'hold'], ['spear', 9, 4], ['spear', 9, 6], ['infantry', 8, 5], ['archer', 10, 3], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  size: [4, 5], spots: [[4, 6], [5, 4], [4, 5], [5, 6]], choose: 'harimi isaHakkari barghash mashtub jurdik',
  win: { hold: 8 },
  turns: [
    [1, [], A(null, '1164년, 이집트의 재상 샤와르는 자기를 도우러 온 시르쿠를 배신하고 프랑크를 불러들였다. 시르쿠는 빌베이스에 들어갔다. 성벽은 아주 낮고 해자도 없었다.'), X('shirkuh', '조카야, 문을 맡아라. 담은 낮아도 사람이 높으면 된다.')],
    [3, [come('cavalry-1', 'spear-1')], A(null, '시르쿠는 아침저녁으로 나가 싸웠다. 석 달 동안 적은 아무것도 얻지 못했다.')],
    [6, [come('amalric', 'cavalry-2')], X('amalric', '누르 앗딘이 하림에서 이겼다고? 서둘러라. 돌아가기 전에 끝내야 한다!')],
    [8, [], A('shirkuh', '저들이 약속을 어기기만 했더라면! 우리 한 사람이 죽을 때마다 저들 여럿을 쓰러뜨렸을 것이다.')],
  ],
});

// 알바바인. 중군을 맡아 물러났다가 돌아서서 쫓았다.
export const babayn = fight('알바바인의 거짓 후퇴', 'fatimid', `
  ff........ffff.
  f...........ff.
  .....ff........
  ...............
  ...f.....f.....
  ...............
  ...f.....f.....
  ...............
  .....ff........
  f...........ff.
  ff........ffff.`, {
  ours: NUR, name: '샤와르와 프랑크', names: { infantry: '이집트 보병', spear: '이집트 창병', archer: '이집트 궁병', cavalry: '프랑크 기사' },
  bonus: 11,
  me: [['saladin', 3, 5], ['shirkuh', 4, 2], ['barghash', 3, 6]],
  foe: [['hughCaesarea', 11, 5, 3, 'hold'], ['amalric', 13, 5, 4, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 6], ['spear', 9, 3], ['spear', 9, 7], ['archer', 10, 5], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 7, 0, 'hold'], ['cavalry', 13, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [3, 3], [4, 7], [1, 5]], choose: 'harimi isaHakkari jurdik mashtub turanshah',
  win: 'hughCaesarea',
  turns: [
    [1, [], A('barghash', '싸움과 포로 됨이 두려운 자는 임금을 섬기지 말고 집에서 아내와 지내시오.'), A('shirkuh', '적은 내가 가운데 있는 줄 알 것이다. 덮쳐 오거든 힘껏 맞서지 말고 물러서라. 돌아서거든 그 뒤를 쳐라.')],
    [3, [come('hughCaesarea', 'archer-1')], X('hughCaesarea', '가운데가 무너진다! 짐수레까지 밀어붙여라!'), X('saladin', '아직이다... 조금만 더 끌고 와라.')],
    [5, [weaken(0.92, 'cavalry-1', 'cavalry-2', 'hughCaesarea')], A(null, '시르쿠가 고른 기병을 이끌고 적의 왼쪽을 무너뜨렸다. 가운데를 쫓던 프랑크가 돌아왔을 때 저편 군대는 이미 없었다.')],
    [8, [], A(null, '이천 기병이 이집트와 바닷가 프랑크의 군대를 이겼다. 이븐 알아시르는 이보다 놀라운 일은 드물다고 적었다.')],
  ],
});

// 알렉산드리아. 살라딘이 처음으로 홀로 성을 맡았다.
export const alexandria1167 = fight('알렉산드리아를 맡다', 'fatimid', `
  sssssssssssss
  cccsscccccssc
  c...........c
  c...........c
  c....f.f....c
  c...........c
  ccccc...ccccc
  .............
  ..f.......f..
  .............
  f...........f`, {
  ours: NUR, name: '샤와르와 프랑크', names: { infantry: '이집트 보병', spear: '이집트 창병', archer: '이집트 궁병', cavalry: '프랑크 기사' },
  me: [['saladin', 6, 5], ['harimi', 5, 6]],
  foe: [['amalric', 6, 10, 4, 'hold'], ['shawar', 9, 10, 3, 'hold'], ['spear', 5, 8], ['spear', 7, 8], ['infantry', 6, 9], ['archer', 4, 9], ['archer', 8, 9], ['cavalry', 3, 7], ['cavalry', 9, 7], ['infantry', 3, 10, 0, 'hold'], ['cavalry', 11, 9, 0, 'hold']],
  size: [5, 6], spots: [[7, 6], [6, 6], [4, 4], [8, 4], [6, 3]], choose: 'isaHakkari barghash mashtub jurdik turanshah qaraqush',
  win: { hold: 9 },
  turns: [
    [1, [], A(null, '시르쿠는 조카 살라딘에게 알렉산드리아를 맡기고 남쪽으로 떠났다. 이집트와 프랑크의 군대가 도시를 에워쌌다.'), X('saladin', '문 하나, 우물 하나까지 내가 알아야 한다. 오늘 밤은 성벽을 돌자.')],
    [4, [come('infantry-2', 'cavalry-3')], A(null, '포위가 길어지고 도시의 먹을 것이 줄었다. 사람들은 굶주림을 견뎠다.')],
    [7, [come('amalric', 'shawar')], X('shawar', '이제 며칠이면 저 문은 안에서 열린다.'), X('saladin', '삼촌께서 오신다. 하루만 더, 그리고 또 하루만 더 버틴다.')],
    [9, [], A(null, '시르쿠가 돌아오자 양쪽이 화의를 맺었다. 시르쿠는 오만 디나르를 받고, 두 군대가 모두 이집트를 떠나기로 했다.')],
  ],
});

// 두 궁궐 사이. 궁궐을 지키던 수단 병사들이 일어났다.
export const twoPalaces = fight('두 궁궐 사이', 'fatimid', `
  cccc.....cccc
  c..........cc
  c...........c
  cccc.....cccc
  .............
  .............
  cccc.....cccc
  c...........c
  cc..........c
  cccc.....cccc
  ....f...f....`, {
  name: '궁궐의 병사들', names: { infantry: '수단 보병', spear: '수단 창병', archer: '수단 궁병', cavalry: '궁궐 기병' }, ours: '살라딘의 군대',
  bonus: 11,
  me: [['saladin', 6, 9], ['turanshah', 5, 8]],
  foe: [['sudanChief', 6, 1, 4, 'hold'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 6, 4], ['archer', 3, 5], ['archer', 9, 5], ['spear', 3, 2], ['spear', 9, 2], ['infantry', 6, 2, 0, 'hold'], ['archer', 5, 0, 0, 'hold'], ['archer', 7, 0, 0, 'hold']],
  size: [5, 6], spots: [[7, 8], [4, 7], [8, 7], [5, 10], [7, 10]], choose: 'isaHakkari yazkush harimi qaraqush mashtub jurdik fadil',
  win: 'sudanChief',
  turns: [
    [1, [], A(null, '1169년, 궁궐의 환관 무타민 알킬라파가 죽자 궁궐의 수단 병사들이 분노해 오만이 넘게 모였다. 두 궁궐 사이에서 싸움이 벌어졌다.'), X('turanshah', '유수프, 내 등만 보고 따라와라. 길은 내가 뚫을 테니.')],
    [4, [weaken(0.92, 'spear-1', 'spear-2', 'infantry-1')], A(null, '살라딘은 사람을 보내 병사들이 살던 만수라 구역에 불을 놓았다. 집과 식구가 있는 곳이었다. 소식을 듣자 그들은 등을 보였다.')],
    [6, [come('sudanChief', 'infantry-2')], X('sudanChief', '물러설 집이 없어졌다! 여기서 싸우다 죽자!')],
    [9, [], A(null, '그들이 목숨을 빌어 기자로 건너가도록 허락받은 뒤, 투란샤가 강을 건너가 남은 이들을 베었다. 살라딘의 자리는 이렇게 굳어졌고, 많은 사람이 죽었다.')],
  ],
});

// 다미에타. 프랑크와 로마의 배가 나일 어귀를 막았다.
export const damietta = fight('다미에타의 쇠사슬', 'frank', `
  ssss....f....ss
  sss..........ss
  ss...........rr
  ss..........rr.
  ss....f....rr..
  ss.........rr..
  sss.......rcc.c
  sss...f...rc..c
  ssss......rc..c
  sssss.....rcc.c
  sssss.f..frrrrr`, {
  name: '프랑크와 로마', names: { infantry: '로마 보병', spear: '프랑크 창병' },
  bonus: 12,
  me: [['saladin', 9, 8], ['taqi', 8, 9], ['harimi', 9, 7]],
  foe: [['romanAdmiral', 3, 3, 4, 'hold'], ['amalric', 5, 1, 4, 'hold'], ['spear', 7, 5], ['spear', 6, 7], ['cavalry', 8, 4], ['archer', 5, 5], ['archer', 7, 2], ['infantry', 4, 6], ['infantry', 4, 4, 0, 'hold'], ['spear', 6, 3, 0, 'hold'], ['cavalry', 8, 1, 0, 'hold'], ['infantry', 3, 5, 0, 'hold']],
  size: [6, 7], spots: [[8, 8], [9, 6], [8, 7], [9, 9], [7, 10]], choose: 'isaHakkari turanshah mashtub yazkush qaraqush jurdik fadil aladil',
  win: 'romanAdmiral',
  turns: [
    [1, [], A(null, '1169년 가을, 프랑크와 로마 황제의 배가 다미에타를 에워쌌다. 살라딘은 나일강으로 군사와 돈과 무기를 끊임없이 들여보냈다.'), X('harimi', '성안은 제가 맡겠습니다. 밖에서 저들이 잠들지 못하게 해 주십시오.')],
    [4, [come('infantry-2', 'cavalry-2')], N(null, '안에서는 성이 버티고, 밖에서는 기병이 끊임없이 덮쳤다. 적의 투석기는 하나씩 불에 탔다.')],
    [7, [come('romanAdmiral', 'amalric', 'spear-3')], X('romanAdmiral', '빵이 떨어졌다. 더 기다리면 싸울 힘도 남지 않는다!')],
    [10, [], A(null, '쉰 날 만에 프랑크는 아무것도 얻지 못하고 돌아갔다. 사람들은 이렇게 말했다. 타조가 뿔을 구하러 갔다가 귀까지 잃고 왔다.')],
  ],
  build: 'islam',
});

// 다룸과 가자. 처음으로 프랑크의 땅에 들어갔다.
export const gazaTown = fight('다룸과 가자', 'frank', `
  sss.f......f..
  sss...........
  ss....ccc.....
  ss....c.c..f..
  ss....c.......
  ss....ccc.....
  sss...........
  sss..f.....f..
  ssss..........
  ssss...f......
  sssss.....f...`, {
  bonus: 12,
  me: [['saladin', 10, 9], ['taqi', 9, 8]],
  foe: [['darumCaptain', 7, 4, 3, 'guard'], ['gazaKnight', 6, 1, 4, 'hold'], ['spear', 8, 6], ['spear', 10, 5], ['archer', 7, 6], ['archer', 8, 3, 0, 'guard'], ['infantry', 8, 4], ['cavalry', 4, 7], ['cavalry', 5, 2, 0, 'hold'], ['cavalry', 8, 1, 0, 'hold'], ['spear', 6, 6, 0, 'hold']],
  size: [6, 7], spots: [[11, 8], [12, 9], [8, 9], [12, 7], [7, 10]], choose: 'turanshah isaHakkari yazkush mashtub jurdik qaraqush fadil harimi aladil',
  win: 'darumCaptain gazaKnight',
  turns: [
    [1, [], A(null, '1170년, 살라딘은 처음으로 이집트를 나와 프랑크의 땅을 쳤다. 아스칼론과 라믈라의 들을 지나 가자의 바깥 마을에 들이닥쳤다.'), X('taqi', '드디어 지키는 싸움이 아니라 찾아가는 싸움이군요!')],
    [4, [come('gazaKnight', 'cavalry-2', 'cavalry-3')], X('gazaKnight', '왕께서 오신다! 그때까지 문을 열지 마라!')],
    [7, [come('spear-3')], A(null, '프랑크의 왕이 적은 기병으로 달려오자 살라딘이 맞받아쳤다. 왕은 거의 잡힐 뻔하다가 겨우 빠져나갔다.')],
  ],
});

// 아일라. 배를 조각내어 낙타 등에 실어 갔다.
export const aila = fight('낙타가 실어 온 배', 'frank', `
  mmmff....fmmm
  mm.........mm
  m...f...f...m
  m...........m
  ....cccc.....
  ....c..c.....
  ....c........
  ss..cccc...ss
  sss.......sss
  ssss.....ssss
  sssssssssssss`, {
  bonus: 10,
  me: [['saladin', 9, 3], ['yazkush', 8, 2]],
  foe: [['ailaLord', 6, 5, 4, 'guard'], ['spear', 8, 5], ['spear', 7, 3], ['archer', 5, 5, 0, 'guard'], ['archer', 7, 6], ['infantry', 5, 3], ['infantry', 8, 7], ['spear', 6, 6, 0, 'hold'], ['cavalry', 3, 8, 0, 'hold'], ['infantry', 5, 8, 0, 'hold']],
  size: [5, 6], spots: [[10, 4], [9, 1], [6, 1], [10, 2], [11, 5]], choose: 'taqi isaHakkari turanshah jurdik fadil mashtub qaraqush aladil harimi',
  win: 'ailaLord',
  turns: [
    [1, [], A(null, '아일라는 홍해 끝에 선 프랑크의 성이었다. 살라딘은 카이로에서 배를 만들어 조각으로 나누고, 낙타에 실어 사막을 건너왔다.'), X('yazkush', '바닷가에서 배를 다시 맞췄습니다. 성에서 우리를 보고 눈을 비비더군요.')],
    [3, [come('infantry-1', 'spear-3')], X('ailaLord', '배라고? 저 산 너머에서 배가 왔다고?')],
    [6, [startle('frank'), come('cavalry-1', 'infantry-3')], A(null, '땅과 바다에서 함께 에워싸 성을 빼앗았다. 순례자들이 지나는 길이 열렸다.')],
  ],
});

// 샤우바크. 다 이긴 포위를 풀고 돌아섰다.
export const shawbak = fight('샤우바크의 언덕', 'frank', `
  mm..fmmmmf..mm
  m...mm..mm...m
  ....mc..cm....
  ....m....m....
  ....mm..mm....
  ..f........f..
  ..............
  ....f....f....
  ..............
  f............f
  ff..........ff`, {
  bonus: 11,
  me: [['saladin', 6, 9], ['jurdik', 8, 9]],
  foe: [['shawbakLord', 7, 2, 4, 'guard'], ['spear', 6, 5], ['spear', 8, 5], ['infantry', 7, 4], ['archer', 6, 3], ['archer', 7, 3], ['cavalry', 3, 6], ['cavalry', 11, 6], ['infantry', 6, 2, 0, 'hold'], ['spear', 2, 3, 0, 'hold'], ['spear', 11, 3, 0, 'hold']],
  size: [6, 7], spots: [[5, 9], [7, 10], [9, 9], [4, 9], [10, 9]], choose: 'taqi isaHakkari turanshah yazkush mashtub fadil aladil harimi qaraqush',
  win: 'shawbakLord',
  turns: [
    [1, [], N(null, '살라딘은 가장 가까운 카라크와 샤우바크부터 치기로 했다. 이집트에서 시리아로 가는 길을 막고 있어, 대상이 지나려면 그가 몸소 나와 건네주어야 했다.')],
    [4, [come('spear-3', 'spear-4')], X('shawbakLord', '열흘만 말미를 다오. 그때까지 구원이 없으면 성을 내주겠다.')],
    [7, [come('infantry-2')], A(null, '그때 누르 앗딘이 다마스쿠스를 떠나 프랑크 땅에 들어왔다는 소식이 왔다. 살라딘은 그를 만나게 될 것을 걱정했다.')],
    [9, [], X('jurdik', '성문이 눈앞인데 돌아가십니까?'), X('saladin', '...이집트가 어수선하다고 적어 보내라. 편지가 길어질 것이다.')],
  ],
});

// 시칠리아의 함대. 사흘째에 성문을 열고 나갔다.
export const sicilians = fight('시칠리아의 이백 척', 'frank', `
  sssssssssssssss
  ssss......sssss
  sss.........sss
  ss....f......ss
  s..........f..s
  .....f.........
  ..........f....
  ...............
  ccccc.ccc.ccccc
  c.............c
  c.............c`, {
  name: '시칠리아', names: { cavalry: '시칠리아 기사', infantry: '시칠리아 보병', spear: '시칠리아 창병', archer: '시칠리아 쇠뇌병' },
  bonus: 12,
  me: [['saladin', 9, 9], ['yazkush', 5, 9]],
  foe: [['sicilyCommander', 7, 2, 4, 'hold'], ['sicilyKnight', 10, 3, 4, 'hold'], ['infantry', 5, 6], ['infantry', 9, 6], ['spear', 7, 6], ['archer', 6, 5], ['archer', 8, 5], ['spear', 3, 5], ['cavalry', 11, 5], ['infantry', 5, 3, 0, 'hold'], ['spear', 8, 3, 0, 'hold'], ['cavalry', 12, 3, 0, 'hold'], ['archer', 6, 2, 0, 'hold']],
  size: [6, 7], spots: [[5, 8], [9, 8], [4, 9], [10, 9], [7, 9]], choose: 'aladil isaHakkari taqi farrukhshah turanshah mashtub fadil jurdik harimi qaraqush',
  win: 'sicilyCommander sicilyKnight',
  turns: [
    [1, [], A(null, '1174년 여름, 시칠리아 왕의 갤리 이백 척과 말을 실은 배 서른여섯 척이 알렉산드리아에 닿았다. 투석기의 검은 돌은 시칠리아에서 싣고 온 것이었다.'), X('yazkush', '사흘을 버텼습니다. 이제 문을 열고 나가지요. 저들은 우리가 숨을 줄만 압니다.')],
    [4, [weaken(0.93, 'infantry-1', 'infantry-2', 'spear-1')], A(null, '성문을 한꺼번에 열고 나가 공성탑에 이르러 불을 놓았다. 싸움은 저녁까지 이어졌다.')],
    [6, [startle('frank'), come('sicilyKnight', 'cavalry-2')], A(null, '한 맘루크가 말을 갈아타며 카이로에서 달려와 외쳤다. “살라딘이 온다!” 지친 사람들이 다시 무기를 들었다.')],
    [9, [come('sicilyCommander', 'spear-3')], A(null, '저녁 어둠 속에 진영까지 빼앗았다. 언덕에 올라간 기사 삼백은 이튿날 낮까지 버티다가 죽거나 사로잡혔다.')],
  ],
  build: 'islam',
});
