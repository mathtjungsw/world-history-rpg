import { B, G, N, X, Z, come, fight, startle, weaken } from './kit.js';

// 1519년부터 1529년까지. 인더스를 건너 갠지스에 이르는 마지막 십 년

// 1519년 1월. 총소리를 처음 들은 골짜기
export const bajaur = fight('바자우르의 성', 'tribe', `
  mm..ccccccccmm
  m...c......c.m
  ....c......c..
  ....c......c..
  ..............
  ...........c..
  ....c......c..
  ....c......c..
  m...c......c.m
  mm..ccccccccmm`, {
  name: '바자우르', names: { infantry: '바자우르 전사', archer: '성벽의 활잡이', spear: '바자우르 창잡이' },
  me: [['babur', 0, 4], ['dostB', 2, 5]],
  foe: [['haidarAliB', 9, 4, 6, 'guard'], ['infantry', 4, 4, 0, 'guard'], ['infantry', 5, 5, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 4, 7, 0, 'guard'], ['spear', 6, 4], ['spear', 6, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 8, 2], ['archer', 8, 7]],
  size: [6, 8], spots: [[1, 4], [1, 5], [2, 4], [0, 5], [1, 3], [1, 6], [2, 3]], choose: 'aliquliU khwajaKalanB nizamK junaidB ahmadYusufB gulnarB atakaB qasimQ babaSherzad yunusAliB',
  win: 'haidarAliB', bonus: 13,
  turns: [
    [1, [], B(null, '1519년 1월. 바자우르 사람들은 총을 본 적이 없었다. 처음에는 총소리를 듣고도 비웃으며 짓궂은 몸짓을 해 보였다.'), G('dostB')('저 탑 밑은 제 부하들이 파겠습니다. 총이 벽 위의 활잡이를 물리치면 그때 문으로 밀어붙이십시오.')],
    [3, [weaken(0.86, 'archer-1', 'archer-2')], B(null, '우스타드 알리쿨리가 그날 총으로 다섯을 쓰러뜨렸다. 저녁이 되자 아무도 벽 위로 머리를 내밀지 못했다.')],
    [6, [weaken(0.86, 'haidarAliB'), startle('tribe')], B(null, '이튿날 아침 도스트 베그의 사람들이 북동쪽 탑을 무너뜨렸다. 두세 시간 만에 튼튼한 성이 떨어졌다.')],
    [9, [], X('dostB', '성안이 조용해질 때까지 칼을 거두지 말라는 명입니다. …전하, 정말로 그 명이 맞습니까?')],
  ],
});

// 1519년 3월. 벼랑 위의 외길
export const parhala = fight('파르할라, 벼랑의 외길', 'tribe', `
  mmmmmmmmmmmmmm
  mmmm....cccccm
  mm......c...cm
  m...mm..c...cm
  ............cm
  ............cm
  m...mm..c...cm
  mm......c...cm
  mmmm....cccccm
  mmmmmmmmmmmmmm`, {
  name: '카카르', names: { infantry: '카카르 전사', spear: '카카르 창잡이', archer: '벼랑 위의 활잡이' },
  me: [['babur', 1, 4], ['dostB', 3, 5]],
  foe: [['hatiK', 9, 4, 6, 'guard'], ['infantry', 6, 4, 0, 'advance'], ['infantry', 6, 5, 0, 'advance'], ['spear', 7, 4], ['spear', 7, 5], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 9, 3], ['infantry', 9, 6], ['spear', 10, 5]],
  size: [5, 7], spots: [[2, 4], [2, 5], [3, 4], [1, 5], [3, 3], [3, 6]], choose: 'khwajaKalanB yunusAliB aliquliU nizamK junaidB gulnarB atakaB ahmadYusufB babaSherzad',
  win: 'hatiK', bonus: 13,
  turns: [
    [1, [], B(null, '1519년 3월. 하티 카카르가 사촌을 죽이고 빼앗은 파르할라는 골짜기 끝 벼랑 위에 있었다. 들어가는 길은 말 한 마리가 겨우 지나는 외길뿐이었다.'), G('dostB')('백오십 명쯤이 나와 앞선 젊은이들을 밀어냈습니다. 제가 가운데로 들어가 저들을 벼랑 쪽으로 몰겠습니다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2')], B(null, '도스트 베그가 달려가 여럿을 쓰러뜨리고 적을 몰아냈다. 이날 가장 잘 싸운 사람이었다.')],
    [6, [weaken(0.84, 'hatiK'), startle('tribe')], B(null, '하티는 성안까지 쫓겨 들어갔다가 반대쪽 벼랑길로 달아났다. 이튿날 그는 활과 말을 보내 복종하겠다고 했다.')],
  ],
});

// 1524년. 라호르 앞
export const lahoreField = fight('라호르 앞의 벌판', 'india', `
  ..f......ccccc
  .........c...c
  ....rr...c...c
  .....r...c...c
  .............c
  .............c
  .....r...c...c
  ....rr...c...c
  .........c...c
  ..f......ccccc`, {
  me: [['babur', 1, 4], ['khwajaKalanB', 3, 5]],
  foe: [['biharKhanL', 8, 4, 6], ['cavalry', 6, 4, 0, 'advance'], ['cavalry', 6, 5, 0, 'advance'], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 8, 2], ['archer', 8, 7], ['spear', 8, 5], ['elephant', 10, 4, 1, 'hold'], ['infantry', 10, 5, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 4], [1, 5], [3, 3], [2, 3], [2, 6]], choose: 'aliquliU junaidB yunusAliB mahdiKhwajaB abdulazizB jangjangB nizamK gulnarB atakaB ahmadYusufB',
  win: 'biharKhanL', bonus: 12,
  turns: [
    [1, [], N(null, '1524년. 펀자브를 맡은 다울라트 한이 카불에 도움을 청했다. 바부르가 라호르에 다가갔을 때, 도시는 이미 술탄 이브라힘이 보낸 비하르 한 로디의 손에 있었다.'), G('khwajaKalanB')('부른 사람은 보이지 않고 막는 사람만 있군요. 저 자를 꺾으면 라호르의 문이 열립니다.')],
    [4, [come('elephant-1', 'infantry-3')], N(null, '두 군대가 도시 앞에서 부딪쳤다. 비하르 한은 많은 사람을 잃고 무너졌다.')],
    [7, [weaken(0.84, 'biharKhanL'), startle('india')], N(null, '바부르의 군사는 달아나는 사람을 따라 성안으로 들어갔다. 시장이 약탈당하고 불에 탔다.')],
  ],
});

// 1526년 4월 20일. 수레 칠백 대
export const panipat = fight('파니파트', 'india', `
  cc............
  cc....f.......
  c.............
  c..c..........
  c.............
  ..............
  ...c..........
  f.............
  ff....f.......
  mm............`, {
  me: [['babur', 1, 4], ['humayunB', 4, 2]],
  foe: [['ibrahimL', 12, 4, 9, 'guard'], ['elephant', 8, 3, 0, 'advance'], ['elephant', 8, 5, 0, 'advance'], ['elephant', 9, 6], ['cavalry', 8, 2], ['cavalry', 8, 7], ['infantry', 9, 3], ['infantry', 9, 4], ['dawudKhanL', 11, 6, 5], ['archer', 11, 3], ['spear', 11, 5]],
  size: [6, 8], spots: [[4, 3], [4, 5], [3, 4], [2, 5], [3, 5], [4, 6], [2, 3]], choose: 'aliquliU mustafaRumi malikQasimB chinTimurB mahdiKhwajaB khwajaKalanB abdulazizB jangjangB nizamK gulnarB atakaB junaidB',
  win: 'ibrahimL', bonus: 14,
  turns: [
    [1, [], B(null, '1526년 4월 20일 새벽. 오른쪽은 파니파트의 집들이, 앞은 가죽끈으로 이은 수레 칠백 대가, 왼쪽은 도랑과 나뭇가지가 막았다. 사람들은 저쪽을 십만 명과 코끼리 천 마리로 셈했다.'), G('humayunB')('수레 사이마다 총이 숨어 있습니다. 저들이 좁은 앞으로 몰려들면, 양 끝의 돌아 치는 부대가 뒤로 돌아갑니다. 그때까지 줄을 지켜 주십시오.')],
    [3, [weaken(0.86, 'elephant-1', 'elephant-2')], B(null, '적은 오른쪽으로 곧장 달려오다가 우리 줄을 보고 멈칫거렸다. 설 수도, 처음처럼 달릴 수도 없게 되었다.')],
    [5, [come('dawudKhanL', 'archer-1', 'spear-1'), weaken(0.9, 'ibrahimL')], B(null, '돌아 치는 부대가 뒤에서 화살을 쏘았다. 우스타드 알리쿨리와 무스타파가 가운데에서 대포를 쏘았다. 적은 앞으로도 뒤로도 가지 못했다.')],
    [8, [startle('india'), weaken(0.84, 'ibrahimL')], B(null, '해가 창 하나 높이로 떴을 때 시작한 싸움이 한낮에 끝났다. 대여섯 천이 한자리에 쓰러져 있었고, 그 가운데 이브라힘이 있었다.')],
  ],
});

// 1527년 3월 17일. 잔을 깨뜨린 뒤
export const khanwa = fight('칸와', 'rajput', `
  .......f....mm
  .............m
  ...c..........
  ..............
  ...c..........
  ..............
  ...c..........
  ..............
  rr...........m
  rrr....f....mm`, {
  me: [['babur', 1, 4], ['mustafaRumi', 4, 3]],
  foe: [['sangaR', 12, 4, 9, 'guard'], ['hasanMewati', 10, 6, 7], ['silhadi', 10, 2, 6], ['cavalry', 7, 2, 0, 'advance'], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['spear', 8, 4], ['spear', 8, 5], ['elephant', 10, 4], ['infantry', 9, 3], ['archer', 11, 5]],
  size: [6, 8], spots: [[4, 5], [3, 3], [3, 5], [2, 4], [2, 3], [2, 5], [4, 6]], choose: 'humayunB aliquliU chinTimurB malikQasimB mahdiKhwajaB abdulazizB jangjangB nizamK gulnarB atakaB junaidB yunusAliB',
  win: 'sangaR hasanMewati', bonus: 15,
  turns: [
    [1, [], Z(null, '1527년 3월 17일. 메와르의 라나 상가가 여러 라자를 이끌고 칸와의 언덕 앞에 섰다. 우리는 룸의 전사들을 본떠 수레를 사슬로 잇고 총과 대포를 늘어놓았다.'), G('mustafaRumi')('룸에서 하던 대로 만든 수레입니다. 앞으로 굴려 나갈 수도 있지요. 오른쪽으로 오는 기병은 제가 맞겠습니다.')],
    [3, [weaken(0.9, 'cavalry-1', 'cavalry-2')], Z(null, '적의 왼쪽이 우리 오른쪽을 덮쳤다. 친 티무르 술탄이 달려가 그들을 가운데 뒤까지 밀어냈다. 한 무리가 물러나면 또 한 무리가 왔다.')],
    [6, [come('spear-1', 'spear-2'), weaken(0.9, 'silhadi')], Z(null, '싸움이 길어지자 묶인 호랑이처럼 수레 뒤에 서 있던 친위대가 양쪽으로 뛰쳐나갔다. 총잡이도 수레 앞으로 나와 쏘았다.')],
    [9, [startle('rajput'), weaken(0.84, 'sangaR', 'hasanMewati')], Z(null, '수레가 앞으로 구르기 시작했다. 하산 한 메와티는 총에 맞아 숨졌고, 여러 라자가 쓰러졌다. 라나 상가는 몸을 빼 달아났다.')],
  ],
});

// 1528년 1월 29일. 두 겹 담 사이의 물길
export const chanderi = fight('찬데리의 두 겹 담', 'rajput', `
  mmmmccccccccmm
  mmm.c......cmm
  mm..c......c.m
  ....c......c..
  ...........c..
  ...........c..
  ....c......c..
  mm..c......c.m
  mmm.c......cmm
  mmmmccccccccmm`, {
  name: '찬데리',
  me: [['babur', 0, 4], ['yunusAliB', 2, 5]],
  foe: [['mediniR', 9, 4, 7, 'guard'], ['infantry', 4, 4, 0, 'guard'], ['infantry', 4, 5, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 4, 7, 0, 'guard'], ['spear', 6, 4], ['spear', 6, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['cavalry', 8, 5], ['spear', 9, 6]],
  size: [6, 8], spots: [[1, 4], [1, 5], [2, 4], [0, 5], [2, 3], [1, 3], [1, 6]], choose: 'aliquliU chinTimurB nizamK jangjangB abdulazizB junaidB malikQasimB gulnarB atakaB mustafaRumi mahdiKhwajaB',
  win: 'mediniR', bonus: 13,
  turns: [
    [1, [], B(null, '1528년 1월. 라나 상가가 가장 믿는 메디니 라이가 사오천 명과 찬데리를 지켰다. 샴사바드와 바꾸자는 말은 통하지 않았다. 그 아침, 동쪽 군대가 졌다는 나쁜 편지가 왔다.'), G('yunusAliB')('칼리파의 편지는 접어 두셨습니까. 산 밑 물까지 내려가는 두 겹 담이 하나뿐인 길입니다. 거기서부터 오르겠습니다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2')], B(null, '돌이 떨어지고 불이 날아왔지만 아무도 돌아서지 않았다. 백인장 샤힘이 두 담이 만나는 곳으로 올라섰다.')],
    [6, [come('spear-3'), startle('rajput')], B(null, '벽에서 사라졌던 사람들이 갑옷을 벗고 칼만 든 채 다시 나왔다. 많은 우리 군사가 벽 너머로 밀려 떨어졌다.')],
    [8, [weaken(0.84, 'mediniR')], B(null, '한 시간 남짓에 이름난 성이 떨어졌다. 무슨 일이 있었는지는 집 안에 들어가서야 알았다.')],
  ],
});

// 1528년 2월과 3월. 비웃음을 산 다리
export const gangesBridge = fight('갠지스에 놓은 다리', 'india', `
  .f...rrr...f..
  .....rrr......
  .f...r.r......
  .....rrr...f..
  ..............
  ..............
  .....rrr...f..
  .f...rrr......
  .....rrr......
  .f...rrr...f..`, {
  name: '아프간', names: { infantry: '아프간 보병', cavalry: '아프간 기병', archer: '아프간 궁병', elephant: '아프간의 코끼리' },
  me: [['babur', 1, 4], ['malikQasimB', 4, 4]],
  foe: [['bibanA', 11, 4, 6], ['marufF', 11, 6, 6], ['cavalry', 9, 3], ['cavalry', 9, 6], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['elephant', 9, 4], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['cavalry', 12, 5]],
  size: [6, 8], spots: [[3, 4], [3, 5], [4, 5], [2, 4], [2, 5], [4, 3], [4, 6]], choose: 'aliquliU mustafaRumi chinTimurB jangjangB nizamK abdulazizB yunusAliB gulnarB atakaB junaidB aisanTimurB',
  win: 'bibanA marufF', bonus: 14,
  turns: [
    [1, [], B(null, '1528년 2월. 아프간의 우두머리들이 갠지스 동쪽 기슭에 앉아 강을 막았다. 배 서른여 척을 모아 다리를 놓기 시작하자, 건너편에서 비웃는 소리가 들렸다.'), G('malikQasimB')('먼저 건너가 흔들어 놓겠습니다. 대포가 저들의 머리를 숙이게 하는 동안 다리를 이으십시오.')],
    [3, [weaken(0.9, 'elephant-1', 'archer-1', 'archer-2')], B(null, '알리쿨리는 첫날 돌 여덟 개를, 이튿날 열여섯 개를 쏘았다. 라나 상가와 싸울 때 쓴 ‘가지 대포’였다. 무스타파는 섬에 대포 수레를 올려놓고 쏘았다.')],
    [5, [], B(null, '말리크 카심은 강을 건너 적진에 화살을 쏘다가 쫓겨 배에 올랐다. 배가 떠나기 전에 코끼리가 밟아 뒤집었다. 그는 그 싸움에서 죽었다.')],
    [8, [startle('india'), weaken(0.84, 'bibanA', 'marufF')], B(null, '보름 만에 다리가 이어졌다. 하루를 싸우고, 일요일 새벽 북을 치며 건너려 하자 적은 이미 달아나고 없었다.')],
  ],
});

// 1529년 5월 6일 무렵. 두 강이 만나는 곳. 마지막 싸움
export const ghaghra = fight('가그라강, 마지막 싸움', 'india', `
  ....rr....f...
  .....rr.......
  .f....rr......
  ......rr......
  ..............
  ..............
  ......rr......
  .f....rr......
  .....rr.......
  ....rr....f...`, {
  name: '벵골', names: { infantry: '벵골 보병', cavalry: '벵골 기병', archer: '벵골 궁병', spear: '벵골 창병', elephant: '벵골의 코끼리' },
  me: [['babur', 1, 4], ['aliquliU', 3, 3]],
  foe: [['makhdumB', 11, 4, 8], ['basantR', 9, 6, 6], ['bibanA', 12, 6, 6, 'hold'], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['cavalry', 10, 3], ['cavalry', 10, 5], ['elephant', 10, 4], ['spear', 11, 5]],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 4], [3, 5], [4, 5], [4, 4], [2, 3]], choose: 'askariB aisanTimurB chinTimurB mustafaRumi junaidB jangjangB nizamK gulnarB atakaB yunusAliB abdulazizB',
  win: 'makhdumB basantR', bonus: 15,
  turns: [
    [1, [], B(null, '1529년 5월. 갠지스와 가그라가 만나는 곳에 벵골의 군사가 배 백여 척으로 길을 막았다. 지나가게 비켜 달라는 말에 답이 오지 않았다.'), G('aliquliU')('벵골 사람은 불을 잘 다룬다고 들었습니다. 보니 겨누지 않고 아무 데나 쏘더군요. 저는 겨누고 쏩니다. 건너편을 비우는 동안 강을 건너십시오.')],
    [3, [weaken(0.9, 'archer-1', 'archer-2')], B(null, '알리쿨리의 돌이 배 두 척을 깨뜨렸다. 저녁이면 배를 상류로 끌어올렸다.')],
    [5, [come('bibanA'), weaken(0.9, 'infantry-1', 'infantry-2')], B(null, '아이산 티무르 술탄이 서른 명과 한 배로 먼저 건넜다. 말들은 뱃전에서 헤엄쳤다. 어느 몽골 병사는 헤엄을 못 쳐서 말갈기를 붙잡고 건넜다.')],
    [8, [startle('india'), weaken(0.84, 'makhdumB', 'basantR')], B(null, '위쪽으로 건너온 아스카리의 군사가 옆을 쳤다. 이름난 바산트 라오가 쓰러지자 벵골의 배는 하류로 물러났다. 아스카리에게는 첫 싸움이었다.')],
  ],
});
