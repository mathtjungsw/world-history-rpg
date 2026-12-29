import { C, E, G, H, X, come, fight, startle, weaken } from './kit.js';

import { commentary } from '../../stories/lines.js';

// 기원전 547~546년 무렵으로 추정하나 정확한 해는 이견이 있다. 크로이소스와 싸운 세 전투. 헤로도토스를 따르고, 이집트 보병과 전차는 『키루스의 교육』에서 가져왔다.

const pteriaSource = ['헤로도토스 · 역사 1.76', 'https://topostext.org/work/22#1.76'];

// 할리스강 너머 프테리아. 밤이 와서야 갈라선 두 군대
export const pteriaDusk = fight('프테리아의 해 질 녘', 'lydia', `
  fmm...f....mmf
  f...........mm
  ..............
  ...f......f...
  ......ff......
  ......ff......
  ...f......f...
  ..............
  f............f
  ff...f....f.ff`, {
  me: [['cyrus', 1, 4], ['harpagos', 2, 6]],
  foe: [['croesus', 12, 5, 2, 'hold'], ['lydiaRider', 10, 3, 3], ['ionianCaptain', 10, 6, 2, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 8], ['cavalry', 10, 7], ['spear', 9, 5, 0, 'guard'], ['archer', 11, 3, 0, 'guard']],
  names: { spear: '그리스 용병대' },
  size: [5, 7], spots: [[2, 3], [3, 5], [3, 2], [3, 7], [1, 6]], choose: 'oebaras hystaspes mazares pharnaspes spaco artabazos tabalos',
  win: 'lydiaRider ionianCaptain',
  moments: { 2: {
    title: '프테리아에서 쫓겨난 사람들',
    source: pteriaSource,
    detail: '적 그리스 용병대가 혼란에 빠져 한 차례 쉬어요. 리디아 기병대장과 이오니아 용병대장을 노리세요.',
  } },
  turns: [
    [1, [], H(null, '크로이소스가 할리스강을 건너 카파도키아로 들어왔다. 키루스는 행군하는 길에 군사를 더 모아 그 앞에 진을 쳤다.'), X('croesus', '신께서 말씀하셨다. 강을 건너면 큰 나라 하나가 무너진다고!'), G('아시아에서 가장 용맹하다는 리디아 기병이다. 창병을 앞에 세우고, 궁병에게 닿지 못하게 막아라.')],
    [2, [{ type: 'confuse', units: ['spear-1'] }],
      commentary(pteriaSource[0], null, '헤로도토스는 프테리아가 함락됐을 때 크로이소스가 주민을 노예로 팔고 인근 주민도 집에서 쫓아냈다고 전한다.'),
      X('harpagos', '저기 짐수레 사이로 보낸 정찰병이 돌아옵니다. 창을 든 자들이 길 한복판에 멈춰 섰답니다.'),
      X('cyrus', '수레가 빠져나갈 길은 비워 두시오. 창을 든 자들이 흩어지는 틈을 보겠소.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X('harpagos', '긴 창을 쥔 기병입니다. 우리 말이 저 창끝에 닿기 전에 화살로 줄이시지요.')],
    [6, [come('ionianCaptain', 'spear-1')], H(null, '키루스는 싸우기에 앞서 이오니아 사람들에게 크로이소스를 떠나라고 권했지만, 그들은 듣지 않았다.')],
    [9, [weaken(0.88, 'lydiaRider', 'ionianCaptain')], H(null, '싸움은 거칠었고 양쪽에서 많은 이가 쓰러졌다. 밤이 오자 어느 쪽도 이기지 못한 채 갈라섰다.')],
  ],
});

// 사르디스 앞 벌판. 짐을 내린 낙타 떼가 맨 앞에 선다
export const camelPlain = fight('짐을 내린 낙타', 'lydia', `
  f.....rr.....f
  ......rr......
  ..............
  ....f....f....
  ..............
  ..............
  ....f....f....
  ..............
  ......rr......
  f.....rr....ff`, {
  me: [['cyrus', 1, 4], ['harpagos', 2, 5]],
  foe: [['croesus', 12, 4, 3, 'hold'], ['lydiaRider', 10, 5, 3], ['egyptCaptain', 9, 4, 2, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 7], ['cavalry', 10, 3], ['spear', 10, 6, 1, 'guard'], ['chariot', 11, 2], ['archer', 11, 6, 0, 'hold']],
  names: { spear: '이집트 창병' },
  size: [6, 8], spots: [[2, 3], [3, 4], [3, 2], [3, 7], [1, 6], [1, 2]], choose: 'abradatas mazares hystaspes oebaras spaco hyroiades tabalos artabazos chrysantas',
  win: 'croesus',
  turns: [
    [1, [], H(null, '하르파고스의 꾀대로 키루스는 식량을 나르던 낙타의 짐을 모두 내리고 사람을 태워 맨 앞에 세웠다.'), H('cyrus', '다른 이는 아끼지 마라. 그러나 크로이소스만은, 맞서 싸우더라도 죽이지 마라.'), G('낙타를 앞세운다. 적이 한 차례 멈추는 동안 크로이소스의 지휘대를 노려라.')],
    [2, [startle('lydia')], H(null, '말들은 낙타를 보고 냄새를 맡자마자 돌아섰다. 크로이소스의 희망은 그 자리에서 무너졌다.'), X('harpagos', '낙타가 저렇게 늠름해 보이기는 처음입니다.')],
    [4, [come('lydiaRider', 'cavalry-1', 'cavalry-2')], H(null, '리디아 사람들은 겁쟁이가 아니었다. 말에서 뛰어내려 땅 위에서 페르시아 군대와 싸웠다.')],
    [6, [come('egyptCaptain', 'spear-1')], E(null, '이집트 보병만은 끝까지 물러서지 않았다. 키루스는 그 용기를 아껴, 무기를 든 채 자기 편이 되라고 권했다.')],
    [9, [weaken(0.88, 'croesus')], X('croesus', '강을 건너면 큰 나라가 무너진다고 했다. 어느 나라인지…… 왜 묻지 않았을까.')],
  ],
});

// 지키는 이가 없던 절벽. 투구를 주우러 내려온 병사가 길을 보여 주었다
export const sardisCliff = fight('사르디스의 절벽', 'lydia', `
  mmmmm.....fmm
  mm..cccccc..m
  m...cccccc..f
  ....cccccc...
  ....cccccc...
  f...cccccc...
  .............
  ..f........f.
  .............
  ff....f....ff`, {
  build: 'classic',
  me: [['cyrus', 4, 8], ['hyroiades', 2, 4]],
  foe: [['croesus', 7, 2, 3, 'hold'], ['sardisWarden', 6, 5, 3, 'guard'], ['pactyas', 8, 2, 1, 'hold'], ['spear', 5, 5, 1, 'guard'], ['spear', 8, 5, 1, 'guard'], ['archer', 7, 5, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['infantry', 5, 2, 0, 'guard'], ['cavalry', 11, 5]],
  size: [6, 8], spots: [[2, 5], [3, 6], [5, 7], [7, 8], [3, 8], [2, 3]], choose: 'harpagos oebaras mazares hystaspes spaco tabalos abradatas chrysantas artabazos',
  win: 'croesus',
  turns: [
    [1, [], H(null, '에워싼 지 열나흘째, 키루스는 성벽에 맨 먼저 오르는 사람에게 상을 주겠다고 알렸다.'), H('hyroiades', '어제 병사 하나가 떨어뜨린 투구를 주우러 저 절벽을 내려왔습니다. 내려온 길이면 올라갈 수도 있습니다.'), G('앞문은 단단하다. 한 무리는 앞에서 눈길을 끌고, 다른 무리는 히로이아데스 쪽에서 성안의 크로이소스를 노려라.')],
    [3, [come('cavalry-1', 'infantry-1')], C(null, '크테시아스는 오이바라스의 꾀로 성벽 둘레에 나무 인형을 세웠고, 그것을 군사로 안 사람들이 겁에 질렸다고 적었다.')],
    [5, [startle('lydia')], H(null, '옛 임금 멜레스는 사자를 안고 성벽을 돌며 액을 막았지만, 이곳은 너무 가팔라 걱정할 것이 없다며 지나쳤다.')],
    [8, [weaken(0.88, 'croesus', 'sardisWarden')], X('croesus', '절벽이 성을 지켜 준다고 믿었다. 나는 늘 지키지 않아도 되는 것만 지켰구나.')],
  ],
});
