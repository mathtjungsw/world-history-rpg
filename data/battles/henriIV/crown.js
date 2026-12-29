import { B, CROWN, G, H, PLUME, R, W, X, but, come, fight, startle, weaken } from './kit.js';

// 1589~1590년. 파리로 가는 두 임금, 왕관만 있고 왕국은 없는 임금

// 1589년 7월. 두 임금이 함께 친 다리 위의 도시.
export const pontoise = fight('퐁투아즈의 두 임금', 'ligue', `
  .............
  .ccccccccc...
  .c.......c.f.
  .c.......c...
  .cc.ccc.cc...
  .............
  sssss.rssssss
  sssss.rssssss
  .............
  ..f.......f..
  .............`, {
  us: '두 앙리의 군대', name: '퐁투아즈 수비대',
  me: [['henriIV', 6, 9], ['chatillonH4', 5, 9]],
  foe: [['pontoiseH4', 5, 2, 2, 'hold'], ['churchH4', 7, 5, 1], ['musket', 3, 3, 0, 'guard'], ['musket', 7, 3, 0, 'guard'], ['musket', 5, 3, 0, 'guard'], ['spear', 4, 5], ['spear', 6, 5], ['cannon', 2, 2, 0, 'hold'], ['infantry', 11, 4], ['cavalry', 10, 3]],
  size: [5, 7], spots: [[4, 9], [7, 9], [8, 8], [3, 8], [5, 10], [7, 10]], choose: 'galatiH4 rosnyH4 daumontH4 janotH4 lanoueH4 montgomH4 aubigneH4 mornayH4 roquelaureH4',
  win: 'churchH4 pontoiseH4',
  turns: [
    [1, [], R(null, '1589년 7월, 파리로 가는 길목의 도시들이 하나씩 무너졌다. 퐁투아즈도 그 가운데 하나였다. 앙리는 싸움이 가장 심한 곳마다 병사들 앞에 서 있었다.'), X('chatillonH4', '이틀 전까지 우리를 쏘던 사람들이 오늘은 옆에서 같이 쏩니다. 자꾸 돌아보게 됩니다.'), G('나도 그래. 그래도 앞을 봐. 총알은 앞에서 온다.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'cavalry-1')], R(null, '앙리가 잠시 쉬려고 장교 샤르보니에르의 어깨에 기대는 순간, 총알이 날아와 그 장교를 쓰러뜨렸다.'), X('henriIV', '…나 때문에 가만히 서 있었던 거야.')],
    [6, [startle('ligue'), weaken(0.82, 'pontoiseH4', 'churchH4')], X('pontoiseH4', '왕이 하나만 와도 문을 열까 말까인데, 둘이나 오다니 반칙이다!')],
  ],
});

// 1589년 9월 21일. 안개 속의 참호.
export const arques = fight('아르크의 안개', 'ligue', `
  ffff.....ssss
  fff.......sss
  ff........sss
  ff.........ss
  fff.......sss
  ffm.......sss
  ff....f....ss
  fff.......sss
  ff.........ss
  ffff.....ssss
  mm..ccc.c.sss
  mm........sss`, {
  us: '앙리 4세군', name: '마옌의 동맹군',
  me: [['henriIV', 6, 7], ['galatiH4', 7, 8]],
  foe: [['mayenneH4', 6, 0, 3], ['sagonneH4', 8, 2, 2], ['lansquenetH4', 3, 3, 2], ['cavalry', 9, 3], ['cavalry', 7, 1], ['cavalry', 5, 2], ['spear', 4, 4], ['spear', 6, 4], ['musket', 3, 2], ['musket', 8, 4], ['infantry', 5, 0]],
  size: [6, 9], spots: [[4, 8], [5, 8], [6, 8], [8, 8], [5, 7], [7, 7], [8, 7], [4, 7]], choose: 'bironH4 rosnyH4 janotH4 montgomH4 aubigneH4 daumontH4 mornayH4 chicotH4 roquelaureH4',
  win: 'sagonneH4 mayenneH4', names: { spear: '동맹군 스위스', infantry: '란츠크네히트' },
  turns: [
    [1, [], W(null, '1589년 9월 21일 새벽, 디에프 앞의 아르크. 가을 안개가 짙어 성의 대포가 아무것도 보지 못했다. 한쪽은 숲, 한쪽은 늪인 좁은 길에 앙리는 참호를 팠다. 시민들은 남녀 가리지 않고 흙을 날랐다.'), R('henriIV', '“당신은 다 보지 못했소, 블랭. 하느님과 내 권리는 세지 않았으니까.”'), G('갈라티 대령, 창 하나 남겨 두게. 나는 자네 부대 맨 앞에 서겠네.')],
    [3, [come('spear-1', 'spear-2', 'lansquenetH4', 'infantry-1'), weaken(0.94, 'galatiH4')], W(null, '독일 용병들이 “우리도 개신교요, 항복하오!” 하고 외쳤다. 이쪽 병사들이 창대를 내밀어 참호 위로 끌어 올려 주자, 그들은 갑자기 돌아서서 찔렀다.'), X('galatiH4', '손을 잡아 준 사람을 찌르다니! 창 하나 남겨 둔 거 지금 쓰십시오!')],
    [6, [startle('ligue'), weaken(0.8, 'mayenneH4', 'sagonneH4')], W(null, '해가 안개를 걷었다. 성의 대포 네 문이 불을 뿜었고, 샤티용이 위그노 총병을 이끌고 달려왔다.'), W('chatillonH4', '“폐하, 저희가 왔습니다. 함께 죽을 준비가 됐습니다!”')],
  ],
});

// 1589년 11월 1일. 안개 속의 바깥 마을.
export const faubourg = fight('파리의 바깥 마을', 'ligue', `
  ccccccc.ccccccc
  ...............
  ..cc.cc.cc.cc..
  ..c...c.c...c..
  ..ccccc.ccccc..
  ...............
  .f...........f.
  ccc.ccc.ccc.ccc
  ...............
  ..f....f....f..
  ...............`, {
  us: '앙리 4세군', name: '파리 민병대',
  me: [['henriIV', 7, 9], ['chatillonH4', 6, 9], ['rosnyH4', 8, 9]],
  foe: [['militiaH4', 7, 5, 2], ['nesleH4', 7, 1, 2, 'hold'], ['infantry', 3, 6], ['infantry', 5, 6], ['infantry', 9, 6], ['infantry', 11, 6], ['musket', 3, 8], ['musket', 11, 8], ['spear', 5, 5], ['spear', 9, 5], ['cannon', 7, 3, 0, 'hold']],
  size: [6, 9], spots: [[5, 9], [9, 9], [4, 9], [6, 10], [7, 10], [8, 10], [10, 9]], choose: but(CROWN, 'chatillonH4'),
  win: 'militiaH4 nesleH4', names: { infantry: '시민 민병', spear: '창을 든 시민' },
  turns: [
    [1, [], W(null, '1589년 11월 1일 새벽, 짙은 안개. 앙리의 군대가 센강 왼쪽의 바깥 마을 여러 곳을 한꺼번에 쳤다. 몇 달 전 파리 사람들은 “잡혀 오는 베아른 사람”을 구경하려고 창가 자리를 세냈었다.'), X('henriIV', '저 창가 자리, 아직 비었을까? 구경값은 내가 내지.'), G('도망치는 사람은 쫓지 마라. 교회 문은 건드리지 말고!')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'infantry-4', 'spear-1', 'spear-2')], W(null, '샤티용의 병사들이 “생바르텔레미를 기억해라!”라고 외쳤다. 열일곱 해 전 이 도시에서 그의 아버지 콜리니가 죽었다.'), X('chatillonH4', '…기억하라고 했지, 되풀이하라고 하지는 않았다. 칼을 거둬!')],
    [6, [startle('ligue'), weaken(0.82, 'militiaH4', 'nesleH4')], R(null, '로니와 열댓 명은 열려 있던 네슬 문으로 들어가 새 다리 앞까지 갔다가, 뒤에 아무도 없는 것을 보고 돌아섰다.'), X('rosnyH4', '제가 방금 파리를 점령했습니다. 한 이 분 정도요.')],
  ],
});

// 1590년 2월. 종탑의 밧줄.
export const meulan = fight('묄랑, 종탑에서 내려오는 법', 'ligue', `
  .............
  ..f.......f..
  .............
  .............
  sssss.r.sssss
  sssss...sssss
  sssss.r.sssss
  .............
  ...f.....f...
  .............
  .............`, {
  us: '앙리 4세군', name: '마옌의 동맹군',
  me: [['henriIV', 6, 9], ['rosnyH4', 7, 8]],
  foe: [['mayenneH4', 6, 1, 2], ['aumaleH4', 9, 2, 1], ['cannon', 4, 3, 0, 'hold'], ['cannon', 8, 3, 0, 'hold'], ['infantry', 5, 3], ['infantry', 7, 3], ['spear', 6, 4], ['musket', 3, 3], ['musket', 10, 3], ['cavalry', 2, 2]],
  size: [5, 8], spots: [[5, 9], [4, 9], [8, 9], [5, 8], [6, 10], [7, 10], [4, 10]], choose: but(CROWN, 'rosnyH4'),
  win: 'aumaleH4 mayenneH4',
  turns: [
    [1, [], R(null, '1590년 2월, 센강의 섬 요새 묄랑. 로니가 자꾸 와 달라고 편지를 보내자 앙리가 답했다. “자네가 하도 졸라서 가네. 일이 잘못되면 두고두고 자네 탓을 하겠네.”'), X('rosnyH4', '저, 폐하. 군대도 데려오셔야 했는데요.'), G('와 달라고만 했지 군대를 데려오라고는 안 썼잖아!')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1')], R(null, '앙리는 적을 보려고 종탑에 올랐다. 포탄이 계단을 부쉈고, 임금은 두 다리 사이에 막대를 끼운 밧줄을 타고 내려와야 했다.'), X('rosnyH4', '폐하께서 두레박처럼 내려오셨습니다. 물은 안 떠 오셨고요.')],
    [6, [startle('ligue'), weaken(0.82, 'mayenneH4', 'aumaleH4')], R(null, '강 건너의 동맹군이 다리의 절반까지 밀고 왔지만, 그것이 마지막 힘이었다.'), X('mayenneH4', '점심이 식겠군. 강이 있으니 오늘은 여기까지 하지.')],
  ],
});

// 1590년 3월 14일. 하얀 깃털을 따라오라.
export const ivry = fight('이브리의 하얀 깃털', 'ligue', `
  ..f.........f..
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  .f...........f.
  ...............`, {
  us: '앙리 4세군', name: '마옌의 동맹군',
  me: [['henriIV', 7, 8], ['baronH4', 9, 8], ['daumontH4', 4, 8], ['rosnyH4', 6, 8]],
  foe: [['mayenneH4', 7, 1, 3], ['egmontH4', 8, 3, 3], ['nemoursH4', 12, 2, 2], ['aumaleH4', 2, 2, 2], ['cavalry', 6, 3], ['cavalry', 9, 3], ['cavalry', 10, 3], ['cavalry', 5, 3], ['spear', 7, 2], ['musket', 4, 3], ['musket', 11, 3], ['cannon', 3, 1, 0, 'hold']],
  size: [8, 11], spots: [[3, 8], [5, 8], [8, 8], [10, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: but(PLUME, 'baronH4', 'daumontH4'),
  win: 'egmontH4 mayenneH4', names: { cavalry: '왈론 창기병', musket: '동맹군 총병', spear: '동맹군 스위스' },
  turns: [
    [1, [], W(null, '1590년 3월 14일, 이브리 들판. 이쪽은 기병 이천이백에 보병 팔천, 저쪽은 기병 사천에 보병 만 이천. 앙리는 적이 멈칫하는 사이 해와 먼지를 등지도록 줄을 옮겼다.'), W('henriIV', '“깃발을 놓치거든 내 하얀 깃털을 찾아라. 명예로 가는 길에 늘 그것이 있을 것이다.”'), G('로니, 아홉 발만 먼저 쏴 주게. 저쪽이 대포를 만지기 전에.')],
    [3, [come('egmontH4', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'nemoursH4')], W(null, '에흐몬트의 창기병이 경기병을 흩고 대포까지 밀고 들어왔다. 왼쪽 날개도 밀렸다. 지켜보던 사람은 프랑스가 무너지기 직전이었다고 적었다.'), X('rosnyH4', '말이 두 번 바뀌고 저는 네 군데가 뚫렸습니다! 포탄은 아직 남았습니다!')],
    [6, [startle('ligue'), weaken(0.8, 'mayenneH4', 'egmontH4', 'nemoursH4')], W(null, '독일 기병이 돌아갈 틈 없이 붙어 선 자기편 창기병과 부딪쳤다. 그 순간 앙리가 말 두 필 길이만큼 앞서서 뛰어들었다.'), X('baronH4', '깃털이 안 보입니다! …저기! 적군 한가운데요!')],
  ],
});

// 1590년 11월. 돌아가는 파르마의 뒤.
export const aisne = fight('엔강의 여울', 'tercio', `
  .............
  ..f.......f..
  .............
  .............
  ssss.rr.sssss
  sssssrrssssss
  ..f..........
  ..........f..
  .............
  .............
  .............`, {
  us: '앙리 4세군', name: '파르마의 에스파냐군',
  me: [['henriIV', 6, 9], ['baronH4', 6, 6]],
  foe: [['parmaH4', 6, 0, 3, 'hold'], ['bastaH4', 8, 2, 2], ['musket', 5, 3], ['musket', 7, 3], ['musket', 10, 3], ['spear', 6, 3], ['spear', 4, 3], ['cavalry', 3, 7], ['cavalry', 9, 7], ['infantry', 6, 2]],
  size: [5, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 8], [7, 8], [6, 10]], choose: but(PLUME, 'baronH4', 'daumontH4'),
  win: 'bastaH4', names: { spear: '에스파냐 노병', cavalry: '경기병' },
  turns: [
    [1, [], R(null, '1590년 11월. 파리에 빵을 넣어 준 파르마 공작이 북쪽으로 돌아가고 있었다. 앙리는 기병을 데리고 그 뒤를 물고 늘어졌다. 엔강 여울에서 젊은 비롱이 적의 대열 속으로 너무 깊이 들어갔다.'), X('baronH4', '돌아가는 길이… 어느 쪽이었지?'), G('저 바보! 가만히 있어, 간다!')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'musket-1')], R(null, '앙리는 곁에 있던 몇 사람만 데리고 뛰어들어 젊은 비롱을 끌어냈다.'), X('baronH4', '폐하, 이 은혜는 평생…'), X('henriIV', '평생 말고 지금. 고개 숙여!')],
    [6, [startle('tercio'), weaken(0.82, 'bastaH4')], X('parmaH4', '이 원정에서 저 사람은 한 번도 이기지 못했고, 나는 한 번도 편히 자지 못했다. 누가 이긴 건가.')],
  ],
});
