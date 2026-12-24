import { A, G, S, X, Y, come, fight, startle, weaken } from './kit.js';

// 1400년부터 1403년까지. 시리아와 바그다드, 앙카라, 스미르나, 그리고 조지아의 바위성

// 1400년 8월. 시바스
export const sivasTowers = fight('시바스, 불타는 버팀목', 'osman', `
  ......cccccccc
  ......c......c
  ..f...c..cc..c
  ..........c..c
  .............c
  ..........c..c
  ..f...c..cc..c
  ......c......c
  rrrr..cccccccc
  ..rrrrrrrrrrrr`, {
  me: [['timur', 2, 4], ['karaOsman', 4, 5]],
  foe: [['mustafaSv', 11, 4, 7, 'guard'], ['spear', 6, 3, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['cavalry', 8, 4], ['cavalry', 11, 2], ['infantry', 11, 6]],
  size: [6, 8], spots: [[3, 4], [3, 3], [3, 5], [2, 3], [2, 5], [4, 4]], choose: 'shahMalikT abuBakrT nuruddinT sulaymanShahT allahdadT barakaS rustamT jahanshahB fazlullahT tollun',
  win: 'mustafaSv', bonus: 13,
  turns: [
    [1, [], Y(null, '1400년. 세 면은 물이 찬 해자였고, 서쪽만 팔 수 있었다. 성안의 사람들은 벽 위에서 악기를 울리며 노래했다.'), G('karaOsman')('이 고장은 제가 잘 압니다. 서쪽 벽으로 붙으십시오. 벽 밑을 파서 나무로 받쳐 두고, 그 나무에 불을 놓으면 됩니다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('mustafaSv', '술탄께서 천둥처럼 오실 것이다. 그때까지만 버텨라!')],
    [6, [weaken(0.86, 'archer-1', 'archer-2', 'spear-1', 'spear-2')], Y(null, '열여드레째, 버팀목에 불을 놓자 탑들이 차례로 무너졌다.')],
    [9, [weaken(0.84, 'mustafaSv'), startle('osman')], Y(null, '성안의 어른들이 문을 열고 나와 살려 달라고 빌었다.')],
  ],
});

// 1400년 11월 11일. 알레포
export const aleppoField = fight('알레포, 성 밖으로 나온 군대', 'ayyubid', `
  ..f.......cccc
  .........cc..c
  ....f....c...c
  .............c
  .............c
  .............c
  ....f....c...c
  .........cc..c
  ..f.......cccc
  .......f......`, {
  names: { cavalry: '시리아 기병', infantry: '알레포 시민군' },
  me: [['timur', 1, 4], ['abuBakrT', 4, 2]],
  foe: [['timurtashA', 9, 4, 8, 'guard'], ['sudunD', 8, 2, 6], ['cavalry', 6, 3, 0, 'advance'], ['cavalry', 6, 5, 0, 'advance'], ['horsearcher', 7, 1], ['horsearcher', 7, 7], ['infantry', 8, 4], ['infantry', 8, 6], ['archer', 9, 3], ['archer', 9, 5], ['cavalry', 7, 4]],
  size: [7, 9], spots: [[2, 4], [2, 3], [2, 5], [3, 4], [3, 3], [3, 5], [4, 6]], choose: 'shahrukhT miranshahT husaynG nuruddinT shahMalikT jahanshahB allahdadT rustamT barakaS sulaymanShahT fazlullahT karaOsman tollun',
  win: 'timurtashA sudunD', bonus: 14,
  turns: [
    [1, [], Y(null, '1400년 11월. 티무르는 하루에 반 시간 길만 나아가며 날마다 도랑을 팠다. 겁을 먹은 줄 안 시리아 군대는 성벽을 두고 들판으로 나왔다.'), G('abuBakrT')('할아버지가 기다리던 일입니다! 저는 왼쪽 날개를 무너뜨리겠습니다. 가운데에는 인도에서 데려온 코끼리가 있습니다.')],
    [3, [come('cavalry-3', 'infantry-1', 'infantry-2')], Y(null, '코끼리가 사람을 코로 감아 던지고 발로 밟았다. 탑 위에서는 불을 뿌렸다.')],
    [6, [weaken(0.86, 'sudunD', 'timurtashA'), startle('ayyubid')], Y(null, '달아난 군사들이 성문에 한꺼번에 몰려 해자가 사람과 말로 메워졌다. 그 위로 길이 났다.')],
    [9, [weaken(0.86, 'timurtashA', 'sudunD')], X('sudunD', '성문을 닫고 지키자고 한 사람들의 말을 들었어야 했다…')],
  ],
});

// 1401년 1월. 다마스쿠스
export const damascusRear = fight('다마스쿠스, 뒤를 친 군대', 'ayyubid', `
  .f.f......cccc
  .........fc..c
  ..f.......c..c
  .....f........
  ..............
  ..............
  .....f....c..c
  ..f......fc..c
  .f.f......cccc
  ..............`, {
  names: { infantry: '막대기를 든 시민', cavalry: '맘루크 기병' },
  me: [['timur', 2, 4], ['shahrukhT', 3, 2]],
  foe: [['syrianG', 9, 4, 8], ['husaynG', 8, 2, 6], ['cavalry', 6, 3, 0, 'advance'], ['cavalry', 6, 5, 0, 'advance'], ['infantry', 7, 4, 0, 'advance'], ['infantry', 7, 6, 0, 'advance'], ['horsearcher', 7, 1], ['horsearcher', 8, 7], ['cavalry', 8, 5], ['archer', 9, 3], ['archer', 9, 5]],
  size: [7, 9], spots: [[3, 4], [2, 3], [2, 5], [3, 5], [1, 4], [3, 6], [1, 5]], choose: 'miranshahT abuBakrT nuruddinT shahMalikT jahanshahB allahdadT barakaS rustamT sulaymanShahT fazlullahT karaOsman tollun',
  win: 'syrianG husaynG', bonus: 14,
  turns: [
    [1, [], Y(null, '1401년 1월. 풀을 찾아 진을 옮기자, 다마스쿠스 사람들은 달아나는 줄 알고 쏟아져 나왔다. 군사와 시민이 들판을 덮었다. 막대기와 돌을 든 사람도 있었다.'), G('shahrukhT')('짐을 쌓아 벽을 만들고 돌아섭시다. 저 속에 술탄 후세인도 있습니다. 술김에 저쪽으로 넘어간 조카입니다.')],
    [3, [come('cavalry-3', 'horsearcher-1', 'horsearcher-2')], Y(null, '티무르는 언덕에 올라 무릎을 꿇고 빌었다. 그리고 갑옷을 달라고 했다.')],
    [6, [weaken(0.86, 'husaynG', 'syrianG'), startle('ayyubid')], X('husaynG', '할아버지의 깃발이 저렇게 컸던가… 말머리를 돌리기엔 이미 늦었다.')],
    [9, [weaken(0.86, 'husaynG')], Y(null, '샤루흐의 부하가 술탄 후세인의 말고삐를 잡아 끌고 왔다. 그는 사슬에 묶이고 매를 맞은 뒤 풀려났다.')],
  ],
});

// 1401년 여름. 마흔 날의 바그다드
export const baghdadHeat = fight('바그다드, 막대 위의 투구', 'iran', `
  ....ccccccccc.
  ....c...r...c.
  ....c...r...c.
  .......rr...c.
  .......r......
  .......r......
  ......rr....c.
  ....c.r.....c.
  ....c.r.....c.
  ....ccccccccc.`, {
  theme: 'sand', name: '바그다드', names: { infantry: '바그다드 수비병', archer: '바그다드 궁병', spear: '바그다드 창병', cavalry: '바그다드 기병' },
  me: [['timur', 1, 5], ['nuruddinT', 3, 4]],
  foe: [['farrujB', 10, 4, 8, 'guard'], ['spear', 4, 3, 0, 'guard'], ['spear', 4, 6, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 4, 7, 0, 'guard'], ['infantry', 6, 4], ['infantry', 5, 5], ['infantry', 9, 3], ['cavalry', 9, 6], ['archer', 8, 5, 0, 'guard'], ['infantry', 11, 5]],
  size: [7, 9], spots: [[2, 5], [2, 4], [3, 5], [2, 3], [2, 6], [1, 4], [1, 6]], choose: 'shahMalikT miranshahT shahrukhT abuBakrT rustamT sulaymanShahT allahdadT jahanshahB barakaS fazlullahT karaOsman tollun',
  win: 'farrujB', bonus: 14,
  turns: [
    [1, [], Y(null, '1401년 여름. 새가 떨어져 죽을 만큼 더웠다. 갑옷 입은 군사들은 밀랍처럼 녹는 것 같았다고 한다. 마흔 날이 되도록 바그다드는 문을 열지 않았다.'), G('nuruddinT')('한낮이면 저들이 투구를 막대에 걸어 벽 위에 세워 두고 집으로 들어갑니다. 사람은 없고 투구만 있습니다. 지금 사다리를 걸지요.')],
    [3, [weaken(0.84, 'archer-1', 'archer-2'), startle('iran')], Y(null, '누레딘이 맨 먼저 벽에 올라 말총 깃대를 세웠다. 나팔이 울리자 온 군대가 벽을 넘었다.')],
    [6, [come('infantry-3', 'cavalry-1', 'infantry-4')], X('farrujB', '티무르가 직접 왔다고? 그럴 리 없다. 그렇게 말한 자를 가두어라!')],
    [9, [weaken(0.84, 'farrujB')], Y(null, '총독 파루즈는 딸과 함께 배를 타고 티그리스로 달아났다. 화살이 비처럼 쏟아졌고, 둘은 물에 빠져 죽었다.')],
  ],
});

// 1402년 7월. 앙카라의 들판
export const ankaraField = fight('앙카라, 목마른 군대', 'osman', `
  ..f.......mm..
  ...........m..
  ....f.........
  ..............
  .........f....
  ..............
  ....f.........
  ...........f..
  rr............
  .rrr......mm..`, {
  names: { cavalry: '유럽 땅의 갑옷 기병', horsearcher: '타타르 기마 궁수' },
  me: [['timur', 1, 4], ['muhammadSultanT', 3, 4]],
  foe: [['stefanL', 8, 2, 7, 'advance'], ['suleymanCh', 8, 6, 7], ['mehmedCh', 11, 7, 5, 'guard'], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 1, 0, 'advance'], ['horsearcher', 7, 5, 0, 'advance'], ['horsearcher', 7, 7, 0, 'advance'], ['infantry', 9, 3], ['infantry', 9, 5], ['archer', 10, 4], ['cavalry', 9, 1]],
  size: [7, 9], spots: [[2, 4], [2, 3], [2, 5], [3, 3], [3, 5], [1, 3], [1, 5]], choose: 'abuBakrT husaynG shahrukhT miranshahT nuruddinT karaOsman shahMalikT jahanshahB sulaymanShahT allahdadT rustamT barakaS fazlullahT tollun',
  win: 'stefanL suleymanCh', bonus: 14,
  turns: [
    [1, [], Y(null, '1402년 7월. 티무르는 바예지트가 기다리는 길을 피해 앙카라를 먼저 에워쌌다. 급히 돌아온 오스만군 앞의 하나뿐인 샘은 이미 못 쓰게 되어 있었다.'), G('muhammadSultanT')('저들은 목이 마르고 지쳤습니다. 왼쪽 날개가 너무 앞서 나가면 제가 용사들을 데리고 메우겠습니다.')],
    [3, [startle('osman'), weaken(0.82, 'horsearcher-1', 'horsearcher-2')], A(null, '타타르 사람들이 오스만 군대를 떠나 티무르에게 넘어갔다. 미리 맺어 둔 약속이었다. 그들은 온 군대의 셋 가운데 하나였다.')],
    [6, [come('mehmedCh', 'cavalry-3')], S(null, '두 번 맞붙었으나 어느 쪽도 이기지 못했다. 한낮이 지나 티무르가 길들인 코끼리 서른두 마리를 내보냈다.')],
    [9, [weaken(0.86, 'suleymanCh', 'stefanL')], A(null, '큰아들 술레이만은 아버지를 두고 남은 군대를 데리고 떠났다. 스테판의 갑옷 기병은 끝까지 줄을 지켰다.')],
  ],
});

// 1402년 7월. 바예지트의 언덕
export const thunderHill = fight('바예지트의 언덕', 'osman', `
  ..f...........
  .......mm.....
  ....f.m..m....
  ......m...m...
  .........f....
  ..........f...
  ......m...m...
  ....f.m..m....
  .......mm.....
  .f..........f.`, {
  names: { infantry: '예니체리', archer: '예니체리 활잡이', spear: '예니체리 창병' },
  me: [['timur', 2, 4], ['shahrukhT', 3, 5]],
  foe: [['bayezidY', 9, 5, 9, 'guard'], ['janissaryC', 7, 4, 6, 'guard'], ['infantry', 5, 3], ['infantry', 5, 6], ['infantry', 7, 3, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['cavalry', 11, 4]],
  size: [7, 9], spots: [[3, 4], [2, 5], [2, 3], [3, 3], [2, 6], [1, 4], [3, 6]], choose: 'muhammadSultanT miranshahT abuBakrT nuruddinT husaynG shahMalikT sulaymanShahT jahanshahB karaOsman allahdadT rustamT barakaS fazlullahT tollun',
  win: 'bayezidY', bonus: 14,
  turns: [
    [1, [], Y(null, '두 날개가 무너진 뒤에도 바예지트는 언덕을 떠나지 않았다. 온 군대가 사냥의 고리처럼 언덕을 에워쌌다.'), G('shahrukhT')('도끼를 든 예니체리 오천이 언덕에 있습니다. 한쪽으로만 오르지 말고 사방에서 조이십시오.')],
    [4, [come('infantry-1', 'infantry-2')], A(null, '그들은 머리빗으로 먼지를 쓸고 체로 바닷물을 퍼내는 사람 같았다. 그래도 해가 뜰 때부터 저녁까지 버텼다.')],
    [7, [weaken(0.86, 'janissaryC', 'infantry-3', 'infantry-4')], X('bayezidY', '나를 번개라 부르는 자들이 있다. 번개는 내려칠 뿐, 돌아서지 않는다!')],
    [10, [weaken(0.84, 'bayezidY'), startle('osman')], Y(null, '밤이 되자 바예지트가 언덕을 내려와 달렸다. 많은 사람이 목마름에 쓰러졌다. 추격대가 그를 붙잡아 해 질 무렵 데려왔다.')],
  ],
});

// 1402년 12월. 두 주 만에 무너진 바닷가의 성
export const smyrnaCastle = fight('스미르나, 바다를 막은 발판', 'hospital', `
  .f......cccsss
  ........c..css
  ..f.....c...cs
  ............cs
  ............cs
  ............cs
  ..f.....c...cs
  ........c..css
  .f......cccsss
  ........ssssss`, {
  build: 'west', names: { infantry: '기사단 병사', archer: '석궁병', spear: '기사단 창병' },
  me: [['timur', 2, 4], ['shahMalikT', 5, 5]],
  foe: [['smyrnaM', 11, 4, 9, 'guard'], ['spear', 8, 3, 0, 'guard'], ['spear', 8, 5, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 9, 4], ['infantry', 9, 3], ['infantry', 9, 5], ['cavalry', 10, 4], ['archer', 10, 2, 0, 'guard'], ['archer', 10, 6, 0, 'guard']],
  size: [7, 9], spots: [[3, 4], [3, 3], [3, 5], [4, 4], [2, 3], [2, 5], [4, 6]], choose: 'muhammadSultanT miranshahT abuBakrT nuruddinT pirMuhammadJ sulaymanShahT jahanshahB allahdadT karaOsman barakaS fazlullahT tollun rustamT',
  win: 'smyrnaM', bonus: 14,
  turns: [
    [1, [], Y(null, '1402년 12월. 바예지트가 일곱 해 동안 에워싸고도 얻지 못한 바닷가의 성이었다. 비가 둘째 홍수처럼 쏟아졌다.'), G('shahMalikT')('바다에 큰 발판을 세우고 널빤지를 깔았습니다. 이제 배가 성에 닿지 못합니다. 그 위로도 군사가 걸어갈 수 있습니다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], X('smyrnaM', '배가 온다! 로도스의 배가 올 때까지만 벽을 지켜라!')],
    [6, [weaken(0.86, 'archer-1', 'archer-2', 'spear-1', 'spear-2')], Y(null, '아침부터 저녁까지, 저녁부터 아침까지 쉬지 않고 두드렸다. 기름 바른 나뭇단에 불을 놓자 벽이 바다 쪽으로 무너졌다.')],
    [9, [weaken(0.84, 'smyrnaM'), startle('hospital')], Y(null, '두 주 만이었다. 늦게 온 배들은 연기가 오르는 성을 보고 돌아섰다.')],
  ],
});

// 1403년 8월. 염소가 알려 준 바위
export const kurtinRock = fight('쿠르틴, 바위 위의 염소', 'georgia', `
  ....mmmmmmmmmm
  ..f.mm.cccc.mm
  ....m..c..c..m
  .......c..c..m
  ..............
  .......c..c..m
  ....m..c..c..m
  ..f.mm.cccc.mm
  ....mmmmmmmmmm
  .........f....`, {
  build: 'west',
  me: [['timur', 1, 4], ['bikijekG', 4, 5]],
  foe: [['tralG', 9, 4, 9, 'guard'], ['spear', 7, 3, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 5], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 8, 4], ['spear', 11, 4], ['infantry', 11, 3], ['archer', 11, 5, 0, 'guard']],
  size: [7, 9], spots: [[2, 4], [2, 3], [2, 5], [3, 4], [3, 3], [3, 5], [1, 5]], choose: 'shahMalikT nuruddinT shahrukhT miranshahT sulaymanShahT allahdadT barakaS jahanshahB abuBakrT fazlullahT rustamT karaOsman tollun',
  win: 'tralG', bonus: 14,
  turns: [
    [1, [], Y(null, '1403년 8월. 물도 먹을 것도 구하기 힘든 산속의 바위성이었다. 산을 잘 타는 비키제크가 밤에 뒤쪽 바위에 올랐다. 거기서 염소 한 마리를 잡아, 다녀왔다는 표시로 두고 내려왔다.'), G('bikijekG')('염소가 다니는 길이면 사람도 다닐 수 있습니다. 비단실로 엮은 사다리를 걸어 두었습니다. 쉰 명만 주십시오.')],
    [3, [come('infantry-1', 'infantry-2')], Y(null, '새벽, 쉰 명이 바위 꼭대기에 섰다. 한 사람이 큰 소리로 외치고, 마흐무드가 나팔을 불었다. 잠든 성이 깨어났다.')],
    [6, [startle('georgia'), weaken(0.86, 'tralG', 'spear-1', 'spear-2')], Y(null, '길은 세 사람이 나란히 서기도 좁았다. 맨 앞 사람이 화살에 맞아 쓰러지면 다음 사람이 방패를 들고 나섰다.')],
    [9, [weaken(0.84, 'tralG')], X('tralG', '뒤쪽 바위는 우리도 올라간 적이 없었다. 염소만 다니는 길이었는데…')],
  ],
});
