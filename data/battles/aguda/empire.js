import { G, GOLD, J, K, L, PASS, Q, WEST, X, come, reign, startle, weaken } from './kit.js';
import { record } from '../lines.js';

const B = record.bind(null, '삼조북맹회편');

// 1115년 9월, 황룡부. 배도 없이 혼동강을 건너와 쳤다.
export const huanglongFall = reign('황룡부', `
  mm.ccccccc.mm
  m..c.....c..m
  ...c..c..c...
  ...c.....c...
  ...ccc.ccc...
  .............
  ..f.......f..
  .............
  .....f.......
  m...........m`, {
  me: [['aguda', 6, 8], ['loushi', 4, 7]],
  foe: [['yeluning', 6, 2, 2, 'guard'], ['hlCaptain', 5, 3, 1, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 5, 5], ['spear', 7, 5], ['cavalry', 10, 3], ['cavalry', 11, 4], ['cavalry', 2, 3], ['cavalry', 1, 4], ['horsearcher', 11, 2], ['archer', 7, 3, 0, 'hold'], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold']],
  size: [7, 9], spots: [[5, 7], [7, 7], [8, 7], [5, 8], [7, 8], [8, 8], [6, 9], [3, 7]], choose: GOLD,
  win: 'yeluning hlCaptain',
  turns: [
    [1, [], J(null, '8월에 몸소 황룡부를 쳤다. 9월에 떨어뜨렸다.'), K('누실')('loushi', '황룡은 한 도회지이고 또 외집니다. 변고가 나면 이웃 고을이 부채질하듯 일어날 것입니다. 얻거든 제 군사로 지키게 해 주십시오.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], G('강이 우리를 건네주었다. 성벽이 강보다 깊으냐?')],
    [8, [weaken(0.86, 'yeluning', 'hlCaptain')], X('yeluning', '봉화를 올려라! …사흘째 올리고 있다고? 그런데 왜 아무도 안 오느냐!')],
  ],
});

// 1115년 12월, 호보답강. 칠십만이라던 요나라 임금의 군대를 이만으로 뒤쫓았다.
export const hubudaRidge = reign('호보답강', `
  mm....f.....mm
  m.............
  ....f.....f...
  ..............
  ..............
  ..f........f..
  ..............
  ..............
  .....f........
  m............m`, {
  theme: 'snow', me: [['aguda', 6, 8], ['xieye', 9, 8], ['zonghan', 3, 8]],
  foe: [['tianzuodi', 6, 1, 2, 'guard'], ['xiaotemo', 7, 3, 2], ['xiaochala', 5, 3, 1], ['hudugu', 11, 3, 1], ['cavalry', 6, 2, 1], ['cavalry', 7, 2, 1], ['cavalry', 5, 2, 1], ['cavalry', 12, 2], ['cavalry', 1, 3], ['cavalry', 2, 2], ['spear', 6, 4], ['spear', 7, 4], ['infantry', 5, 4], ['infantry', 9, 4], ['horsearcher', 10, 2], ['horsearcher', 3, 2], ['archer', 8, 1]],
  size: [8, 9], spots: [[5, 7], [7, 7], [8, 7], [4, 8], [7, 8], [10, 8], [5, 8]], choose: GOLD,
  win: 'tianzuodi xiaotemo',
  turns: [
    [1, [], L(null, '부마 소특말과 임아 소찰랄 들이 기병 오만과 보병 사십만, 친군 칠십만을 이끌고 타문에 이르렀다.'), J('aguda', '저쪽은 많고 우리는 적으니 군사를 나눌 수 없다. 그 가운데 군대가 가장 굳센 것을 보니 요나라 임금이 거기 있다. 가운데를 깨뜨리면 뜻을 이룬다.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2', 'cavalry-4', 'cavalry-5')], J(null, '오른쪽 날개가 먼저 싸우게 하고, 몇 차례 맞붙은 뒤 왼쪽 날개가 합쳐 쳤다.'), Q(null, '이날 몹시 추워 눈이 몇 자나 쌓이고 해가 붉어 빛이 없었다.')],
    [6, [startle('khitan'), weaken(0.84, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'xiaochala')], Q(null, '갑자기 임금의 깃발이 서남쪽으로 기울자 무리가 따라 달아났다.'), X('tianzuodi', '깃발을 세워라! 누가 깃발을 눕혔느냐! …아니다, 말을 가져와라.')],
    [8, [weaken(0.84, 'tianzuodi', 'xiaotemo')], J(null, '우리 군사가 달려 가로질러 그 한가운데로 나왔다. 죽은 이가 백여 리에 이어졌다. 사야가 창을 들고 수십 명을 죽였고, 몽괄은 몸에 여러 상처를 입고도 싸움을 그치지 않았다.')],
  ],
});

// 1120년 5월, 상경으로 가는 길. 모량호가 앞장서다 구원군 오천과 마주쳤다.
export const reliefRoad = reign('길 위의 오천 기병', `
  mmm.......mmmm
  mm..........mm
  ....f......f..
  ..............
  ..............
  ..f......f....
  ..............
  ......f.......
  ..............
  mm..........mm`, {
  theme: 'sand', me: [['aguda', 4, 8], ['zongxiong', 6, 6]],
  foe: [['linhuangRelief', 7, 1, 2], ['cavalry', 6, 3], ['cavalry', 7, 3], ['cavalry', 8, 3], ['cavalry', 11, 3], ['cavalry', 12, 4], ['cavalry', 3, 2], ['cavalry', 2, 3], ['horsearcher', 9, 2], ['horsearcher', 5, 1], ['horsearcher', 12, 3], ['horsearcher', 5, 2]],
  size: [7, 9], spots: [[5, 6], [7, 6], [3, 8], [5, 8], [6, 8], [7, 8], [8, 8], [4, 7]], choose: WEST,
  win: 'linhuangRelief',
  turns: [
    [1, [], K('모량호')(null, '태조가 몸소 임황부를 치려고 모량호를 먼저 보냈다. 가는 길에 요나라 군사 오천을 만나 싸웠다. 큰 군대도 이르러 크게 깨뜨렸다.'), X('zongxiong', '숙부, 먼지가 두 겹입니다. 앞은 기병이고 뒤도 기병입니다. 보병이 없으니 멀리서 온 자들입니다.')],
    [4, [come('cavalry-4', 'cavalry-5', 'cavalry-6', 'cavalry-7')], G('양쪽이다! 가운데로 모여 한쪽부터 삼켜라!')],
    [8, [weaken(0.86, 'linhuangRelief')], X('linhuangRelief', '상경에 전하라. 우리가 여기서 늦어진다고. …아니, 못 간다고 전하라.')],
  ],
});

// 같은 달, 상경 임황부. 요나라와 송나라의 사신이 지켜보는 앞에서 반나절에 떨어졌다.
export const linhuangNoon = reign('상경의 한나절', `
  m.ccccccccc..m
  ..c...c...c...
  ..c.......c...
  ..c...c...c...
  ..cccc.cccc...
  ..............
  ...f......f...
  ..............
  ..............
  m............m`, {
  me: [['aguda', 6, 8], ['dumu', 4, 7]],
  foe: [['liushouTabuye', 6, 2, 2, 'guard'], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 5, 5], ['spear', 7, 5], ['spear', 4, 3], ['spear', 8, 3], ['cavalry', 11, 2], ['cavalry', 12, 3], ['cavalry', 1, 2], ['cavalry', 0, 3], ['archer', 3, 2, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['horsearcher', 12, 1]],
  size: [7, 9], spots: [[5, 7], [7, 7], [8, 7], [5, 8], [7, 8], [8, 8], [6, 9], [3, 7]], choose: WEST,
  win: 'liushouTabuye', bonus: 13,
  turns: [
    [1, [], J(null, '상경 사람들은 쌓아 둔 것을 믿고 굳게 지켰다. 태조가 요나라 사신과 송나라 사신 조양사에게 말했다.'), J('aguda', '그대들은 내가 군사 부리는 것을 보고 떠날지 따를지 정하시오.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], J(null, '태조가 몸소 성 아래에서 군사들을 북돋웠다. 군사들이 북을 치고 소리치며 나아갔다.'), X('dumu', '형님, 점심은 저 안에서 드시지요!')],
    [8, [weaken(0.84, 'liushouTabuye')], J(null, '아침부터 사시까지 싸워 도모가 부하들과 먼저 올라 바깥 성을 떨어뜨렸다. 유수 달불야가 성을 들어 항복했다.')],
  ],
});

// 1122년 12월, 거용관. 관문의 바위가 저절로 무너졌다.
export const juyongStones = reign('저절로 무너진 바위', `
  mmmmm....mmmmm
  mmmm......mmmm
  mmm..cccc..mmm
  mmmmcc..ccmmmm
  mmmmmc..cmmmmm
  mmmm..f...mmmm
  mmm........mmm
  mmmm...f..mmmm
  mmm........mmm
  mm..........mm`, {
  me: [['aguda', 6, 9], ['yinshuke', 5, 8], ['zongwang', 8, 8]],
  foe: [['xiaogan', 6, 1, 2], ['gateCaptain', 6, 3, 1, 'hold'], ['gaoliu', 8, 1, 1], ['spear', 6, 4], ['spear', 7, 4], ['infantry', 6, 5, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['cavalry', 5, 1], ['cavalry', 7, 1], ['cavalry', 9, 1], ['horsearcher', 5, 0], ['horsearcher', 8, 0], ['archer', 5, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [7, 9], spots: [[6, 8], [7, 8], [4, 8], [5, 9], [7, 9], [8, 9]], choose: PASS,
  win: 'gateCaptain gaoliu',
  turns: [
    [1, [], J(null, '태조가 몸소 연경을 쳤다. 알리부가 군사 칠천으로 앞서고, 적고내는 득승구로, 은출가는 거용관으로 나아가며, 누실이 왼쪽 날개, 파로화가 오른쪽 날개가 되었다.'), B('aguda', '거용관에 이르거든 우리 장수들이 싸우는 것을 보시오. 져서 달아나는 자가 있나 없나.')],
    [3, [startle('khitan'), weaken(0.8, 'spear-1', 'spear-2', 'infantry-1', 'infantry-2', 'gateCaptain')], L(null, '금나라 군대가 관문에 다다르자 벼랑의 돌이 저절로 무너져 지키던 군사가 많이 깔려 죽었다.'), G('손대지 않은 산이 무너졌다. 저 산도 오래 버텼구나.')],
    [6, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1', 'horsearcher-2')], K('파로화')(null, '거용관을 나와 요나라 군사를 크게 깨뜨리고 마침내 거용관을 빼앗았다. 소비는 달아났다.')],
    [9, [weaken(0.84, 'xiaogan', 'gaoliu')], J(null, '요나라의 통군도감 고륙 들이 와서 항복했다.')],
  ],
});
