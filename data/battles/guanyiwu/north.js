import { G, K, S, X, Y, come, fight, startle, weaken } from './kit.js';

// 기원전 663년. 연나라를 구하러 간 산융과 고죽 원정. 역사책은 “산융을 치고 영지를 무찌르고 고죽을 베었다”고 짧게 적었다.
// 관중과 습붕이 함께 갔다는 것은 『한비자』에 있다. 적장의 이름과 싸움의 자세한 모습은 소설 『동주열국지』와 게임용 각색이다.

export const yanPlain = fight('연나라의 벌판', 'qiguo shanrong', `
  fmm....f...mmf
  ff..........mm
  ......f......f
  ...f..........
  ..........f...
  ..f...........
  .......f......
  .............f
  f....f.....fmm
  fff......fmmmm`, {
  me: [['guanyiwu', 1, 4], ['qihuangong', 3, 4], ['yanzhuang', 3, 6]],
  foe: [['rongchief', 11, 4, 3, 'hold'], ['sumai', 9, 3, 2], ['cavalry', 9, 5], ['cavalry', 8, 7], ['cavalry', 10, 2], ['horsearcher', 11, 6, 0, 'hold'], ['infantry', 9, 6]],
  size: [5, 6], spots: [[2, 3], [2, 6], [4, 5], [4, 2]], choose: 'baoshuya chengfu binxuwu xipeng gaoxi guoyi ningqi yonglin',
  win: 'rongchief sumai',
  turns: [
    [1, [], S(null, '환공 23년, 산융이 연나라를 쳤다. 연나라가 급히 알리자 환공이 군사를 이끌고 북쪽으로 갔다.'), X('yanzhuang', '들판은 말발굽 자국뿐입니다. 저들은 성을 갖지 않고, 가진 것을 싣고 떠납니다.'), G('산융의 기병은 빠르다. 창병을 앞에 세우고 전차는 그 뒤에서 쏘게 하라.')],
    [3, [come('cavalry-3')], Y(null, '산융은 두 달 동안 연나라 땅을 휩쓸다가, 제나라 대군이 왔다는 말을 듣고 포위를 풀었다.'), X('sumai', '수레로 말을 잡겠다고? 어디, 따라와 보아라!')],
    [5, [come('rongchief', 'horsearcher-1')], Y('guanyiwu', '저들은 얻을 것을 얻고 떠나는 길입니다. 그냥 돌아가면 반드시 또 옵니다. 이참에 뿌리를 뽑아야 합니다.')],
    [7, [weaken(0.9, 'rongchief')], X('qihuangong', '중부의 말대로 하겠소. 북을 멈추지 마라!')],
  ],
});

export const lingzhi = fight('흙주머니로 메운 골짜기', 'qiguo shanrong', `
  mmmmf....fmmmm
  mm..........mm
  m...f........m
  ....mm.......m
  ....mmm...f..m
  .............m
  ....f..m.....m
  m......mm...fm
  mm..f.......mm
  mmmf....fmmmmm`, {
  me: [['guanyiwu', 1, 5], ['qihuangong', 2, 3]],
  foe: [['milu', 11, 4, 3, 'hold'], ['sumai', 9, 5, 2], ['cavalry', 9, 2], ['cavalry', 10, 7], ['horsearcher', 11, 3, 0, 'hold'], ['horsearcher', 10, 6], ['infantry', 7, 5, 1, 'guard'], ['infantry', 7, 2]],
  size: [5, 6], spots: [[2, 5], [3, 5], [3, 2], [2, 7], [1, 4]], choose: 'baoshuya huerban chengfu binxuwu xipeng gaoxi yanzhuang guoyi ningqi',
  win: 'milu',
  turns: [
    [1, [], K(null, '드디어 북쪽으로 산융을 치고, 영지를 무찔렀다.'), Y(null, '영지의 임금 밀로는 골짜기 어귀에 나무와 돌을 쌓고 구덩이를 팠다. 관중은 군사마다 흙을 담은 주머니를 하나씩 지게 했다.'), G('골짜기가 두 갈래다. 가운데 산을 끼고 돌아 밀로에게 다가가라.')],
    [3, [come('cavalry-1', 'infantry-2')], Y('sumai', '적은 멀리서 와 지쳤습니다. 진을 다 치기 전에 들이치면 이깁니다.')],
    [5, [come('milu', 'horsearcher-1')], Y(null, '산융은 물길까지 끊었다. 습붕이 개미집을 찾아 땅을 파게 하자 산허리에서 맑은 물이 솟았다.'), X('milu', '저들의 진영에서 웃음소리가 난다고? 물을 끊었는데 어째서!')],
    [7, [startle('shanrong')], Y(null, '빈수무와 호아반은 엿새 동안 서쪽 고개를 넘어 돌아갔다. 앞뒤에서 북소리가 울리자 밀로의 진영이 흐트러졌다.')],
  ],
});

export const beier = fight('비이의 시내를 건너다', 'qiguo guzhu', `
  mmf..frr..fmmm
  mf....rr....fm
  f.....rr.....f
  ..............
  ......rr..f...
  ..f...rr......
  ......rr......
  ..............
  f....frr.f...f
  mmf...rrf..fmm`, {
  me: [['guanyiwu', 1, 4], ['qihuangong', 2, 6]],
  foe: [['huanghua', 11, 5, 3], ['guzhuScout', 9, 3, 2, 'guard'], ['cavalry', 10, 2], ['cavalry', 10, 7], ['archer', 8, 6, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['spear', 8, 3, 1, 'guard'], ['spear', 8, 7, 1, 'guard']],
  size: [5, 6], spots: [[3, 3], [3, 7], [4, 4], [4, 6], [2, 3]], choose: 'huerban chengfu baoshuya binxuwu xipeng gaohei gaoxi yanzhuang ningqi',
  win: 'huanghua',
  turns: [
    [1, [], K(null, '비이의 골짜기에서 수레를 매달고 말을 묶어 넘었다.'), X('qihuangong', '왼쪽은 갓이 잠기고, 오른쪽은 무릎까지 온다고 했소. 오른쪽이오!'), G('수레는 깊은 물에 들어가지 못한다. 두 여울목 가운데 한 곳에 힘을 모아라.')],
    [3, [come('cavalry-1', 'cavalry-2')], Y('huanghua', '저들이 뗏목을 만들지 못하겠습니까? 물가를 밤낮으로 지켜야 합니다.'), Y(null, '고죽의 임금은 황화의 말을 웃어넘겼다. 황화가 달려왔을 때는 시내에 뗏목이 가득했다.')],
    [6, [weaken(0.88, 'guzhuScout', 'spear-1')], X('qihuangong', '길을 일러 준 그 작은 신이 우리 편이 맞는 모양이오.')],
    [8, [weaken(0.88, 'huanghua')], Y(null, '황화는 말을 버리고 나무꾼 차림으로 산길을 타고 달아났다.')],
  ],
});

export const guzhuCity = fight('고죽의 밤', 'qiguo guzhu', `
  ff......f...mm
  f....f......fm
  .......ccccc..
  .......ccccc..
  ...f...ccccc..
  .......ccccc..
  ..f....ccccc..
  .............f
  f.....f....fmm
  fff.......fmmm`, {
  theme: 'night',
  me: [['guanyiwu', 1, 5], ['qihuangong', 2, 3]],
  foe: [['dalihe', 10, 4, 3, 'hold'], ['huanghua', 8, 3, 3, 'guard'], ['wulugu', 9, 5, 2, 'hold'], ['spear', 7, 5, 1, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 10, 7]],
  size: [5, 7], spots: [[3, 3], [3, 5], [2, 7], [4, 2], [4, 6], [1, 3]], choose: 'chengfu binxuwu baoshuya huerban xipeng gaoxi yanzhuang guoyi ningqi',
  win: 'dalihe',
  turns: [
    [1, [], K(null, '『국어』 제어는 영지를 무찌르고 고죽을 친 뒤 남쪽으로 돌아왔다고 전한다.'), Y(null, '훗날 소설 『동주열국지』는 이 밤을 이렇게 그렸다. 관중은 세 문을 치고 북문만 열어 둔 채, 바깥에 두 부대를 숨겼다.'), G('성벽 위의 적은 단단하다. 불을 지르고, 치료사를 뒤에 두고 천천히 올라가라.')],
    [3, [come('cavalry-1', 'cavalry-2')], Y(null, '소설 속 호아반의 군사들은 주민들 사이에 섞여 성안에 들어갔다. 한밤중 불길이 오르자 남문이 열렸다.')],
    [5, [startle('guzhu')], X('wulugu', '사막으로 꾀어 들이려고 했는데, 성문이 먼저 열리다니!'), X('guanyiwu', '사막이라. 일러 주어 고맙소. 돌아가는 길에 조심하겠소.')],
    [7, [weaken(0.88, 'dalihe', 'huanghua')], X('dalihe', '연나라를 친 것은 산융이다. 우리는 문을 열어 준 것뿐인데…….')],
  ],
});
