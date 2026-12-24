import { G, P, X, come, fight, startle, weaken } from './kit.js';

// 536년 나폴리부터 538년 3월까지. 한 해하고 아흐레 동안의 로마 포위

// 536년 가을. 마른 수도관으로 사백 명이 기어든다.
export const naples = fight('나폴리, 마른 수도관', 'goth', `
  f....cccccccc.
  .....c......cc
  .f..cc.......c
  ....c........c
  ....c........c
  ....c........c
  .f..cc.......c
  .....c......cs
  f....ccccccccs
  ...f....f.ssss`, {
  me: [['belisarius', 1, 4], ['magnusB', 3, 4]],
  foe: [['naplesG', 9, 4, 6, 'guard'], ['spear', 5, 4, 0, 'guard'], ['spear', 5, 3, 0, 'guard'], ['archer', 6, 2], ['archer', 6, 6], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 9, 2], ['infantry', 9, 6], ['archer', 10, 5, 0, 'guard']],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 5], [2, 3], [3, 3], [1, 5]], choose: 'ennesI leonB bessasB constantinus photiusB peranius antoninaB valerianB trajanB procopiusC',
  win: 'naplesG', bonus: 12,
  turns: [
    [1, [], P(null, '536년 가을. 스무 날을 에워싸도 나폴리는 문을 열지 않았다. 포기하려던 날, 물이 끊긴 수도관 안을 구경하던 이사우리아 병사가 바위 사이의 좁은 틈을 찾아냈다.'), G('magnusB')('소리 나지 않게 쇠로 긁어 틈을 넓혔습니다. 사백 명이 들어갑니다. 안에서 나팔이 울리면 벽으로 달려오십시오.')],
    [3, [startle('goth'), weaken(0.9, 'archer-1', 'archer-2')], P(null, '수도관은 도시 한가운데의 빈집 위에서 끝났다. 군사들은 올리브나무에 끈을 묶어 내려왔다. 북쪽 탑 둘의 파수꾼이 쓰러지고 나팔이 울렸다.')],
    [5, [come('infantry-1', 'infantry-2')], P(null, '사다리가 짧았다. 만든 목수들이 벽의 높이를 잘못 안 것이다. 벨리사리우스는 사다리 두 개를 하나로 묶게 했다.')],
    [8, [weaken(0.85, 'naplesG', 'spear-1', 'spear-2')], X('naplesG', '땅 밑에서도 하늘에서도 오는구나. 왕의 원군은 어디에 있느냐!')],
  ],
});

// 537년 2월 21일. 얼굴이 흰 말을 쏘아라.
export const whiteFace = fight('얼굴이 흰 말', 'goth', `
  ....rr........
  ..f.rr......f.
  ....rr........
  .....rr..f....
  .....rr.......
  ..............
  .....rr.......
  ....rr....f...
  .f..rr........
  ....rr......f.`, {
  me: [['belisarius', 3, 5], ['visandusV', 4, 5]],
  foe: [['vanguardG', 9, 5, 6, 'advance'], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['cavalry', 8, 3, 0, 'advance'], ['cavalry', 8, 7, 0, 'advance'], ['horsearcher', 9, 3, 0, 'advance'], ['horsearcher', 9, 7, 0, 'advance'], ['spear', 11, 5]],
  size: [6, 8], spots: [[2, 4], [3, 4], [2, 6], [3, 6], [2, 5], [1, 5]], choose: 'leonB constantinus trajanB bessasB peranius valentinusB photiusB antoninaB theoctistus',
  win: { hold: 9 },
  turns: [
    [1, [], P(null, '537년 2월 21일. 물비우스 다리의 탑을 지키던 군사들이 밤에 달아났다. 그것을 모른 벨리사리우스가 기병 천 명과 살피러 나왔다가, 다리를 건너온 고트군과 마주쳤다.'), G('visandusV')('탑이 이미 넘어갔습니다! 저들이 장군의 말을 가리키고 있습니다. 제 뒤로 서십시오.')],
    [3, [], P(null, '그의 말은 온몸이 짙은 빛이고 이마에서 코까지만 희었다. 넘어온 군사들이 그 얼굴을 알아보고 외쳤다. “얼굴이 흰 말을 쏘아라!” 까닭도 모르는 고트군이 모두 그 말만 겨누었다.')],
    [5, [], P(null, '창을 가까이 든 기병들이 몰려들자, 호위병들이 방패로 장군과 말을 덮었다. 고트의 이름난 사람이 천 명이나 쓰러졌고, 벨리사리우스는 화살 하나 맞지 않았다.'), X('vanguardG', '흰 얼굴! 흰 얼굴을 놓치지 마라!')],
    [8, [weaken(0.85, 'vanguardG', 'cavalry-1', 'cavalry-2', 'cavalry-3')], P(null, '로마군이 성문까지 밀렸으나, 안에서는 장군이 죽은 줄 알고 문을 열지 않았다. 해가 지고 있었다. 그는 문 앞의 군사를 모아 어둠 속으로 되돌아 달려들었고, 놀란 적이 달아났다.')],
  ],
});

// 포위 열여드레째. 소가 끄는 탑
export const oxTowers = fight('소가 끄는 탑', 'goth', `
  .cc..........f
  ..c.....f.....
  ..c...........
  ..c...........
  ..............
  ..c...........
  ..c.....f.....
  ..c...........
  .cc.........f.
  cc....f......f`, {
  names: { spear: '사다리를 멘 고트 창병' },
  me: [['belisarius', 2, 4], ['trajanB', 1, 3]],
  foe: [['towerG', 9, 4, 6, 'advance'], ['vitiges', 12, 4, 7, 'guard'], ['spear', 7, 3, 0, 'advance'], ['spear', 7, 5, 0, 'advance'], ['infantry', 7, 4, 0, 'advance'], ['infantry', 8, 2, 0, 'advance'], ['infantry', 8, 6, 0, 'advance'], ['archer', 9, 3], ['archer', 9, 5], ['spear', 8, 8, 0, 'advance'], ['cavalry', 11, 3], ['cavalry', 11, 5]],
  size: [7, 8], spots: [[2, 3], [2, 5], [1, 4], [2, 6], [1, 5], [2, 2]], choose: 'leonB constantinus bessasB peranius valentinusB antoninaB procopiusC theoctistus principius ennesI photiusB',
  win: 'towerG', bonus: 12,
  turns: [
    [1, [], P(null, '포위 열여드레째 아침. 소들이 끄는 나무 탑이 살라리아 문으로 다가왔다. 모두 떨고 있는데 벨리사리우스가 웃음을 터뜨렸다. 사람들은 그가 미쳤다고 수군댔다.'), G('trajanB')('활을 맡겨 주십시오… 아니, 장군이 먼저 쏘시겠습니까? 해자 앞까지 오면 신호를 주십시오.')],
    [3, [startle('goth')], P(null, '그가 쏜 첫 화살이 갑옷 입은 고트 장수의 목을 꿰뚫었다. 둘째 화살도 맞았다. 그러고는 모두에게 외쳤다. “소를 쏘아라!”')],
    [5, [weaken(0.86, 'towerG', 'spear-1', 'spear-2', 'infantry-1')], P(null, '소들이 쓰러지자 탑은 들판에 그대로 섰다. 그제야 군사들은 그가 왜 웃었는지 알았다.')],
    [8, [come('cavalry-1', 'cavalry-2')], X('vitiges', '탑이 안 되면 다른 문이다. 벽이 삭은 곳이 있다. 프라이네스티나 문으로 가자.')],
  ],
});

// 같은 날. 옛 짐승 우리, 비바리움
export const vivarium = fight('옛 짐승 우리', 'goth', `
  .c...cc......f
  .c....c.......
  ..c...c...f...
  ..c...c.......
  ..............
  ..c...c.......
  ..c...c.......
  .c....c...f...
  .c...cc.......
  cc..........ff`, {
  me: [['belisarius', 1, 4], ['bessasB', 3, 3], ['peranius', 3, 5]],
  foe: [['vitiges', 11, 4, 7, 'guard'], ['breachG', 7, 4, 6, 'advance'], ['infantry', 5, 4, 0, 'advance'], ['infantry', 6, 4, 0, 'advance'], ['spear', 7, 3, 0, 'advance'], ['spear', 7, 5, 0, 'advance'], ['infantry', 8, 4], ['infantry', 8, 2], ['infantry', 8, 6], ['archer', 9, 3], ['archer', 9, 5]],
  size: [7, 9], spots: [[2, 4], [1, 3], [1, 5], [2, 3], [2, 5], [0, 4]], choose: 'leonB trajanB ennesI constantinus principius tarmutus valentinusB antoninaB theoctistus procopiusC',
  win: 'breachG vitiges', bonus: 13,
  turns: [
    [1, [], P(null, '비바리움은 옛 로마 사람들이 사자 같은 짐승을 가두어 두던 곳이다. 바깥에 낮은 벽을 덧대었을 뿐, 안쪽 벽은 손으로 밀어도 무너질 만큼 삭아 있었다.'), G('bessasB')('적이 벽을 뚫고 들어오고 있습니다! 장군, 어찌 군사를 벽에서 내리라 하십니까?')],
    [3, [startle('goth')], P(null, '그는 문 앞에 군사를 모았다. 갑옷과 칼만 든 채였다. 그리고 짐승 우리 안에 갇힌 고트군에게 사람을 들여보냈다.')],
    [6, [come('infantry-3', 'infantry-4', 'infantry-5')], P(null, '안에서 비명이 오르자 문을 활짝 열고 온 군대가 뛰쳐나갔다. 고트군은 서로 밟으며 달아났고, 공성 기계들이 불길에 싸였다.')],
    [9, [weaken(0.84, 'vitiges', 'breachG')], P(null, '그날 고트군은 삼만 명을 잃었다고 그들의 장수들이 말했다. 밤새 한쪽에서는 이긴 이의 노래가, 한쪽에서는 죽은 이를 부르는 울음이 들렸다.')],
  ],
});

// 평원의 큰 싸움. 군사들의 바람을 꺾지 못한다.
export const plainBattle = fight('평원의 큰 싸움', 'goth', `
  .cc..........f
  ..c...........
  ..c....f......
  ..c...........
  ..............
  ..............
  ..c...........
  ..c....f......
  ..c..........f
  .cc.........ff`, {
  me: [['belisarius', 3, 4], ['principius', 4, 3], ['tarmutus', 4, 6]],
  foe: [['vitiges', 12, 4, 6, 'advance'], ['cavalry', 9, 1, 0, 'advance'], ['cavalry', 9, 2, 0, 'advance'], ['cavalry', 9, 7, 0, 'advance'], ['cavalry', 9, 8, 0, 'advance'], ['cavalry', 10, 3, 0, 'advance'], ['cavalry', 10, 6, 0, 'advance'], ['infantry', 8, 4, 0, 'advance'], ['infantry', 8, 5, 0, 'advance'], ['spear', 9, 4, 0, 'advance'], ['archer', 10, 4], ['archer', 10, 5]],
  size: [8, 9], spots: [[4, 4], [4, 5], [3, 5], [3, 3], [3, 6], [5, 4]], choose: 'leonB trajanB bessasB martinusB valerianB constantinus peranius mundilas longinusI antoninaB theoctistus',
  win: { hold: 10 },
  turns: [
    [1, [], P(null, '잇따른 출격에 이긴 군사들과 로마 시민이 온 군대로 싸우자고 졸랐다. 벨리사리우스는 끝내 져 주었다. “잘되어 갈 때 다른 길로 가는 것은 좋지 않다고 생각하지만.”'), G('principius')('우리는 말이 없으니 걸어서 싸우겠습니다. 기병이 밀리면 저희 뒤로 오십시오. 옛 로마를 만든 것은 보병입니다.')],
    [3, [], P(null, '한낮까지는 로마의 활이 앞섰다. 네로의 들판에서는 선원과 하인까지 섞인 무리가 적을 몰아냈으나, 적의 진영을 터는 데 정신이 팔려 되밀렸다.')],
    [6, [], P(null, '고트의 오른쪽 기병이 창을 들고 달려들었다. 로마 기병이 달아나고 보병도 흩어졌다. 프린키피우스와 타르무투스는 얼마 안 되는 사람과 함께 남았다.'), X('tarmutus', '프린키피우스, 투창이 둘 남았소. 찌를 때마다 한 걸음씩 물러납시다.')],
    [8, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], P(null, '두 사람이 버티는 사이 많은 군사가 벽까지 돌아왔다. 프린키피우스는 온몸에 상처를 입고 쓰러졌고, 이틀 뒤 타르무투스도 숨을 거두었다.')],
  ],
});

// 538년 3월. 한 해하고 아흐레 만에 적이 물러난다.
export const lastBridge = fight('물비우스 다리의 아침', 'goth', `
  ......rrr.....
  .f....rrr...f.
  ......rrr.....
  .......rrr....
  .......rrr....
  ..............
  ......rrr.....
  ..f...rrr.....
  .....rrr...f..
  .....rrr......`, {
  me: [['belisarius', 1, 5], ['mundilas', 2, 4], ['longinusI', 2, 6]],
  foe: [['rearG', 5, 5, 7, 'guard'], ['vitiges', 11, 5, 7, 'guard'], ['infantry', 5, 4], ['infantry', 5, 6], ['spear', 4, 5], ['spear', 6, 5, 0, 'guard'], ['cavalry', 4, 3], ['cavalry', 4, 7], ['archer', 9, 5], ['infantry', 10, 4], ['infantry', 10, 6]],
  size: [8, 9], spots: [[1, 4], [1, 6], [1, 3], [1, 7], [0, 5], [0, 4]], choose: 'leonB bessasB trajanB martinusB valerianB constantinus ildiger peranius antoninaB theoctistus procopiusC',
  win: 'rearG', bonus: 12,
  turns: [
    [1, [], P(null, '538년 3월, 낮과 밤의 길이가 같아질 무렵. 한 해하고 아흐레 만에 고트군이 진영에 불을 지르고 떠났다. 벨리사리우스는 절반이 다리를 건널 때까지 기다렸다.'), G('longinusI')('앞의 절반은 이미 강 건너입니다. 되돌아오려면 좁은 다리뿐이지요. 뒤의 절반만 치면 됩니다.')],
    [3, [come('cavalry-1', 'cavalry-2')], P(null, '처음에는 고트군이 굳게 버텨 양쪽에서 많은 사람이 쓰러졌다.')],
    [5, [startle('goth'), weaken(0.86, 'rearG', 'infantry-1', 'infantry-2')], P(null, '한번 무너지자 저마다 먼저 다리를 건너려고 밀쳤다. 많은 사람이 갑옷을 입은 채 테베레강으로 떨어졌다.')],
    [8, [weaken(0.85, 'rearG', 'spear-1', 'spear-2')], P(null, '문딜라스는 네 사람과 차례로 싸워 이기고 돌아왔다. 적을 무너뜨린 롱기누스는 그 자리에 쓰러져, 온 군대가 슬퍼했다.')],
  ],
});
