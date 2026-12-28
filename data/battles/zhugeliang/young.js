import { N, S, X, come, fight, sail, startle, weaken } from '../liubei/kit.js';
import { lingling, redCliff } from '../liubei/jing.js';
import { chengduSiege } from '../liubei/shu.js';

// 208년부터 214년까지. 박망파와 신야의 불, 짚배, 적벽의 바람은 『삼국지연의』의 이야기이고, 영릉과 강을 거슬러 오른 길, 성도는 『삼국지』에도 있다.
const L = S('제갈량전');

// 유비 편에서 만든 전투를 제갈량이 지휘하는 것으로 바꾼다. 제갈량이 물러나면 진다.
export const lead = (battle, from, at) => {
  const mine = battle.units.find((unit) => unit.officer === 'zhugeliang');
  const units = mine ? [mine, ...battle.units.filter((unit) => unit !== mine)] : [{ ...battle.units[0], officer: 'zhugeliang', x: at[0], y: at[1] }, ...battle.units];
  return {
    ...battle, units, focus: 'zhugeliang', lose: [{ type: 'defeat', unit: 'zhugeliang' }],
    goal: battle.goal.replace(`${from} 퇴각하면`, '제갈량이 퇴각하면'),
    muster: { ...battle.muster, choose: battle.muster.choose.filter((one) => one.officer !== 'zhugeliang') },
  };
};

// 박망파. 연의에서 제갈량이 처음으로 군령을 내린 싸움이다.
export const bowangFire = fight('초려를 나온 첫 불', 'wei', `
  mmmmfffffmmmm
  mmmff...ffmmm
  mmf.......fmm
  ff.........ff
  ..........fff
  .............
  .............
  ..........fff
  ff.........ff
  mmf.......fmm
  mmmff...ffmmm
  mmmmfffffmmmm`, {
  theme: 'night', me: [['zhugeliang', 1, 5]],
  foe: [['xiahoudun', 8, 5, 4], ['yujin', 9, 6, 2], ['xiahoulan', 7, 4, 1], ['cavalry', 7, 7], ['cavalry', 8, 3], ['spear', 9, 8], ['spear', 9, 4], ['lidian', 11, 5, 3, 'guard']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: 'guanyu zhangfei zhaoyun guanping liufeng mizhu chendao sunqian',
  win: 'xiahoudun yujin', bonus: 10,
  turns: [
    [1, [], N(39)('zhugeliang', '두 분이 말을 듣지 않으실까 걱정입니다. 주공, 검과 인을 빌려 주십시오.'), N(39)('xiahoudun', '(크게 웃으며) 저런 군사를 앞세우다니, 개와 양을 몰아 범과 싸우는 꼴이로다!')],
    [3, [weaken(0.88, 'xiahoudun', 'yujin'), startle('wei')], N(39)('yujin', '남쪽 길은 좁고 산과 내가 가까우며 갈대가 깊습니다. 불을 막아야 합니다!'), N(39)(null, '말이 끝나기 전에 등 뒤에서 함성이 오르고, 길가의 갈대에 불이 붙었다. 때마침 바람이 세게 불었다.')],
    [6, [], N(39)('lidian', '박망의 양식 수레에 불이 붙었다. 돌아가 구하라!')],
  ],
});

// 신야. 연의에서 조인이 빈 고을에 들어가 쉬었다.
export const xinyeFire = fight('비어 있는 신야', 'wei', `
  ff....r......
  f.....rccccc.
  ......rc...c.
  ......r....c.
  ......rc...c.
  ......rc...c.
  ......r....c.
  ......rc...c.
  f.....rccccc.
  ff....r......`, {
  theme: 'night', me: [['zhugeliang', 1, 4]],
  foe: [['caoren', 9, 4, 4], ['caohong', 9, 6, 3], ['xuchu', 5, 5, 3], ['infantry', 8, 3], ['infantry', 8, 6], ['cavalry', 5, 3], ['cavalry', 5, 7], ['archer', 10, 3], ['archer', 10, 5]],
  names: { infantry: '지친 조조군 보병' },
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4], [2, 6]], choose: 'guanyu zhangfei zhaoyun guanping zhoucang liufeng mifang jianyong',
  win: 'caoren caohong', bonus: 10,
  turns: [
    [1, [], N(40)(null, '제갈량은 백성을 먼저 번성으로 보내고 고을을 비웠다. 조조의 군사는 빈집에서 밥을 지어 먹고 갑옷을 벗었다.'), N(40)('caoren', '형세가 막히고 꾀가 다하니 백성을 데리고 달아났구나. 오늘은 성에서 쉬자.')],
    [3, [weaken(0.86, 'caoren', 'caohong', 'infantry-1', 'infantry-2'), startle('wei')], N(40)(null, '한밤에 큰바람이 불자 서, 남, 북 세 문에서 불이 올랐다. 동문만 불이 없었다.')],
    [6, [], N(40)(null, '백하 상류에서 관우가 모래주머니를 치우자 갇혔던 물이 쏟아졌다. 물이 느린 박릉 나루에는 장비가 기다렸다.')],
  ],
});

// 안개 낀 장강. 연의에서 짚을 실은 배 스무 척으로 화살 십만 대를 얻었다.
export const strawBoats = sail('안개 속의 짚배', 'wei', `
  ssssssssssss.
  ssssssssssss.
  sssssssssssss
  sssssssssssss
  sssssssssssss
  sssssssssssss
  sssssssssssss
  ssssssssssss.
  ssssssssssss.`, {
  theme: 'fog', ours: '짚배', me: [['zhugeliang', 3, 4], ['lusu', 2, 4]],
  foe: [['yujin', 10, 4, 3, 'hold'], ['xuhuang', 10, 6, 3, 'hold'], ['zhangliao', 10, 2, 3, 'hold'], ['nuseon', 8, 3], ['nuseon', 8, 5], ['kwaeseon', 7, 2], ['kwaeseon', 7, 6], ['nuseon', 9, 4]],
  names: { nuseon: '활을 실은 누선', kwaeseon: '정찰 쾌선' },
  size: [4, 5], spots: [[3, 3], [3, 5], [2, 3], [2, 5]], choose: 'zhaoyun ganning liuqi mizhu jianyong',
  win: { hold: 7 },
  turns: [
    [1, [], N(46)('lusu', '조조의 군사가 한꺼번에 나오면 어쩌려고 그러십니까?'), N(46)('zhugeliang', '짙은 안개 속으로 조조는 함부로 나오지 못합니다. 우리는 술이나 마시다가 안개가 걷히면 돌아갑시다.')],
    [3, [], N(46)('caocao', '안개가 강을 덮었는데 적이 갑자기 왔으니 반드시 숨긴 군사가 있다. 가벼이 움직이지 말고 활을 쏘아라!')],
    [5, [come('yujin', 'xuhuang')], N(46)(null, '제갈량은 배를 돌려 이물과 고물을 바꾸게 했다. 양쪽 짚단에 화살이 가득 꽂혔다.')],
    [7, [], N(46)(null, '배마다 군사들이 한목소리로 외쳤다. “승상, 화살 고맙소!”')],
  ],
});

export const redCliffWind = {
  ...lead(redCliff, '유비가'), title: '남병산의 바람',
  turns: [
    { turn: 1, talk: [N(49)('zhugeliang', '조조를 깨뜨리려면 불로 쳐야 합니다. 모든 것이 갖추어졌는데 동풍만 없군요.'), L(null, '손권은 크게 기뻐하며 주유와 정보, 노숙 들 수군 3만을 보내 제갈량을 따라 유비에게 가서 힘을 합쳐 조조를 막게 했다.')] },
    { turn: 3, effects: [weaken(0.86, 'caimao', 'nuseon-1', 'nuseon-2', 'nuseon-5', 'nuseon-6'), startle('wei')], talk: [S('주유전')(null, '황개가 마른풀과 기름을 실은 배 수십 척에 거짓 항복 깃발을 달고 다가가 불을 놓았다. 바람이 세차서 불길이 언덕 위의 영채까지 번졌다.')] },
    { turn: 6, talk: [N(49)(null, '한밤에 바람 소리가 나더니 깃발이 서북쪽으로 펄럭였다. 동남풍이었다. 연의는 이것을 제갈량이 빌린 바람이라 한다.')] },
  ],
};

export const linglingLure = lead(lingling, '유비가');

// 214년. 형주에 남았던 제갈량이 장비, 조운과 함께 강을 거슬러 올랐다.
export const upriver = fight('강을 거슬러 오르다', 'warlord', `
  mmmmmf...mmmm
  mmmf......fmm
  mm....cc...mm
  m.....cc....m
  .............
  .......f.....
  ....f........
  rrrrr....rrrr
  rrrrrrrrrrrrr
  mmrrrrrrrrrmm`, {
  name: '유장', me: [['zhugeliang', 1, 5]],
  foe: [['badongCaptain', 7, 3, 4], ['spear', 6, 4], ['spear', 8, 5], ['infantry', 9, 4], ['infantry', 5, 2], ['archer', 7, 2], ['archer', 9, 2], ['cavalry', 10, 6]],
  size: [5, 6], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6]], choose: 'zhangfei zhaoyun liufeng chendao jianyong mizhu yiji',
  win: 'badongCaptain', bonus: 9,
  turns: [
    [1, [], L(null, '유비가 가맹에서 돌아서 유장을 치자, 제갈량은 장비와 조운을 이끌고 강을 거슬러 올라갔다. 길목마다 유장의 군현이 버티고 있었다.')],
    [3, [], X('zhugeliang', '마을의 곡식에는 손대지 마시오. 오늘 우리를 막은 사람이 내일은 우리 이웃이오.')],
    [6, [weaken(0.9, 'badongCaptain')], X('badongCaptain', '앞에서도 뒤에서도 배가 올라온다. 어느 쪽을 막으란 말이냐!')],
  ],
});

// 낙성 앞의 금안교. 기록에는 장임이 안교에서 유비와 싸우다 잡혔고, 연의에서는 제갈량이 수레를 타고 끌어냈다.
export const jinyanLure = fight('금안교를 건넌 수레', 'warlord', `
  ff..rr.......
  f...rr..cccc.
  ....rr..c..c.
  ........c..c.
  ...........c.
  ........c..c.
  ....rr..c..c.
  f...rr..cccc.
  fff.rr.......
  ffffrr.......`, {
  name: '유장', me: [['zhugeliang', 3, 4]],
  foe: [['zhangren', 7, 4, 5], ['zhuoying', 9, 4, 2, 'guard'], ['cavalry', 6, 3], ['cavalry', 6, 5], ['spear', 7, 2], ['spear', 7, 6], ['infantry', 8, 4], ['archer', 9, 3], ['archer', 9, 5]],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 4], [2, 4], [1, 3], [1, 5]], choose: 'zhangfei zhaoyun huangzhong weiyan yanyan fazheng liufeng wuyi',
  win: 'zhangren', bonus: 9,
  turns: [
    [1, [], N(64)('zhugeliang', '(네 바퀴 수레 위에서) 조조는 백만 무리로도 내 이름을 듣고 달아났다. 너는 누구이기에 항복하지 않느냐?'), N(64)('zhangren', '제갈량이 군사를 귀신처럼 부린다더니 이름뿐이었구나!')],
    [3, [come('zhuoying')], N(64)(null, '제갈량은 수레를 버리고 말에 올라 다리를 건너 물러났다. 장임이 쫓아 건너자 조운이 다리를 끊었다.')],
    [5, [weaken(0.86, 'zhangren')], N(64)(null, '갈대밭 왼쪽에서는 위연의 긴 창이, 오른쪽에서는 황충의 칼이 나왔다.')],
    [7, [], N(64)('zhangren', '충신이 어찌 두 임금을 섬기랴. 오늘 항복해도 뒤에는 항복하지 않을 것이니 어서 죽여라!')],
  ],
});

export const chengduGate = lead(chengduSiege, '유비가', [7, 9]);
