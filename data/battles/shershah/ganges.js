import { A, CAMP, D, G, GANGES, M, N, PLAIN, RIVER, X, come, fight, startle, weaken } from './kit.js';

// 1538~1540년. 바라나시에서 빌그람까지, 후마윤과 겨룬 두 해

// 1538년 가을. 벵골에 간 황제의 등 뒤
export const banaras = fight('황제의 등 뒤', 'babur', `
  .........dddd
  .ccccccccdddd
  .c......cdddd
  .c.f....cdddd
  .c......cdddd
  .cccc.cccdddd
  ..........ddd
  ..f........dd
  ...........dd
  .....f......d
  ............d`, {
  me: [['shershah', 5, 8], ['jalalJaluSS', 6, 8]],
  foe: [['fazliSS', 5, 2, 2, 'guard'], ['spear', 5, 5, 0, 'guard'], ['spear', 4, 4], ['spear', 6, 4], ['archer', 2, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 3, 2], ['cavalry', 3, 6], ['cavalry', 8, 6], ['musket', 7, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 8], [7, 8], [4, 9], [6, 9], [7, 9], [3, 8]], choose: GANGES,
  name: '무굴', win: 'fazliSS',
  turns: [
    [1, [], N(null, '후마윤은 벵골에서 쉬고 있었고 동생 힌달은 허락 없이 아그라로 떠났다. 셰르 칸은 갠지스강을 건너 바라나시를 에워쌌다. 지키는 사람은 미르 파즐리였다.'), X('jalalJaluSS', '황제는 동쪽에, 저희는 황제의 서쪽에 있습니다. 누가 누구를 에워싼 겁니까?'), G('길을 쥔 쪽이 에워싼 것이다. 이 도시가 그 길의 매듭이고.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('fazliSS', '폐하의 군대가 곧 온다! 강을 봐라, 곧 돛이 보일 것이다!')],
    [6, [weaken(0.85, 'fazliSS', 'spear-1'), startle('babur')], X('fazliSS', '…돛은 아직이냐?')],
  ],
});

// 1538~1539년 겨울. 버티는 바바 베그
export const jaunpur = fight('공부하던 도시', 'babur', `
  ...ccccccc...
  ...c.....c...
  .ccc.....ccc.
  .c.........c.
  .c....f....c.
  .ccccc.ccccc.
  .............
  .............
  rrrrrbbrrrrrr
  .............
  ..f........f.
  .............`, {
  me: [['shershah', 6, 10], ['nizamSS', 5, 10]],
  foe: [['babaBegSS', 6, 2, 3, 'guard'], ['spear', 6, 5, 0, 'guard'], ['spear', 5, 4], ['infantry', 7, 4], ['archer', 2, 4, 0, 'hold'], ['archer', 10, 4, 0, 'hold'], ['musket', 4, 1, 0, 'hold'], ['musket', 8, 1, 0, 'hold'], ['cavalry', 4, 7], ['cavalry', 8, 7], ['horsearcher', 6, 7]],
  size: [6, 8], spots: [[7, 10], [4, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: CAMP,
  name: '무굴', win: 'babaBegSS',
  turns: [
    [1, [], N(null, '셰르 칸은 바라나시에서 자운푸르로 갔다. 바바 베그 잘라이르가 성을 고치고 사람들을 다잡아 놓고 있었다. 그는 왕자들과 황제에게 잇따라 편지를 보냈다.'), X('nizamSS', '나리, 저 담 안에서 글을 배우셨다지요. 스승님 댁이 아직 남아 있을까요?'), G('있어야 한다. 불화살은 쓰지 마라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('babaBegSS', '편지는 벌써 떠났다. 답장이 올 때까지 이 성은 내 것이야!')],
    [6, [weaken(0.84, 'babaBegSS', 'spear-1')], X('babaBegSS', '아그라에서도 가우르에서도 답이 없다. 먹을 갈아라, 한 통 더 쓴다.')],
  ],
});

// 1539년 6월 26일 새벽. 사흘째 떠났다가 돌아온 군대
export const chausa = fight('사흘째 새벽', 'babur', `
  ddddddddddddd
  ddddddddddddd
  .....bb......
  ..f.......f..
  .............
  .............
  ..f.......f..
  .............
  ddddrrrrddddd
  .............
  .............
  .............`, {
  me: [['shershah', 6, 10], ['khawasSS', 5, 10]],
  foe: [['humayunB', 6, 3, 3, 'guard'], ['zamanSS', 4, 5, 1], ['babaBegSS', 8, 5, 1], ['infantry', 3, 7], ['infantry', 8, 7], ['spear', 5, 6], ['spear', 7, 6], ['cavalry', 2, 4], ['cavalry', 10, 4], ['cannon', 5, 4, 0, 'hold'], ['musket', 7, 4, 0, 'hold'], ['horsearcher', 9, 3]],
  size: [7, 9], spots: [[4, 10], [7, 10], [8, 10], [4, 11], [5, 11], [6, 11], [7, 11]], choose: RIVER,
  name: '무굴', names: { infantry: '잠에서 깬 보병', spear: '천막 줄의 창병', cavalry: '안장 없는 기병', cannon: '덮개 씌운 대포' }, win: 'humayunB zamanSS', theme: 'night',
  turns: [
    [1, [startle('babur')], A(null, '이틀 동안 셰르 칸은 산골의 마하르타를 치러 간다며 군대를 이끌고 나갔다가 돌아왔다. 무굴의 보초는 이제 그 먼지를 보고도 눈을 비비지 않았다. 사흘째, 군대는 밤에 나갔다가 돌아섰다.'), X('khawasSS', '이틀이나 헛걸음시킨 까닭이 이거였군요. 제 말은 진심으로 화났었습니다.'), G('말에게 사과해 둬라. 강가의 천막까지 조용히 간다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], A('humayunB', '나가라, 사람들을 붙들어 세워라! 나는 몸을 씻고 곧 따라가겠다.')],
    [5, [weaken(0.84, 'humayunB', 'zamanSS'), startle('babur')], N(null, '사람들이 다리로 몰렸다. 강 위의 다리는 끊어져 있었다.'), X('zamanSS', '폐하, 물로! 말은 헤엄칠 수 있습니다!')],
    [8, [weaken(0.86, 'cannon-1', 'musket-1')], X('khawasSS', '여인들의 천막입니다! 여기는 아무도 들어가지 마라, 주군의 명이다!')],
  ],
});

// 1540년 봄. 낙타 삼백 마리
export const convoy = fight('낙타 삼백 마리', 'babur', `
  ddddddddddddd
  ....nn.......
  .............
  .f..........f
  .............
  .....f..f....
  .............
  .............
  f....f......f
  .............
  .............`, {
  me: [['shershah', 2, 9], ['khawasSS', 1, 9]],
  foe: [['convoySS', 7, 4, 2], ['cavalry', 9, 3], ['cavalry', 5, 4], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 10, 5], ['archer', 7, 2], ['horsearcher', 10, 2], ['horsearcher', 4, 2], ['infantry', 6, 5]],
  size: [6, 8], spots: [[3, 9], [2, 10], [1, 10], [3, 10], [2, 8], [1, 8]], choose: PLAIN,
  name: '무굴', names: { spear: '낙타 곁의 창병', infantry: '소 떼를 모는 보병', cavalry: '호위 기병', horsearcher: '호위 궁기병', archer: '짐 위의 활잡이' }, win: 'convoySS',
  turns: [
    [1, [], A(null, '갠지스강 가에서 두 군대가 흙벽을 쌓고 마주 앉았다. 카와스 칸이 먼 길에서 돌아온 바로 그날, 셰르 샤는 전투 대형으로 나가 황제의 진영으로 가던 보급 행렬을 찾았다.'), X('khawasSS', '안장에서 내리지도 못했는데 또 갑니까? …낙타라고요? 그럼 갑니다.'), G('짐승은 다치게 하지 마라. 저것이 오늘 저녁밥이다.')],
    [3, [come('cavalry-1', 'horsearcher-1', 'infantry-1')], X('convoySS', '낙타를 안쪽으로! 저 짐이 못 가면 진영의 말이 사흘 뒤에 눕는다!')],
    [5, [weaken(0.86, 'convoySS', 'spear-1', 'spear-2')], X('khawasSS', '소들이 저희 쪽으로 옵니다! 앞에서 막지 말고 옆에서 걸어라!')],
  ],
});

// 1540년 5월 17일. 비가 먼저 온 싸움터
export const bilgram = fight('카나우지의 진흙', 'babur', `
  dddddddddddddd
  .....bb.......
  ..............
  .f..........f.
  ..............
  ...f......f...
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  ..............`, {
  me: [['shershah', 6, 9], ['qutbLodiSS', 7, 9], ['jalalSS', 10, 8], ['khawasSS', 3, 8]],
  foe: [['humayunB', 6, 2, 3, 'guard'], ['haidarSS', 5, 3, 2], ['hindalSS', 9, 4, 2], ['askariB', 3, 4, 2], ['cannon', 6, 4, 0, 'hold'], ['cannon', 7, 4, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['musket', 8, 5, 0, 'hold'], ['cavalry', 10, 4], ['cavalry', 2, 4], ['horsearcher', 11, 3], ['infantry', 7, 3], ['spear', 4, 2]],
  size: [8, 10], spots: [[5, 9], [8, 9], [4, 9], [9, 9], [6, 10], [7, 10]], choose: PLAIN,
  name: '무굴', win: 'humayunB haidarSS',
  turns: [
    [1, [], M(null, '비가 일찍 와서 무굴의 진영이 물에 잠겼다. 5월 17일, 마른 땅으로 옮기려고 군대가 줄을 섰다. 미르자 하이다르는 큰 대포와 수레를 끌어낼 틈이 없었다고 적었다.'), X('qutbLodiSS', '저쪽은 이사를 나왔고 우리는 싸우러 나왔습니다. 짐을 든 쪽이 불리하지요.'), A('shershah', '너희를 모으고 가르치며 이날을 기다렸다. 오늘이 시험하는 날이다.')],
    [3, [come('cavalry-1', 'horsearcher-1'), weaken(0.9, 'jalalSS')], A(null, '셰르 샤의 오른쪽, 아들 잘랄 칸의 부대가 무너졌다. 셰르 샤가 말머리를 돌리려 했다.'), A('qutbLodiSS', '주군, 자리를 떠나지 마십시오. 사람들이 가운데도 무너진 줄 압니다. 그대로 적의 한가운데로 가십시오.')],
    [5, [weaken(0.86, 'hindalSS', 'cavalry-1')], X('jalalSS', '아직 여기 있습니다! 넷이서… 아니, 이제 다시 사백입니다!')],
    [7, [weaken(0.82, 'humayunB', 'haidarSS'), startle('babur')], M(null, '수레를 밀던 사람과 하인들이 뒤에서 밀려왔다. 장군들은 제 부대가 어디 있는지 알 수 없었다. 대포는 한 발도 쏘지 못했다고 미르자 하이다르는 적었다.')],
  ],
});
