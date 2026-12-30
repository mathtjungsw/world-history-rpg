import { CUDNOW, G, T, V, X, YOUTH, come, fight, startle, weaken } from './kit.js';

// 1651~1660년. 베레스테치코의 부상부터 추드누프의 항복까지

// 얀이 다친 날은 둘째 날이다. 안개와 지휘대 격파는 전역 전체에서 빌린 연출이다.
export const beresteczko = fight('베레스테치코의 안개', 'kozak', `
  mm.f....f..mmm
  m......f....mm
  ..cc......cc..
  ..c..f..f..c..
  ..............
  f............f
  ..............
  ....f....f....
  ..............
  rr..........rr
  rrrr......rrrr`, {
  me: [['sobieski', 8, 8], ['marekSO', 9, 8]],
  foe: [['bohdanSO', 3, 2, 5], ['islamSO', 10, 1, 4], ['bohunSO', 5, 3, 3], ['horsearcher', 8, 3], ['horsearcher', 10, 4], ['cavalry', 12, 4], ['infantry', 4, 4], ['musket', 3, 3, 0, 'guard'], ['musket', 6, 4], ['cannon', 4, 2, 0, 'hold']],
  size: [6, 8], spots: [[5, 8], [6, 8], [7, 8], [10, 8], [6, 9], [7, 9], [8, 9]], choose: YOUTH,
  theme: 'fog', win: 'bohdanSO islamSO', names: { cavalry: '타타르 돌격병' },
  turns: [
    [1, [], X(null, '1651년 6월 29일, 베레스테치코 전투 둘째 날. 안개 사이로 말들이 다가온다. 마레크가 동생의 어깨를 건드린다.'), X('marekSO', '얀, 안개가 걷히니까 다시 끼었으면 좋겠다는 생각이 드는구나.'), G('형, 창 세워. 어머니가 보고 계신다고 생각하자.')],
    [3, [come('islamSO', 'horsearcher-1', 'horsearcher-2', 'cavalry-1')], V(null, '두 형제는 창과 총이 빽빽한 언덕으로 여러 번 달려 올라갔다.')],
    [6, [weaken(0.82, 'islamSO', 'bohdanSO'), startle('kozak')], X(null, '말발굽이 코앞까지 다가온다. 얀은 고삐를 당기려다 말고, 갑자기 눈을 가리는 피를 쓸어 냈다.')],
  ],
});

// 1656년 7월. 사흘 동안 이어진 바르샤바의 싸움. 폴란드군이 졌다.
export const warsaw = fight('바르샤바의 사흘', 'vasa', `
  rr.f......ff.
  rr...f....fff
  rrr........ff
  rr..f......f.
  rr...........
  rrr..cc.cc...
  rr...c...c...
  rr...........
  rr..f......f.
  rrr........ff
  rr...f..f....`, {
  me: [['sobieski', 9, 7], ['czarnieckiSO', 6, 7]],
  foe: [['karlXSO', 10, 3, 5], ['electorSO', 6, 2, 4], ['cavalry', 11, 4], ['cavalry', 9, 2], ['cavalry', 12, 6], ['musket', 7, 3], ['musket', 5, 3], ['spear', 8, 3], ['spear', 6, 4], ['cannon', 5, 1, 0, 'hold'], ['cannon', 8, 1, 0, 'hold']],
  size: [6, 8], spots: [[5, 7], [7, 7], [8, 7], [10, 7], [6, 8], [7, 8], [8, 8]], choose: YOUTH,
  win: { hold: 7 }, names: { cavalry: '스웨덴 기병', cannon: '스웨덴 포대' },
  turns: [
    [1, [], T(null, '1656년 7월, 되찾은 바르샤바 앞에 스웨덴의 카를 10세가 브란덴부르크 선제후와 함께 돌아왔다. 싸움은 사흘 동안 이어졌다. 소비에스키는 스스로 가르친 타타르 기병대를 이끌었다.'), G('저쪽 왕은 앞에서 싸우고 우리 왕은 뒤에서 싸우신다. 그럼 우리가 가운데를 채우자!')],
    [3, [come('karlXSO', 'cavalry-1', 'cavalry-2', 'cavalry-3')], X('czarnieckiSO', '젊은이, 자네 타타르들은 나보다 말을 잘 듣는군. 비결이 뭔가?')],
    [5, [come('electorSO', 'musket-1', 'spear-1'), weaken(0.9, 'karlXSO')], X('karlXSO', '저 활 쏘는 기병의 대장이 누구냐? 지난해에는 내 편이었던 것 같은데!')],
    [7, [], T(null, '바르샤바는 다시 넘어갔다. 그러나 이웃 나라들이 스웨덴의 성공을 시샘하기 시작했고, 이듬해 카를 10세는 폴란드를 떠났다.')],
  ],
});

// 1660년 가을. 도우러 오는 코사크를 먼저 쳤다.
export const slobodyszcza = fight('슬로보디셰의 언덕', 'kozak', `
  mm..cccc..mmm
  m..cc..cc..mm
  ...c....c...f
  ..cc....cc...
  f.c......c..f
  ..cc.cc.cc...
  .............
  .f..f....f...
  rrrr..rrrr..r
  .............
  ..f.......f..`, {
  me: [['sobieski', 6, 9], ['jablonSO', 5, 9]],
  foe: [['jurijSO', 6, 2, 5], ['tsetsuraSO', 4, 4, 3], ['musket', 5, 4, 0, 'guard'], ['musket', 7, 4, 0, 'guard'], ['musket', 3, 5], ['infantry', 6, 5], ['infantry', 9, 5], ['spear', 6, 4], ['cavalry', 10, 6], ['cannon', 5, 2, 0, 'hold'], ['cannon', 7, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 9], [7, 9], [8, 9], [4, 10], [5, 10], [6, 10], [7, 10]], choose: CUDNOW,
  win: 'jurijSO', names: { infantry: '코사크 보병', cavalry: '코사크 기병' },
  turns: [
    [1, [], V(null, '1660년 가을, 러시아의 셰레메티예프는 추드누프의 진지에 갇혔다. 폴란드군은 그를 지키는 군사만 남겨 두고, 도우러 오는 유리 흐멜니츠키의 코사크를 먼저 치러 달려갔다.'), G('구하러 오는 사람부터 돌려보내자. 그러면 갇힌 사람이 더 외로워진다.')],
    [3, [come('cavalry-1', 'infantry-1', 'infantry-2')], X('jablonSO', '언덕이 고슴도치 같습니다. 어디를 잡아도 손이 찔리겠군요!')],
    [6, [weaken(0.84, 'jurijSO', 'tsetsuraSO'), startle('kozak')], V(null, '왕실 기수 소비에스키는 비탈을 올라 적의 보루에 폴란드의 깃발을 꽂았다. 그 뒤 유리 흐멜니츠키와의 교섭이 이어졌다.')],
  ],
});

// 1660년 10월. 두 번 말을 잃은 날
export const cudnow = fight('추드누프의 수레 성', 'muscovy', `
  ff.........ff
  f..ccccccc..f
  ...c.....c...
  ...c..c..c...
  ...c.....c...
  ...ccc.ccc...
  .f.........f.
  .............
  rrr..rrrrr..r
  ..........f..
  .f...f.......`, {
  me: [['sobieski', 6, 7]],
  foe: [['sheremSO', 6, 2, 5], ['musket', 4, 4], ['musket', 8, 4], ['musket', 6, 5], ['musket', 5, 3, 0, 'guard'], ['spear', 7, 3], ['spear', 7, 6], ['cavalry', 2, 4], ['cavalry', 10, 4], ['cannon', 4, 2, 0, 'hold'], ['cannon', 8, 2, 0, 'hold'], ['infantry', 5, 6]],
  size: [6, 8], spots: [[3, 7], [4, 7], [5, 7], [7, 7], [8, 7], [3, 9], [4, 8], [10, 8]], choose: CUDNOW,
  win: 'sheremSO', names: { musket: '스트렐치', cavalry: '러시아 귀족 기병', infantry: '러시아 보병' },
  turns: [
    [1, [], V(null, '1660년 10월 14일, 추드누프. 셰레메티예프는 수레를 이어 만든 성 안에서 코사크를 기다렸다. 그러나 나타난 것은 이기고 돌아온 폴란드군이었다.'), X('sheremSO', '북소리가 들린다! 흐멜니츠키가 왔구나! …잠깐, 저 깃발은 왜 붉은 데다 흰 독수리냐?')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-2')], V(null, '소비에스키가 탄 말이 쓰러졌다. 갈아탄 말도 쓰러졌다.'), G('세 번째 말아, 미안하다. 나는 원래 말을 아끼는 사람이다. 정말이다!')],
    [6, [weaken(0.82, 'sheremSO'), startle('muscovy')], X('sobieski', '저들 수레의 바퀴를 보게. 며칠이 됐는데도 한 치도 움직이지 않았어. 이제는 누가 도와주러 올까?')],
  ],
});
