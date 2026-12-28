import { S, X, come, fight as open, startle, weaken } from '../liubei/kit.js';
import { fiction, record } from '../../stories/lines.js';

// 228년부터 234년까지의 북벌. 진창과 왕쌍, 건위, 상규와 노성, 목문, 북원, 무공수는 기록에 있고, 강유의 매복과 서강, 팔괘진, 상방곡은 『삼국지연의』의 이야기다.
const N = (chapter) => (by, text) => fiction(`삼국지연의 제${chapter}회`, by, text);
const L = S('제갈량전');
const HAN = S('제갈량전 주 한진춘추');
const fight = (title, map, data) => open(title, 'wei', map, { name: '위군', ours: '촉한', ...data });

// 천수. 연의에서 젊은 강유가 제갈량의 꾀를 알아보았다.
export const jiangweiTrap = fight('꾀를 알아본 젊은 장수', `
  mmmf.....fmmm
  mmf.......cc.
  mf.........c.
  f............
  ...f.........
  .........f...
  f............
  mf.........c.
  mmf.......cc.
  mmmf.....fmmm`, {
  theme: 'night', me: [['zhugeliang', 1, 4]],
  foe: [['jiangwei', 7, 4, 5], ['mazun', 11, 4, 2, 'guard'], ['cavalry', 6, 2], ['cavalry', 6, 7], ['spear', 8, 3], ['spear', 8, 6], ['archer', 9, 4], ['infantry', 7, 6], ['archer', 10, 2]],
  names: { cavalry: '천수 기병', spear: '천수 창병', archer: '천수 궁병', infantry: '천수 보병' },
  size: [5, 6], spots: [[2, 3], [2, 5], [2, 4], [1, 3], [1, 5]], choose: 'zhaoyun weiyan guanxing zhangbao madai wangping zhangyiBoqi feiyi',
  win: 'jiangwei', bonus: 9,
  turns: [
    [1, [], N(93)('jiangwei', '제갈량은 반드시 고을 뒤에 군사를 숨기고 우리가 나가기를 기다릴 것입니다. 정예 3천을 주시면 길목에 숨었다가 앞뒤로 치겠습니다.')],
    [3, [], N(93)(null, '제갈량이 산 위에서 보니 동쪽에 불빛이 긴 뱀처럼 이어졌다. “군사는 수에 달린 것이 아니라 부리는 사람에게 달렸다. 저 사람은 참으로 장수감이로구나.”')],
    [6, [weaken(0.88, 'jiangwei')], N(93)(null, '강유의 어머니가 기현에 있다는 말을 듣고 제갈량이 기현으로 군사를 보내자, 강유의 마음이 급해졌다.')],
  ],
});

// 서강의 철거병. 눈 덮인 들판에 구덩이를 팠다.
export const ironCarts = open('눈 덮인 구덩이', 'steppe', `
  mm.........mm
  m...........m
  .....mm......
  .............
  .............
  .............
  .............
  .....mm......
  m...........m
  mm.........mm`, {
  name: '서강', ours: '촉한', theme: 'snow', me: [['zhugeliang', 1, 4]],
  foe: [['yueji', 7, 4, 4], ['yadan', 10, 5, 3, 'guard'], ['spear', 6, 3, 1], ['spear', 6, 6, 1], ['infantry', 8, 3], ['infantry', 8, 6], ['archer', 9, 4], ['archer', 9, 6], ['cavalry', 10, 3]],
  names: { spear: '철거병', infantry: '철퇴를 든 강족', archer: '강족 쇠뇌병', cavalry: '강족 기병' },
  size: [5, 6], spots: [[2, 3], [2, 5], [2, 4], [1, 3], [1, 5]], choose: 'guanxing zhangbao madai jiangwei weiyan zhangyiBogong liaohua feiyi',
  win: 'yueji yadan', bonus: 11,
  turns: [
    [1, [], N(94)(null, '서강의 군사들은 쇠를 입힌 수레를 앞뒤로 이어 성처럼 둘렀다. 그래서 철거병이라 불렀다. 섣달의 하늘에서 큰 눈이 내렸다.')],
    [3, [], N(94)(null, '눈 속의 영채에서 거문고 소리가 났다. 월길이 들어가 보니 제갈량이 거문고를 안고 수레에 올라 뒷문으로 나가고 있었다.')],
    [5, [weaken(0.84, 'yueji', 'spear-1', 'spear-2'), startle('steppe')], N(94)(null, '산이 무너지고 땅이 꺼지는 소리가 나며 강족의 군사가 눈으로 덮은 구덩이에 빠졌다. 달리던 철거는 멈추지 못해 저희끼리 짓밟았다.')],
    [7, [], N(94)('zhugeliang', '(아단을 풀어 주며) 내 임금은 한나라의 황제이시다. 역적을 치라 하셨는데 너희는 어찌 도리어 역적을 돕느냐. 돌아가 너희 임금에게 잘 말해라.')],
  ],
});

// 가정을 잃은 뒤 서현의 천여 집을 데리고 물러났다. 길에서 쫓긴 싸움은 각색이다.
export const xixianRoad = fight('서현의 천여 집', `
  mmmmmm.mmmmmm
  mmff.....ffmm
  mf.........fm
  .............
  .............
  .............
  mf.........fm
  mmff.....ffmm
  mmmmmm.mmmmmm`, {
  me: [['zhugeliang', 8, 4]],
  foe: [['zhanghe', 12, 4, 4], ['guohuai', 11, 5, 3], ['cavalry', 11, 3], ['cavalry', 9, 1], ['cavalry', 9, 7], ['spear', 4, 3, 0, 'guard'], ['spear', 4, 5, 0, 'guard'], ['horsearcher', 12, 3]],
  names: { cavalry: '장합의 기병', spear: '길을 막은 창병' },
  size: [4, 5], spots: [[8, 3], [8, 5], [7, 4], [7, 3], [7, 5]], choose: 'wangping zhaoyun jiangwei yangyi zhangyiBoqi guanxing madai',
  win: { reach: [[0, 3], [0, 4], [0, 5]], to: '한중으로 가는 길' }, bonus: 9,
  turns: [
    [1, [], L(null, '마속이 가정에서 장합에게 크게 깨지자, 제갈량은 더 나아갈 발판을 잃었다. 한중으로 돌아가는 길에는 서현에서 옮겨 갈 천여 가구의 백성이 있었다.')],
    [3, [], S('왕평전')(null, '군사가 모두 별처럼 흩어졌는데, 왕평이 거느린 천 명만은 북을 울리며 버텼다. 장합은 숨긴 군사가 있을까 하여 다가가지 않았다.')],
    [5, [], X('zhugeliang', '수레를 먼저 보내시오. 아이가 걷는 만큼만 우리도 걷겠소.')],
  ],
});

// 진창의 학소. 천여 명이 스무 날 남짓을 버텼다.
export const chencangSiege = fight('진창의 스무 날', `
  mm.....cccccm
  m......c...cm
  ......cc...cc
  ......c.....c
  ............c
  ......c.....c
  ......cc...cc
  m......c...cm
  mm.....cccccm`, {
  me: [['zhugeliang', 1, 4]],
  foe: [['haozhao', 9, 4, 5, 'hold'], ['archer', 6, 2, 1, 'hold'], ['archer', 6, 6, 1, 'hold'], ['spear', 6, 3, 0, 'hold'], ['spear', 6, 5, 0, 'hold'], ['infantry', 8, 3, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['archer', 7, 1, 0, 'hold'], ['archer', 7, 7, 0, 'hold']],
  names: { archer: '불화살 궁병', spear: '진창 창병', infantry: '맷돌을 든 보병' },
  size: [6, 7], spots: [[2, 3], [2, 5], [2, 4], [1, 3], [1, 5], [3, 4]], choose: 'weiyan jiangwei wangping gaoxiang wuban zhangyiBoqi liaohua feiyi chenshi madai',
  win: { hold: 12 },
  turns: [
    [1, [], HAN('zhugeliang', '(그해 겨울 황제에게 올린 표에서) 선제께서는 한과 역적이 함께 설 수 없고, 왕업은 한쪽 구석에서 편안할 수 없다고 여기시어 신에게 역적을 치는 일을 맡기셨습니다.'), S('명제기 주 위략')(null, '제갈량이 고향 사람 근상을 보내 성 밖에서 학소를 달랬다.'), S('명제기 주 위략')('haozhao', '위나라의 법은 그대도 익힌 것이고, 내 사람됨은 그대도 아는 바요. 나는 나라의 은혜를 많이 입었으니 할 말이 없고 다만 반드시 죽을 뿐이오.')],
    [4, [], S('명제기 주 위략')(null, '구름사다리와 충차로 다가가자, 학소는 불화살로 사다리를 태우고 맷돌을 줄에 매어 충차를 부쉈다.')],
    [7, [], S('명제기 주 위략')(null, '제갈량이 해자를 메우고 성에 오르려 하자 학소는 안에 벽을 하나 더 쌓았다. 땅굴을 파자 안에서도 땅을 파서 끊었다.')],
    [10, [], S('명제기 주 위략')(null, '밤낮으로 치고 막기를 스무 날 남짓, 제갈량은 더 쓸 꾀가 없었다. 구원군이 온다는 소식에 군사를 물렸다.')],
  ],
});

// 진창에서 돌아가는 길. 쫓아온 왕쌍을 베었다.
export const wangshuangChase = fight('쫓아온 왕쌍', `
  mmmmff..ffmmm
  mmff......fmm
  mf.........fm
  f............
  .............
  .............
  f............
  mf.........fm
  mmff......fmm
  mmmmff..ffmmm`, {
  me: [['zhugeliang', 2, 4]],
  foe: [['wangshuang', 8, 4, 6], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 9, 2], ['cavalry', 9, 7], ['horsearcher', 10, 3], ['horsearcher', 10, 6], ['spear', 11, 4]],
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [3, 2], [3, 7]], choose: 'weiyan wangping jiangwei zhangyiBoqi wuban gaoxiang yangyi',
  win: 'wangshuang', bonus: 8,
  turns: [
    [1, [], L(null, '양식이 떨어져 돌아가는데 위나라 장수 왕쌍이 기병을 이끌고 뒤쫓았다. 제갈량이 싸워 깨뜨리고 왕쌍을 베었다.')],
    [3, [], N(97)(null, '왕쌍은 키가 아홉 자에 예순 근 큰 칼을 쓰고, 유성추 셋을 숨겨 던지면 백 번에 백 번을 맞혔다고 했다.')],
    [5, [weaken(0.88, 'wangshuang')], X('wangshuang', '깃발은 저기 있는데 사람이 없다. 뒤쪽의 저 연기는 우리 영채가 아니냐!')],
  ],
});

// 229년. 진식이 무도와 음평을 치자 제갈량이 건위로 나와 곽회를 물러나게 했다.
export const jianweiGuard = fight('건위에 나온 제갈량', `
  mmmf....fmmmm
  mmf......fmmm
  mf...mm...fmm
  f....mm....fm
  .............
  .............
  f....mm....fm
  mf...mm...fmm
  mmf......fmmm
  mmmf....fmmmm`, {
  me: [['zhugeliang', 1, 4]],
  foe: [['guohuai', 9, 4, 5], ['sunli', 8, 5, 3], ['horsearcher', 7, 4], ['horsearcher', 7, 5], ['cavalry', 9, 2], ['cavalry', 9, 7], ['spear', 10, 4], ['spear', 10, 5], ['infantry', 8, 1]],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 5], [2, 3], [2, 6]], choose: 'chenshi wangping jiangwei weiyan zhangyiBoqi wuyi liaohua feiyi',
  win: 'guohuai', bonus: 10,
  turns: [
    [1, [], L(null, '제갈량은 진식을 보내 무도와 음평을 치게 했다. 위나라 옹주자사 곽회가 진식을 치려 하자 제갈량이 몸소 건위에 이르렀다.')],
    [3, [], N(99)('sunli', '제갈량이 중달보다 훨씬 낫습니다. 성을 빼앗은 군사가 어찌 밖에 진을 치고 있겠습니까. 속임수입니다.')],
    [6, [weaken(0.9, 'guohuai', 'sunli')], L(null, '곽회는 물러나 돌아갔고, 두 군이 평정되었다. 조서를 내려 제갈량을 다시 승상으로 삼았다.')],
  ],
});

// 팔괘진. 『삼국지』에는 제갈량이 팔진도를 만들었다고만 적혀 있다. 여덟 문으로 들어온 세 장수는 연의의 이야기다.
export const eightGates = fight('여덟 개의 문', `
  ..m..mmm..m..
  .............
  m...m...m...m
  .............
  m...........m
  m...........m
  m...........m
  .............
  m...m...m...m
  .............
  ..m..mmm..m..`, {
  me: [['zhugeliang', 6, 5]],
  foe: [['dailing', 11, 5, 4], ['zhanghu', 10, 3, 4], ['yuechen', 10, 7, 4], ['cavalry', 11, 1], ['cavalry', 11, 9], ['cavalry', 9, 9], ['spear', 11, 4], ['spear', 11, 6], ['simayi', 12, 7, 2, 'guard']],
  names: { cavalry: '진에 뛰어든 기병' },
  size: [5, 6], spots: [[5, 4], [5, 6], [7, 4], [7, 6], [5, 5], [6, 4]], choose: 'jiangwei guanxing weiyan wangping zhangyiBogong liaohua madai feiyi',
  win: 'dailing zhanghu yuechen', bonus: 11,
  turns: [
    [1, [], L(null, '제갈량은 병법을 풀어 팔진도를 만들었는데 모두 그 요점을 얻었다고 한다.'), N(100)('simayi', '이것은 팔괘진이다. 휴, 생, 상, 두, 경, 사, 경, 개의 여덟 문이 있다. 동쪽의 생문으로 들어가 서남쪽 휴문으로 나오너라.')],
    [4, [startle('wei')], N(100)(null, '들어가 보니 진이 성처럼 이어져 뚫고 나갈 수가 없었다. 겹겹이 문이 있어 동서남북을 가릴 수 없었다.')],
    [7, [], N(100)('zhugeliang', '너희를 잡은 것이 무슨 자랑이겠느냐. 돌아가 사마의에게 병서를 더 읽고 다시 오라고 전해라.')],
  ],
});

// 231년 상규. 보리를 베러 가는 길에 곽회와 비요를 깨뜨렸다.
export const shangguiBarley = fight('상규의 보리', `
  ff....ff.....
  f...........f
  ....ffff.....
  ...ffffff....
  ...ffffff....
  ....ffff.....
  .............
  f...........f
  ff....ff.....`, {
  me: [['zhugeliang', 1, 4]],
  foe: [['guohuai', 9, 3, 4], ['feiyao', 9, 5, 3], ['cavalry', 8, 1], ['cavalry', 8, 7], ['horsearcher', 10, 2], ['horsearcher', 10, 6], ['spear', 10, 4], ['dailing', 11, 4, 2, 'guard']],
  size: [6, 7], spots: [[2, 3], [2, 5], [2, 4], [1, 3], [1, 5], [2, 6]], choose: 'weiyan jiangwei wuban gaoxiang wangping zhangyiBoqi madai yangyi feiyi',
  win: 'guohuai feiyao', bonus: 10,
  turns: [
    [1, [], HAN(null, '제갈량은 군사를 나누어 기산을 치게 두고 몸소 상규로 사마의를 맞으러 갔다. 곽회와 비요 들이 제갈량을 막아서자 깨뜨리고 그 보리를 크게 베었다.')],
    [3, [], N(101)(null, '연의에서는 똑같이 꾸민 네 바퀴 수레가 네 곳에서 나타났다. 위나라 군사는 사람인지 귀신인지 알지 못했다.')],
    [6, [startle('wei')], X('feiyao', '쫓으면 멀어지고 멈추면 돌아본다. 저 수레가 어찌 여기에도 있단 말이냐!')],
  ],
});

// 노성. 한진춘추는 촉의 큰 승리로, 진서는 사마의의 승리로 적었다.
export const luchengHills = fight('노성의 두 산', `
  mmmmff...ffmm
  mmmf.....fmmm
  mmf.......fmm
  f............
  .............
  .............
  .............
  f............
  mmf.......fmm
  mmmf.....fmmm
  mmmmff...ffmm`, {
  me: [['zhugeliang', 1, 5]],
  foe: [['simayi', 11, 5, 4, 'guard'], ['zhanghe', 8, 8, 4], ['feiyao', 9, 4, 3], ['guohuai', 9, 6, 3], ['cavalry', 8, 2], ['cavalry', 7, 5], ['spear', 8, 4], ['spear', 8, 6], ['archer', 10, 4], ['archer', 10, 6]],
  names: { spear: '쇠갑옷 창병', archer: '각노 궁병' },
  size: [7, 8], spots: [[2, 4], [2, 6], [2, 5], [1, 4], [1, 6], [2, 3], [2, 7]], choose: 'weiyan gaoxiang wuban wangping jiangwei zhangyiBoqi madai wuyi yangyi feiyi',
  win: 'zhanghe feiyao guohuai', bonus: 12,
  turns: [
    [1, [], HAN(null, '사마의는 산에 올라 영채를 파고 싸우려 하지 않았다. 가허와 위평이 말했다. “공이 촉을 범처럼 두려워하시니 천하가 비웃으면 어쩌시렵니까!”')],
    [4, [come('simayi')], HAN(null, '5월 신사일, 장합에게 남쪽의 왕평을 치게 하고 사마의는 가운데 길로 제갈량에게 향했다.')],
    [7, [weaken(0.9, 'zhanghe', 'feiyao', 'guohuai')], HAN(null, '위연과 고상, 오반이 나가 크게 깨뜨리고 갑옷 입은 머리 3천과 쇠갑옷 5천 벌, 각노 3천1백 벌을 얻었다. 사마의는 돌아가 영채를 지켰다.')],
  ],
});

// 목문. 물러나는 길에 장합이 화살에 맞았다.
export const mumenArrows = fight('목문의 화살', `
  mmmmm...mmmmm
  mmmmf...fmmmm
  mmmf.....fmmm
  mmm.......mmm
  mm.........mm
  mmm.......mmm
  mmmf.....fmmm
  mmmmf...fmmmm
  mmmmm...mmmmm`, {
  theme: 'night', me: [['zhugeliang', 6, 1]],
  foe: [['zhanghe', 6, 6, 6], ['cavalry', 5, 5], ['cavalry', 7, 5], ['cavalry', 4, 6], ['cavalry', 8, 6], ['horsearcher', 5, 7], ['horsearcher', 7, 7], ['spear', 6, 8]],
  names: { cavalry: '장합의 정예 기병' },
  size: [4, 5], spots: [[5, 1], [7, 1], [5, 2], [7, 2], [6, 0]], choose: 'weiyan guanxing lvkai yangyi mengyan wangping jiangwei',
  win: 'zhanghe', bonus: 8,
  turns: [
    [1, [], S('장합전 주 위략')('zhanghe', '병법에 성을 에울 때는 반드시 길을 열어 주고, 돌아가는 군사는 쫓지 말라 했습니다.'), S('장합전 주 위략')(null, '사마의가 듣지 않으니 장합은 어쩔 수 없이 나아갔다.')],
    [4, [weaken(0.86, 'zhanghe')], S('장합전 주 위략')(null, '촉의 군사가 높은 곳에 숨었다가 활과 쇠뇌를 어지럽게 쏘았다. 화살이 장합의 넓적다리에 맞았다.')],
    [7, [], N(101)('zhugeliang', '오늘 사냥에서 말 한 마리를 쏘려다가 잘못하여 노루 한 마리를 맞혔구나.')],
  ],
});

// 234년 북원. 곽회가 먼저 알아채고 보루를 쌓았다.
export const northPlain = fight('북원의 덜 쌓은 보루', `
  ff.......cc..
  f........c...
  ........c....
  rrr...rrrrrrr
  rrr...rrrrrrr
  .............
  .............
  .............
  f...........f
  ff.........ff`, {
  me: [['zhugeliang', 4, 6]],
  foe: [['guohuai', 9, 1, 5], ['infantry', 5, 2], ['infantry', 7, 2], ['spear', 4, 2], ['horsearcher', 8, 1], ['horsearcher', 6, 1], ['cavalry', 3, 1], ['sunli', 10, 2, 3]],
  names: { infantry: '참호를 파던 보병' },
  size: [5, 6], spots: [[3, 6], [5, 6], [4, 7], [3, 5], [5, 5]], choose: 'weiyan jiangwei wuyi mengyan liaohua zhangyiBogong gaoxiang yangyi',
  win: { hold: 9 },
  turns: [
    [1, [], S('곽회전')('guohuai', '제갈량이 위수를 건너 원에 올라 북쪽 산과 군사를 잇고 농으로 가는 길을 끊으면 백성이 흔들릴 것입니다. 나라에 이로운 일이 아닙니다.')],
    [3, [], S('곽회전')(null, '참호와 보루를 다 쌓기도 전에 촉의 군사가 크게 이르렀다. 곽회가 맞받아 쳤다.')],
    [6, [], X('zhugeliang', '저 사람이 하룻밤 먼저 왔군. 다리를 지키고 다친 이부터 건네시오.')],
    [9, [], S('곽회전')(null, '며칠 뒤 제갈량이 군사를 크게 일으켜 서쪽으로 갔다. 장수들은 서쪽 보루를 친다고 했으나 곽회만은 양수를 칠 것이라 보았다. 과연 그러했으나 대비가 있어 오르지 못했다.')],
  ],
});

// 무공수. 물이 불어 맹염의 영채가 끊겼다.
export const bambooBridge = fight('무공수의 대나무 다리', `
  ff...rrr.....
  f....rrr.....
  .....rrr.....
  .....rrr..c..
  ..........c..
  ..........c..
  .....rrr..c..
  .....rrr.....
  f....rrr.....
  ff...rrr.....`, {
  me: [['zhugeliang', 1, 4], ['mengyan', 11, 5]],
  foe: [['simayi', 9, 2, 5], ['cavalry', 8, 4], ['cavalry', 8, 5], ['cavalry', 9, 7], ['cavalry', 11, 2], ['cavalry', 11, 8], ['horsearcher', 9, 1], ['horsearcher', 9, 8], ['cavalry', 8, 3]],
  names: { cavalry: '강가의 위나라 기병', horsearcher: '강가의 궁기병' },
  size: [5, 6], spots: [[2, 4], [2, 5], [3, 3], [3, 6]], choose: 'weiyan lvkai jiangwei wuyi zhangyiBogong liaohua yangyi gaoxiang',
  win: { reach: [[10, 3], [10, 4], [10, 5], [10, 6]], to: '맹염의 영채' }, bonus: 9,
  turns: [
    [1, [], record('수경주 위수', 'zhugeliang', '(황제에게 올린 표에서) 신이 호보감 맹염을 보내 무공수 동쪽을 차지하게 했는데, 사마의가 물이 불어난 것을 틈타 맹염의 영채를 쳤습니다.')],
    [3, [], record('수경주 위수', 'zhugeliang', '신은 대나무 다리를 만들고 물 건너로 활을 쏘았습니다. 다리가 이루어지자 적은 달려 달아났습니다.')],
    [5, [weaken(0.88, 'simayi', 'cavalry-1', 'cavalry-2', 'cavalry-6')], X('mengyan', '노수를 건너던 분이 이깟 물을 못 건너시겠느냐. 버텨라!')],
  ],
});

// 상방곡. 불을 끈 것은 소나기였다.
export const stormValley = fight('상방곡의 불과 비', `
  mmmmmm..mmmmm
  mmmff....fmmm
  mmf.......fmm
  mf.........mm
  m...........m
  ............m
  ............m
  m...........m
  mf.........mm
  mmf.......fmm
  mmmff....fmmm
  mmmmmm..mmmmm`, {
  theme: 'night', me: [['zhugeliang', 1, 5]],
  foe: [['simayi', 9, 5, 5], ['simashi', 8, 3, 4], ['simazhao', 8, 8, 4], ['cavalry', 6, 4], ['cavalry', 6, 7], ['infantry', 7, 5], ['infantry', 7, 6], ['archer', 10, 4], ['archer', 10, 7]],
  names: { infantry: '골짜기에 갇힌 보병' },
  size: [6, 7], spots: [[2, 5], [2, 6], [1, 6], [2, 4], [2, 7], [0, 5]], choose: 'weiyan madai jiangwei liaohua zhangyiBogong wangping mengyan yangyi feiyi',
  win: 'simayi', bonus: 10,
  turns: [
    [1, [], N(103)(null, '위연이 짐짓 져서 골짜기로 달아나자 사마의가 두 아들과 함께 쫓아 들어왔다. 산 위의 초막마다 마른 장작이 쌓여 있었다.')],
    [3, [weaken(0.84, 'simayi', 'simashi', 'simazhao'), startle('wei')], N(103)('simayi', '(두 아들을 끌어안고) 우리 세 부자가 모두 여기서 죽는구나!')],
    [6, [], N(103)(null, '갑자기 미친 듯한 바람이 불고 검은 기운이 하늘을 덮더니, 벼락 소리와 함께 소나기가 쏟아졌다. 골짜기의 불이 모두 꺼졌다.')],
    [8, [], N(103)('zhugeliang', '일을 꾀하는 것은 사람이나 이루는 것은 하늘이로구나. 억지로 할 수 없는 일이다.')],
  ],
});
