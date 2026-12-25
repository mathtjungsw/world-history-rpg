import { G, K, PODHAJCE, RAID, UKRAINE, X, come, fight, startle, weaken } from './kit.js';

// 1667~1672년. 포드하이체의 흙벽에서 칼루시의 숲까지

// 1667년 10월. 삼천 명이 스스로 갇혔다.
export const podhajce = fight('포드하이체의 흙벽', 'krym', `
  ..f.........f..
  ...............
  .f....f.f....f.
  ...............
  ...............
  r.ccc.....ccc.r
  r.c...ccc...c.r
  rfc.........cfr
  rfc..f...f..cfr
  rr...........rr
  rrrr..ccc..rrrr`, {
  me: [['sobieski', 7, 7], ['katskiSO', 6, 7]],
  foe: [['kerimSO', 8, 1, 5], ['doroshSO', 4, 1, 4], ['horsearcher', 6, 2], ['horsearcher', 9, 3], ['horsearcher', 11, 3], ['horsearcher', 3, 3], ['cavalry', 10, 2], ['cavalry', 7, 3], ['musket', 4, 3], ['musket', 3, 2], ['cannon', 5, 1, 0, 'hold']],
  size: [6, 8], spots: [[4, 7], [5, 7], [8, 7], [9, 7], [10, 7], [6, 8], [7, 8], [8, 8]], choose: PODHAJCE,
  win: { hold: 7 },
  turns: [
    [1, [], K(null, '1667년 10월, 크림의 칼가 크름 기레이와 코사크의 도로셴코가 포드하이체를 덮었다. 폴란드군은 삼천 명과 마을의 농부들뿐이었다. 숲과 연못이 진지의 옆구리를 막아 주었다.'), K('sobieski', '여기서 더 나아갈 길은 용감한 사람에게만 열려 있고, 달아날 길은 겁쟁이에게도 없소. 나는 여기 남겠소.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], K(null, '폴라노프스키가 열세 깃발을 이끌고 타타르 속으로 뛰어들어 물에 던진 돌처럼 사라졌다가, 다시 솟아 나왔다. 카트스키의 대포가 세 번 울렸다.'), X('katskiSO', '아껴서 쏩니다! 화약보다 농부들의 박수가 먼저 떨어지겠습니다!')],
    [5, [come('kerimSO', 'doroshSO', 'musket-1'), weaken(0.9, 'kerimSO')], K(null, '타타르가 성 밑의 뜰까지 밀고 들어왔다. 농부와 마부 들이 도리깨와 낫을 들고 막아섰다.')],
  ],
});

// 1667년 10월. 이리 잡는 구덩이와 연기 나는 냄비
export const podhajceNight = fight('구덩이와 냄비의 밤', 'krym', `
  f..f......f..f
  ....cc..cc....
  .f..c....c..f.
  ..............
  ..f...ff...f..
  ..............
  .....f..f.....
  f............f
  ..............
  ..ccc....ccc..
  ..c........c..`, {
  me: [['sobieski', 6, 8], ['wilczkowskiSO', 8, 8]],
  foe: [['kerimSO', 6, 2, 4], ['doroshSO', 10, 2, 3], ['horsearcher', 5, 3], ['horsearcher', 8, 3], ['horsearcher', 3, 4], ['horsearcher', 11, 5], ['cavalry', 7, 2], ['musket', 9, 3], ['musket', 11, 3], ['cavalry', 2, 5]],
  size: [6, 8], spots: [[4, 8], [5, 8], [7, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: PODHAJCE,
  theme: 'night', win: 'kerimSO',
  turns: [
    [1, [], K(null, '에워싸인 지 보름. 병사와 마부 들은 이리 잡는 구덩이를 파서 떼로 덮고, 기름 끓는 냄비를 굴려 폭탄처럼 보이게 했다. 밤마다 적의 진영에서 말을 수백 마리씩 끌어왔다.'), G('오늘 밤은 말만 가져오지 말고 주인도 데려오자.')],
    [3, [weaken(0.92, 'horsearcher-1', 'horsearcher-2')], K(null, '농부들은 이만 명이 도우러 온다는 소문을 퍼뜨리고, 거짓 편지를 품은 시체를 길에 놓아두었다.'), X('wilczkowskiSO', '이만 명이요? 저도 그 소문을 듣고 잠깐 기뻤습니다. 우리가 만든 소문인데요!')],
    [6, [weaken(0.82, 'kerimSO', 'doroshSO'), startle('krym')], K(null, '그때 코사크의 시르코가 주인 없는 크림을 휩쓸었다는 소식이 왔다. 칼가는 편지를 보내 소비에스키의 안부를 묻고, 옛 우정을 되살리고 싶다고 했다.')],
  ],
});

// 1671년 8월 26일. 형이 죽은 언덕까지 달려간 날
export const braclaw = fight('브라츠와프의 추격', 'krym', `
  mmm..ccc.mmmm
  mm..cc.cc..mm
  m...c...c...m
  f...cc.cc...f
  .............
  ..f.......f..
  rrrr.rrr.rrrr
  .............
  .f....f....f.
  .............
  ...f.....f...`, {
  me: [['sobieski', 6, 9], ['bidzinskiSO', 8, 9]],
  foe: [['czambulSO', 6, 4, 5], ['hryhorSO', 6, 2, 3, 'guard'], ['horsearcher', 4, 5], ['horsearcher', 8, 5], ['horsearcher', 10, 5], ['horsearcher', 3, 7], ['cavalry', 9, 7], ['cavalry', 5, 7], ['musket', 5, 2, 0, 'guard'], ['musket', 7, 2, 0, 'guard']],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: UKRAINE,
  win: 'czambulSO',
  turns: [
    [1, [], K(null, '1671년 8월 26일, 브라츠와프. 타타르가 성 밖 들판에 진을 치고 있었다. 소비에스키는 성문과 들판 사이로 뛰어들어 돌아갈 길을 끊었다.'), G('성문을 등지고 서라! 오늘은 저들이 집에 못 들어가는 날이다!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('bidzinskiSO', '저쪽은 말이 두 필씩입니다. 우리가 한 필씩 가져오면 공평하겠습니다!')],
    [6, [weaken(0.84, 'czambulSO'), startle('krym')], K(null, '달아나는 타타르를 바토흐까지 쫓아갔다. 열아홉 해 전 형 마레크가 붙잡혀 죽은 바로 그 언덕이었다.'), G('형… 늦어서 미안해. 길이 좀 멀었어.')],
  ],
});

// 1671년 10월 21일. 연못 둑 위의 새벽
export const kalnik = fight('칼니크의 연못 둑', 'krym', `
  ..ccccc...f..
  ..c...c......
  ..cc.cc...f..
  rrrr.rrrr....
  rrrrr.rrrrr..
  rrrr.rrrrr...
  ......f......
  .f.........f.
  .............
  ..f....f.....
  .............`, {
  me: [['sobieski', 5, 9], ['sieniawSO', 9, 9]],
  foe: [['tohtarSO', 5, 6, 5], ['horsearcher', 3, 6], ['horsearcher', 7, 7], ['horsearcher', 9, 6], ['cavalry', 10, 6], ['cavalry', 4, 7], ['musket', 4, 1, 0, 'guard'], ['musket', 3, 2, 0, 'guard'], ['infantry', 5, 2, 2, 'guard', '칼니크 수비대장'], ['cannon', 5, 1, 0, 'hold']],
  size: [6, 8], spots: [[4, 9], [6, 9], [8, 9], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10]], choose: UKRAINE,
  theme: 'night', win: 'tohtarSO',
  turns: [
    [1, [], K(null, '1671년 10월 21일 새벽 세 시, 칼니크를 도우러 타타르가 왔다는 소식이 들어왔다. 소비에스키는 나팔도 북도 울리지 않고 연못으로 다가가 스스로 적을 살폈다.'), G('쉿. 재채기도 하지 마라. 시에니아프스키, 저쪽 둑으로 돌아가라.')],
    [2, [startle('krym')], K(null, '둑 다리를 건너던 폴란드 병사의 총이 저절로 울렸다. 타타르는 벌써 말에 올라 있었다.'), X('sieniawSO', '누구냐! 방금 재채기한 총이 누구 거냐!')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], K(null, '한쪽에는 하넨코의 수레가, 강가에는 용기병의 총이, 들판에는 기병이 있었다. 빠져나갈 길이 없자 타타르는 한 덩어리로 부딪쳐 왔다.')],
    [6, [weaken(0.82, 'tohtarSO'), startle('krym')], K(null, '몇 시간의 싸움 끝에 타타르가 무너졌다. 이름난 기사 토흐타르카지 무르자도 쓰러졌다. 연못은 넓고 깊었다.')],
  ],
});

// 1672년 10월 7일. 포로의 긴 행렬을 따라잡다
export const niemirow = fight('니에미루프의 긴 행렬', 'krym', `
  ff.ff....f.fff
  f....f......ff
  ..............
  .f....c..c..f.
  ......c..c....
  f.............
  ....f......f..
  ..............
  .f.....f......
  ff..........ff
  fff..f....f.ff`, {
  me: [['sobieski', 5, 8], ['ruszczycSO', 4, 8]],
  foe: [['jambetSO', 8, 2, 5], ['horsearcher', 5, 4], ['horsearcher', 7, 5], ['horsearcher', 10, 4], ['horsearcher', 11, 2], ['cavalry', 9, 5], ['cavalry', 6, 2], ['cavalry', 12, 5], ['horsearcher', 3, 3]],
  size: [6, 8], spots: [[3, 8], [6, 8], [8, 8], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9]], choose: RAID,
  win: 'jambetSO', bonus: 9,
  turns: [
    [1, [], K(null, '1672년 10월, 카미에니에츠가 무너지자 타타르의 세 갈래 부대가 폴란드 깊숙이 흩어져 사람들을 끌고 갔다. 소비에스키는 기병 이천여 명으로 그 뒤를 쫓았다.'), G('짐은 버려라. 솥도 버려라. 저 앞에 사람들이 묶여 걷고 있다!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('ruszczycSO', '저 발자국은 말이 아닙니다. 맨발이에요. 아이 발도 있습니다.')],
    [6, [weaken(0.82, 'jambetSO'), startle('krym')], K(null, '하루에 나롤과 니에미루프와 호리니에츠에서 거듭 싸웠다. 잠베트 기레이는 끌고 가던 사람들을 버려두고 달아났다.')],
  ],
});

// 1672년 10월 9일. 끊어진 둑
export const komarno = fight('코마르노의 끊어진 둑', 'krym', `
  .f....f....f..
  ..............
  rrrrr.rrrrrrrr
  rrrrrrrrr.rrrr
  rrrrr.rrrrrrrr
  ..............
  ...f......f...
  ..cc.....cc...
  ..c..f....c.f.
  ..............
  f....f..f....f`, {
  me: [['sobieski', 6, 9], ['jablonSO', 8, 9]],
  foe: [['nuradynSO', 6, 5, 5], ['bernataSO', 9, 5, 3], ['horsearcher', 4, 6], ['horsearcher', 8, 6], ['horsearcher', 11, 6], ['cavalry', 7, 7], ['cavalry', 5, 7], ['musket', 3, 7], ['musket', 9, 7], ['horsearcher', 12, 5]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [9, 9], [10, 9], [6, 10], [7, 10], [9, 10]], choose: RAID,
  win: 'nuradynSO',
  turns: [
    [1, [], K(null, '1672년 10월 9일, 코마르노. 누라딘의 군대가 연못가에서 쉬고 있었다. 큰비에 연못마다 둑이 터지고 다리가 떠내려간 뒤였다.'), G('저들 뒤의 둑은 끊어졌다. 저들만 모른다. 알려 주지 마라.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], X('jablonSO', '대원수님, 사흘째 무만 드셨습니다. 저는 이제 적보다 무가 무섭습니다!')],
    [6, [weaken(0.82, 'nuradynSO', 'bernataSO'), startle('krym')], K(null, '오백 명이 둑으로 몰려가다 끊어진 물속으로 차례차례 떨어졌다. 끌려가던 이만 명이 풀려났다. 코사크들은 총을 버리고 포로 틈에 숨었지만, 어느 마을에서 잡혀 왔는지 대답하지 못했다.')],
  ],
});

// 1672년 10월 14일. 깃발을 눕히고 다가가다
export const kalusz = fight('칼루시, 눕힌 깃발', 'krym', `
  ffff.f..f.ffff
  fff...ff...fff
  ff..........ff
  mm...f..f...mm
  m............m
  ..f........f..
  ..............
  mm..f....f..mm
  mmm........mmm
  mm....f.....mm
  m............m`, {
  me: [['sobieski', 6, 9]],
  foe: [['nuradynSO', 5, 4, 5], ['hadjiSO', 8, 4, 4], ['horsearcher', 4, 5], ['horsearcher', 7, 5], ['horsearcher', 10, 5], ['cavalry', 6, 3], ['cavalry', 9, 6], ['horsearcher', 3, 2], ['musket', 7, 3], ['cavalry', 10, 2]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [4, 10], [5, 10], [6, 10], [7, 10]], choose: RAID,
  win: 'nuradynSO hadjiSO',
  turns: [
    [1, [startle('krym')], K(null, '1672년 10월 14일, 해 뜨고 한 시간. 소비에스키는 골짜기로 숨어 다가가며 깃발을 모두 눕히게 했다. 타타르는 제 편이 오는 줄 알고 손을 흔들었다.'), G('손 흔드는 것 봐라. 예의 바르군. 우리도 인사하자. …나팔 불어라, 깃발 세워라!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], K(null, '두 술탄은 포로를 앞세워 보내고 뒤에서 막으려 했다. 그러나 야브워노프스키가 벌써 뒤쪽 길에 서 있었다.')],
    [6, [weaken(0.82, 'nuradynSO', 'hadjiSO'), startle('krym')], K(null, '두 술탄은 말을 버리고 걸어서 달아났다. 숲으로 숨은 사람들은 길을 나무로 막아 둔 농부들과 마주쳤다. 만 명이 풀려났다.')],
  ],
});
