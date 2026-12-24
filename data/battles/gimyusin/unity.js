import { come, startle, weaken } from '../liubei/kit.js';
import { adapted as X } from '../lines.js';
import { LIVES, SIL, YU, fight } from './rise.js';

// 655년 도비천성부터 663년 주류성까지. 싸운 해와 곳은 『삼국사기』 김유신전과 신라본기, 열전을 따른다.
// 이름이 전하지 않는 적장은 자리로 부른다. 맵과 배치, 병력, 턴은 모두 게임용 각색이다.

// 예순하나의 유신이 백제로 들어가 빼앗은 성
export const dobicheon = fight('물가의 도비천성', 'baekje', `
  mm...f....rrr
  m........rrrr
  ......ccccrrr
  ..f...c..crrr
  .........crrr
  .........crrr
  ..f...c..crrr
  ......ccccrrr
  m........rrrr
  mm...f....rrr`, {
  me: [['gimyusin', 1, 4]],
  foe: [['dobicheonLord', 8, 4, 4, 'hold'], ['infantry', 5, 4], ['infantry', 5, 5], ['spear', 6, 3, 0, 'hold'], ['spear', 6, 6, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['cavalry', 5, 1], ['cavalry', 5, 8]],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 5], [1, 3], [0, 4]], choose: 'heumsun cheonjon jukji jinchun milbon pumil',
  win: 'dobicheonLord', bonus: 11,
  turns: [
    [1, [], YU(null, '가을 9월, 백제에 들어가 도비천성을 쳐서 이겼다. 이때 백제의 임금과 신하는 사치하고 놀기를 좋아하여 나랏일을 돌보지 않았다.'), X('gimyusin', '성은 물을 등지고 섰다. 물러날 곳이 없는 적이 가장 세다. 서두르지 마라.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('dobicheonLord', '사비에 세 번 사람을 보냈다. 답이 없다. 여기는 우리끼리 지킨다!')],
    [8, [weaken(0.88, 'dobicheonLord')], X(null, '강바람이 바뀌고 성 위의 화살이 드물어졌다.')],
  ],
});

// 계백의 오천과 신라의 오만. 네 번 싸워 네 번 졌고, 반굴과 관창이 죽은 뒤에야 이겼다.
export const hwangsan = fight('황산벌', 'baekje', `
  mmm...f....mmmm
  mm........ccc.m
  m.........c.c..
  .....f......c..
  ..............m
  .f......ccc..mm
  ........c.c....
  ..........c..mm
  .....f........m
  m.........ccc..
  mm........c.c.m
  mmm...f....mmmm`, {
  me: [['gimyusin', 2, 5], ['heumsun', 2, 4], ['pumil', 2, 6]],
  foe: [['gyebaek', 9, 6, 6, 'hold'], ['chungsang', 11, 2, 4, 'hold'], ['sangyeong', 11, 10, 4, 'hold'], ['infantry', 7, 5], ['infantry', 7, 7], ['spear', 9, 2], ['spear', 9, 10], ['archer', 9, 5, 0, 'hold'], ['archer', 10, 9, 0, 'hold'], ['cavalry', 12, 5], ['cavalry', 12, 7]],
  names: { infantry: '백제 결사대', spear: '백제 결사대', archer: '백제 결사대 궁병', cavalry: '백제 결사대 기병' },
  size: [7, 8], spots: [[1, 4], [1, 6], [2, 3], [2, 7], [1, 5], [3, 8]], choose: 'gwanchang bangul beopmin cheonjon milbon munyeong yangdo',
  win: 'gyebaek', bonus: 13,
  turns: [
    [1, [], SIL(null, '7월 9일, 유신 등이 황산벌로 나아갔다. 백제 장군 계백이 먼저 험한 곳을 차지하고 세 군데에 진영을 세워 기다렸다.'), LIVES('gyebaek', '옛날 구천은 오천 명으로 오나라의 칠십만을 깨뜨렸다. 오늘 저마다 힘껏 싸워 이겨 나라의 은혜에 보답하라.')],
    [3, [], SIL('heumsun', '신하에게는 충성만 한 것이 없고, 자식에게는 효도만 한 것이 없다. 위태로움을 보고 목숨을 바치면 둘 다 온전하다.'), X(null, '흠순의 아들 반굴이 “삼가 분부를 듣겠습니다” 하고 적진으로 들어갔다.')],
    [5, [come('chungsang', 'sangyeong', 'cavalry-1', 'cavalry-2')], SIL('pumil', '내 아이는 이제 열여섯이나 뜻과 기개가 자못 용감하다. 오늘 싸움에서 온 군사의 본보기가 될 수 있겠느냐?')],
    [9, [weaken(0.86, 'gyebaek', 'chungsang', 'sangyeong')], SIL(null, '온 군사가 이를 보고 죽을 마음을 먹어, 북을 치고 소리 지르며 나아갔다. 계백이 죽고 충상과 상영 등 스무 명 남짓이 사로잡혔다.')],
  ],
});

// 소부리 벌판을 지나 사비성을 에워쌌다. 소정방이 머뭇거리자 유신이 두 군사를 움직였다.
export const sabi = fight('사비성의 네 길', 'baekje', `
  rrrrr..f...rrr
  rrr..........r
  rr....cccccc.r
  r.....c....c.r
  ......c......r
  ...........c.r
  ......c....c.r
  r.....cccccc.r
  rr...........r
  rrr....f....rr
  rrrrr.....rrrr`, {
  me: [['gimyusin', 1, 5], ['beopmin', 1, 4]],
  foe: [['buyeotae', 9, 5, 5, 'hold'], ['sabiGeneral', 7, 5, 4, 'hold'], ['infantry', 5, 4], ['infantry', 5, 6], ['spear', 6, 3, 0, 'hold'], ['spear', 6, 7, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 7, 0, 'hold'], ['cavalry', 10, 1], ['cavalry', 10, 8]],
  size: [6, 7], spots: [[2, 3], [2, 6], [1, 6], [2, 5], [2, 7]], choose: 'munyeong heumsun pumil inmun cheonjon yangdo milbon',
  win: 'buyeotae', bonus: 11,
  turns: [
    [1, [], SIL(null, '12일, 당과 신라의 군사가 의자왕의 도성을 에워싸러 소부리 벌판으로 나아갔다. 정방이 꺼리는 바가 있어 나아가지 못하자 유신이 달래니, 두 군사가 용감하게 네 길로 한꺼번에 떨쳐 일어났다.'), X('beopmin', '이십 년을 기다렸습니다, 외숙부. 누이가 저 성 감옥 바닥에 묻혀 있었습니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('buyeotae', '아바마마도 형님도 떠나셨다. 그러면 내가 왕이다. 성을 지켜라!')],
    [8, [weaken(0.86, 'buyeotae', 'sabiGeneral')], SIL(null, '의자왕은 밤에 달아나 웅진성을 지켰고, 아들 융은 대좌평 천복 등과 함께 나와 항복했다.')],
  ],
});

// 평양으로 가는 길을 막은 옹산성. 왕이 높은 데서 군사들을 격려했다.
export const ongsan = fight('작은 성의 큰 소리', 'baekje', `
  mmmm..f..mmmm
  mm........mmm
  m..........mm
  ......cccc..m
  ..f...c..c..m
  ......c..c..m
  ..f...c..c..m
  ......cccc..m
  m..........mm
  mm........mmm
  mmmm..f..mmmm`, {
  name: '백제 부흥군', me: [['gimyusin', 1, 5]],
  foe: [['ongsanLord', 8, 5, 5, 'hold'], ['infantry', 5, 4], ['infantry', 5, 6], ['spear', 6, 4, 0, 'hold'], ['spear', 6, 6, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['spear', 4, 3], ['spear', 4, 7], ['cavalry', 10, 5]],
  size: [6, 7], spots: [[2, 3], [2, 7], [1, 4], [1, 6], [0, 5], [1, 3]], choose: 'inmun pumil cheonjon jukji yangdo milbon heumsun munyeong',
  win: 'ongsanLord', bonus: 12,
  turns: [
    [1, [], YU('ongsanLord', '비록 조그만 성이나 무기와 먹을 것이 넉넉하고 군사들은 의롭고 용감하다. 차라리 죽도록 싸울지언정 살아서 항복하지는 않겠다!'), YU('gimyusin', '막다른 데 이른 새와 짐승도 스스로를 구할 줄 안다더니, 이를 두고 한 말이로구나.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], SIL(null, '먼저 큰 울타리를 불살랐다.')],
    [8, [weaken(0.86, 'ongsanLord')], YU(null, '대왕이 높은 데 올라 눈물 어린 말로 격려하니, 군사들이 모두 떨쳐 일어나 칼날을 돌아보지 않았다. 적장은 죽이고 백성은 놓아주었다.')],
  ],
});

// 군량 수레를 이끌고 칠중하를 건너 만난 싸움. 이현에서 성천과 술천이 적을 쳤다고 신라본기에 나온다.
export const ihyeon = fight('쌀 수레와 이현의 적', 'goguryeo', `
  mmm..f...mmmm
  mm.........mm
  m...........m
  rr....mm.....
  .r....mm...f.
  .r...........
  .......f.....
  rr....mm.....
  m.....mm....m
  mm.........mm
  mmm...f..mmmm`, {
  theme: 'snow', me: [['gimyusin', 2, 5]],
  foe: [['ihyeonCaptain', 10, 5, 5], ['horsearcher', 8, 2], ['horsearcher', 8, 8], ['cavalry', 9, 4], ['cavalry', 9, 6], ['infantry', 7, 5], ['spear', 8, 5], ['archer', 11, 3], ['archer', 11, 7]],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [3, 5]], choose: 'yeolgi inmun yangdo wonhyo cheonjon jukji',
  win: 'ihyeonCaptain', bonus: 10,
  turns: [
    [1, [], YU(null, '정월 23일 칠중하에 이르렀다. 사람들이 두려워 먼저 오르지 못하자 유신이 말했다. “그대들이 죽음을 두려워한다면 어찌 여기 왔는가?” 그리고 먼저 배에 올라 건넜다.'), X('gimyusin', '수레는 버리고 쌀은 소와 말에 실었다. 저 고개만 넘으면 평양까지 산길이다.')],
    [3, [come('ihyeonCaptain', 'archer-1', 'archer-2')], X('ihyeonCaptain', '신라 군사가 이 추위에 강을 건넜다고? 저 소들이 진 것이 무엇이냐!')],
    [6, [weaken(0.88, 'ihyeonCaptain')], YU(null, '길에서 적의 군사를 만나 맞받아쳐 이기고, 갑옷과 무기를 매우 많이 얻었다.')],
  ],
});

// 군량을 건네고 돌아오는 길. 소의 꼬리에 북채를 달아 적을 속이고 강을 건넌 뒤 돌아서서 쳤다.
export const pyoha = fight('표하의 쇠뇌', 'goguryeo', `
  f......rr....f
  .......rr.....
  ..f...........
  ......rr....f.
  ......rr......
  ......rr......
  ..............
  ..f....rr...f.
  .......rr.....
  f......rr....f`, {
  theme: 'snow', me: [['gimyusin', 2, 4], ['inmun', 1, 5]],
  foe: [['noeeumsin', 12, 5, 5], ['adalhye', 10, 3, 4], ['cavalry', 8, 2], ['cavalry', 8, 6], ['horsearcher', 9, 1], ['horsearcher', 9, 8], ['infantry', 9, 4], ['spear', 10, 6], ['archer', 11, 3], ['archer', 11, 7]],
  size: [6, 7], spots: [[4, 3], [4, 5], [4, 2], [4, 6], [3, 4], [2, 6]], choose: 'yeolgi yangdo wonhyo cheonjon pumil jukji',
  win: 'noeeumsin', bonus: 10,
  turns: [
    [1, [], YU(null, '밤중에 몰래 표하에 이르러 급히 건너 언덕에서 군사를 쉬게 했다. 고구려 사람들이 알고 뒤쫓아 오자, 유신은 일만 쇠뇌를 한꺼번에 쏘게 했다.'), X(null, '뒤쫓은 대장의 이름은 기록에 없다. 지난해 북한산성을 에워쌌던 뇌음신으로 각색했다.')],
    [3, [come('noeeumsin', 'adalhye')], X('noeeumsin', '밤새 울린 북이 쇠꼬리였다고? 잘도 속였구나. 강을 건너라!')],
    [7, [weaken(0.86, 'noeeumsin')], SIL(null, '군사를 돌려 맞서 싸워 일만여 명을 베고 소형 아달혜 등을 사로잡았으며, 얻은 무기가 만을 헤아렸다.')],
  ],
});

// 백제 부흥군의 마지막 큰 성. 왕과 유신이 스물여덟 장군을 거느리고 두릉윤성과 주류성을 함께 쳤다.
export const juryu = fight('주류성의 구원군', 'baekje', `
  mmmm..f...rrrr
  mm.........rrr
  m....cccc...rr
  .....c..c...rr
  ..f.....c....r
  ........c....r
  ........c....r
  ..f..c..c...rr
  m....cccc...rr
  mm.........rrr
  mmmm..f...rrrr`, {
  name: '백제 부흥군', me: [['gimyusin', 1, 5], ['munmu', 0, 5]],
  foe: [['chungseung', 7, 5, 5, 'hold'], ['chungji', 5, 5, 4], ['iohara', 10, 5, 5], ['infantry', 9, 3, 0, undefined, '왜 보병'], ['infantry', 9, 7, 0, undefined, '왜 보병'], ['spear', 5, 3, 0, 'hold'], ['spear', 5, 7, 0, 'hold'], ['archer', 6, 2, 0, 'hold'], ['archer', 6, 8, 0, 'hold'], ['cavalry', 4, 2], ['cavalry', 4, 8]],
  size: [7, 8], spots: [[2, 3], [2, 7], [1, 4], [1, 6], [1, 3], [1, 7]], choose: 'inmun cheonjon jukji heumsun pumil yangdo wonhyo yeolgi',
  win: 'chungseung iohara', bonus: 13,
  turns: [
    [1, [], YU(null, '백제의 여러 성이 몰래 나라를 다시 일으키려 했다. 우두머리들은 성에 의지하여 왜에 군사를 빌려 도움을 받았다. 대왕이 몸소 유신과 인문, 천존, 죽지 등을 거느리고 쳤다.'), X('gimyusin', '바다의 배들은 당나라 수군이 막는다. 우리는 성과 바다 사이를 끊는다.')],
    [4, [come('chungji', 'iohara', 'infantry-1', 'infantry-2')], X('iohara', '강어귀에서 연기가 오른다. 우리 배들이…. 성으로 들어가 함께 싸우자!')],
    [9, [weaken(0.86, 'chungseung', 'iohara')], SIL(null, '부여풍은 몸을 빼어 달아나고, 왕자 충승과 충지 등은 무리를 거느리고 항복했다.')],
  ],
});
