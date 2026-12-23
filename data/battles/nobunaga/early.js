import { G, K, X, come, fight, startle, weaken } from './kit.js';

// 1552년부터 1567년까지. 오와리의 바보라 불리던 때부터 이나바산까지. 『신장공기』 수권을 따른다.
// 『신장공기』 수권의 해 이름은 다른 자료와 한두 해씩 어긋난다. 여기서는 많이 쓰는 해를 따랐다.
const FIRST = 'murai yanada sakumaN moriY maeda sassa ikeda otaG kawajiri iwamuro';
const MINO = 'murai shibata niwa hashiba moriY maeda sassa ikeda otaG kawajiri';

// 1552년 4월 17일. 아카쓰카. 『신장공기』는 1553년이라 적었다.
export const akatsuka = fight('아카쓰카의 말들', 'imagawa', `
  ff....f......f
  f.....f...f...
  .....ff.......
  ..f......f....
  ..........f...
  ..............
  ...f.....f....
  f.....f.......
  ......ff...f..
  ff.........fff`, {
  name: '야마구치', bonus: 10,
  me: [['nobunaga', 1, 5]],
  foe: [['yamaguchi', 11, 5, 3, 'guard'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 7, 5], ['archer', 9, 4], ['archer', 9, 6], ['cavalry', 10, 2], ['infantry', 11, 7]],
  size: [4, 5], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'murai sakumaN moriY maeda sassa ikeda otaG kawajiri',
  win: 'yamaguchi',
  turns: [
    [1, [], K(null, '아버지가 세상을 떠나자 나루미 성의 야마구치 부자가 이마가와 편으로 돌아섰다. 열아홉 살 노부나가가 800명을 이끌고 나가니, 스무 살 야마구치 구로지로가 1500명으로 아카쓰카에 나와 섰다.'), G('nobunaga')('철포는 두 칸까지 닿고, 창과 보병과 궁병에게 강하다. 대신 달려드는 기마대에는 약하지. 앞에는 창과 칼 든 이를 세워라.')],
    [4, [come('cavalry-1')], K(null, '두 편이 대여섯 칸 사이로 다가서서 활을 쏘고 창을 두드렸다. 모두 어제까지 얼굴을 알던 사이였다.')],
    [7, [come('yamaguchi')], K(null, '말에서 내려 싸우는 동안 말들이 모두 적진으로 달려 들어갔다. 싸움이 끝나자 서로 하나도 틀림없이 돌려보내고, 사로잡은 사람도 맞바꾸었다.')],
  ],
});

// 1552년 8월 16일. 후카다와 마쓰바의 두 성을 되찾으러 가이즈로
export const kaizu = fight('가이즈의 아침', 'daimyo', `
  ....rr....f...
  .f..rr........
  ....rr...f....
  ........f.....
  ....rr........
  ....rr.....f..
  ..............
  .f..rr...f....
  ....rr........
  ....rr....f...`, {
  name: '기요스', bonus: 10,
  me: [['nobunaga', 1, 4], ['nobumitsu', 1, 5]],
  foe: [['sakaiJinsuke', 11, 4, 3, 'guard'], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 4], ['spear', 8, 5], ['archer', 9, 3], ['archer', 9, 6], ['cavalry', 10, 1], ['infantry', 12, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 6], [2, 4], [2, 5]], choose: 'shibata murai sakumaN moriY maeda sassa ikeda otaG kawajiri',
  win: 'sakaiJinsuke',
  turns: [
    [1, [], K(null, '기요스의 가로 사카이 다이젠과 진스케가 후카다와 마쓰바 두 성을 빼앗고 인질을 잡았다. 8월 16일 새벽, 노부나가가 나고야를 나서 이나바지의 강가에 닿자 숙부 노부미쓰도 모리야마에서 달려왔다.'), G('nobunaga')('강을 건너면 진시(아침 여덟 시쯤)다. 여울은 두 군데뿐이니 한꺼번에 몰리지 마라. 건너자마자 붙는다!')],
    [4, [come('cavalry-1')], X('sakaiJinsuke', '바보 도련님이 숙부 손을 잡고 나오셨군. 창맛을 보여 드려라!')],
    [7, [come('sakaiJinsuke')], K(null, '불꽃 튀는 싸움 끝에 기요스 쪽이 졌다. 사카이 진스케의 머리는 나카조 고이치로와 시바타 가쓰이에가 함께 베었다.')],
  ],
});

// 1554년 1월 24일. 무라키 성채. 1월 22일 폭풍 속에 바다를 건넜다.
export const muraki = fight('폭풍을 건너 무라키로', 'imagawa', `
  mmmmmmmmmmmmm
  mmccccccccmmm
  ..c......c...
  ..c......c...
  .........c...
  ..c......c...
  ..cc....cc...
  ...cc..cc..f.
  .............
  .f....f......
  .........f...
  ..f..........`, {
  name: '스루가', bonus: 11,
  me: [['nobunaga', 5, 10], ['nobumitsu', 1, 7]],
  foe: [['murakiChief', 6, 3, 3, 'hold'], ['spear', 5, 8], ['infantry', 7, 8], ['archer', 4, 6, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 1, 4], ['musket', 3, 4, 0, 'hold'], ['spear', 5, 4, 0, 'hold'], ['spear', 7, 4, 0, 'hold'], ['archer', 6, 2, 0, 'hold']],
  size: [5, 6], spots: [[4, 10], [6, 10], [5, 11], [7, 10]], choose: FIRST,
  win: 'murakiChief',
  turns: [
    [1, [], K(null, '스루가 군사가 무라키에 튼튼한 성채를 쌓고 미즈노의 오가와 성을 조였다. 바람이 거세 건널 수 없다는 뱃사공들에게 노부나가가 말했다.'), K('nobunaga', '옛날 와타나베와 후쿠시마에서 노 젓는 법을 두고 다툴 때의 바람도 이만했을 것이다. 무슨 일이 있어도 건널 터이니 배를 내라!'), G('nobunaga')('남쪽은 도랑이 깊어 가장 어려운 곳이다. 그러니 내가 맡겠다. 성안에 앉은 적은 먼저 나오지 않으니 총구멍부터 하나씩 막아라.')],
    [4, [], K(null, '노부나가는 도랑가에 서서 총구멍 셋을 맡았다고 하고는, 철포를 바꿔 들어 가며 쉬지 않고 쏘았다. 젊은 무사들이 앞다투어 기어오르다 떨어지고 또 올랐다.')],
    [8, [come('spear-3')], K(null, '진시부터 신시까지 싸워 성은 떨어졌다. 곁에서 자란 이들이 셀 수 없이 죽고 다쳤다. 본진에 돌아온 노부나가는 그 이도, 저 이도, 하며 눈물을 흘렸다.')],
  ],
});

// 1554년 7월 18일. 기요스 나카이치바. 주군을 죽인 이들을 시바타가 쳤다. 이 책을 쓴 오타 규이치가 이 싸움에 있었다.
export const nakaichiba = fight('기요스 나카이치바', 'daimyo', `
  ..f.....cccccc
  ........c....c
  ....f...c....c
  ........cc...c
  .............c
  .............c
  ........cc...c
  ..f.....c....c
  .....f..c....c
  ........cccccc`, {
  name: '기요스', bonus: 9,
  me: [['shibata', 1, 5], ['otaG', 1, 4]],
  foe: [['kawajiriS', 9, 4, 3, 'hold'], ['odaSanmi', 10, 5, 3, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 7, 3], ['archer', 7, 6], ['archer', 9, 5, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 6], [2, 6]], choose: 'murai sakumaN moriY maeda sassa ikeda kawajiri sakumaM iwamuro',
  win: 'kawajiriS odaSanmi',
  turns: [
    [1, [], K(null, '7월 12일, 기요스의 가로들이 주군인 슈고 시바 요시무네를 죽였다. 아들은 강에서 물고기를 잡던 옷차림 그대로 노부나가에게 달려왔다. 이레째 되는 날 시바타가 기요스로 나섰다.'), G('shibata')('저쪽 창은 짧고 우리 창은 깁니다. 줄만 흐트러지지 않으면 저쪽 날은 우리에게 닿지도 않습니다.')],
    [4, [], K(null, '창끝이 닿지 않아 기요스 쪽은 찔리기만 했으나, 한 발도 물러서지 않고 싸우다 죽었다.'), X('otaG', '활을 쏘느라 붓을 못 들었군. 이 싸움은 꼭 적어 두어야겠다.')],
    [7, [come('infantry-3', 'spear-2')], K(null, '열일고여덟 살 유키 기이치가 홑옷 차림으로 뛰어들어 오다 산미의 머리를 베었다. 대대로 섬긴 주군을 죽인 갚음이 이레 만에 왔다고 사람들이 말했다.')],
  ],
});

// 1556년. 오라. 장인 도산의 원군으로 갔다가 돌아오는 길
export const oura = fight('오라, 마지막 배', 'saito', `
  ff....f....fff
  f...........ff
  ....f....f....
  ..............
  ...f....f.....
  f.............
  ..............
  rrrrrr..rrrrrr
  rrrrrr..rrrrrr
  f....f....f...`, {
  name: '요시타쓰',
  me: [['nobunaga', 7, 4], ['moriY', 6, 3]],
  foe: [['cavalry', 3, 0], ['cavalry', 9, 0], ['cavalry', 6, 0], ['infantry', 4, 1], ['infantry', 8, 1], ['archer', 7, 0], ['spear', 2, 2], ['spear', 11, 2], ['cavalry', 1, 4], ['cavalry', 13, 4]],
  size: [5, 6], spots: [[8, 3], [7, 5], [6, 5], [8, 5]], choose: 'murai yanada sakumaN maeda sassa ikeda otaG kawajiri iwamuro',
  win: { reach: [[6, 9], [7, 9], [8, 9]], to: '강 건너' },
  turns: [
    [1, [], K(null, '4월 20일, 장인 사이토 도산이 아들 요시타쓰와 싸우다 나가라강 가에서 죽었다. 구하러 온 노부나가는 오라에서 적을 맞았고, 도산이 죽었다는 소식에 물러나기로 했다.'), K('nobunaga', '뒤는 내가 맡는다.'), G('nobunaga')('소와 말과 짐꾼을 먼저 건네라. 달려오는 말은 창으로 막고, 막은 다음에는 한 칸씩 강 쪽으로 물러난다. 끝까지 싸우려 들지 마라.')],
    [3, [come('cavalry-4', 'cavalry-5')], K(null, '모리 요시나리는 말 위에서 센고쿠 마타이치와 맞서다 무릎을 베이고 물러났다.')],
    [6, [], K(null, '배 한 척만 남기고 모두 건넜을 때 기마 무사들이 강가까지 달려왔다. 노부나가가 철포를 쏘게 하자 더 다가오지 못했다. 그제야 노부나가도 배에 올랐다.')],
  ],
});

// 1556년 8월 24일. 이노. 동생 노부유키를 세우려는 하야시와 시바타
export const ino = fight('이노, 큰 소리 한 번', 'daimyo', `
  ....f......f..
  ..............
  .f......f.....
  ..............
  .....f........
  .........f....
  ff............
  ff....f.......
  ff............
  f.....f.....f.`, {
  name: '노부유키', bonus: 11,
  me: [['nobunaga', 1, 4], ['moriY', 2, 4]],
  foe: [['shibata', 8, 3, 2], ['hayashiMi', 9, 8, 3, 'hold'], ['spear', 7, 2], ['infantry', 7, 4], ['spear', 8, 5], ['archer', 9, 3], ['cavalry', 10, 1], ['infantry', 8, 8, 0, 'hold'], ['archer', 10, 8, 0, 'hold'], ['spear', 9, 7, 0, 'hold']],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 3], [1, 5]], choose: 'murai sakumaM sakumaN maeda sassa ikeda otaG kawajiri iwamuro',
  win: 'shibata hayashiMi',
  turns: [
    [1, [], K(null, '하야시 형제와 시바타 가쓰이에가 동생 노부유키를 주인으로 세우려 했다. 비로 강물이 불은 8월 24일 한낮, 시바타 1천과 하야시 7백이 두 길로 왔다. 노부나가 쪽은 7백이 못 되었다.'), G('nobunaga')('시바타가 먼저 온다. 하야시는 아직 멀다. 둘이 합치기 전에 하나씩 무너뜨린다.')],
    [3, [weaken(0.85, 'shibata')], K(null, '시바타의 군사에 밀려 노부나가 앞까지 무너졌다. 창잡이 마흔 명쯤만 곁에 남았을 때, 노부나가가 큰 소리로 꾸짖었다. 모두 한집안 사람이라, 그 기세에 눌려 멈칫하더니 달아나기 시작했다.')],
    [5, [come('hayashiMi', 'infantry-2', 'archer-2', 'spear-3')], K(null, '노부나가는 남쪽으로 돌아 하야시에게 달려들었다. 구로다 한페이가 왼손을 잃고 숨을 고르는 사이, 노부나가가 직접 하야시 미마사카를 찔러 쓰러뜨렸다.')],
  ],
});

// 1558년 7월 12일. 우키노
export const ukino = fight('우키노의 두 명인', 'daimyo', `
  ....f......f..
  ..f......f....
  ..............
  .....f........
  .........f....
  ..............
  ...f......f...
  ..............
  .f....f.......
  ....f......f..`, {
  name: '이와쿠라', bonus: 10,
  me: [['nobunaga', 1, 4]],
  foe: [['iwakuraLord', 12, 5, 3, 'guard'], ['hayashiYa', 10, 3, 2], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 4], ['spear', 8, 5], ['archer', 9, 7], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 11, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4]], choose: 'murai shibata sakumaM sakumaN moriY maeda sassa ikeda otaG kawajiri',
  win: 'iwakuraLord',
  turns: [
    [1, [], K(null, '7월 12일. 이와쿠라 성까지는 30정(약 3킬로미터)이지만 앞길이 험했다. 노부나가는 세 리를 돌아 성 뒤편 우키노에 진을 쳤다. 3천 명쯤이 가볍게 달려 나왔다.'), G('nobunaga')('발 디딜 땅을 고르느라 멀리 돌아온 것이다. 넓게 펴서 싸우되, 저 활잡이 하야시 야시치로는 조심하라. 이름난 명인이다.')],
    [4, [], X('hayashiYa', '잇파, 옛정이 있어도 봐줄 수는 없네.'), K(null, '활의 명인 하야시와 철포의 명인 하시모토 잇파는 오랜 벗이었다. 하야시의 살이 잇파의 겨드랑이에 깊이 박히고, 잇파의 총알도 하야시를 쓰러뜨렸다.')],
    [7, [come('iwakuraLord')], K(null, '쓰러진 하야시는 앉은 채 칼을 뽑아 사와키 도하치의 왼팔을 베고서야 죽었다. 이날 벤 머리가 1250이 넘었다. 뒤에 이와쿠라 성도 떨어져 헐렸다.')],
  ],
});

// 1560년 5월 19일 새벽. 마루네와 와시즈
export const marune = fight('마루네와 와시즈의 새벽', 'imagawa', `
  ..f.......f...
  ...ccccccc....
  ...c.....c..f.
  ...c.....c....
  .f............
  ...c.....c....
  ...c.....c....
  ...cc...cc.f..
  ..............
  f.....f.......
  ..f.......f..s`, {
  me: [['sakumaM', 7, 4], ['genba', 5, 4]],
  foe: [['ieyasu', 11, 6, 2], ['cavalry', 12, 4], ['cavalry', 12, 3], ['infantry', 11, 1], ['infantry', 6, 9], ['spear', 8, 9], ['spear', 3, 9], ['archer', 11, 5], ['archer', 7, 10], ['infantry', 0, 5], ['spear', 0, 3]],
  size: [5, 6], spots: [[6, 3], [6, 5], [8, 4], [4, 4]], choose: 'murai kawajiri otaG sassa niwa ikeda sakumaN iwamuro',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '1560년 5월. 이마가와 요시모토가 대군을 이끌고 구쓰카케에 닿았다. 밀물이 들면 구원병이 못 온다. 19일 새벽, 스물도 안 된 마쓰다이라 모토야스(뒷날의 이에야스)가 붉은 갑옷을 입고 마루네로 왔다.'), G('sakumaM')('문은 네 군데요. 벽에 붙어 한 문씩 막으시오. 오래 버틸수록 기요스에서 준비할 시간이 생기오.')],
    [4, [], X('genba', '간밤에 기요스에 알렸으나 싸움 이야기는 한마디도 없이 모두 집에 돌려보내셨다 하오.'), X('sakumaM', '말씀을 안 하셨다면 생각이 있으신 게지.')],
    [7, [weaken(0.85, 'sakumaM', 'genba')], K(null, '두 성채는 떨어졌다. 사쿠마 모리시게와 오다 겐바, 이이오 오미노카미가 전사했다. 아쓰타에서 동쪽을 바라보던 노부나가는 두 줄기 연기를 보았다.')],
  ],
});

// 1560년 5월 19일. 오케하자마
export const okehazama = fight('오케하자마의 소나기', 'imagawa', `
  mmff....ffmmm
  mf....f...fmm
  f...........f
  ....f....f...
  .............
  ..f.......f..
  ......f......
  f...........f
  .....rr..f...
  ..f..rr......
  .....rr...f..
  f.........f..`, {
  bonus: 9,
  me: [['nobunaga', 2, 10]],
  foe: [['yoshimoto', 8, 2, 4, 'guard'], ['infantry', 5, 6], ['infantry', 8, 6], ['spear', 6, 5], ['spear', 3, 4], ['archer', 7, 4], ['cavalry', 10, 6], ['cavalry', 11, 4], ['infantry', 7, 2, 0, 'guard'], ['spear', 9, 2, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['spear', 8, 3, 0, 'guard']],
  size: [5, 6], spots: [[1, 9], [3, 10], [2, 9], [1, 10], [3, 9]], choose: 'murai yanada moriY hattori mouri maeda sassa ikeda otaG iwamuro kawajiri',
  win: 'yoshimoto',
  turns: [
    [1, [], K(null, '삿사 하야토와 센슈 시로가 3백 명으로 먼저 달려들었다가 전사했다. 요시모토는 “내 창끝은 하늘의 마귀도 당하지 못한다”며 노래를 불렀다. 노부나가는 말고삐를 잡고 말리는 가로들을 뿌리치고 나카지마로 옮겼다.'), K('nobunaga', '저 군사는 밤새 군량을 나르고 성채를 치느라 지쳤다. 이쪽은 새 군사다. 적은 군사라고 큰 적을 두려워 마라. 운은 하늘에 있다. 덤비면 물러나고 물러나면 쫓아라.'), G('nobunaga')('벤 머리는 줍지 말고 버려라. 이기면 여기 있던 사람 모두가 집안의 자랑이다. 노릴 것은 요시모토 하나다.')],
    [3, [startle('imagawa')], K(null, '산기슭에 닿았을 때 갑자기 소나기가 돌이나 얼음을 던지듯 적의 얼굴을 때렸다. 두세 아름드리 녹나무가 동쪽으로 쓰러졌다. 아쓰타 신령의 싸움인가, 하고 사람들이 말했다.')],
    [4, [weaken(0.85, 'yoshimoto', 'infantry-1', 'infantry-2', 'spear-1', 'spear-2')], K('nobunaga', '하늘이 갰다. 자, 덤벼라, 덤벼라!'), K(null, '검은 연기를 일으키며 달려드는 것을 보고 적은 물을 뒤집어쓴 듯 뒤로 무너졌다. 요시모토의 칠 입힌 가마도 버려졌다.')],
    [7, [come('yoshimoto')], K(null, '3백 기가 요시모토를 둥글게 에워싸고 물러나다가 네댓 번 돌아서 싸우는 동안 쉰 기쯤만 남았다. 핫토리 고헤이타가 달려들었다 무릎을 베이고, 모리 신스케가 요시모토의 머리를 베었다.')],
  ],
});

// 1561년 4월. 우메가쓰보. 이에야스와 손잡기 전, 미카와를 찔렀다.
export const umegatsubo = fight('우메가쓰보의 활솜씨', 'imagawa', `
  ....f.....f...
  .f......ccccc.
  ........c...c.
  ...f....c...c.
  ............c.
  ............c.
  ...f....c...c.
  ........c...c.
  .f......ccccc.
  ....f.....f...`, {
  name: '우메가쓰보', bonus: 10,
  me: [['nobunaga', 1, 5]],
  foe: [['umeChief', 10, 4, 3, 'hold'], ['archer', 6, 4], ['archer', 6, 5], ['infantry', 5, 3], ['infantry', 5, 6], ['spear', 7, 4], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['spear', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 4], [1, 6], [2, 6]], choose: 'murai shibata sakumaN niwa moriY hashiba sassa ikeda otaG iwamuro kawajiri',
  win: 'umeChief',
  turns: [
    [1, [], K(null, '이듬해 4월 상순. 노부나가가 미카와의 우메가쓰보 성으로 가서 보리밭을 베었다. 성안에서 솜씨 좋은 활잡이들이 나와 매섭게 막았다.'), G('nobunaga')('활잡이는 붙으면 약하다. 발 빠른 말로 옆을 찌르고, 화살받이는 튼튼한 이가 맡아라.')],
    [4, [come('spear-1')], K(null, '마에노 조베에가 화살에 맞아 죽었다. 이쪽의 히라이 규에몬도 멋진 살을 날렸다. 성안에서까지 칭찬하며 그에게 화살을 보내왔다.')],
    [7, [], K(null, '노부나가도 감탄하여 히라이에게 표범 가죽 화살통과 잿빛 말을 주었다. 군사는 이보와 야쿠사의 성까지 돌고 돌아왔다.')],
  ],
});

// 1561년 5월 14일. 모리베
export const moribe = fight('모리베에 내린 비', 'saito', `
  rr....f.......
  .rr......f....
  ..r...........
  ....f.....f...
  ..r...........
  ..rr..f.......
  ...r......f...
  .........f....
  ...rr.........
  f...r....f....`, {
  bonus: 10,
  me: [['nobunaga', 1, 4]],
  foe: [['nagaiKai', 10, 3, 3], ['hibino', 10, 7, 3, 'guard'], ['cavalry', 7, 2], ['infantry', 6, 4], ['infantry', 7, 7], ['spear', 8, 4], ['spear', 8, 6], ['archer', 9, 5], ['musket', 11, 5], ['cavalry', 8, 9]],
  size: [5, 6], spots: [[0, 3], [1, 3], [0, 5], [1, 5], [0, 4]], choose: 'murai shibata sakumaN niwa moriY maeda sassa ikeda otaG kawajiri',
  win: 'nagaiKai hibino',
  turns: [
    [1, [], K(null, '사이토 요시타쓰가 죽고 어린 다쓰오키가 뒤를 잇자, 노부나가가 5월 13일 강 셋을 배로 건넜다. 이튿날 비가 오는데 스노마타에서 나가이 가이와 히비노 시모쓰케가 나왔다.'), K('nobunaga', '하늘이 준 기회다!'), G('nobunaga')('강을 건너 들판에서 맞는다. 적장이 둘이니 한 사람만 쫓다가 옆을 내주지 마라.')],
    [4, [], K(null, '노부나가의 눈 밖에 나 쫓겨났던 마에다 도시이에가 부르지도 않았는데 창을 들고 나타났다. 오케하자마에서도 머리를 셋이나 베었으나 용서받지 못한 처지였다.')],
    [7, [come('hibino')], K(null, '도시이에가 “목 따는 아다치”라 불리던 아다치 로쿠베에를 베었다. 이날에야 죄를 용서받았다. 적은 두 대장과 170여 명이 전사했다.')],
  ],
});

// 1561년 5월 23일. 주시조와 가루미의 밤
export const jushijo = fight('주시조의 밤', 'saito', `
  ..f....f......
  .........f....
  ....f.........
  ..............
  ........f...f.
  ..f...........
  .......f......
  ....f.........
  ..........f...
  .f....f.......`, {
  theme: 'night', bonus: 10,
  me: [['nobunaga', 1, 4]],
  foe: [['makimura', 7, 4, 2], ['inabaMata', 11, 5, 3, 'guard'], ['spear', 6, 3], ['infantry', 6, 5], ['infantry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 10, 4], ['archer', 10, 6], ['spear', 12, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4]], choose: 'ikeda sassa murai shibata sakumaN niwa moriY maeda otaG kawajiri',
  win: 'inabaMata',
  turns: [
    [1, [], K(null, '5월 23일. 이노구치에서 적이 모두 나와 주시조에 진을 쳤다. 아침 싸움에서는 이쪽이 밀렸다. 노부나가는 가루미의 옛 사당 앞으로 진을 옮겼고, 그대로 날이 저물었다.'), G('nobunaga')('어두우니 멀리 흩어지면 서로 못 찾는다. 두세 부대씩 붙어 다녀라.')],
    [3, [], K(null, '마키무라 우시노스케가 앞장서 달려들었으나 쫓겨났다. 어둠 속에서 찌르고 달아나는 이도 있고, 다른 쪽에서는 찔러 들어오는 이도 있었다.')],
    [6, [come('inabaMata')], K(null, '이케다 쓰네오키와 삿사 나리마사 두 사람이 이나바 마타에몬을 함께 베었다. 적은 밤사이 물러났고, 노부나가는 날이 샐 때까지 자리를 지켰다.')],
  ],
});

// 1565년. 우누마와 사루바미. 이기산에 올라 두 성을 내려다보았다.
export const sarubami = fight('사루바미의 물길', 'saito', `
  mmmmmcccmmmmmm
  mmmfcc.ccfmmmm
  mmf.c...c.fmmm
  mm..cc.cc..mmm
  m...........mm
  mf...f..f...fm
  m............m
  ....ff...f....
  ..............
  .f.....f....f.
  rrrr..rrrr.rrr`, {
  name: '사루바미', bonus: 11,
  me: [['nobunaga', 5, 9], ['niwa', 5, 8]],
  foe: [['tajimi', 6, 1, 3, 'hold'], ['spear', 5, 5, 0, 'guard'], ['infantry', 8, 6], ['infantry', 3, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['infantry', 10, 5], ['spear', 6, 3, 0, 'hold'], ['archer', 6, 2, 0, 'hold']],
  size: [5, 6], spots: [[4, 8], [6, 8], [4, 9], [6, 9]], choose: 'murai shibata sakumaN hashiba moriY maeda sassa ikeda otaG kawajiri',
  win: 'tajimi',
  turns: [
    [1, [], K(null, '노부나가가 히다강을 건너 이기산에 올랐다. 우누마와 사루바미 두 성이 발아래였다. 우누마는 버티지 못하고 성을 내놓았고, 강가 높은 산 위의 사루바미가 남았다.'), G('niwa')('저 위의 오보테산에 이 성의 물길이 있습니다. 제가 앞장서 올라 물부터 끊겠습니다.')],
    [4, [weaken(0.88, 'tajimi', 'spear-2', 'archer-3')], K(null, '니와 나가히데가 먼저 기어올라 물길을 빼앗았다. 성은 위와 아래에서 함께 공격받았다.')],
    [7, [come('spear-2')], X('tajimi', '물이 없으면 밥도 못 짓는다. 더는 안 되겠다….'), K(null, '곧 막다른 곳에 몰린 성은 항복하고 물러났다.')],
  ],
});

// 1565년 9월 28일. 도보라
export const dohora = fight('도보라에 던진 횃불', 'saito', `
  mmff......ffmm
  mf..cccccc..fm
  m...c....c...m
  mf..c....c..fm
  ....c....c....
  ....cc..cc....
  .f..........f.
  ....f....f....
  ..............
  ff....f.....ff`, {
  bonus: 10,
  me: [['nobunaga', 6, 8], ['otaG', 5, 7]],
  foe: [['kishi', 6, 2, 3, 'hold'], ['spear', 5, 6], ['infantry', 8, 6], ['archer', 5, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 6, 4, 0, 'hold'], ['spear', 7, 3, 0, 'hold'], ['nagaiHayato', 13, 8, 2, 'hold'], ['cavalry', 13, 7, 0, 'hold'], ['cavalry', 12, 8, 0, 'hold']],
  size: [5, 6], spots: [[7, 8], [4, 7], [8, 7], [6, 7]], choose: 'satoKii niwa kawajiri murai shibata sakumaN hashiba moriY sassa ikeda',
  win: 'kishi',
  turns: [
    [1, [], K(null, '가지타 성의 사토 부자가 이쪽 편이 되자, 나가이 하야토가 도보라에 성채를 쌓고 조였다. 9월 28일 바람이 거센 날, 노부나가가 달려와 성채를 에워쌌다.'), K('nobunaga', '담 곁까지 가면 사방에서 횃불을 만들어 던져 넣어라.'), G('otaG')('동남쪽에 나가이의 구원병이 서 있습니다. 가까이 가지 않으면 움직이지 않으니 성부터 치십시오.')],
    [4, [weaken(0.88, 'kishi', 'infantry-2', 'spear-2')], K(null, '횃불에 둘째 성곽이 타자 모두 안채로 몰렸다. 오타 규이치가 홀로 높은 지붕에 올라 한 발도 헛되지 않게 활을 쏘았다. 노부나가가 “보기 좋다” 하고 세 번이나 사람을 보내 칭찬했다.')],
    [7, [come('nagaiHayato', 'cavalry-1', 'cavalry-2')], K(null, '저물녘 가와지리와 니와가 안채로 뛰어들었다. 이튿날 돌아오는 길에 3천 명이 쫓아왔으나, 7, 8백뿐인 노부나가는 다친 이를 먼저 보내고 싸울 듯 말을 돌리다 가볍게 물러났다.')],
  ],
});

// 1567년 8월. 이나바산
export const inabayama = fight('이나바산이 기후가 되다', 'saito', `
  mmmmccccccmmmm
  mmmmc....cmmmm
  mmmmc....cmmmm
  mmmfcc..ccfmmm
  mmf........fmm
  mf...f..f...fm
  ..............
  ..cccc..cccc..
  ..f........f..
  ..............
  .f....f....f..`, {
  bonus: 11,
  me: [['nobunaga', 6, 10]],
  foe: [['tatsuoki', 6, 1, 4, 'hold'], ['nagaiHayato', 7, 5, 2], ['infantry', 4, 8], ['infantry', 9, 8], ['spear', 6, 7, 0, 'guard'], ['spear', 7, 7, 0, 'guard'], ['musket', 5, 6], ['archer', 8, 6], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['spear', 6, 3, 0, 'hold'], ['infantry', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[5, 10], [7, 10], [5, 9], [7, 9], [4, 10], [8, 10]], choose: 'inaba murai shibata sakumaN niwa hashiba moriY sassa ikeda otaG',
  win: 'tatsuoki',
  turns: [
    [1, [], K(null, '8월 1일. 미노의 세 사람, 이나바와 우지이에와 안도가 편이 되겠다고 알려 왔다. 인질이 오기도 전에 노부나가는 군사를 내어 이노구치 옆 산으로 올라갔다.'), G('nobunaga')('적인지 아군인지 저쪽이 어리둥절할 때가 가장 좋다. 바람도 세다. 마을에 불을 놓고 성만 남겨라.')],
    [4, [come('spear-3')], K(null, '저것이 적인가 아군인가 하는 사이에 마을이 불타 성만 벌거벗었다. 이튿날에는 사방에 울타리를 둘렀다. 뒤늦게 온 세 사람은 간이 서늘해져 인사했다.')],
    [8, [], K(null, '8월 15일 다쓰오키가 항복하고 배로 나가시마에 물러났다. 노부나가는 고마키산에서 이곳으로 옮기고 이노구치라는 이름을 기후로 고쳤다.')],
  ],
});
