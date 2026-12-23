import { balseong as balseongMap, illicheon as illicheonMap, ilmosan as ilmosanMap, jado as jadoMap, jungun as jungunMap, satan as satanMap, unju934 as unjuMap, yeseong as yeseongMap } from '../wanggeon/unify.js';
import { FORT, G, LATE, S, T, U, X, Y, come, fight, sail, same, startle, weaken } from './kit.js';

// 932년부터 936년까지. 공직이 떠난 때부터 일리천에서 자기가 세운 나라와 싸우기까지. 『삼국사기』와 『고려사』, 『삼국유사』를 따른다.
const GORYEO = 'baksulhui ieom gyeongwon yugeumpil baksugyeong hongyu gimcheol wangsunsik geungjun gongjik choijimong';

// 932년. 공직이 고려로 간 뒤 일모산군의 백제군이 그 고을을 자주 쳤다. 『고려사』 공직전에 나온다.
export const maegok = fight('등을 돌린 매곡', 'goryeo', `
  mmm..f...f..mm
  mm.........mmm
  m...f....ccccm
  .........c..cm
  ...f........cm
  ............cm
  .........c..cm
  m...f....ccccm
  mm.........mmm
  mmm..f..f..mmm`, {
  bonus: 9,
  me: [['ilmosanChief', 1, 4]],
  foe: [['gongjik', 11, 4, 8, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 6, 2], ['infantry', 6, 7], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 8, 1], ['infantry', 10, 5, 0, 'hold']],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [2, 3]], choose: FORT,
  win: 'gongjik',
  turns: [
    [1, [], Y(null, '장흥 3년. 견훤의 심복이던 매곡 성주 공직이 고려로 갔다. 이웃한 일모산군의 백제군이 자주 그 고을을 쳐서 백성이 일을 하지 못했다.'),
      G('ilmosanChief')('어제까지 술을 나누어 마시던 이웃이오. 그래서 더 분하오. 문 앞의 군사부터 밀어냅시다.')],
    [4, [come('cavalry-1')], X('gongjik', '백성들은 건드리지 마시오. 미운 것은 나 하나 아니오.')],
    [7, [], X('ilmosanChief', '자식들을 완산에 두고 어찌 그럴 수 있었소!'), X('gongjik', '……그 말은 하지 말아 주시오.')],
  ],
});

// 932년 7월. 왕건이 몸소 일모산성을 쳤고, 그해에 다시 쳐서 깨뜨렸다. 맵은 왕건 편과 같다.
export const ilmosanHold = fight('일모산성을 지키다', 'goryeo', same(ilmosanMap), {
  me: [['ilmosanChief', 6, 3]],
  foe: [['wanggeon', 6, 10, 8, 'hold'], ['gongjik', 5, 9, 7], ['spear', 6, 5], ['spear', 5, 6], ['infantry', 3, 7], ['infantry', 9, 7], ['cavalry', 2, 8], ['cavalry', 10, 8], ['archer', 7, 9], ['archer', 4, 9]],
  size: [5, 6], spots: [[5, 3], [7, 3], [6, 4], [5, 2], [7, 2]], choose: FORT,
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '7월. 왕건이 몸소 일모산성을 쳤다.'),
      G('ilmosanChief')('공직이 길을 가르쳐 주었구나. 문은 하나다. 열 턴만 막으면 저들도 돌아간다.')],
    [4, [come('archer-1', 'archer-2')], X('gongjik', '성주, 완산은 우리를 볼모로만 보았소. 그만 나오시오!')],
    [7, [come('wanggeon')], T(null, '이번에는 지켜 냈다. 그러나 그해가 가기 전에 고려군이 다시 와서 성을 깨뜨렸다.')],
  ],
});

// 932년 9월. 일길찬 상귀가 예성강에 들어가 사흘을 머물며 배 백 척을 불태웠다. 맵은 왕건 편과 같다.
export const yeseongFire = sail('예성강에 들어간 상귀', 'goryeo', same(yeseongMap), {
  bonus: 9,
  me: [['sanggwi', 12, 4], ['choigyeon', 12, 5]],
  foe: [['portCaptain', 5, 4, 8, 'guard'], ['nuseon', 7, 3], ['nuseon', 7, 6], ['kwaeseon', 8, 1], ['kwaeseon', 8, 8], ['kwaeseon', 8, 4], ['nuseon', 5, 3, 0, 'guard'], ['nuseon', 5, 5, 0, 'guard'], ['kwaeseon', 4, 4, 0, 'guard']],
  size: [5, 6], spots: [[11, 4], [11, 5], [12, 3], [12, 6]], choose: 'sangae hungyeom gimchong jonghun jihwon gudo sangdal choipil gongdal ubong',
  win: 'portCaptain',
  turns: [
    [1, [], S(null, '9월. 견훤이 일길찬 상귀를 보내 수군으로 고려의 예성강에 들어가게 했다.'),
      G('choigyeon')('송악의 불빛이 보입니다. 포구를 지키는 장수만 치우면 묶여 있는 배는 다 우리 차지입니다.')],
    [4, [come('nuseon-1', 'nuseon-2')], X('portCaptain', '서울 문 앞에 백제 배라니! 유 대광은 어디 계시냐!')],
    [7, [], S(null, '사흘을 머물며 염주와 백주, 정주 세 고을의 배 백 척을 불태웠다.')],
  ],
});

// 932년 9월. 저산도에서 기르던 말 3백 필을 빼앗아 돌아갔다.
export const horseIsle = fight('저산도의 말 삼백 필', 'goryeo', `
  ssss.f...sssss
  sss.......ssss
  ss..f...f..sss
  s...........ss
  ........f....s
  .............s
  s..f........ss
  ss.......f.sss
  sss......sssss
  ssss..f.ssssss`, {
  bonus: 9,
  me: [['sanggwi', 1, 4], ['choigyeon', 1, 5]],
  foe: [['horseKeeper', 11, 4, 8, 'guard'], ['cavalry', 7, 2], ['cavalry', 7, 7], ['horsearcher', 8, 5], ['horsearcher', 8, 1], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 10, 4, 0, 'guard'], ['spear', 10, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 3], [2, 6]], choose: 'sangae hungyeom gimchong jonghun jihwon gudo sangdal choipil gongdal ubong',
  win: 'horseKeeper',
  turns: [
    [1, [], S(null, '돌아오는 길에 저산도 목장의 말 3백 필을 빼앗아 왔다.'),
      G('choigyeon')('말은 놀라면 바다로 뛰어듭니다. 지키는 사람만 상대하고 말은 다치지 않게 합시다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('horseKeeper', '이 녀석들은 내가 다 받아 낸 놈들이다. 한 마리도 못 준다!')],
    [7, [], X('sanggwi', '절영도의 말을 돌려받은 뒤로 처음이구나. 폐하께서 웃으시겠다.')],
  ],
});

// 932년 10월. 대우도. 고려의 대광 만세가 구하러 왔으나 이기지 못했다.
export const daeudo = sail('대우도의 상애', 'goryeo', `
  ssssssssssssss
  sssssssmmsssss
  ssssssmffmssss
  sssssssmmsssss
  ssssssssssssss
  ssssssssssssss
  sssmssssssssss
  ssmfmssssmmsss
  sssmssssmffmss
  sssssssssmmsss`, {
  bonus: 9,
  me: [['sangae', 1, 4]],
  foe: [['manse', 12, 5, 8, 'guard'], ['nuseon', 9, 4], ['nuseon', 9, 6], ['kwaeseon', 8, 5], ['kwaeseon', 10, 1], ['kwaeseon', 7, 8], ['nuseon', 12, 4, 0, 'guard'], ['nuseon', 12, 6, 0, 'guard'], ['kwaeseon', 13, 5, 0, 'guard']],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [0, 4]], choose: 'sanggwi hungyeom gimchong choigyeon jonghun jihwon gudo sangdal choipil gongdal',
  win: 'manse',
  turns: [
    [1, [], T(null, '10월. 견훤의 해군장 상애 들이 대우도를 쳐서 약탈했다. 왕건이 대광 만세 들에게 구하게 했으나 이기지 못했다.'),
      G('sangae')('만세는 늙은 뱃사람이오. 서두르지 않을 테니 우리가 먼저 붙읍시다.')],
    [4, [come('nuseon-1', 'nuseon-2')], X('manse', '유금필을 섬에 가두어 놓고 우리끼리 뭘 하겠다는 건지…….')],
    [7, [come('manse')], Y(null, '곡도에 귀양 가 있던 유금필이 이 소식을 듣고, 섬의 장정을 모아 싸움배를 고치기 시작했다.')],
  ],
});

// 발성. 때와 곳이 전하지 않는다. 왕건을 에워쌌으나 박수경이 힘껏 싸워 구해 냈다. 맵은 왕건 편과 같다.
export const balseongRing = fight('발성의 고리', 'goryeo', same(balseongMap), {
  bonus: 10,
  me: [['yanggeom', 3, 4], ['yonggeom', 11, 5]],
  foe: [['baksugyeong', 7, 5, 8, 'guard'], ['cavalry', 6, 4], ['cavalry', 8, 4], ['spear', 6, 6, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['infantry', 5, 5], ['infantry', 9, 5], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 7, 7, 0, 'guard']],
  size: [5, 6], spots: [[2, 4], [12, 5], [3, 3], [11, 6]], choose: LATE,
  win: 'baksugyeong',
  turns: [
    [1, [], Y(null, '발성의 싸움에서 왕건이 에워싸였다. 언제, 어디서 있었던 싸움인지는 전하지 않는다.'),
      G('yonggeom')('형님은 서쪽, 저는 동쪽입니다. 가운데서 만납시다. 공산에서 아버지가 하신 대로요.')],
    [4, [come('infantry-1', 'infantry-2')], X('yanggeom', '북쪽 임금을 잡는 사람이 아버지 자리에 앉는다. 농담이다. ……반쯤은.')],
    [7, [come('baksugyeong')], Y(null, '박수경이 힘껏 싸운 덕분에 왕건은 빠져나갈 수 있었다.')],
  ],
});

// 933년 5월. 혜산성과 아불진. 신라를 지키던 능장과 영주, 열궁, 총희는 『고려사』 유금필전에 이름이 나온다. 이곳에서 싸웠다는 것은 각색이다.
export const hyesan = fight('혜산성을 넘어', 'goryeo', `
  mmmm..f..mmmmm
  mm....ccccc.mm
  m.....c...c..m
  ..f...c...c...
  ..........c.f.
  ......c...c...
  m.....ccccc..m
  mm..f......fmm
  mmm..f....mmmm`, {
  bonus: 9,
  me: [['singeom', 1, 3]],
  foe: [['neungjang', 9, 3, 8, 'hold'], ['yeongjuG', 7, 4, 7, 'hold'], ['spear', 5, 4], ['infantry', 5, 2], ['infantry', 5, 6], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['cavalry', 11, 4], ['cavalry', 11, 6]],
  size: [5, 6], spots: [[1, 4], [1, 2], [2, 4], [2, 5], [1, 5]], choose: 'sangdal hungyeom geumdal hwangung choipil jonghun yeonggyu gwanheun ubong gudo',
  win: 'neungjang yeongjuG',
  turns: [
    [1, [], Y(null, '왕건은 신라가 백제에게 침노당할까 걱정하여 대광 능장과 영주, 열궁, 총희 들을 보내 지키게 했다. 백제군이 혜산성과 아불진까지 이르렀다.'),
      G('singeom')('아버지 없이 내가 이끄는 군대다. 흐트러진 모습을 보이지 마라. 서쪽 문부터 연다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('neungjang', '백제의 맏아들이 몸소 왔다. 서라벌에 알려라!')],
    [7, [], X('singeom', '이겼다고 전해라. 아버지께……. 아니, 됐다. 아우 금강이 먼저 전했겠지.')],
  ],
});

export const abuljin = fight('아불진의 나루', 'goryeo', `
  f....rrr....f.
  .....rrr......
  ..f...rr..f...
  ......rr....f.
  .......r......
  ..............
  ......rr......
  ..f...rr..f...
  .....rrr......
  f....rrr....f.`, {
  bonus: 9,
  me: [['singeom', 1, 4], ['geumdal', 1, 5]],
  foe: [['yeolgung', 12, 4, 8, 'guard'], ['chonghui', 12, 5, 8, 'guard'], ['spear', 8, 5], ['spear', 8, 4], ['infantry', 9, 3], ['infantry', 9, 6], ['archer', 9, 4], ['archer', 9, 5], ['cavalry', 10, 1], ['cavalry', 10, 8]],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: 'sangdal hungyeom hwangung choipil jonghun yeonggyu gwanheun ubong gudo sodal',
  win: 'yeolgung chonghui',
  turns: [
    [1, [], Y(null, '백제군이 아불진 등지에서 사람과 물건을 빼앗자, 왕건은 신라의 서울까지 침노할까 걱정했다.'),
      G('geumdal')('나루 건너가 바로 서라벌 들입니다. 얕은 가운데로 건너시지요.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('yeolgung', '강을 건너게 하지 마라. 저 뒤에는 또 당할 힘이 없는 사람들뿐이다.')],
    [7, [], X('singeom', '……아버지가 여섯 해 전에 지나간 길이구나.')],
  ],
});

// 933년. 사탄. 유금필의 장사 여든 명을 보고 백제군이 싸우지도 않고 흩어졌다. 군사를 추스르는 싸움으로 각색했다. 맵은 왕건 편과 같다.
export const eightyMen = fight('사탄에 나타난 여든 명', 'goryeo', same(satanMap), {
  me: [['singeom', 12, 4]],
  foe: [['yugeumpil', 3, 4, 10], ['cavalry', 3, 3, 1, '', '유금필의 장사'], ['cavalry', 3, 5, 1, '', '유금필의 장사'], ['infantry', 2, 4, 1, '', '유금필의 장사'], ['infantry', 2, 5, 1, '', '유금필의 장사'], ['spear', 4, 4, 1, '', '유금필의 장사'], ['horsearcher', 2, 3, 1, '', '유금필의 장사']],
  size: [5, 6], spots: [[11, 4], [11, 5], [12, 5], [12, 3], [13, 4]], choose: 'sangdal hungyeom geumdal hwangung choipil jonghun yeonggyu gwanheun ubong gudo',
  win: { hold: 8 },
  turns: [
    [1, [startle('hubaekje')], Y(null, '유금필이 장사 여든 명을 뽑아 사탄을 건넜다. 백제군은 그의 군대가 날래고 날카로운 것을 보고 싸우지도 않고 흩어져 달아났다.'),
      G('singeom')('겨우 여든이다! 달아나지 마라. 여덟 턴만 버티며 흩어진 군사를 모으자.')],
    [4, [], X('yugeumpil', '우리는 살아 돌아갈 생각을 버리고 왔다. 너희는 무엇을 버리고 왔느냐?')],
    [6, [], X('singeom', '저 한 사람 때문에…….')],
  ],
});

// 933년. 자도. 돌아가던 유금필을 다시 만나 크게 졌고 장수 일곱이 사로잡혔다. 맵은 왕건 편과 같다.
export const jadoEscape = fight('자도에서 흩어지다', 'goryeo', same(jadoMap), {
  me: [['singeom', 8, 5], ['geumdal', 9, 3], ['hwangung', 9, 7]],
  foe: [['yugeumpil', 12, 5, 9], ['cavalry', 11, 2], ['cavalry', 11, 8], ['infantry', 4, 4], ['infantry', 4, 6], ['spear', 3, 5], ['archer', 2, 3, 0, 'guard'], ['archer', 2, 7, 0, 'guard'], ['spear', 12, 4], ['horsearcher', 12, 7]],
  size: [6, 7], spots: [[8, 6], [7, 5], [9, 5], [8, 7]], choose: 'sangdal hungyeom choipil jonghun yeonggyu gwanheun ubong gudo sodal budal',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '서쪽 나루' },
  turns: [
    [1, [], Y(null, '유금필은 신라에 이레를 머물고 돌아가다 자도에서 신검 들을 만났다.'),
      G('geumdal')('뒤는 저와 환궁이 맡겠습니다. 서쪽 나루로 가십시오. 여기서 다 잡힐 수는 없습니다.')],
    [4, [come('archer-1', 'archer-2')], X('yugeumpil', '또 만났구나. 이번에는 얼굴을 똑똑히 보아 두겠다.')],
    [6, [weaken(0.9, 'geumdal', 'hwangung')], Y(null, '금달과 환궁 등 일곱 사람이 사로잡히고, 죽거나 다친 이가 매우 많았다.')],
  ],
});

// 934년. 운주. 진을 치기 전에 유금필의 기병이 들이쳤다. 맵은 왕건 편과 같다.
export const beforeCamp = fight('진을 치기도 전에', 'goryeo', same(unjuMap), {
  me: [['gyeonhwon', 9, 5], ['sangdal', 8, 4], ['choipil', 8, 6]],
  foe: [['yugeumpil', 5, 3, 10], ['wanggeon', 1, 5, 9, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 7], ['cavalry', 11, 2], ['cavalry', 11, 8], ['infantry', 5, 6], ['spear', 12, 4], ['spear', 12, 6], ['archer', 4, 4], ['archer', 4, 6], ['horsearcher', 7, 1]],
  size: [7, 8], spots: [[9, 4], [9, 6], [10, 5], [8, 5], [10, 4]], choose: LATE,
  win: { reach: [[14, 4], [14, 5], [14, 6]], to: '동쪽 길' },
  turns: [
    [1, [weaken(0.92, 'sangdal', 'choipil')], Y('gyeonhwon', '두 군대가 싸우면 둘 다 온전하지 못할 형세요. 아무것도 모르는 군사가 많이 다칠까 두려우니, 화친을 맺고 저마다 땅을 지킵시다.'),
      G('sangdal')('대답 대신 말발굽 소리가 옵니다! 진을 칠 틈이 없습니다. 동쪽으로 빠지십시오!')],
    [4, [come('archer-1', 'archer-2')], X('yugeumpil', '오늘의 형세는 싸우지 않을 수 없다. 백제 임금이 자리를 잡기 전에 끝낸다!')],
    [6, [], S(null, '3천여 명이 죽고, 술사 종훈과 의자 훈겸, 용맹한 장수 상달과 최필이 사로잡혔다. 웅진 북쪽의 서른 남짓한 성이 소문을 듣고 스스로 항복했다.')],
  ],
});

// 935년 여름. 금산사를 지키던 서른 명에게 술을 먹이고 빠져나왔다. 숫자는 『삼국유사』에 나온다.
export const geumsanEscape = fight('금산사를 빠져나오다', 'hubaekje', `
  mmmmccccccmmmm
  mmm.c....c.mmm
  mm..c....c..mm
  m...c.......fm
  m...c....c...m
  mf..cc.ccc..mm
  m...........mm
  mm..f...f..mmm
  mmm........mmm
  mmmm..f...mmmm
  mmmmm....mmmmm`, {
  mine: 'goryeo', us: '견훤과 사람들', name: '금산사 파수', names: { infantry: '술 취한 파수꾼', spear: '술 취한 창지기', archer: '술 취한 활꾼' },
  me: [['gyeonhwon', 6, 2], ['neungye', 7, 2]],
  foe: [['padal', 6, 8, 8, 'guard'], ['spear', 6, 5, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['infantry', 11, 3], ['archer', 3, 3], ['archer', 9, 6], ['infantry', 4, 7], ['spear', 8, 8, 0, 'guard'], ['infantry', 2, 6]],
  size: [4, 5], spots: [[5, 2], [6, 3], [7, 3]], choose: 'gimchong yonggae bogae sogae neungae gongdal minhap',
  win: { reach: [[5, 10], [6, 10], [7, 10], [8, 10]], to: '산문 밖' },
  turns: [
    [1, [startle('hubaekje'), weaken(0.8, 'infantry-1', 'infantry-2', 'infantry-3', 'infantry-4', 'spear-1', 'spear-2', 'archer-1', 'archer-2')], U(null, '4월이 되어 술을 빚어 지키던 군사 서른 명에게 먹이니 모두 취했다.'),
      G('neungye')('아버지, 다들 취해 비틀거립니다. 산문까지만 가면 됩니다. 제가 앞을 살피겠습니다.')],
    [3, [come('padal')], X('padal', '으음…… 누구냐? 대왕마마? 어, 어디 가십니까!')],
    [5, [], X('gyeonhwon', '파달아, 술맛은 좋더냐. 나는 바람 좀 쐬러 간다. 한 스무 해쯤.')],
  ],
});

// 935년 6월. 나주에서 바닷길로 고려에 갔다. 뒤쫓는 배가 있었다는 것은 각색이다.
export const seaToNorth = sail('나주를 떠나는 배', 'hubaekje', `
  mmmsssssssssss
  mfsssssmmsssss
  mssssssmfmssss
  ssssssssmsssss
  ssssssssssssss
  ssssssssssssss
  ssssmmssssssss
  sssmffmsssmmss
  mfssmmsssmffms
  mmmsssssssmmss`, {
  mine: 'goryeo', us: '견훤과 사람들', name: '신검의 추격선',
  me: [['gyeonhwon', 3, 4], ['neungye', 3, 5]],
  foe: [['chaseCaptain', 0, 5, 9], ['kwaeseon', 1, 3], ['kwaeseon', 1, 6], ['kwaeseon', 5, 1], ['kwaeseon', 7, 6], ['nuseon', 9, 4], ['nuseon', 9, 5], ['kwaeseon', 11, 2], ['kwaeseon', 11, 6]],
  size: [4, 5], spots: [[4, 4], [4, 5], [2, 4]], choose: 'gimchong yonggae bogae sogae neungae gongdal minhap',
  win: { reach: [[13, 3], [13, 4], [13, 5], [13, 6]], to: '고려의 배' },
  turns: [
    [1, [], T(null, '6월. 견훤이 막내아들 능예, 딸 애복, 고비 들과 함께 나주로 달아나 고려에 들어가기를 청했다.'),
      G('neungye')('동쪽 물길 끝에 고려의 배가 와 있답니다. 거기까지만 가면 됩니다.')],
    [3, [], X('chaseCaptain', '대왕, 돌아가시지요! 새 임금께서 모셔 오라 하십니다!'), X('gyeonhwon', '모셔 오라? 가두어 놓고 이제 와서 모신다고 하느냐!')],
    [6, [], T(null, '왕건은 유금필과 만세 들에게 싸움배 마흔 남짓을 주어 바닷길로 맞아 오게 했다.')],
  ],
});

// 936년 9월 갑오일. 일리천. 견훤은 고려의 말 탄 군사 1만과 함께 왼쪽에 섰다. 맵은 왕건 편과 같다.
export const acrossTheRiver = fight('일리천 건너편', 'hubaekje', same(illicheonMap), {
  mine: 'goryeo', bonus: 11,
  me: [['gyeonhwon', 1, 5], ['baksulhui', 1, 4], ['gyeongwon', 1, 6]],
  foe: [['hyobong', 11, 5, 9], ['deoksul', 10, 4, 9], ['aesul', 11, 6, 9], ['myeonggil', 10, 7, 9], ['spear', 9, 3], ['spear', 9, 6], ['infantry', 9, 5], ['infantry', 9, 8], ['cavalry', 11, 1], ['cavalry', 11, 9], ['archer', 11, 3], ['archer', 11, 8]],
  size: [7, 8], spots: [[2, 5], [2, 4], [2, 6], [3, 5], [3, 4]], choose: GORYEO,
  win: 'hyobong deoksul aesul myeonggil',
  turns: [
    [1, [], T(null, '9월 갑오일. 일리천을 사이에 두고 신검의 군대와 마주 섰다. 왕건은 견훤과 함께 군대를 살폈다. 견훤은 박술희, 견권과 함께 말 탄 군사 1만을 거느리고 왼쪽에 섰다.'),
      G('baksulhui')('상보, 저기 앞줄의 네 장수를 아십니까?'), X('gyeonhwon', '알다마다. 효봉은 왼쪽 무릎이 아프고, 덕술은 겁이 나면 노래를 부르지.')],
    [4, [weaken(0.88, 'hyobong', 'deoksul', 'aesul', 'myeonggil')], X('hyobong', '저 깃발은…… 폐하의 깃발이다. 폐하께서 왜 저쪽에 계시는가.')],
    [7, [startle('hubaekje')], T(null, '백제의 좌장군 효봉과 덕술, 애술, 명길이 투구를 벗고 창을 던지며 견훤의 말 앞에 항복했다. 신검의 군사는 기운을 잃고 움직이지 못했다.')],
  ],
});

// 일리천의 중군. 맵은 왕건 편과 같다.
export const sonsCamp = fight('아들의 진영', 'hubaekje', same(jungunMap), {
  mine: 'goryeo',
  me: [['gyeonhwon', 1, 5], ['gonghwon', 3, 5]],
  foe: [['singeom', 11, 5, 10, 'hold'], ['neunghwan', 12, 5, 8, 'hold'], ['heungang', 7, 4, 8], ['gyeondal', 9, 4, 8, 'guard'], ['budal', 7, 6, 8], ['sodal', 8, 8, 8], ['ubong', 8, 1, 8], ['spear', 9, 5, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 9], ['infantry', 11, 4, 0, 'hold']],
  size: [7, 8], spots: [[2, 5], [2, 4], [2, 6], [3, 4], [3, 6], [1, 4]], choose: GORYEO,
  win: 'singeom',
  turns: [
    [1, [], T(null, '왕건이 효봉 들에게 신검이 있는 곳을 물었다. “중군에 있습니다.” 왕건은 대장군 공훤에게 중군을 곧장 치게 했다.'),
      G('gonghwon')('상보, 제가 앞에 서겠습니다. 옛날에는 가은에서 서로 마주 보고 싸웠지요.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('singeom', '아버지……. 제 얼굴을 보러 오셨습니까, 목을 가지러 오셨습니까.')],
    [6, [startle('hubaekje'), weaken(0.9, 'heungang', 'budal', 'sodal', 'ubong')], T(null, '삼군이 함께 나아가 치니 백제군이 크게 무너졌다. 창끝을 돌려 저희끼리 치기까지 했다.')],
    [9, [come('singeom')], X('gyeonhwon', '……')],
  ],
});

// 황산군까지 쫓아 탄령을 넘었다. 이곳에서 다시 싸웠다는 것은 각색이다. 신검은 두 아우와 함께 항복했다.
export const tanryeong = fight('탄령을 넘어', 'hubaekje', `
  mmmmm..f..mmmm
  mmm........mmm
  mm..f...f...mm
  m.....mm.....m
  .....mmmm.....
  ......mm......
  m............m
  mm..f....f..mm
  mmm........mmm
  mmmmm.f..mmmmm`, {
  mine: 'goryeo', bonus: 10,
  me: [['gyeonhwon', 12, 4], ['yugeumpil', 12, 5]],
  foe: [['yanggeom', 2, 4, 10, 'guard'], ['yonggeom', 2, 5, 10, 'guard'], ['geumsik', 5, 2, 8], ['eunsul', 5, 7, 8], ['spear', 6, 5], ['infantry', 7, 6], ['cavalry', 6, 1], ['cavalry', 6, 8], ['archer', 3, 3, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['infantry', 1, 5, 0, 'guard']],
  size: [6, 7], spots: [[11, 4], [11, 5], [11, 6], [13, 4], [13, 5]], choose: GORYEO.replace('yugeumpil ', '').replace('baksulhui', 'baksulhui gonghwon'),
  win: 'yanggeom yonggeom',
  turns: [
    [1, [], T(null, '고려군은 황산군까지 쫓아 탄령을 넘어 마성에 진을 쳤다.'),
      G('yugeumpil')('평생 상보를 쫓아다녔는데, 오늘은 나란히 갑니다. 저 고개만 넘으면 완산이 보일 겁니다.')],
    [4, [come('archer-1', 'archer-2')], X('yanggeom', '아버지가 앞에 서 계신다. 형님을 부추긴 것은 우리다. 피하지 말자.'), X('yonggeom', '……금강이한테 미안하다고, 먼저 가서 말할까요.')],
    [7, [weaken(0.9, 'yanggeom', 'yonggeom')], T(null, '신검이 청주 성주 양검과 광주 성주 용검, 문무 관료를 이끌고 와서 항복했다.')],
  ],
});
