import { L, R, S, X, come, fight, startle, weaken } from './kit.js';

// 1808년과 1809년. 에스파냐와 다뉴브강

// 소모시에라 고개. 폴란드 기병 한 중대가 대포를 향해 달렸다.
export const somosierra = fight('소모시에라 고개', 'spain', `
  mmmmm..ccc..mmm
  mmmm...c.c..mmm
  mmm..........mm
  mmmm..f.....mmm
  mmmmm......mmmm
  mmmm..f..f..mmm
  mmm..........mm
  mm....f......mm
  mm...........mm
  m......f......m
  m.............m
  ff...........ff`, {
  theme: 'fog', names: { infantry: '에스파냐 의용군', musket: '에스파냐 의용군 총병' },
  me: [['napoleon', 7, 10], ['kozietulski', 6, 9]],
  foe: [['sanjuan', 8, 1, 4, 'hold'], ['cannon', 7, 7, 0, 'guard'], ['cannon', 7, 5, 0, 'guard'], ['cannon', 8, 3, 0, 'guard'], ['infantry', 5, 5], ['infantry', 10, 5], ['musket', 4, 3], ['musket', 11, 3], ['musket', 10, 7], ['infantry', 6, 2, 0, 'hold'], ['infantry', 10, 2, 0, 'hold']],
  size: [5, 6], spots: [[8, 9], [5, 9], [9, 10], [6, 11]], choose: 'victor senarmont bessieres lasalle suchet duroc berthier larrey nansouty',
  win: 'sanjuan',
  turns: [
    [1, [], L(null, '1808년 11월 30일, 마드리드로 가는 고개를 에스파냐군의 대포 열여섯 문이 막고 있었다. 안개가 자욱했다.')],
    [3, [weaken(0.86, 'cannon-1', 'cannon-2', 'cannon-3')], L(null, '크라신스키가 이끄는 폴란드 창기병이 좁은 길을 따라 대포로 돌격했다. 에스파냐 포병은 한 번 쏜 뒤 다시 장전하지 못했다.')],
    [5, [come('infantry-3', 'infantry-4')], X('kozietulski', '말이 쓰러졌다! 멈추지 마라, 꼭대기까지 달려라!')],
  ],
});

// 마드리드. 레티로 언덕
export const madrid = fight('마드리드의 레티로 언덕', 'spain', `
  ff....f.......
  f.......cccc.c
  ........c....c
  ...f....c....c
  .............c
  ......f..cc..c
  .............c
  ...f....c....c
  ........c....c
  f.......cccc.c
  ff....f.......`, {
  names: { infantry: '마드리드 시민', musket: '창문의 총잡이' },
  me: [['napoleon', 1, 5]],
  foe: [['morla', 12, 5, 4, 'hold'], ['infantry', 8, 4, 1, 'guard'], ['infantry', 8, 6, 1, 'guard'], ['cannon', 9, 5, 0, 'guard'], ['musket', 8, 2, 0, 'guard'], ['musket', 8, 8, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 7], ['musket', 10, 3], ['musket', 10, 7], ['infantry', 12, 4, 0, 'hold'], ['cavalry', 7, 0]],
  size: [5, 6], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: 'victor senarmont bessieres lefebvre lasalle berthier duroc larrey suchet',
  win: 'morla',
  turns: [
    [1, [], L(null, '12월 초, 마드리드 시민들이 길바닥의 돌을 들어내 담을 쌓고 창문마다 총을 걸었다.')],
    [3, [weaken(0.87, 'infantry-1', 'infantry-2', 'cannon-1')], X(null, '세나르몽의 포대가 레티로 언덕의 담을 부수었다.')],
    [5, [come('infantry-5')], X('morla', '도시를 불바다로 만들 수는 없다. …시간을 달라.')],
  ],
});

// 아벤스베르크
export const abensberg = fight('아벤스베르크의 갈라진 틈', 'austria', `
  ff......ff...f
  f....f.......f
  ..........f...
  ...f....cc....
  ........c.....
  ......f.......
  ........c.....
  ...f....cc....
  ..........f...
  f....f.......f
  ff......ff...f`, {
  names: { infantry: '오스트리아 전열 보병' },
  me: [['napoleon', 1, 5]],
  foe: [['thierry', 7, 5, 2], ['hiller', 12, 5, 3, 'hold'], ['reuss', 11, 3, 2], ['infantry', 7, 3], ['infantry', 7, 7], ['musket', 8, 2], ['musket', 8, 8], ['cannon', 9, 5, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 9], ['infantry', 11, 7]],
  size: [6, 7], spots: [[2, 5], [3, 4], [3, 6], [2, 4], [2, 6], [1, 4]], choose: 'lannes lefebvre vandamme oudinot nansouty davout percy berthier morand',
  win: 'thierry reuss hiller',
  turns: [
    [1, [], L(null, '1809년 4월, 카를 대공이 바이에른으로 쳐들어왔다. 부하들이 병력을 잘못 나누어 놓은 것을 나폴레옹이 며칠 만에 바로잡았다.'), X('napoleon', '바이에른 병사들이여! 오늘은 내가 그대들과 함께, 그대들 앞에서 싸운다.')],
    [3, [weaken(0.9, 'thierry', 'infantry-1', 'infantry-2')], X('thierry', '왼쪽 군단은 어디로 갔는가? 우리만 남았다!')],
    [5, [come('hiller')], L(null, '4월 20일, 오스트리아군은 둘로 갈라졌다. 싸움은 이튿날 란츠후트로 이어졌다.')],
  ],
});

// 란츠후트. 불타는 다리를 건넌 무통
export const landshut = fight('란츠후트의 불타는 다리', 'austria', `
  ff....rr......
  f.....rr..ccc.
  ......rr..c.c.
  ..f...rr......
  .....crrc.....
  ..............
  .....crrc.....
  ..f...rr......
  ......rr..c.c.
  f.....rr..ccc.
  ff....rr......`, {
  me: [['napoleon', 1, 5], ['mouton', 4, 5]],
  foe: [['hiller', 12, 5, 3, 'hold'], ['infantry', 5, 5, 0, 'guard'], ['infantry', 8, 5, 1, 'guard'], ['musket', 8, 4, 0, 'guard'], ['musket', 8, 6, 0, 'guard'], ['cannon', 9, 5, 0, 'guard'], ['cavalry', 4, 2], ['cavalry', 4, 8], ['infantry', 10, 3], ['infantry', 10, 7], ['reuss', 11, 4, 1, 'hold'], ['cannon', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 5], [3, 5]], choose: 'lannes massena bessieres nansouty oudinot vandamme berthier percy morand',
  win: 'hiller',
  turns: [
    [1, [], L(null, '4월 21일, 란츠후트에서 오스트리아군은 구천 명과 대포 서른 문, 모든 창고를 잃었다.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2', 'musket-1', 'musket-2')], X('mouton', '쏘지 말고 달려라! 다리가 다 타기 전에 건넌다!'), X('napoleon', '내 무통은 사자로구나.')],
    [5, [come('reuss')], X('hiller', '대공께 알려라. 우리는 인강 너머로 물러난다고!')],
    [10, [come('hiller', 'infantry-2', 'cannon-1', 'cannon-2', 'musket-1', 'musket-2')]],
  ],
});

// 에크뮐
export const eckmuhl = fight('에크뮐의 해 질 녘', 'austria', `
  fff....f....ff
  ff...........f
  f......cc.....
  ....f...cc....
  .............f
  ...r..........
  ...r....cc....
  ...r...cc...f.
  .............f
  ..r...f.......
  f.r..........f
  ff.....ff...ff`, {
  me: [['napoleon', 1, 7], ['davout', 5, 1]],
  foe: [['charles', 13, 5, 4, 'hold'], ['rosenberg', 9, 4, 3], ['infantry', 7, 4], ['infantry', 7, 5], ['musket', 6, 3], ['musket', 6, 7], ['cannon', 8, 3, 0, 'guard'], ['cannon', 8, 6, 0, 'guard'], ['cavalry', 11, 2], ['cavalry', 11, 8], ['kollowrat', 12, 1, 2, 'hold'], ['infantry', 12, 9, 0, 'hold']],
  size: [6, 7], spots: [[2, 6], [2, 8], [1, 6], [1, 8], [4, 1]], choose: 'friant lannes sainthilaire nansouty lefebvre morand berthier vandamme massena',
  win: 'rosenberg charles',
  turns: [
    [1, [], L(null, '4월 22일 오후 두 시, 여러 길로 나누어 온 프랑스군이 같은 때에 에크뮐의 카를 대공 앞에 나타났다.')],
    [4, [weaken(0.88, 'rosenberg', 'cannon-1', 'cannon-2'), come('kollowrat')], X('davout', '사흘 동안 붙잡고 있었습니다. 이제 놓아주지 않겠습니다.')],
    [6, [startle('austria')], L(null, '싸움은 밤까지 이어졌다. 포로 이만 명과 깃발 열다섯이 나폴레옹의 손에 들어왔고, 다부는 에크뮐 공이 되었다.')],
  ],
});

// 라티스본. 나폴레옹이 발에 총알을 맞았다.
export const ratisbon = fight('라티스본의 사다리', 'austria', `
  rrrrrr..rrrrrr
  rrrrrr..rrrrrr
  ..ccccccccccc.
  ..c.........c.
  ..c...c.c...c.
  ..c.........c.
  ..cccc...cccc.
  ..............
  ...f......f...
  ..............
  f............f
  ff....ff....ff`, {
  me: [['napoleon', 7, 10], ['lannes', 7, 9]],
  foe: [['klenau', 7, 1, 4, 'hold'], ['infantry', 6, 6, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['infantry', 8, 6, 1, 'guard'], ['musket', 4, 6, 0, 'guard'], ['musket', 10, 6, 0, 'guard'], ['cannon', 6, 5, 0, 'guard'], ['cannon', 8, 5, 0, 'guard'], ['cavalry', 0, 7], ['cavalry', 13, 7], ['musket', 6, 3, 0, 'hold'], ['infantry', 8, 3, 0, 'hold'], ['infantry', 7, 4, 0, 'hold'], ['musket', 7, 5, 0, 'hold'], ['infantry', 7, 3, 0, 'hold']],
  size: [5, 6], spots: [[6, 9], [8, 9], [6, 10], [8, 10]], choose: 'davout morand oudinot sainthilaire bertrand larrey nansouty senarmont mouton',
  win: 'klenau',
  turns: [
    [1, [], L(null, '4월 23일, 카를 대공은 라티스본에서 군대를 다시 모으려 했다. 나폴레옹은 성벽을 살피다가 발에 총알을 맞았다. 병사들이 놀라 몰려들자, 그는 붕대를 감기도 전에 말에 올라 줄 앞을 지나갔다.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2', 'infantry-3')], X('lannes', '아무도 안 가겠다면 내가 간다. 나는 원수가 되기 전에 척탄병이었다!'), X(null, '란이 직접 사다리를 들자, 부관들이 달려들어 사다리를 빼앗아 들고 성벽으로 뛰었다고 전한다.')],
    [5, [come('musket-3', 'infantry-4')], X('klenau', '대공께서 다리를 건너실 때까지만 버텨라!')],
  ],
});

// 아스페른과 에슬링 첫날
export const aspern = fight('아스페른의 교회 묘지', 'austria', `
  ff..........f..
  f..............
  ...cc......f...
  ...cc..........
  ......f.....f..
  ...............
  ........f......
  .........cc....
  .........cc....
  ...............
  rrrrrr..rrrrrrr
  rrrrrr..rrrrrrr`, {
  names: { cavalry: '오스트리아 흉갑기병' },
  me: [['napoleon', 6, 9], ['massena', 4, 3], ['lannes', 9, 7]],
  foe: [['charles', 7, 1, 4], ['hiller', 2, 1, 2], ['bellegarde', 5, 0, 2], ['rosenberg', 13, 6, 2], ['hohenzollern', 9, 1, 2], ['liechtenstein', 11, 3, 2], ['infantry', 1, 3], ['infantry', 12, 9], ['cannon', 6, 2], ['cannon', 10, 3], ['infantry', 4, 0], ['musket', 13, 8], ['cavalry', 8, 3]],
  size: [7, 8], spots: [[3, 3], [10, 8], [5, 5], [7, 7], [3, 4]], choose: 'bessieres sainthilaire oudinot lasalle nansouty bertrand larrey mouton percy',
  win: { hold: 8 },
  turns: [
    [1, [], L(null, '1809년 5월 21일 오후 네 시, 다뉴브강을 반쯤 건넌 프랑스군에게 카를 대공의 온 군대가 달려들었다. 아스페른 마을은 하루 동안 몇 번이나 주인이 바뀌었다.')],
    [3, [come('charles')], X('massena', '교회 마당에서 한 발도 물러나지 마라. 종탑이 무너지면 돌 틈에서 싸운다.')],
    [5, [weaken(0.92, 'hohenzollern', 'liechtenstein')], X('lannes', '흉갑기병은 끝까지 돌격하라고 전하라! …아니, 베시에르 원수에게 명령한다고 해라.')],
    [7, [], L(null, '밤이 되자 싸움이 그쳤다. 마을 길은 죽은 사람으로 막혀 있었다.')],
  ],
});

// 이튿날. 다리가 떠내려가고 란이 쓰러졌다.
export const essling = fight('끊어진 다리와 에슬링', 'austria', `
  f....f.......f.
  ...............
  .cc........f...
  .cc............
  ......f........
  ............f..
  .........cc....
  .........cc....
  ...............
  .....f...f.....
  rrrrrr..rrrrrrr
  rrrrrr..rrrrrrr`, {
  me: [['napoleon', 7, 1], ['lannes', 7, 2]],
  foe: [['charles', 13, 1, 4], ['hohenzollern', 2, 1, 2], ['bellegarde', 2, 4, 2], ['rosenberg', 11, 6, 2], ['liechtenstein', 12, 3, 2], ['cannon', 5, 6, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['cannon', 12, 8], ['infantry', 6, 6, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['musket', 7, 7, 0, 'guard'], ['infantry', 2, 7], ['cavalry', 13, 8]],
  size: [6, 7], spots: [[6, 1], [8, 1], [6, 2], [8, 2], [7, 3]], choose: 'massena mouton bessieres rapp oudinot bertrand larrey lasalle sainthilaire',
  win: { reach: [[6, 10], [7, 10], [6, 11], [7, 11]], to: '로바우섬으로 가는 다리' }, victory: { title: '로바우섬으로 물러났다', verb: '물러남' },
  turns: [
    [1, [], L(null, '5월 22일, 나폴레옹이 적의 한가운데로 밀고 들어가 이기는가 싶던 순간, 오스트리아군이 띄워 보낸 불붙은 배가 불어난 강물을 타고 와 뒤쪽 다리를 통째로 쓸어 갔다.')],
    [3, [come('charles')], X('lannes', '탄약이 없다. 총검으로 버틴다. 폐하께서 먼저 건너셔야 한다.')],
    [5, [], S(null, '마지막 돌격을 막아 내다가 란이 죽을 상처를 입었다. 들것 곁을 지나던 황제는 옛 벗에게 몸을 던졌고, 그날 밤 손도 대지 않은 밥상 앞에서 눈물을 흘렸다.')],
  ],
});

// 바그람 첫날과 이튿날
export const wagram = fight('바그람 들판의 돌풍', 'austria', `
  f....f.......f
  ..........ccc.
  ........r.c...
  ...f....r.....
  .........r....
  ..............
  .........r....
  ...f....r.....
  ........r.c...
  ..........ccc.
  f....f.......f`, {
  me: [['napoleon', 1, 5]],
  foe: [['charles', 13, 5, 4, 'hold'], ['bellegarde', 11, 3, 2, 'hold'], ['nordmann', 7, 7, 2], ['hohenzollern', 11, 7, 2, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 6, 2], ['musket', 6, 8], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 9]],
  size: [6, 7], spots: [[2, 5], [3, 4], [3, 6], [2, 4], [2, 6], [1, 6]], choose: 'davout massena oudinot bernadotte eugene macdonald marmont bertrand larrey',
  win: 'nordmann bellegarde hohenzollern',
  turns: [
    [1, [], L(null, '나폴레옹은 로바우섬에 요새와 다리를 새로 놓고 6주를 기다렸다. 7월 4일 밤, 번개와 비 속에서 군대가 섬 동쪽으로 강을 건넜다.')],
    [3, [come('cavalry-1')], X('nordmann', '엔체르스도르프가 불타고 있다. 루스바흐 언덕으로 물러나라!')],
    [6, [come('hohenzollern', 'bellegarde')], X(null, '해 질 녘의 성급한 공격은 자기편끼리 총을 쏘는 어지러움 속에 끝났다.')],
  ],
});

export const wagramSecond = fight('백 문의 대포', 'austria', `
  ff...........ff
  f......f......f
  ...........cc..
  ..cc......c....
  ..c............
  .......f.......
  ...............
  ..c.......c....
  ..cc.......cc..
  .........f.....
  f......f......f
  ff...........ff`, {
  me: [['napoleon', 3, 5], ['macdonald', 5, 6]],
  foe: [['charles', 13, 5, 4, 'hold'], ['kollowrat', 9, 4, 3], ['liechtenstein', 9, 7, 2], ['klenau', 2, 10, 3], ['rosenberg', 11, 9, 2], ['infantry', 8, 5], ['infantry', 8, 6], ['cannon', 10, 5, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['musket', 9, 2], ['musket', 4, 11], ['cavalry', 11, 3], ['infantry', 13, 7, 0, 'hold']],
  size: [7, 8], spots: [[4, 4], [4, 7], [4, 5], [3, 7], [2, 5], [2, 6]], choose: 'drouot davout massena lauriston oudinot bessieres nansouty eugene lasalle',
  win: 'kollowrat rosenberg klenau charles',
  turns: [
    [1, [], X(null, '7월 6일 새벽, 오스트리아군이 먼저 쳤다. 클레나우가 왼쪽으로 돌아 다리까지 내려왔다.'), X('napoleon', '다부가 언덕에 오르면 이긴다. 그때까지 버텨라.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-2')], X(null, '로리스통과 드루오가 대포 백 문을 한 줄로 늘어세웠다. 들판 전체가 울렸다.')],
    [5, [come('infantry-3')], X('macdonald', '네모꼴로 뭉쳐 똑바로 나아간다. 서면 끝이다.')],
    [7, [startle('austria')], L(null, '저녁이 되어 카를 대공이 물러났다. 양쪽 모두 엄청난 피를 흘렸다.')],
  ],
});

// 츠나임. 마지막 싸움과 휴전
export const znaim = fight('츠나임의 천둥비', 'austria', `
  ff...ccc....ff
  f....c.c.....f
  .............f
  ..f......f....
  ..............
  .....f....c...
  ..........cc..
  rrrr..rrrrrrr.
  rrrr..rrrrrrr.
  ..............
  ...f.....f....
  ff..........ff`, {
  me: [['napoleon', 4, 10], ['massena', 5, 10], ['marmont', 1, 4]],
  foe: [['charles', 10, 1, 4, 'hold'], ['reuss', 6, 3, 2], ['bellegarde', 11, 5, 2], ['infantry', 4, 5], ['infantry', 5, 5], ['musket', 3, 6], ['musket', 7, 6], ['cannon', 6, 2, 0, 'guard'], ['cannon', 10, 5, 0, 'guard'], ['cavalry', 9, 2], ['infantry', 11, 1, 0, 'hold'], ['musket', 12, 2, 0, 'hold']],
  size: [6, 7], spots: [[4, 9], [5, 9], [1, 5], [6, 10]], choose: 'davout oudinot drouot nansouty eugene macdonald larrey bertrand percy',
  win: 'reuss bellegarde',
  turns: [
    [1, [], X(null, '7월 11일, 전날부터 츠나임에서 카를 대공과 싸우던 마르몽에게 마세나에 이어 황제가 합류했다.')],
    [3, [weaken(0.9, 'musket-1', 'musket-2')], X('massena', '비가 쏟아져 총이 나가지 않는다. 기병을 내보내라!')],
    [6, [come('infantry-3')], R(null, '츠나임에서 또 한 번 밀리자 대공이 휴전을 청했다. 7월 12일, 싸움터 한가운데를 흰 깃발을 든 장교들이 달렸다.')],
  ],
});
