import { D, F, G, GERMANY, H, M, S, X, come, fight, startle, weaken } from './kit.js';

// 1630~1631년. 독일 땅에 내린 첫해. 오데르강에서 엘베강까지

// 1630년 여름. 핀란드 기병 일흔 명과 좁은 길.
export const gollnow = fight('골노의 매복', 'ferdinand', `
  mmff....ffmm
  mf........fm
  ff..f..f..ff
  f..........f
  fm..f..f..mf
  mmf......fmm
  mf........fm
  f...f..f...f
  ff........ff
  mff......ffm
  mmff....ffmm`, {
  me: [['gustav', 5, 5], ['stalhanGA', 6, 5]],
  foe: [['napoliGA', 5, 1, 4], ['ponteGA', 7, 9, 2], ['cavalry', 4, 1], ['cavalry', 7, 1], ['cavalry', 2, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['musket', 4, 2], ['musket', 5, 9], ['cavalry', 4, 9]],
  size: [5, 7], spots: [[4, 5], [7, 5], [5, 4], [6, 4], [5, 6], [6, 6]], choose: GERMANY,
  win: { hold: 7 }, names: { cavalry: '나폴리 흉갑기병' },
  turns: [
    [1, [], S(null, '1630년 여름, 왕은 핀란드 기병 일흔 명만 데리고 적진을 살피러 갔다. 스웨덴 군대에 숨어 있던 델 폰테가 그 길을 적에게 알려 주었다. 좁은 길에서 나폴리 기병이 앞뒤를 막았다.'), G('많이도 왔군. …나 하나 보자고 이렇게 모이다니 미안해지는데. 서로 등을 맞대라!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], H(null, '왕의 말이 쓰러지고 왕은 땅에서 싸웠다. 한때는 붙잡히기까지 했지만, 적은 이 덩치 큰 군인이 누구인지 몰랐다.'), X('stalhanGA', '저 사람들, 폐하가 누군지 모릅니다! 폐하, 제발 이름은 말하지 마십시오. 폐하는 꼭 말하시잖습니까!')],
    [5, [weaken(0.84, 'napoliGA', 'ponteGA'), startle('ferdinand')], S(null, '뒤따라오던 스웨덴 기병이 총소리를 듣고 달려왔다. 왕은 이날 쓰러진 병사들을 두고 제 부주의를 탓했다.')],
  ],
});

// 1630년 성탄절. 세 번째에 넘은 벽.
export const greifenhagen = fight('그라이펜하겐의 성탄절', 'ferdinand', `
  .f....f....rr
  .cccc.cccc.rr
  .c.......c.rr
  .c.c...c...rr
  .c.......c.rr
  .ccc.c.ccc.rr
  ..........rrr
  ....f.....rr.
  .c..c..c...rr
  ..........rrr
  ..f....f..rr.`, {
  me: [['gustav', 5, 9], ['leslieGA', 9, 8]],
  foe: [['capuaGA', 5, 2, 5], ['musket', 4, 5, 0, 'guard'], ['musket', 6, 5, 0, 'guard'], ['spear', 5, 4], ['spear', 4, 4], ['infantry', 6, 4], ['cannon', 3, 4, 0, 'hold'], ['cannon', 7, 4, 0, 'hold'], ['cavalry', 7, 2]],
  size: [6, 8], spots: [[3, 9], [4, 9], [6, 9], [7, 9], [4, 10], [5, 10], [6, 10]], choose: GERMANY,
  theme: 'snow', win: 'capuaGA',
  turns: [
    [1, [], H(null, '1630년 성탄절. 왕과 군사들은 아침에 예배를 드리고 오데르강 가의 그라이펜하겐으로 나아갔다. 포격으로 벽에 구멍이 났다.'), G('성탄절에 미안하지만, 저 안의 사람들도 추위에 떠는 건 마찬가지다. 빨리 끝내고 다 같이 불을 쬐자.')],
    [3, [], H(null, '왕이 앞장선 돌격은 두 번 밀려났다. 레슬리는 배를 타고 강에서 뒤를 막았다.'), X('leslieGA', '강은 제가 잠갔습니다! 열쇠는 주머니에 있습니다!')],
    [6, [weaken(0.84, 'capuaGA'), startle('ferdinand')], H(null, '세 번째에 벽을 넘었다. 나폴리 사람 디 카푸아는 다리를 다치고도 끝까지 싸우다 붙잡혔다. 이튿날 샤움부르크는 강 건너 가르츠를 불태우고 대포를 강에 던진 뒤 떠났다.')],
  ],
});

// 1631년 4월 3일. 나란히 창을 든 두 스코틀랜드 사람.
export const frankfurt = fight('프랑크푸르트 안 데어 오데르', 'ferdinand', `
  rrrr..rrrrrrr
  .ccc..cccccc.
  .c..........c
  .c..c...c...c
  .c..........c
  .ccc.cc.cccc.
  ..rrr..rrrr..
  .............
  .c..c...c..c.
  ....f...f....
  .............`, {
  me: [['gustav', 6, 9], ['monroGA', 5, 8], ['hepburnGA', 7, 8]],
  foe: [['schaumGA', 7, 2, 5], ['butlerGA', 4, 4, 4], ['musket', 4, 5, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['spear', 6, 4], ['spear', 8, 4], ['cavalry', 9, 3], ['cavalry', 5, 2], ['cannon', 3, 3, 0, 'hold'], ['cannon', 10, 4, 0, 'hold']],
  size: [7, 9], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [3, 9], [9, 9]], choose: GERMANY,
  win: 'schaumGA', names: { musket: '황제군 총병' },
  turns: [
    [1, [], M(null, '1631년 4월 3일, 종려 주일. 왕이 문 앞을 살피다 헵번을 불렀다. 헵번은 갑옷을 입은 다리의 무릎 위에 총을 맞고 말했다. “먼로 형제, 나 맞았네.”'), G('저 문이다. 사다리는 기다리지 마라. 저쪽이 놀라서 뛰어 들어갈 때 바짝 따라붙어라!')],
    [3, [], M(null, '럼즈덴과 먼로는 나란히 창을 들고 문으로 뛰어들었다. 안쪽 문을 지키던 이들은 쏟아지는 사람들 때문에 쇠문을 내리지 못했다.'), X('monroGA', '문이 안 닫히는 건 우리 발이 끼어서라네! 미안하네, 발이 커서!')],
    [6, [weaken(0.85, 'schaumGA', 'butlerGA'), startle('ferdinand')], M(null, '버틀러의 아일랜드 병사들은 마지막까지 자리를 지켰다. 먼로는 모두가 그렇게 싸웠다면 들어가지 못했을 것이라고 적었다.'), F(null, '노이브란덴부르크의 보복이라며 병사들은 세 시간 동안 도시를 약탈했다. 왕은 칼을 뽑아 들고서야 말릴 수 있었다.')],
  ],
});

// 1631년 7월. 세 갈래로 나눈 밤.
export const burgstall = fight('부르크슈탈의 밤', 'liga', `
  .cc.........cc
  .c.f.......f.c
  ......cc......
  ...f..c...f...
  ..............
  f...f....f...f
  ..............
  ...ff....ff...
  ..............
  f............f
  .f...f..f...f.`, {
  me: [['gustav', 7, 9], ['rheinGA', 3, 8], ['baudissinGA', 11, 8]],
  foe: [['rheindorfGA', 7, 3, 5], ['cavalry', 2, 1, 1], ['cavalry', 3, 2], ['cavalry', 12, 1, 1], ['cavalry', 11, 2], ['cavalry', 6, 4], ['cavalry', 8, 4], ['spear', 7, 1], ['musket', 5, 2], ['cavalry', 9, 2]],
  size: [6, 8], spots: [[6, 9], [8, 9], [6, 10], [7, 10], [5, 8], [9, 8]], choose: GERMANY,
  theme: 'night', win: 'rheindorfGA', names: { cavalry: '틸리의 기병' },
  turns: [
    [1, [], D(null, '1631년 7월, 틸리의 기병 세 연대가 엘베강 가의 마을들에 흩어져 잤다. 왕은 밤에 군사를 셋으로 나누어, 라인그라프는 부르크슈탈로, 바우디신은 앙게른으로 보내고 자기는 라인도르프로 갔다.'), G('셋이 한꺼번에 깨워 주는 거다. 늦잠 자는 사람한테 할 수 있는 가장 친절한 일이지. 쉿.')],
    [4, [come('cavalry-5', 'cavalry-6', 'spear-1')], D(null, '라인도르프의 적은 이미 깨어 있었다. 왕의 곁에는 삼백 명뿐이었고, 왕은 적 한가운데에서 에워싸였다. 하랄드 스타케 대위가 뛰어들어 왕을 빼냈다.')],
    [6, [weaken(0.85, 'rheindorfGA'), startle('liga')], X('rheinGA', '폐하께서 저더러 함부로 달려들지 말라고 하셨지요. 그런데 오늘 제일 깊이 들어간 분이 누구시더라?')],
  ],
});

// 1631년 7월 말. 두 강이 만나는 모퉁이의 진영.
export const werben = fight('베르벤의 진영', 'liga', `
  ..f...f....f..
  ..............
  .f..........f.
  ..............
  ....f....f....
  ..............
  .ccc.cc.cc.cc.
  rc...........c
  rr...c..c....r
  rrr..........r
  rrrrrr..rrrrrr`, {
  me: [['gustav', 7, 8], ['baudissinGA', 11, 7]],
  foe: [['tillyGA', 7, 0, 5], ['pappenGA', 4, 1, 4], ['cavalry', 2, 1], ['cavalry', 10, 1], ['cavalry', 11, 3], ['musket', 5, 3], ['musket', 9, 3], ['spear', 6, 2], ['spear', 8, 2], ['cannon', 7, 1, 0, 'guard'], ['infantry', 7, 3]],
  size: [7, 9], spots: [[4, 7], [5, 7], [6, 7], [8, 7], [9, 7], [6, 8], [8, 9]], choose: GERMANY,
  win: 'tillyGA', names: { cavalry: '파펜하임의 흉갑기병', spear: '틸리의 창병', musket: '틸리의 총병' },
  turns: [
    [1, [], D(null, '1631년 7월 말, 왕은 엘베강과 하벨강이 만나는 모퉁이의 둑을 그대로 성벽으로 삼아 진영을 쳤다. 틸리가 이만 남짓을 이끌고 왔다. 왕의 군대는 만 육천이었고 앓는 사람이 많았다.'), H(null, '왕은 대포에 못을 박아 두었다는 거짓 소문을 틸리의 귀에 들어가게 했다.'), G('조용히 해라. 우리 대포는 고장 났다고 소문이 났다. 고장 난 척해라. …그렇게까지 슬픈 얼굴은 안 해도 된다.')],
    [3, [come('infantry-1', 'spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], D(null, '틸리의 군사가 안심하고 다가오자, 못이 박혔다던 대포가 한꺼번에 입을 열었다.')],
    [6, [weaken(0.84, 'tillyGA', 'pappenGA'), startle('liga')], D(null, '바우디신의 기병이 옆문으로 나가 그 옆구리를 쳤다. 틸리는 먹을 것이 떨어져 물러났다.'), X('tillyGA', '이 나이에 고장 난 대포한테 속다니. …다음에는 들판에서 보자, 눈의 왕.')],
  ],
});
