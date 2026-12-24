import { G, P, X, come, fight, startle, weaken } from './kit.js';

// 526년 무렵부터 532년까지. 페르시아 국경과 콘스탄티노폴리스

// 유스티니아누스의 호위병이던 두 젊은이가 처음 군대를 맡는다.
export const firstRaid = fight('페르사르메니아 습격', 'sasan', `
  mm.....f...mm
  m...f......mm
  .........f..m
  ..f..........
  ........ff...
  ....f........
  .........f...
  ..f.........m
  m......f...mm
  mm........mmm`, {
  me: [['belisarius', 1, 4], ['sittas', 2, 5]],
  foe: [['marcherP', 10, 4, 3, 'guard'], ['infantry', 6, 3], ['archer', 7, 5], ['cavalry', 7, 3], ['infantry', 6, 6], ['spear', 8, 4]],
  size: [3, 4], spots: [[2, 3], [1, 6]], choose: 'leonB theoctistus sunicas',
  win: 'marcherP', bonus: 10,
  turns: [
    [1, [], P(null, '526년 무렵. 유스티니아누스의 호위병이던 시타스와 벨리사리우스가 군대를 이끌고 페르시아 쪽 아르메니아로 들어갔다. 둘 다 이제 막 수염이 난 젊은이였다.'), G('sittas')('우리 둘이 군대를 맡은 것은 처음이오! 나는 왼쪽, 그대는 오른쪽. 앞에 나온 부대부터 하나씩 꺾읍시다.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('marcherP', '턱수염도 덜 자란 아이들이 국경을 넘었다고? 돌려보내 주어라!')],
    [7, [weaken(0.9, 'marcherP')], P(null, '첫 습격은 뜻대로 되었다. 그러나 두 번째 습격에서는 나르세스와 아라티우스라는 형제에게 졌다. 몇 해 뒤 그 형제는 로마 편으로 넘어온다.')],
  ],
});

// 528년. 국경에 짓던 요새를 끝내 지키지 못한다.
export const mindouos = fight('짓다 만 요새', 'sasan', `
  mm........f..m
  m...cc.......m
  ...cc.....f...
  ...c..........
  .......f......
  ...c..........
  ...cc.....f...
  m...cc........
  mm........f..m
  mmm..f......mm`, {
  names: { infantry: '페르시아 보병' },
  me: [['belisarius', 2, 4], ['buzes', 4, 3]],
  foe: [['wreckerP', 11, 4, 4, 'advance'], ['cavalry', 9, 2, 0, 'advance'], ['cavalry', 9, 6, 0, 'advance'], ['infantry', 8, 3, 0, 'advance'], ['infantry', 8, 5, 0, 'advance'], ['archer', 10, 3, 0, 'advance'], ['archer', 10, 5, 0, 'advance']],
  size: [4, 5], spots: [[3, 4], [4, 5], [2, 3]], choose: 'leonB theoctistus sunicas simmas',
  win: { hold: 8 },
  turns: [
    [1, [], P(null, '528년. 황제가 국경의 미두오스에 요새를 지으라고 했다. 벽이 빠르게 높아지자 페르시아군이 일을 막으러 왔다. 쿠체스와 부제스 형제가 돕기 위해 달려왔다.'), G('buzes')('형님의 부대가 저쪽 들판에 있습니다. 적을 다 물리칠 수는 없으니, 벽 가까이에서 버티십시오.')],
    [4, [], P(null, '들판에서 큰 싸움이 벌어졌다. 많은 로마 군사가 쓰러지고 쿠체스는 사로잡혔다.')],
    [6, [weaken(0.92, 'wreckerP')], X('wreckerP', '벽돌 한 장도 남기지 마라. 이 땅에 로마의 벽은 서지 않는다.')],
  ],
});

// 530년 7월, 다라의 첫날. 목욕탕 사람이 두 번 말을 달린다.
export const daraFirstDay = fight('다라, 첫날의 두 사람', 'sasan', `
  cc.........mm
  .c..f.......m
  .c...........
  .......f.....
  .............
  .............
  .......f.....
  .c...........
  .c..f.......m
  cc.........mm`, {
  me: [['belisarius', 1, 4], ['andreasB', 4, 4], ['buzes', 3, 2]],
  foe: [['youthP', 6, 4, 4, 'advance'], ['grayRider', 10, 5, 6, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 7], ['infantry', 10, 3], ['infantry', 10, 6], ['archer', 11, 4], ['spear', 9, 4]],
  size: [5, 7], spots: [[2, 4], [2, 5], [3, 6], [2, 3]], choose: 'leonB pharas sunicas theoctistus procopiusC aigan',
  win: 'youthP grayRider', bonus: 10,
  turns: [
    [1, [], P(null, '530년 7월, 다라. 로마군 이만 오천 앞에 페르시아군 사만이 섰다. 한 젊은 페르시아인이 말을 달려 나와 맞설 사람이 있느냐고 외쳤다. 아무도 나서지 못했다.'), G('andreasB')('저는 군인이 아니라 목욕탕 일꾼입니다. 하지만 씨름은 가르쳐 보았지요. 다녀와도 되겠습니까?')],
    [3, [weaken(0.9, 'youthP')], P(null, '안드레아스의 창이 젊은이의 오른쪽 가슴에 꽂혔다. 성벽과 진영에서 큰 함성이 올랐다.')],
    [5, [come('grayRider', 'cavalry-1', 'cavalry-2')], X('grayRider', '젊은 것이 재주를 자랑하다 갔구나. 이 흰머리는 그렇게 쉽지 않다.')],
    [8, [weaken(0.88, 'grayRider')], P(null, '두 말이 머리를 부딪쳐 둘 다 땅에 떨어졌다. 덩치 큰 페르시아인이 일어나려 할 때, 씨름꾼이 먼저 일어나 있었다.')],
  ],
});

// 본싸움의 왼쪽. 파라스가 언덕 뒤에 숨는다.
export const daraHill = fight('다라, 언덕 뒤의 삼백 명', 'sasan', `
  cc...mm.......
  .c..mmm....f..
  .c..mm........
  .......f......
  .c............
  .c........f...
  ..............
  .c.....f......
  .c..........f.
  cc............`, {
  names: { cavalry: '페르시아 기병', spear: '카디세니 부대' },
  me: [['belisarius', 2, 5], ['buzes', 4, 4], ['pharas', 7, 1]],
  foe: [['pityaxes', 9, 4, 6, 'advance'], ['cavalry', 8, 3, 0, 'advance'], ['cavalry', 8, 6, 0, 'advance'], ['spear', 7, 5, 0, 'advance'], ['spear', 7, 4, 0, 'advance'], ['archer', 10, 3], ['archer', 10, 6], ['infantry', 11, 4], ['infantry', 11, 5]],
  size: [6, 8], spots: [[3, 4], [3, 5], [3, 6], [4, 6], [2, 4]], choose: 'sunicas aigan leonB johnNic hermogenesD theoctistus procopiusC andreasB',
  win: 'pityaxes', bonus: 11,
  turns: [
    [1, [], P(null, '본싸움은 한낮까지 미뤄졌다. 저녁에야 밥을 먹는 페르시아 사람들이 로마군은 배가 고플 것이라고 셈한 것이다. 화살이 구름처럼 오갔고, 바람은 로마 쪽에서 불었다.'), G('pharas')('저는 헤룰리 삼백 명과 언덕 뒤에 숨어 있겠습니다. 저들이 지나가면 뒤에서 치지요.')],
    [3, [come('infantry-1', 'infantry-2')], P(null, '화살이 떨어지자 창이 부딪쳤다. 페르시아의 오른쪽 부대가 로마의 왼쪽을 밀어붙였다.')],
    [5, [startle('sasan')], P(null, '언덕을 돌아 나온 헤룰리가 뒤를 쳤고, 수니카스와 아이간의 훈족 기병이 옆에서 달려들었다. 페르시아의 오른쪽에서 삼천 명이 쓰러졌다.')],
    [8, [weaken(0.86, 'pityaxes', 'cavalry-1', 'cavalry-2')], X('pityaxes', '뒤에서 화살이 온다! 어디서 나온 자들이냐!')],
  ],
});

// 본싸움의 오른쪽. 불사대와 애꾸눈 장군
export const daraImmortals = fight('다라, 불사대의 돌격', 'sasan', `
  cc............
  .c.....f......
  .c........f...
  .......f......
  .c............
  .c............
  .......f......
  .c..mm.....f..
  .c..mm........
  cc............`, {
  names: { cavalry: '불사대' },
  me: [['belisarius', 2, 4], ['sunicas', 4, 3], ['simmas', 4, 6]],
  foe: [['baresmanas', 8, 4, 7, 'advance'], ['perozesM', 11, 5, 6, 'guard'], ['cavalry', 7, 3, 1, 'advance'], ['cavalry', 7, 5, 1, 'advance'], ['cavalry', 8, 6, 1, 'advance'], ['cavalry', 8, 2, 1, 'advance'], ['spear', 9, 4], ['infantry', 10, 3], ['infantry', 10, 6], ['archer', 9, 7]],
  size: [6, 8], spots: [[3, 3], [3, 5], [3, 4], [2, 6], [2, 3]], choose: 'aigan ascan johnNic leonB buzes pharas hermogenesD theoctistus procopiusC',
  win: 'baresmanas', bonus: 11,
  turns: [
    [1, [], P(null, '페르시아의 총대장 미라네스가 불사대를 몰래 왼쪽으로 옮겼다. 벨리사리우스와 헤르모게네스도 그것을 보고 수니카스와 아이간을 오른쪽으로 불렀다.'), G('sunicas')('저 애꾸눈이 이번 돌격의 대장입니다. 깃발을 든 자와 저 사람만 쓰러뜨리면 나머지는 무너집니다.')],
    [3, [], P(null, '불사대가 로마의 오른쪽을 밀고 깊이 들어왔다. 그러자 양옆에 있던 훈족 기병이 그 가운데를 잘랐다.')],
    [5, [startle('sasan'), weaken(0.88, 'baresmanas')], P(null, '수니카스의 창이 바레스마나스의 깃발을 든 사람을 쓰러뜨렸다. 이어 바레스마나스에게 말을 달렸다.')],
    [8, [come('perozesM', 'infantry-1', 'infantry-2'), weaken(0.86, 'baresmanas', 'cavalry-1', 'cavalry-2')], X('perozesM', '대열을 메워라! 오늘 저녁에는 다라에서 목욕을 하기로 했다!')],
  ],
});

// 531년 4월 19일, 유프라테스 강가. 말에서 내려 밤까지 버틴다.
export const callinicum = fight('칼리니쿰, 강을 등지고', 'sasan', `
  rr...........m
  rrr.....f....m
  .rr..........m
  .rrr......f...
  ..rr..........
  ..rr..........
  .rrr.....f....
  .rr...........
  rrr.....f....m
  rr..........mm`, {
  me: [['belisarius', 4, 4], ['peterS', 5, 5]],
  foe: [['azarethes', 10, 4, 6, 'advance'], ['alamundarus', 9, 2, 5, 'advance'], ['cavalry', 8, 4, 0, 'advance'], ['cavalry', 8, 5, 0, 'advance'], ['cavalry', 9, 6, 0, 'advance'], ['horsearcher', 8, 2, 0, 'advance'], ['horsearcher', 9, 1, 0, 'advance'], ['archer', 10, 3, 0, 'advance'], ['archer', 10, 6, 0, 'advance'], ['cavalry', 11, 5, 0, 'advance']],
  size: [6, 7], spots: [[5, 4], [4, 5], [5, 3], [4, 6], [5, 6]], choose: 'leonB ascan sunicas simmas theoctistus hermogenesD procopiusC',
  win: { hold: 10 },
  turns: [
    [1, [], P(null, '531년 4월 19일, 부활절 하루 앞. 물러나는 적을 그냥 보내자고 했으나, 군사들이 겁쟁이라고 욕했다. 온종일 굶은 군대가 강가에서 줄을 섰다.'), G('peterS')('오른쪽의 사라센 동맹군이 벌써 달아났습니다! 말에서 내려 방패를 붙입시다. 밤까지만 버티면 됩니다.')],
    [3, [], P(null, '훈족 장수 아스칸이 여러 페르시아 사람을 쓰러뜨리고 끝내 쓰러졌다. 갓 농사일을 놓고 온 군사들은 칼 한 번 휘두르지 못했다.')],
    [6, [], P(null, '벨리사리우스가 말에서 내렸다. 모두 따라 내렸다. 얼마 남지 않은 사람들이 강을 등지고 방패를 빈틈없이 맞붙였다.'), X('azarethes', '저 작은 무리가 왜 무너지지 않느냐? 다시, 다시 달려라!')],
    [8, [weaken(0.88, 'azarethes', 'cavalry-1', 'cavalry-2', 'cavalry-3'), startle('sasan')], P(null, '군사들이 방패를 두드리자 페르시아의 말들이 놀라 뒷발로 섰다. 화살이 비처럼 쏟아졌으나 방패벽은 밤까지 서 있었다.')],
  ],
});

// 532년 1월. 불타는 수도에서 경마장의 문으로
export const nikaGate = fight('니카, 경마장의 문', 'mutiny', `
  cccccccccccccc
  c....c.......c
  c....c..f....c
  .....c.......c
  .............c
  ..........f..c
  .....c.......c
  c....c..f....c
  c....c.......c
  cccccccccccccc`, {
  names: { infantry: '무장한 폭도', spear: '히파티우스의 경비병', archer: '지붕 위의 폭도', cavalry: '돌아선 근위 기병' },
  me: [['belisarius', 0, 4], ['mundusH', 1, 3]],
  foe: [['greenLeader', 11, 4, 5, 'guard'], ['turnedGuard', 6, 5, 5, 'guard'], ['spear', 5, 4, 0, 'guard'], ['spear', 6, 4], ['infantry', 7, 3], ['infantry', 7, 6], ['infantry', 9, 4], ['infantry', 10, 5], ['archer', 8, 1], ['archer', 8, 8]],
  size: [5, 7], spots: [[1, 4], [0, 3], [0, 5], [1, 5], [2, 4]], choose: 'leonB narsesE johnArm uliaris theoctistus procopiusC',
  win: { reach: [[12, 3], [12, 4], [12, 5], [12, 6]], to: '황제석 아래' }, bonus: 11,
  turns: [
    [1, [], P(null, '532년 1월. 청색당과 녹색당이 “니카”, 이겨라를 외치며 도시를 태웠다. 닷새 만에 새 황제로 떠받들린 히파티우스가 경마장의 황제석에 앉았다.'), G('mundusH')('저는 “죽은 자의 문”이라 불리는 쪽으로 가겠습니다. 장군은 푸른 주랑을 지나 황제석 아래까지 가십시오.')],
    [3, [come('spear-2', 'infantry-1', 'infantry-2')], X('turnedGuard', '누가 이길지 모르니 문은 열어 줄 수 없소. 황제가 둘인데 어느 쪽 말을 들으란 말이오?')],
    [6, [startle('mutiny')], P(null, '갑옷 입은 군사들이 칼을 빼 들고 들어서자, 줄도 없이 모여 섰던 무리가 흩어지기 시작했다.')],
    [8, [weaken(0.86, 'turnedGuard', 'greenLeader')], P(null, '문두스도 다른 문으로 들어왔다. 나갈 곳이 없었다.')],
  ],
});
