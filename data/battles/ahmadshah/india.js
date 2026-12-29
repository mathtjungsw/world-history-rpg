import { A, G, NORTH, RAVI, X, come, fight, startle, weaken } from './kit.js';
// 1752~1758년. 라호르, 델리의 남쪽, 그리고 칼라트
export const ravi = fight('벽돌 가마 언덕', 'mughal', `
  f...c.....c...f
  ...............
  ...mm.....mm...
  ..mccc.c.cccm..
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  f.............f
  ...............`, {
  me: [['ahmadshah', 7, 8], ['shahwaliAH', 5, 8]],
  foe: [['mannuAH', 7, 1, 2, 'guard'], ['kauraAH', 8, 4, 1], ['adinaAH', 12, 1, 1, 'guard'], ['cavalry', 11, 4], ['cavalry', 3, 4], ['musket', 6, 4], ['musket', 9, 1], ['cannon', 5, 1], ['elephant', 10, 5]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [4, 8]], choose: RAVI,
  win: 'kauraAH mannuAH',
  turns: [
    [1, [], A(null, '1752년 3월 6일, 라호르 밖. 한 달 반을 굶으며 버틴 미르 만누가 참호를 나와 벽돌 가마가 쌓인 언덕에 자리를 잡았다. 아흐마드는 비어 버린 참호를 먼저 차지했다.'), X('shahwaliAH', '전하, 저쪽이 두고 간 참호가 아주 좋습니다. 대포까지 두고 갔습니다.'), G('인사는 해야지. 고맙다고 한 발 쏴 주게.')],
    [3, [come('cavalry-1', 'cavalry-2', 'kauraAH', 'elephant-1')], A(null, '카우라 말의 코끼리가 오래된 무덤을 밟아 발이 빠졌다. 옮겨 타던 그는 총에 맞아 죽었다. 아디나 베그가 시킨 일이라고들 했다.'), X('adinaAH', '내가 시켰다고? 나는 가만히 있었소. 나는 늘 가만히 있소.')],
    [5, [startle('mughal'), weaken(0.82, 'kauraAH', 'mannuAH')], A(null, '아디나 베그가 달아나고, 만누는 남은 사람을 데리고 어두워질 때까지 싸우다 성으로 들어갔다.'), X('mannuAH', '델리는 아직도 답이 없느냐? …없겠지. 한 발 더 장전해라!')],
  ],
});
export const ballabh = fight('거미줄이라던 성', 'jat', `
  c...c.....c...c
  ...............
  cccc.ccccc.cccc
  ddd.........ddd
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  f.............f
  ...............`, {
  build: 'indic',
  me: [['ahmadshah', 7, 8], ['ustadAH', 6, 7]],
  foe: [['jawaharAH', 7, 1, 2, 'guard'], ['antajiAH', 9, 4, 1], ['shamsherAH', 5, 4, 1], ['cavalry', 12, 5], ['cavalry', 2, 5], ['musket', 4, 1], ['musket', 10, 1], ['infantry', 7, 3], ['cannon', 6, 1]],
  size: [5, 7], spots: [[5, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [5, 9]], choose: NORTH.replace(' rahmatAH dundiAH', ''), // 로힐라의 다른 우두머리들은 1759년 말에야 왔다
  win: 'antajiAH shamsherAH jawaharAH',
  turns: [
    [1, [], A(null, '1757년 3월, 델리 남쪽의 발라브가르. 자트의 왕자 자와하르 싱과 마라타의 두 장수가 작은 성을 지켰다. 아흐마드는 하늘로 쏘아 올리는 대포 다섯 문을 세웠다.'), X('ustadAH', '이건 안 터집니다, 전하. 아니, 터지는데 저쪽에서 터집니다.'), G('지난번에도 그 말을 했네.')],
    [3, [come('cavalry-1', 'cavalry-2', 'antajiAH', 'shamsherAH')], X('jawaharAH', '하늘에서 떨어진다! 문은 놔두고 지붕을 봐라!')],
    [5, [startle('jat'), weaken(0.82, 'antajiAH', 'shamsherAH', 'jawaharAH')], A(null, '몇 시간 만에 성은 버틸 수 없게 되었다. 왕자는 상대편 병사의 옷을 입고 밤에 해자를 지나 빠져나갔다.'), X('jawaharAH', '이 모자, 저쪽 것인데 왜 이렇게 큽니까? …됐소. 큰 게 얼굴을 가리니 좋소.')],
  ],
});
export const kalat = fight('기도 깔개에 떨어진 포탄', 'baloch', `
  mm..c.....c..mm
  m.............m
  cccc.ccccc.cccc
  ...............
  m.............m
  ...............
  ...............
  .f...........f.
  ...............
  m.............m
  mm...........mm`, {
  region: 'highland',
  me: [['ahmadshah', 7, 8], ['shahwaliAH', 5, 8]],
  foe: [['nasirAH', 7, 1, 2, 'guard'], ['baluchAH', 7, 4, 2], ['cavalry', 11, 4], ['cavalry', 3, 4], ['horsearcher', 12, 5], ['musket', 4, 1], ['musket', 10, 1], ['spear', 6, 3], ['cannon', 8, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [5, 9]], choose: 'barkhurdarAH ' + RAVI.replace('barkhurdarAH ', ''),
  win: 'baluchAH nasirAH',
  turns: [
    [1, [], A(null, '1758년, 칼라트의 나시르 칸이 이제 혼자 서겠다고 했다. 재상이 먼저 갔다가 졌고, 왕이 직접 와서 마스퉁에서 이겼다. 나시르 칸은 칼라트성으로 들어갔다.'), X('shahwaliAH', '전하, 제가 졌습니다. 그래도 나시르 칸은 좋은 사람입니다.'), G('진 사람이 칭찬을 하니 믿음이 가는군.')],
    [3, [come('cavalry-1', 'cavalry-2', 'baluchAH')], A(null, '왕이 천막 앞에 깔개를 펴고 기도를 마쳤다. 일어나자마자 성에서 쏜 포탄이 방금 엎드렸던 자리에 떨어졌다고 한다.'), X('nasirAH', '기도가 끝날 때까지는 기다렸습니다!')],
    [5, [startle('baloch'), weaken(0.82, 'baluchAH', 'nasirAH')], A(null, '다섯 번을 공격했지만 성은 떨어지지 않았다. 마흔 날이 지나자 두 쪽 모두 지쳤다.'), G('저 솜씨를 적으로 두기는 아깝다. …깔개도 아깝고.')],
  ],
});
