import { G, H, PEACE, R, STATE, W, X, but, come, fight, startle, weaken } from './kit.js';

// 1594~1600년. 파리에 들어간 뒤에도 끝나지 않은 싸움

// 1594년 5월 말~8월 2일. 사냥개가 찾아낸 군대.
export const laon = fight('랑, 숲에서 찾은 것', 'ligue', `
  ...mmmmmmm...
  .mccccccccm..
  .mc......cm..
  .mcc.cc.ccm..
  .............
  ..f.........f
  .........ffff
  ............f
  ..f......ffff
  .............
  .............
  .............`, {
  us: '앙리 4세군', name: '랑 수비대와 구원군',
  me: [['henriIV', 6, 10], ['baronH4', 7, 9]],
  foe: [['dubourgH4', 5, 2, 2, 'hold'], ['someriveH4', 7, 2, 1, 'guard'], ['woodsH4', 11, 7, 2], ['musket', 4, 2, 0, 'guard'], ['musket', 8, 2, 0, 'guard'], ['musket', 10, 7], ['spear', 10, 5], ['spear', 11, 5], ['infantry', 9, 7], ['cannon', 6, 2, 0, 'hold'], ['cavalry', 5, 4]],
  size: [6, 9], spots: [[4, 10], [5, 10], [7, 10], [8, 10], [5, 9], [6, 9], [6, 11], [5, 11]], choose: but(STATE, 'baronH4'),
  win: 'woodsH4 dubourgH4', names: { spear: '숲속 에스파냐 창병' },
  turns: [
    [1, [], R(null, '1594년 여름, 언덕 위의 랑. 숲으로 사냥개를 풀러 갔던 왕의 사냥꾼이 돌아와 말했다. “폐하, 저 안에 짐승이 아니라 군대가 있습니다.” 구원군 팔구백 명이 숨어 때를 기다리고 있었다.'), X('baronH4', '그 개한테 연금을 주셔야 합니다.'), G('개한테는 뼈다귀, 우리한테는 일거리다. 숲부터 살피자!')],
    [3, [come('woodsH4', 'musket-3', 'spear-1', 'spear-2', 'infantry-1')], X('woodsH4', '왜 이쪽을 보는 거지? 우리는 아직 기침도 안 했는데!')],
    [6, [startle('ligue'), weaken(0.82, 'dubourgH4', 'someriveH4', 'woodsH4')], X('someriveH4', '아버지는 온다고 하셨어. 온다고 하신 지 두 달째지만.')],
  ],
});

// 1595년 6월 5일. 목숨을 위해 싸운 날.
export const fontaine = fight('퐁텐프랑세즈의 삼백 기', 'tercio', `
  ..ff.....ff..
  .............
  ..f.......f..
  .............
  .............
  ....f...f....
  .............
  .............
  .............
  ..f.......f..
  .............`, {
  us: '앙리의 기병 삼백', name: '벨라스코와 마옌',
  me: [['henriIV', 6, 8], ['baronH4', 6, 5], ['vitryH4', 7, 8]],
  foe: [['velascoH4', 6, 0, 4, 'hold'], ['mayenneH4', 8, 1, 3, 'guard'], ['ligueHorseH4', 5, 2, 2], ['tercioHorseH4', 7, 2, 2], ['cavalry', 4, 3], ['cavalry', 8, 3], ['cavalry', 9, 4], ['cavalry', 3, 4], ['musket', 2, 2], ['musket', 10, 2]],
  size: [5, 7], spots: [[5, 8], [4, 8], [8, 8], [5, 7], [7, 7]], choose: but(PEACE, 'baronH4', 'rosnyH4', 'galatiH4', 'janotH4') + ' latremH4 vitryH4',
  win: 'ligueHorseH4 tercioHorseH4', names: { cavalry: '동맹군 기병', musket: '말 탄 총병' },
  turns: [
    [1, [], H(null, '1595년 6월 5일, 부르고뉴의 퐁텐프랑세즈. 정찰 나간 비롱이 언덕 너머에서 적의 온 군대와 마주쳤다. 머리에 칼을 맞아 피가 눈을 가린 채 쫓겨 오는 그를 보고, 앙리는 투구를 찾을 새도 없이 말을 몰았다.'), X('baronH4', '폐하, 언덕 너머에 조금 있습니다. 조금이… 만 명쯤요.'), H('henriIV', '“나를 보아라. 내가 하는 대로 하면 된다!”')],
    [3, [come('ligueHorseH4', 'tercioHorseH4', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('vitryH4', '말이 제일 빠른 놈으로 준비했습니다. 타시고 뒤로…'), H('henriIV', '“도와 달라고 했지, 충고해 달라고 하지 않았네.”')],
    [6, [startle('tercio'), weaken(0.82, 'ligueHorseH4', 'tercioHorseH4')], X('mayenneH4', '기병 사백만 주시오! 저 삼백이 전부요!'), X('velascoH4', '나는 저 뒤에 숨은 군대가 보이오. 안 보이는 게 더 수상하지 않소?')],
  ],
});

// 1595년 11월~1596년 5월 22일. 가장 긴 포위.
export const lafere = fight('라페르, 물이 차오르는 도시', 'tercio', `
  sss.......sss
  sscccccccccss
  sc.........cs
  sc.........cs
  sccc.ccc.cccs
  sss..sss..sss
  ss....s....ss
  .............
  .............
  ..f.......f..
  .............`, {
  us: '앙리 4세군', name: '라페르 수비대',
  me: [['henriIV', 6, 9], ['crillonH4', 5, 8]],
  foe: [['osorioH4', 6, 2, 3, 'hold'], ['colasH4', 4, 5, 2], ['musket', 3, 3, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['musket', 6, 3, 0, 'guard'], ['spear', 3, 6], ['spear', 9, 6], ['cannon', 4, 2, 0, 'hold'], ['cannon', 8, 2, 0, 'hold'], ['infantry', 8, 5]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [7, 8], [6, 10], [4, 8]], choose: but(PEACE, 'crillonH4', 'rosnyH4') + ' rosnyH4',
  win: 'colasH4 osorioH4', names: { spear: '에스파냐 노병' },
  turns: [
    [1, [], R(null, '1595년 겨울에 시작해 여섯 달. 앙리가 해 본 포위 가운데 가장 길었다. 어느 기술자가 둑을 쌓아 도시를 물에 담그자고 했고, 앙리는 미심쩍어하면서도 해 보라고 했다.'), X('crillonH4', '물이 찼습니다. 저쪽이 아니라 우리 참호에요.'), G('…다음에는 내 의심을 좀 더 믿어야겠어.')],
    [3, [come('colasH4', 'spear-1', 'spear-2', 'infantry-1')], X('henriIV', '내 셔츠는 다 찢어지고 웃옷은 팔꿈치가 나갔다. 그래도 저 둑보다는 덜 샌다.'), X('colasH4', '나는 이 도시의 백작이 되기로 약속받았다. 젖은 백작이라도 백작이다!')],
    [6, [startle('tercio'), weaken(0.8, 'osorioH4', 'colasH4')], X('osorioH4', '빵이 이틀 치 남았다. 명예는 그보다 조금 더 남았고.')],
  ],
});

// 1597년 6월~9월. 호두 자루로 잃은 도시.
export const amiens = fight('아미앵, 강가의 신부님', 'tercio', `
  ..ccccccccc....
  ..c.......c....
  ..c.......c....
  ..cc.ccc.cc....
  ...............
  .....f.........
  ...............
  .f.........f...
  sssssrsssssrsss
  ...............
  ..f......f.....
  ...............`, {
  us: '앙리 4세군', name: '에스파냐군',
  me: [['henriIV', 7, 6], ['crillonH4', 6, 5]],
  foe: [['amiensH4', 6, 1, 3, 'hold'], ['albertH4', 11, 11, 3, 'guard'], ['mansfeldH4', 11, 9, 2], ['musket', 4, 2, 0, 'guard'], ['musket', 8, 2, 0, 'guard'], ['spear', 4, 4], ['spear', 10, 10], ['spear', 12, 10], ['cavalry', 5, 10], ['cavalry', 13, 9], ['musket', 6, 10], ['cannon', 9, 11, 0, 'hold']],
  size: [7, 10], spots: [[5, 6], [6, 6], [8, 6], [9, 6], [7, 7], [8, 7], [6, 7], [9, 7], [10, 6]], choose: but(PEACE, 'crillonH4') + ' vitryH4',
  win: 'mansfeldH4 amiensH4', names: { spear: '에스파냐 노병', musket: '에스파냐 총병' },
  turns: [
    [1, [], R(null, '1597년 9월. 봄에 호두 자루 하나로 잃어버린 아미앵을 되찾으려 앙리는 석 달째 참호를 팠다. 로니가 봉급을 제날짜에 보내서, 포위군 옆에서 농부들이 태평하게 밀을 벴다.'), X('crillonH4', '돈이 제때 나오니 병사들이 닭을 안 훔칩니다. 로니가 셈해 보니 그편이 싸답니다.'), G('프랑스 임금 노릇은 할 만큼 했다. 이제 나바라 임금 노릇을 할 때다!')],
    [3, [come('mansfeldH4', 'spear-2', 'spear-3', 'cavalry-1', 'cavalry-2', 'musket-3'), weaken(0.92, 'crillonH4')], X('albertH4', '강을 건너 도시에 사람을 넣는다. 나는 추기경이었지만 오늘은 장군이다.')],
    [6, [startle('tercio'), weaken(0.82, 'amiensH4', 'mansfeldH4')], W('henriIV', '“대공은 군인처럼 왔다가 신부처럼 돌아가는군.”'), X('amiensH4', '전임 대장이 하나 부탁했다. 성문에서 호두 파는 사람은 들이지 말라고.')],
  ],
});

// 1600년 8월. 산으로 올라간 대포와 송어 파이.
export const charbonnieres = fight('샤르보니에르의 송어 파이', 'savoia', `
  mmmmmcccmmmmm
  mmmcc...ccmmm
  mmmc.....cmmm
  mmmcc.c.ccmmm
  mmm.......mmm
  mm...f.f...mm
  mm.........mm
  mmm.......mmm
  ssss..r..ssss
  ..f.......f..
  .............
  .............`, {
  us: '앙리 4세군', name: '샤르보니에르 수비대',
  me: [['henriIV', 6, 10], ['rosnyH4', 5, 9]],
  foe: [['savoyGuardH4', 6, 1, 3, 'hold'], ['savoyGunH4', 5, 4, 2], ['musket', 4, 2, 0, 'guard'], ['musket', 8, 2, 0, 'guard'], ['musket', 4, 6], ['musket', 8, 6], ['spear', 5, 5], ['spear', 7, 4], ['cannon', 5, 2, 0, 'hold'], ['cannon', 7, 2, 0, 'hold'], ['infantry', 6, 5]],
  size: [6, 8], spots: [[4, 10], [5, 10], [7, 10], [8, 10], [7, 9], [6, 11], [4, 9]], choose: but(PEACE, 'rosnyH4') + ' vitryH4',
  win: 'savoyGunH4 savoyGuardH4', names: { infantry: '산골 민병' },
  turns: [
    [1, [], R(null, '1600년 8월, 사부아의 골짜기. 샤르보니에르는 바위 꼭대기에 있어 다가갈 길이 없어 보였다. 로니는 비 내리는 밤에 대포 여섯 문을 산비탈로 끌어 올렸다.'), X('rosnyH4', '프랑스 이백, 스위스 이백에게 은화 한 닢씩 약속했습니다. 장교들은 비 온다고 저녁 먹으러 갔더군요.'), G('자네 셈에 틀린 게 있던가. 안개가 걷히면 시작하세.')],
    [3, [come('savoyGunH4', 'musket-3', 'musket-4', 'infantry-1')], R(null, '포성에 안개가 걷혔다. 그 와중에 앙리는 통나무로 두른 울타리 안에 상을 차리게 했다.'), X('rosnyH4', '제네바에서 온 송어 파이입니다! 돌가루가 조금 들어갔는데, 후추라고 생각하세요!')],
    [6, [startle('savoia'), weaken(0.8, 'savoyGuardH4', 'savoyGunH4')], R(null, '성안의 화약에 불이 붙어 벽이 흔들렸다.'), X('savoyGuardH4', '첫 조건대로 하자고? 아까는 내가 거절했는데… 아직도 유효한가?')],
  ],
});
