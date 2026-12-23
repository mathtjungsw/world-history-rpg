import { G, T, X, Y, come, fight, sail, startle, weaken } from './kit.js';

// 932년부터 936년까지. 일모산성에서 일리천까지. 『고려사』 태조세가와 열전, 『삼국사기』 견훤전을 따른다.

const LATE = 'yugeumpil ieom baksugyeong baksulhui hongyu choijimong gonghwon baehyeongyeong gyeongwon baksumun wangchung wangmu neungdal gimcheol gongjik';

// 932년. 공직의 청으로 일모산성을 쳤다. 7월에 몸소 치고, 그해에 다시 쳐서 깨뜨렸다.
export const ilmosan = fight('일모산성', 'hubaekje', `
  mmmmmfffmmmmm
  mmmcccccccmmm
  mmmc.....cmmm
  mm.c.....c.mm
  mm.ccc.ccc.mm
  m...........m
  m..f..m..f..m
  .....mmm.....
  ..f.......f..
  .............
  f...f...f...f`, {
  bonus: 11,
  me: [['wanggeon', 6, 10], ['gongjik', 6, 9]],
  foe: [['ilmosanChief', 6, 2, 5, 'hold'], ['spear', 6, 5], ['infantry', 4, 5], ['infantry', 8, 5], ['cavalry', 2, 5], ['cavalry', 10, 5], ['archer', 5, 4, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['infantry', 6, 3, 0, 'hold'], ['spear', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 8]], choose: LATE.replace('yugeumpil ', '').replace(' wangmu', '').replace(' gongjik', ''),
  win: 'ilmosanChief',
  turns: [
    [1, [], Y('gongjik', '백제의 일모산군은 저의 고을과 맞닿아 있습니다. 제가 귀순한 뒤로 자꾸 노략질하여 백성이 일을 하지 못합니다. 가서 빼앗아 농사에 힘쓰게 하고 싶습니다.'), T(null, '즉위 15년 7월. 임금이 몸소 일모산성을 쳤다.')],
    [4, [come('infantry-3')], X('ilmosanChief', '공직이 저기 있다. 어제까지 견훤 임금의 심복이던 자다!'), X('gongjik', '내 자식들이 완산에 잡혀 있소. 그래도 나는 이 길을 골랐소.')],
    [7, [come('spear-2')], T(null, '한 번에 떨어뜨리지는 못했으나, 그해에 다시 쳐서 깨뜨렸다.')],
  ],
});

// 933년. 사탄. 유금필이 장사 80명을 뽑아 신라를 구하러 갔다. 백제군은 유금필의 부대를 보고 싸우지 않고 무너졌다.
export const satan = fight('사탄을 건넌 여든 명', 'hubaekje', `
  f...rrr....f...
  ....rrr........
  ..f..rr..f...f.
  .....rr........
  ......r........
  ...............
  .....rr........
  ..f..rr..f...f.
  ....rrr........
  f...rrr....f...`, {
  bonus: 9,
  me: [['yugeumpil', 2, 4]],
  foe: [['singeom', 12, 4, 5, 'guard'], ['spear', 8, 4], ['spear', 8, 5], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 9, 4], ['archer', 10, 3], ['archer', 10, 6], ['cavalry', 12, 3, 0, 'guard'], ['infantry', 12, 5, 0, 'guard']],
  size: [4, 5], spots: [[2, 5], [3, 4], [3, 5], [2, 3]], choose: 'neungdal heowol baksulhui gimcheol baksugyeong gyeongwon wonbong yunseon baksumun',
  win: 'singeom',
  turns: [
    [1, [], Y(null, '백제 군사가 혜산성과 아불진까지 와서 노략질했다. 신라의 서울이 위태롭다는 말에 유금필은 장사 여든 명을 뽑아 떠났다.'), Y('yugeumpil', '여기서 적을 만나면 나는 틀림없이 살아 돌아가지 못한다. 너희까지 함께 칼날에 걸릴까 걱정이니 저마다 살 길을 찾아라.')],
    [2, [], Y(null, '군사들이 말했다. "우리가 다 죽으면 그만이지, 어찌 장군만 살아 돌아가지 못하게 하겠습니까!"')],
    [4, [startle('hubaekje')], Y(null, '물을 건너자 백제의 통군 신검의 군대가 나타났다. 백제군은 유금필의 부대가 날래고 날카로운 것을 보고 싸우지도 않고 흩어지려 했다.')],
    [6, [come('singeom')], X('singeom', '겨우 여든이다! 왜들 물러서느냐!')],
  ],
});

// 933년. 자도. 신라에 이레를 머문 유금필이 돌아오는 길에 신검을 다시 만나 금달과 환궁 등 일곱 장수를 잡았다.
export const jado = fight('자도에서 다시 만난 신검', 'hubaekje', `
  mm..f.....f.mm
  m............m
  ....f....f....
  .......mm.....
  .......mm.....
  ..............
  ....f....f....
  m.............
  mm..........mm
  mmm..f...f.mmm`, {
  me: [['yugeumpil', 12, 5]],
  foe: [['singeom', 1, 5, 5, 'hold'], ['geumdal', 5, 3, 3], ['hwangung', 5, 7, 3], ['infantry', 6, 5], ['spear', 5, 5], ['cavalry', 6, 1], ['cavalry', 6, 8], ['archer', 3, 4], ['archer', 3, 6], ['cavalry', 2, 4, 0, 'hold'], ['spear', 2, 5, 0, 'hold']],
  size: [5, 6], spots: [[12, 4], [12, 6], [11, 5], [13, 4], [11, 6]], choose: 'neungdal heowol baksulhui gimcheol baksugyeong gyeongwon wonbong yunseon baksumun',
  win: 'geumdal hwangung singeom',
  turns: [
    [1, [], Y(null, '신라에 이르자 늙은이와 어린이까지 성 밖으로 나와 절하고 울며 맞았다. "대광이 아니었으면 우리는 어육이 되었을 것입니다." 유금필은 이레를 머물고 돌아오다 자도에서 신검을 만났다.'), G('yugeumpil')('이번에는 저들도 달아나지 않을 것이오. 앞에 선 두 장수를 먼저 꺾읍시다.')],
    [4, [come('cavalry-3')], X('geumdal', '사탄에서 당한 부끄러움을 여기서 씻자!')],
    [7, [come('singeom', 'spear-2')], Y(null, '크게 이기고 장수 금달과 환궁 등 일곱 명을 사로잡았다.')],
    [9, [], Y(null, '소식을 들은 임금이 말했다. "우리 장군이 아니면 누가 이렇게 할 수 있겠는가."')],
  ],
});

// 발성. 때와 곳이 전하지 않는다. 임금이 에워싸였는데 박수경이 힘껏 싸워 빠져나왔다. 운주 싸움 앞에 둔 것은 각색이다.
export const balseong = fight('발성의 포위', 'hubaekje', `
  f....m...m...f
  ..............
  .f...f..f...f.
  ..............
  m............m
  m............m
  ..............
  .f...f..f...f.
  ..............
  f...mm..mm...f
  mmmmmm..mmmmmm`, {
  me: [['wanggeon', 7, 4], ['baksugyeong', 7, 5]],
  foe: [['yanggeom', 3, 4, 4], ['yonggeom', 11, 5, 4], ['cavalry', 2, 3], ['cavalry', 11, 3], ['infantry', 4, 6], ['infantry', 10, 7], ['spear', 6, 8], ['spear', 7, 8], ['archer', 3, 6], ['archer', 11, 7], ['infantry', 6, 1], ['cavalry', 8, 1]],
  size: [6, 7], spots: [[6, 4], [6, 5], [8, 4], [8, 5], [7, 6]], choose: LATE.replace(' baksugyeong', ''),
  win: { reach: [[6, 10], [7, 10]], to: '남쪽 길목' },
  turns: [
    [1, [], Y(null, '발성의 싸움에서 임금이 에워싸였다. 언제, 어디서 있었던 싸움인지는 전하지 않는다.'), G('baksugyeong')('사방이 적입니다. 남쪽 길목이 가장 얇습니다. 제 뒤에 바짝 붙어 오십시오.')],
    [3, [], X('yanggeom', '북쪽 임금을 잡으면 이 싸움은 끝이다. 원을 좁혀라!')],
    [5, [], X('wanggeon', '공산이 생각나는구려. 그때도 이렇게 앞을 막아 준 사람들이 있었소.'), X('baksugyeong', '이번에는 저도 전하도 함께 돌아갑니다.')],
    [7, [], Y(null, '박수경이 힘껏 싸운 덕분에 임금이 빠져나올 수 있었다.')],
  ],
});

// 934년 9월. 운주. 견훤은 갑옷 입은 군사 5천을 뽑아 와서 화친을 청했으나, 유금필이 진을 치기 전에 정예 기병 수천으로 들이쳤다.
export const unju934 = fight('운주, 진을 치기 전에', 'hubaekje', `
  f......f....f..
  ...............
  ..f.....f...f..
  ...............
  .......m.......
  ......mm.......
  ...............
  ..f.....f...f..
  ...............
  f......f....f..
  .....rrrrr.....`, {
  bonus: 10,
  me: [['wanggeon', 1, 5], ['yugeumpil', 3, 4]],
  foe: [['gyeonhwon', 13, 5, 5, 'hold'], ['sangdal', 9, 3, 4, 'guard'], ['choipil', 9, 6, 4, 'guard'], ['jonghun', 12, 4, 3, 'hold'], ['hungyeom', 12, 6, 3, 'hold'], ['spear', 10, 4], ['spear', 10, 5], ['infantry', 8, 1], ['infantry', 8, 8], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 7, 0, 'guard'], ['cavalry', 12, 1], ['cavalry', 12, 8]],
  size: [7, 8], spots: [[3, 3], [3, 5], [2, 3], [2, 5], [2, 4], [3, 6]], choose: LATE.replace('yugeumpil ', ''),
  win: 'sangdal choipil jonghun hungyeom',
  turns: [
    [1, [weaken(0.9, 'sangdal', 'choipil', 'jonghun', 'hungyeom')], Y('gyeonhwon', '두 군대가 싸우면 형세로 보아 둘 다 온전하지 못하오. 아무것도 모르는 군사가 많이 다칠까 두려우니 화친을 맺고 저마다 땅을 지킵시다.'), Y('yugeumpil', '오늘의 형세는 싸우지 않을 수 없습니다. 바라건대 임금께서는 저희가 적을 깨뜨리는 것을 보시고 걱정하지 마십시오.')],
    [2, [startle('hubaekje')], Y(null, '견훤이 진을 다 치기 전에 유금필이 날랜 기병 수천으로 들이쳤다.')],
    [5, [come('cavalry-1', 'cavalry-2', 'archer-1', 'archer-2')], X('sangdal', '아직 줄도 서지 못했는데! 창을 들어라, 아무 데나 서라!')],
    [8, [come('jonghun', 'hungyeom')], Y(null, '3천여 명을 베고, 술사 종훈과 의사 훈겸, 용맹한 장수 상달과 최필을 사로잡았다. 웅진 북쪽의 서른 남짓 성이 소문을 듣고 스스로 항복했다.')],
  ],
});

// 932년 9월. 일길찬 상귀가 수군으로 예성강에 들어와 사흘을 머물며 염주, 백주, 정주의 배 백 척을 불태우고 저산도의 말 3백 필을 빼앗아 갔다.
// 맞서 싸운 사람의 이름은 전하지 않는다. 만세가 포구를 지킨 것은 각색이다.
export const yeseong = sail('예성강의 사흘', 'hubaekje', `
  mmmfssssssssss
  mm..ssssssssss
  mf..ssssssssss
  m..sssssssssss
  m..sssssssssss
  m..sssssssssss
  mf..ssssssssss
  mm..ssssssssss
  mmmfssssssssss
  mmmmssssssssss`, {
  me: [['manse', 4, 4]],
  foe: [['sanggwi', 12, 4, 4, 'hold'], ['kwaeseon', 9, 3], ['kwaeseon', 9, 5], ['kwaeseon', 9, 1], ['kwaeseon', 9, 8], ['nuseon', 10, 4], ['nuseon', 11, 2], ['nuseon', 11, 6], ['kwaeseon', 12, 0], ['kwaeseon', 12, 9], ['nuseon', 13, 4, 0, 'hold']],
  size: [5, 6], spots: [[4, 3], [4, 5], [3, 4], [4, 6], [4, 2]], choose: 'gimeon heowol jonghui yeongchang neungsik neungdal gonghwon choijimong wangsingnyeom',
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '즉위 15년 9월. 견훤이 일길찬 상귀를 보내 수군으로 예성강에 들어왔다. 서울의 문 앞까지 백제의 배가 온 것은 처음이었다.'), G('manse')('배를 묶어 둔 포구가 뒤에 있소. 열 턴만 막으면 저들도 물때에 맞추어 돌아갈 것이오.')],
    [4, [come('nuseon-3', 'kwaeseon-6')], X('sanggwi', '사람을 쫓을 것 없다. 배를 태워라! 배가 없으면 서해는 다시 우리 것이다.')],
    [7, [come('sanggwi')], T(null, '염주와 백주, 정주 세 고을의 배 백 척이 불탔고, 저산도에서 기르던 말 3백 필을 빼앗겼다.')],
    [9, [], X('manse', '유 대광이 계셨다면 이렇게 당하지는 않았을 텐데….')],
  ],
});

// 932년 10월. 견훤의 해군장 상애가 대우도를 치자 만세를 보냈으나 이기지 못했다.
// 귀양 가 있던 유금필이 곡도와 포을도의 장정을 모으고 싸움배를 고쳐 막았다. 전투의 모습은 각색이다.
export const gokdo = sail('귀양 온 장군의 배', 'hubaekje', `
  mmfsssssssssss
  mm.sssssssssss
  mf.sssssmmssss
  m..ssssmffmsss
  ..ssssssmmssss
  ..ssssssssssss
  m..ssssssssmms
  mf.sssssssmffm
  mm.ssssssssmms
  mmfsssssssssss`, {
  me: [['yugeumpil', 3, 4]],
  foe: [['sangae', 12, 5, 4, 'guard'], ['kwaeseon', 6, 1], ['kwaeseon', 7, 5], ['kwaeseon', 7, 8], ['nuseon', 9, 5], ['nuseon', 9, 1], ['kwaeseon', 10, 9], ['nuseon', 12, 4, 0, 'guard'], ['nuseon', 11, 5, 0, 'guard']],
  size: [4, 5], spots: [[3, 5], [3, 3], [2, 5], [3, 6]], choose: 'manse heowol gimeon jonghui yeongchang neungsik neungdal gonghwon',
  win: 'sangae',
  turns: [
    [1, [], Y(null, '즉위 14년에 유금필은 헐뜯는 말 때문에 곡도로 귀양 갔다. 이듬해 견훤의 해군장 상애가 대우도를 쳤고, 구하러 간 대광 만세는 이기지 못했다.'), Y('yugeumpil', '제가 비록 죄를 지고 귀양 와 있으나, 백제가 우리 바다 고을을 침노한다는 말을 듣고 이 섬과 포을도의 장정을 뽑아 군대를 채우고 싸움배를 고쳐 막고 있습니다. 임금께서는 걱정하지 마소서.')],
    [4, [come('nuseon-4')], X('sangae', '섬에 갇힌 죄인이라더니, 저 깃발은 뭐냐!')],
    [7, [come('sangae')], Y(null, '임금은 글을 보고 울며 말했다. "헐뜯는 말을 믿고 어진 이를 내쫓았으니 내가 밝지 못한 탓이다." 사신을 보내 불러들였다.')],
  ],
});

// 936년 9월 갑오일. 일리천을 사이에 두고 진을 쳤다. 견훤이 왕건과 나란히 군대를 살폈다.
export const illicheon = fight('일리천', 'hubaekje', `
  ......rrr......
  .f.....rr...f..
  ........r......
  .......rr......
  .......rr......
  ...............
  .......rr......
  .......rr......
  ........r......
  .f.....rr...f..
  ......rrr......`, {
  me: [['wanggeon', 1, 5], ['gyeonhwon', 1, 4], ['wangsunsik', 4, 3], ['geungjun', 4, 7]],
  foe: [['hyobong', 11, 5, 4], ['deoksul', 10, 4, 4], ['aesul', 11, 6, 4], ['myeonggil', 10, 7, 4], ['spear', 9, 3], ['spear', 9, 6], ['infantry', 9, 5], ['infantry', 9, 8], ['cavalry', 11, 1], ['cavalry', 11, 9], ['archer', 11, 3], ['archer', 11, 8], ['infantry', 13, 4, 0, 'hold'], ['infantry', 13, 6, 0, 'hold']],
  size: [9, 10], spots: [[4, 4], [4, 5], [4, 6], [3, 4], [3, 6], [3, 5]], choose: LATE.replace(' gongjik', ' wangsingnyeom'),
  win: 'hyobong deoksul aesul myeonggil',
  turns: [
    [1, [], T(null, '즉위 19년 9월 갑오일. 일리천을 사이에 두고 신검의 군대와 마주 섰다. 임금은 견훤과 함께 군대를 살폈다. 말 탄 군사와 걷는 군사, 흑수와 달고, 철륵의 기병까지 모두 한자리에 모였다.'), G('gyeonhwon')('얕은 곳은 군데군데뿐이오. 저쪽 왼편의 장수 넷은 내가 오래 데리고 있던 사람들이오. 내 얼굴을 보면 창끝이 흔들릴 것이오.')],
    [3, [startle('hubaekje')], T(null, '북을 울리며 나아가자 갑자기 창칼 모양의 흰 구름이 우리 군대 위에서 일어나 적진을 향해 갔다.')],
    [5, [weaken(0.88, 'hyobong', 'deoksul', 'aesul', 'myeonggil')], X('hyobong', '저기 말 위에 계신 분은… 우리 임금이 아니신가.'), X('wangsunsik', '명주를 떠나 대현에서 제사를 올렸소. 임금께서 꿈에 보신 갑옷 군사 3천이 바로 우리요!')],
    [8, [], T(null, '백제의 좌장군 효봉과 덕술, 애술, 명길이 군세가 크게 떨치는 것을 보고, 투구를 벗고 창을 던지며 견훤의 말 앞에 항복했다.')],
  ],
});

// 일리천의 중군. 공훤이 중군을 찌르고 삼군이 함께 나아갔다.
export const jungun = fight('신검의 중군', 'hubaekje', `
  f...f......f..f
  ...............
  ..f.....f......
  .........cc.cc.
  .........c...c.
  .............c.
  .........c...c.
  .........cc.cc.
  ..f.....f......
  ...............
  f...f......f..f`, {
  me: [['wanggeon', 1, 5], ['gonghwon', 3, 5], ['gyeonhwon', 1, 4]],
  foe: [['singeom', 11, 5, 5, 'hold'], ['neunghwan', 12, 5, 3, 'hold'], ['heungang', 7, 4, 3], ['gyeondal', 9, 4, 3, 'guard'], ['budal', 7, 6, 3], ['sodal', 8, 8, 3], ['ubong', 8, 1, 3], ['spear', 9, 5, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 9], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold']],
  size: [9, 10], spots: [[3, 4], [3, 6], [2, 5], [2, 4], [2, 6], [3, 3], [3, 7]], choose: `${LATE.replace(' gonghwon', '')} wangsunsik geungjun`,
  win: 'singeom',
  turns: [
    [1, [], T('wanggeon', '신검은 어디 있소?'), T(null, '항복한 효봉 들이 대답했다. "중군에 있습니다. 왼쪽과 오른쪽에서 끼고 치면 반드시 깨뜨릴 수 있습니다."'), G('gonghwon')('제가 한가운데로 곧장 들어가겠습니다. 다른 장수들은 두 옆을 맡아 주십시오.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('singeom', '아버지가… 저쪽에 서 계시는구나.'), X('neunghwan', '돌아보지 마십시오. 이제 와서 물러설 곳은 없습니다!')],
    [6, [weaken(0.9, 'heungang', 'budal', 'sodal', 'ubong'), startle('hubaekje')], T(null, '삼군이 함께 나아가 떨쳐 치니 적이 창끝을 돌려 저희끼리 치기까지 했다.')],
    [9, [come('singeom', 'infantry-1', 'infantry-2')], T(null, '흔강과 견달, 우봉 들 3천2백 명을 사로잡았다. 황산군까지 쫓아 탄령을 넘자, 신검이 두 아우와 신하들을 데리고 와 항복했다.')],
  ],
});
