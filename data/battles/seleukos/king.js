import { G, KING, LAST, LATE, P, S, V, X, Y, but, come, fight, startle, weaken } from './kit.js';

// 기원전 301~281년. 코끼리 왕이라 불린 사람

// 기원전 301년. 왕들의 싸움.
export const ipsos = fight('입소스, 왕들의 싸움', 'macedon', `
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  .f...........f.
  ...............`, {
  us: '연합군', name: '안티고노스군',
  me: [['seleukos', 7, 8], ['lysimachos', 5, 8], ['antiochosP', 10, 8]],
  foe: [['antigonosSL', 6, 1, 3, 'hold'], ['demetriosSL', 11, 2, 3], ['thoraxSL', 7, 2, 1, 'guard'], ['cavalry', 12, 3], ['cavalry', 10, 3], ['cavalry', 13, 2], ['spear', 5, 3], ['spear', 6, 3], ['spear', 7, 3], ['elephant', 4, 4], ['archer', 5, 2], ['infantry', 2, 3]],
  size: [8, 11], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [11, 8], [6, 9], [7, 9], [8, 9], [5, 9]], choose: KING,
  win: 'demetriosSL antigonosSL', names: { spear: '안티고노스 밀집대' },
  turns: [
    [1, [], P(null, '기원전 301년, 프리기아의 입소스. 안티고노스는 보병 칠만과 기병 만, 코끼리 일흔다섯 마리를, 연합군은 보병 육만사천과 기병 만오백, 코끼리 사백 마리와 전차 백이십 대를 끌고 왔다고 전한다.'), P(null, '늘 농담으로 싸움을 시작하던 안티고노스가 그날은 말이 없었다. 천막을 나서다 넘어진 그는 하늘에 빌었다. 이기게 하시든지, 지는 것을 알기 전에 죽게 해 주소서.'), G('데메트리오스가 오면 비켜 줘라. 끝까지 달려가게. 그런 다음 문을 닫는다!')],
    [3, [come('demetriosSL', 'cavalry-1', 'cavalry-2', 'cavalry-3')], P(null, '데메트리오스가 가장 좋은 기병을 이끌고 셀레우코스의 아들 안티오코스에게 달려들어 보기 좋게 흩었다. 그리고 신이 나서 너무 멀리까지 쫓아갔다.'), X('antiochosP', '아버지! 비켜 주라고 하셨지, 이렇게 아프다고는 안 하셨어요!')],
    [5, [come('spear-1', 'spear-2', 'elephant-1')], P(null, '돌아오려는 데메트리오스 앞을 코끼리들이 가로막았다. 셀레우코스는 드러난 보병을 치지 않고, 칠 듯 말 듯 둘레를 빙빙 돌며 넘어올 틈을 주었다. 많은 병사가 넘어왔다.'), G('찌르는 시늉만 해라! 저 사람들은 어제까지 우리 옆에서 밥을 먹던 사람들이다.')],
    [7, [startle('macedon'), weaken(0.78, 'antigonosSL', 'demetriosSL')], P('antigonosSL', '나한테 오지 그럼 누구한테 오겠나. 데메트리오스가 와서 구해 줄 거다.')],
  ],
});

// 해가 전하지 않는 패배. 방패잡이가 된 왕.
export const shieldBearer = fight('방패잡이가 된 왕', 'tribe', `
  mm..f....fmmm
  m..........mm
  m...........m
  ...f.....f...
  m...........m
  mm.........mm
  m....m.m....m
  m...........m
  ..f.......f..
  m...........m
  mmm.......mmm`, {
  us: '흩어진 셀레우코스군', name: '산골 부족',
  me: [['seleukos', 6, 9], ['amaktionSL', 7, 9]],
  foe: [['hillkingSL', 6, 3, 2], ['hillArcherSL', 3, 5, 1], ['infantry', 5, 4], ['infantry', 8, 4], ['archer', 9, 5], ['archer', 4, 2], ['spear', 7, 2], ['cavalry', 10, 2], ['infantry', 2, 2]],
  size: [5, 7], spots: [[5, 9], [8, 9], [4, 9], [5, 8], [6, 8], [7, 8], [9, 9]], choose: 'patroklesI demodamasSL lysiasSL bactrianChief hastiSL erasistratosSL menonSL zoilosSL tiriSL apollonidesSL',
  win: { reach: [[5, 0], [6, 0], [7, 0], [3, 0], [2, 0], [8, 0]], to: '킬리키아로 가는 고개' },
  turns: [
    [1, [], Y(null, '산골 부족과 싸워 진 셀레우코스는 킬리키아 쪽으로 달아났다. 제 병사들에게도 들키지 않으려고 장군 아마크티온의 방패잡이로 꾸며 그의 옷을 입었다. 언제의 일인지는 전하지 않는다.'), Y(null, '몇 안 되는 친구만 그 일을 알았다.'), X('amaktionSL', '저기, 방패잡이. 방패를 그렇게 들면… 아닙니다. 아니, 아니다. 잘한다, 음.'), G('왕이 여기 없다고 소리쳐라. 틀린 말도 아니다. 고개 너머로 빠져나간다!')],
    [3, [come('infantry-1', 'infantry-2', 'hillArcherSL', 'archer-1')], X('hillkingSL', '왕은 어디 있느냐! 황소만 하다던데! …저 방패잡이는 왜 저렇게 크냐?')],
    [6, [weaken(0.84, 'hillkingSL', 'hillArcherSL')], X('amaktionSL', '우리 집 방패잡이는 원래 많이 먹습니다!')],
  ],
});

// 기원전 286~285년. 낫 달린 전차를 피한 사람.
export const kilikia = fight('궁지에 몰린 맹수', 'macedon', `
  mmmmff...mmmmm
  mm..........mm
  m............m
  m...m....m...m
  ..............
  ..............
  ...f......f...
  ..............
  ..............
  f............f
  ..............`, {
  us: '셀레우코스군', name: '데메트리오스군',
  me: [['seleukos', 7, 9], ['lysiasSL', 6, 9]],
  foe: [['demetriosSL', 6, 2, 3], ['sosigenesSL', 8, 2, 2], ['cavalry', 4, 4], ['cavalry', 10, 4], ['cavalry', 7, 3], ['spear', 5, 2], ['spear', 9, 2], ['infantry', 6, 4], ['archer', 7, 1]],
  size: [6, 8], spots: [[5, 9], [8, 9], [4, 9], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: LATE,
  win: { hold: 8 },
  turns: [
    [1, [], P(null, '기원전 286년 겨울 무렵, 킬리키아. 굶주림과 병으로 팔천 명을 잃은 데메트리오스가 산속으로 몰렸다. 사방의 길이 막히자 그는 갇힌 짐승처럼 돌아서서 덤볐다.'), P(null, '셀레우코스가 여러 차례 공격했지만 싸울 때마다 데메트리오스가 앞섰다.'), G('배고픈 사자 앞에 손을 내밀지 마라. 줄을 지키고 버텨라!')],
    [3, [come('demetriosSL', 'cavalry-1', 'cavalry-2', 'cavalry-3')], P(null, '바퀴에 낫을 단 전차들이 달려들었다. 데메트리오스는 그것을 피하고 오히려 전차를 흩어 버렸다.'), X('demetriosSL', '장인어른께 전차를 보내다니! 스트라토니케가 알면 뭐라고 하겠나, 사위!')],
    [6, [come('sosigenesSL', 'infantry-1', 'spear-1', 'spear-2')], P(null, '데메트리오스는 고개를 지키던 군대를 몰아내고 시리아로 가는 길을 손에 넣었다.'), X('seleukos', '리시마코스가 돕겠다는 편지를 또 보냈다. 답장은… 사자 둘보다는 하나가 낫지.')],
  ],
});

// 기원전 285년. 투구를 벗은 아침.
export const kyrrhestike = fight('투구를 벗은 아침', 'macedon', `
  ..f.......mmmm
  ............mm
  .............m
  ....f........m
  ..............
  .m............
  mm..f.........
  mm............
  m.............
  ...........f..
  ..............`, {
  us: '셀레우코스군', name: '데메트리오스군',
  me: [['seleukos', 7, 9], ['hastiSL', 9, 9]],
  foe: [['demetriosSL', 5, 1, 3], ['sosigenesSL', 9, 2, 2], ['infantry', 6, 3], ['infantry', 8, 3], ['infantry', 10, 3], ['spear', 7, 2], ['cavalry', 3, 3], ['cavalry', 4, 2], ['archer', 8, 1]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [10, 9], [6, 10], [7, 10], [8, 10], [9, 10]], choose: LATE,
  win: 'sosigenesSL demetriosSL', names: { infantry: '용병대' },
  turns: [
    [1, [], P(null, '전날 밤, 데메트리오스가 잠든 진영을 덮치려 했다. 도망쳐 온 병사가 알리자 셀레우코스는 침대에서 뛰어내려 나팔을 불게 했다. 장화를 신으며 그는 말했다. 우리는 무서운 짐승과 싸운다.'), Y(null, '갑자기 켜진 불빛과 나팔 소리에 데메트리오스는 준비된 줄로만 알고 물러났다. 아침이 되자 셀레우코스가 바짝 따라붙었다.'), G('저 용병들은 며칠째 굶었다. 미워서 싸우는 게 아니다. 내가 말을 걸어 볼 때까지 버텨라!')],
    [3, [come('demetriosSL', 'cavalry-1', 'cavalry-2')], P(null, '데메트리오스는 한쪽 날개를 무너뜨렸다.'), X('demetriosSL', '봐라, 아직 이긴다! 스무 해 전이나 지금이나!')],
    [5, [startle('macedon'), weaken(0.72, 'infantry-1', 'infantry-2', 'infantry-3', 'sosigenesSL')], Y('seleukos', '언제까지 굶주린 도적 우두머리를 따라다닐 셈이냐! 밥도 있고 나라도 있는 왕이 여기 있다!'), P(null, '그는 말에서 내려 투구를 벗고 작은 방패 하나만 든 채 맨 앞줄로 걸어 나갔다. 용병들은 그를 알아보고 왕이라 부르며 넘어왔다.')],
    [7, [weaken(0.8, 'demetriosSL')], X('demetriosSL', '투구를 벗다니. 저건… 내가 했어야 할 일인데.')],
  ],
});

// 기원전 281년. 의심이 연 성문.
export const sardeis = fight('사르디스의 백 탈란트', 'macedon', `
  mmcccccccccmm
  mmc.......cmm
  mmc..ccc..cmm
  mmc.......cmm
  m.ccc.ccccc.m
  m...........m
  ..f.......f..
  .............
  .............
  .f.........f.
  .............`, {
  us: '셀레우코스군', name: '사르디스 수비대',
  me: [['seleukos', 6, 8]],
  foe: [['theodotosSL', 6, 1, 2, 'hold'], ['sardisGateSL', 5, 3, 2, 'guard'], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 3, 5], ['infantry', 9, 5], ['cavalry', 11, 5]],
  size: [6, 8], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: LAST,
  win: 'sardisGateSL theodotosSL',
  turns: [
    [1, [], Y(null, '기원전 281년 무렵, 리디아의 사르디스. 리시마코스의 보물을 테오도토스가 지키고 있었다. 성채가 너무 단단해 셀레우코스는 힘으로 얻기를 단념했다.'), Y('seleukos', '테오도토스를 죽이는 사람에게 백 탈란트를 준다고 외쳐라.'), G('백 탈란트는 안 써도 된다. 저 사람이 그 말을 듣기만 하면 된다. 성문 앞을 조여라!')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], Y(null, '테오도토스는 제 병사들을 의심해 밖에 나오지 않았다. 병사들은 의심받는 것이 분해 테오도토스를 미워했다.'), X('theodotosSL', '방금 웃은 게 누구냐? 왜 웃었느냐? 백 탈란트 때문이냐!')],
    [6, [startle('macedon'), weaken(0.8, 'theodotosSL', 'sardisGateSL')], X('sardisGateSL', '우리는 백 탈란트 생각도 안 했습니다! 대장님이 자꾸 물어보셔서 이제 생각이 납니다!')],
  ],
});

// 기원전 281년. 마지막 두 사람.
export const koroupedion = fight('코루페디온, 마지막 두 사람', 'macedon', `
  ..f.........f..
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  .f...........f.
  ...............
  .....f...f.....`, {
  us: '셀레우코스군', name: '리시마코스군',
  me: [['seleukos', 7, 8], ['malakonSL', 8, 8]],
  foe: [['lysimachos', 7, 1, 4], ['thrakeSL', 11, 2, 2], ['lysiGuardSL', 6, 2, 2, 'guard'], ['cavalry', 12, 3], ['cavalry', 2, 3], ['cavalry', 10, 3], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 4, 3], ['archer', 7, 2], ['infantry', 9, 4]],
  size: [7, 10], spots: [[6, 8], [9, 8], [5, 8], [10, 8], [6, 9], [7, 9], [8, 9], [4, 8], [9, 9]], choose: LAST,
  win: 'thrakeSL lysimachos', names: { cavalry: '트라케 기병' },
  turns: [
    [1, [], V(null, '기원전 281년 초, 리디아의 들판 코루페디온. 알렉산드로스가 죽은 지 마흔 해가 넘었다. 함께 강을 건너던 사람들 가운데 두 노인만 남아 마주 섰다.'), X('lysimachos', '셀레우코스! 무릎은 어떤가!'), G('비 오는 날만 아프네! …말라콘, 자네 고향 사람들이 저쪽에 많이 있겠지. 조심하게.')],
    [3, [come('thrakeSL', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'lysimachos')], S(null, '두 왕은 죽는 날까지 제 손으로 싸웠다. 몸이 크고 용감하기로 이름난 사람들이었다.'), X('lysimachos', '나는 사자 혀도 뽑아 봤어! 자네는 황소를 잡았고! 그 젊은 바보들은 다 어디로 갔을까!')],
    [6, [startle('macedon'), weaken(0.8, 'lysimachos', 'thrakeSL')], X('lysimachos', '헤라클레이아 사람이 던진 창이라. 내가 그 도시에 못되게 굴었지. 그래, 그럴 만해.')],
  ],
});
