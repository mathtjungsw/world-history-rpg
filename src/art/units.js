import { INK } from './palette.js';
import { corps } from '../battle/corps.js';
import { Pixels, flat, curve, ellipse, limb, shape } from './pixels.js';
import { CLERKS, HEADGEAR, SENGOKU, TURBANS, clerk, friar, scholar } from './headgear.js';
import { HEROES } from './heroes.js';
import { SHIPS } from './ships.js';
import { sail } from './doria-sail.js';
import * as modern from './units-modern.js';
import { camelSling } from './units-liyuanhao.js';
import { RUSIC } from './units-svyatoslav.js';
import { ORDONNANCE } from './units-charlesbold.js';
import { SUVANNA, hired, suvanna } from './units-bayinnaung.js';
import { BAYON, bayon, bayonHat, bronzed } from './units-khmer.js';
import { ASHURIC, ashuric, ashuricHat, lions, sunned } from './units-ashur.js';
import { ANDEAN, andean, andeanHat, weathered } from './units-inca.js';
import { aztec, aztecHat, isAztec } from './units-aztec.js';
import { MANDE, deep, mande, mandeHat } from './units-mande.js';
import { NILE, chariot, crown, nile, tanned, wild } from './units-nile.js';
import { TREBUCHET, trebuchet } from './units-baibars.js';
import { FRANKISH, frankishHat } from './units-frank.js';
import { INDIC, indic, indicHat } from './units-india.js';
import { IRANIC, iranicHat } from './units-persia.js';
import { WARRING } from './units-warring.js';
import { PELTS, ZHOU, chariot as zhouChariot, peltHat, zhouHelmet } from './units-zhou.js';
import { arm, body, cape, drawnBow, face, horse, legs, scales } from './unit-parts.js';

// 유닛은 오른쪽을 보도록 그리고, 플레이어의 상대는 좌우를 뒤집는다.
// 발끝은 y=85 근처에 맞춰 아래쪽 병력 막대와 겹치지 않게 한다.

// 지중해 쪽 진영은 투구와 방패, 옷차림이 다르다.
const WEST = new Set([INK.carthage, INK.rome, INK.tribe, INK.macedon, INK.greek, INK.gaul, INK.pompey, INK.egypt, INK.numidia, INK.seleucid]);

// 내전에서는 양쪽이 모두 로마 군단이고, 갈리아 사람은 부족과 같은 머리와 방패를 쓴다.
const ROMAN = new Set([INK.rome, INK.pompey]);
const TRIBAL = new Set([INK.tribe, INK.gaul]);

// 카르타고는 고깔 투구, 로마는 솔을 단 투구, 부족은 긴 머리와 뿔 투구를 쓴다.
function westHelmet(p, team, general) {
  const metal = TRIBAL.has(team) ? INK.iron : INK.bronze;
  if (TRIBAL.has(team)) p.paint(curve([[28, 24], [22, 38], [20, 54], [30, 56], [38, 48], [40, 28]]), INK.ginger, { tone: 0.3, detail: (x) => (Math.floor(x) % 4 === 0 ? -1 : 0.2) });
  if (ROMAN.has(team) && general) {
    p.paint(curve([[62, 12], [54, 3], [38, 1], [24, 7], [14, 22], [14, 36], [22, 32], [30, 18], [46, 11]], { round: 0.5 }), team, { tone: 0.3, detail: (x, y) => (Math.floor(x * 0.7 + y) % 5 === 0 ? -1 : 0.2) });
  } else if (ROMAN.has(team)) {
    for (const [x, turn] of [[39, -16], [46, 0], [53, 16]]) p.paint(ellipse(x, 5, 2.8, 8, turn), team, { tone: 0.4 });
  } else if (team === INK.carthage && general) {
    p.paint(curve([[46, 6], [32, 2], [17, 9], [6, 26], [8, 42], [16, 32], [26, 20], [42, 13]], { round: 0.5 }), team, { tone: 0.4, detail: (x, y) => (Math.floor(x + y) % 6 === 0 ? -1.1 : 0.2) });
  }
  if (TRIBAL.has(team)) {
    p.paint(curve([[34, 14], [24, 8], [20, 1], [30, 2], [40, 9]]), INK.cream, { tone: 0.2 }).paint(curve([[56, 11], [66, 6], [70, 1], [60, 1], [50, 7]]), INK.cream);
  }
  p.paint(curve([[28, 27], [28, 42], [33, 49], [39, 47], [38, 38], [40, 28]]), metal, { tone: -0.2 });
  p.paint(ellipse(47, 25, 20, 17), metal, { clip: (x, y) => y < 28 });
  if(ROMAN.has(team)) {
    p.line(metal,4,31,21,41,13,2).line(metal,4,41,13,51,12,2);
    p.line(metal,3,31,33,36,42,2).dot(INK.bronze,4,32,31,3,3);
  }
  if (team === INK.carthage) p.paint(curve([[34, 14], [44, 1], [50, 1], [60, 14]], { round: 0.8 }), metal, { edge: false });
  p.paint(limb(28, 28, 2.6, 68, 27, 2.6), TRIBAL.has(team) ? INK.bronze : team, { tone: 0.6 });
}

// 초원의 군사는 털을 두른 모자와 뾰족한 투구를 쓰고 머리를 땋아 내린다.
const RIDERS = new Set([INK.mongol, INK.steppe, INK.yuan, INK.turk, INK.jochi]);
const fur = (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1.1 : 0.4);

function riderHelmet(p, team, general) {
  p.paint(curve([[31, 30], [24, 40], [23, 52], [30, 57], [36, 49], [37, 34]]), INK.hair, { tone: 0.5, detail: (x, y) => (Math.floor(y) % 5 === 0 ? -1 : 0.2) });
  if (general) {
    p.paint(curve([[46, 4], [36, -1], [22, 3], [14, 16], [18, 25], [24, 15], [34, 9], [46, 10]]), INK.cream, { tone: 0.3, detail: (x, y) => (Math.floor(x + y) % 5 === 0 ? -1.2 : 0.2) });
    p.paint(shape([[29, 24], [35, 12], [45, 3], [50, 3], [59, 12], [66, 24]], { round: 0.8 }), INK.iron, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0) });
    p.paint(limb(47, 6, 2, 47, -1, 1.4), INK.bronze, { tone: 0.8 }).paint(ellipse(55, 17, 3.4, 3.4), INK.bronze, { tone: 0.9 });
  } else {
    p.paint(shape([[29, 24], [36, 11], [47, 3], [58, 11], [66, 24]], { round: 0.8 }), team, { tone: 0.4, detail: (x) => (Math.floor(x) % 9 === 0 ? -1 : 0) }).paint(ellipse(47, 4, 3, 3), INK.bronze, { tone: 0.8 });
  }
  p.paint(limb(28, 26, 5, 67, 25, 5), team === INK.mongol ? INK.hide : INK.leather, { tone: 0.5, detail: fur });
}

// 호라즘은 터번을 두르고, 장수는 그 위로 투구 끝이 솟는다.
function turban(p, team, general) {
  if (general) p.paint(shape([[34, 16], [47, -1], [60, 16]], { round: 0.8 }), INK.bronze, { tone: 0.6 }).paint(limb(47, 3, 1.6, 47, -2, 1.4), INK.bronze, { tone: 1 });
  p.paint(curve([[30, 28], [22, 36], [18, 50], [24, 52], [32, 42], [36, 30]]), INK.cream, { tone: -0.2 });
  p.paint(curve([[25, 26], [27, 14], [38, 8], [56, 8], [68, 15], [70, 26], [58, 30], [36, 30]]), INK.cream, { tone: 0.4, detail: (x, y) => (Math.floor(y + x * 0.35) % 6 === 0 ? -1.4 : 0.1) });
  p.paint(limb(30, 27, 2.4, 67, 26, 2.4), team, { tone: 0.6 }).paint(ellipse(59, 17, 3.4, 4), team, { tone: 0.8 });
}

// 여진은 털모자, 조선 병사는 챙 넓은 전립, 왜군 병사는 삿갓처럼 생긴 진가사를 쓴다.
function hat(p, team) {
  if (team === INK.jurchen) {
    p.paint(ellipse(47, 22, 18, 14), team, { clip: (x, y) => y < 28 }).paint(limb(28, 27, 6, 66, 26, 6), INK.leather, { tone: 0.3, detail: (x, y) => (Math.floor(x * 1.7 + y) % 4 === 0 ? -1 : 0.4) });
    p.paint(curve([[28, 29], [24, 40], [28, 52], [36, 48], [36, 32]]), INK.leather, { detail: (x, y) => (Math.floor(x + y * 1.7) % 4 === 0 ? -1 : 0.4) }).paint(ellipse(47, 7, 4, 4), INK.rome);
  } else if (team === INK.joseon) {
    p.paint(ellipse(47, 26, 27, 5.5), INK.black, { tone: 0.9 }).paint(ellipse(47, 19, 15, 12), INK.black, { clip: (x, y) => y < 26, tone: 0.7 });
    p.paint(limb(33, 23, 2, 61, 23, 2), team, { tone: 0.8 }).paint(ellipse(47, 6, 3, 5), INK.rome, { tone: 0.6 });
  } else {
    p.paint(shape([[47, 5], [74, 27], [66, 31], [28, 31], [20, 27]], { round: 0.8 }), INK.black, { tone: 0.9 }).paint(ellipse(52, 21, 5, 5), team, { tone: 0.6 });
  }
}

function helmet(p, team, general) {
  if (modern.MODERN.has(team)) {
    modern.modernHat(p, team, general);
    return;
  }
  if (NILE.has(team)) {
    crown(p, team, general);
    return;
  }
  if (isAztec(team)) {
    aztecHat(p, team, general);
    return;
  }
  if (ANDEAN.has(team)) {
    andeanHat(p, team, general);
    return;
  }
  if (ASHURIC.has(team)) {
    ashuricHat(p, team, general);
    return;
  }
  if (BAYON.has(team)) {
    bayonHat(p, team, general);
    return;
  }
  if (MANDE.has(team)) {
    mandeHat(p, team, general);
    return;
  }
  if (HEADGEAR.has(team)) {
    HEADGEAR.get(team)(p, team, general);
    return;
  }
  if (IRANIC.has(team)) {
    iranicHat(p, team, general);
    return;
  }
  if (INDIC.has(team)) {
    indicHat(p, team, general);
    return;
  }
  if (FRANKISH.has(team)) {
    frankishHat(p, team, general);
    return;
  }
  if (WARRING.has(team)) {
    WARRING.get(team)(p, team, general);
    return;
  }
  if (ZHOU.has(team) || PELTS.has(team)) {
    (ZHOU.has(team) ? zhouHelmet : peltHat)(p, team, general);
    return;
  }
  if (RIDERS.has(team)) {
    riderHelmet(p, team, general);
    return;
  }
  if (team === INK.khwarezm) {
    turban(p, team, general);
    return;
  }
  if ([INK.jurchen, INK.joseon, INK.wa, INK.waegu].includes(team) && !general) {
    hat(p, team);
    return;
  }
  if (WEST.has(team)) {
    westHelmet(p, team, general);
    return;
  }
  if (general) {
    p.paint(curve([[44, 12], [36, 4], [22, 4], [10, 14], [8, 26], [15, 20], [24, 16], [34, 17]], { round: 0.5 }), team, {
      detail: (x, y) => (Math.floor(x + y) % 7 === 0 ? -1.2 : 0.2),
    });
  }
  p.paint(curve([[27, 27], [27, 42], [32, 50], [40, 49], [38, 38], [40, 28]]), INK.iron, { detail: scales });
  p.paint(ellipse(47, 25, 20.5, 17), INK.iron, { clip: (x, y) => y < 29, detail: (x) => (Math.floor(x + 1) % 9 === 0 ? -1.2 : 0) });
  p.paint(limb(28, 29, 2.6, 67, 28, 2.6), general?INK.bronze:INK.iron);
  const rim=general?INK.bronze:INK.steel;
  p.line(rim,3,28,27,66,26);
  p.line(rim,2,43,10,41,24,2);
  for(let x=31;x<=64;x+=8) p.dot(rim,4,x,28,2,2);
  p.line(INK.iron,0,35,31,37,43,2).line(INK.iron,3,31,33,33,42);
  if (general) {
    p.paint(limb(46, 9, 3.2, 46, 5, 2.2), INK.bronze);
    p.paint(ellipse(58, 23, 4, 4), INK.bronze, { tone: 0.6 });
  } else {
    p.paint(ellipse(46, 7, 5, 4.5), team);
  }
}

function headband(p, team, general) {
  if (SENGOKU.has(team) || RIDERS.has(team) || RUSIC.has(team) || ORDONNANCE.has(team) || ASHURIC.has(team) || BAYON.has(team) || SUVANNA.has(team) || PELTS.has(team) || IRANIC.has(team) || INDIC.has(team) || FRANKISH.has(team) || [INK.bahri, INK.cairo, INK.ilkhan, INK.templar, INK.hospitaller, INK.teutonic, INK.antioch, INK.cilicia, INK.krym, INK.kozak, INK.vasa, INK.oldenburg, INK.muscovy, INK.rzecz, INK.ferdinand, INK.liga, INK.tercio, INK.kaiser, INK.corsair, INK.algiers, INK.cleves, INK.lily, INK.schmalk, INK.bijapur, INK.portugal, INK.abbasid, INK.umayyad, INK.sogd, INK.syria, INK.manju, INK.daming, INK.wokou, INK.haidao, INK.dayan, INK.huihe, INK.tubo, INK.beifu, INK.wudou, INK.huanchu, INK.tuoba, INK.rouran, INK.helian, INK.juqu, INK.hedong, INK.houliang, INK.saracen, INK.khwarezm, INK.persia, INK.india, INK.babur, INK.uzbek, INK.rajput, INK.ayyubid, INK.fatimid, INK.zengid, INK.nizari, INK.frank, INK.crusader, INK.valois, INK.england, INK.burgundy, INK.angevin, INK.plantagenet, INK.aquitaine, INK.capet, INK.cyprus, INK.messina, INK.osman, INK.hungary, INK.hospital, INK.habsburg, INK.safavid, INK.sur, INK.byzantium, INK.sasan, INK.parthia, INK.hatra, INK.palmyra, INK.vandal, INK.goth, INK.mutiny, INK.timur, INK.iran, INK.georgia, INK.daiviet, INK.yuejia, INK.daqi, INK.dongting, INK.tangut, INK.dasong, INK.wanyan, INK.beiqi, INK.chen, INK.jiangnan, INK.hanwang, INK.wugu, INK.mithrid].includes(team) || modern.MODERN.has(team)) {
    helmet(p, team, false);
    return;
  }
  const west = WEST.has(team);
  const hair = TRIBAL.has(team) ? INK.ginger : INK.hair;
  if (!west) p.paint(ellipse(45, 8, 6.5, 6), INK.hair);
  p.paint(ellipse(46, 26, 20, 17), hair, { clip: (x, y) => y < 30 - (x - 46) * 0.12 || x < 35, tone: 0.3 });
  if (!west) p.paint(limb(44, 13, 2.4, 49, 12, 2.4), general ? INK.bronze : team);
  else for (const [x, y] of [[33, 14], [41, 10], [50, 10], [58, 15]]) p.paint(ellipse(x, y, 6, 5), hair, { tone: 0.6 });
  p.paint(curve([[30, 27], [18, 30], [10, 40], [16, 40], [24, 36], [31, 33]]), team);
  p.paint(limb(28, 28, 3, 66, 27, 3), team, { tone: 0.4 });
}

function infantry(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  body(p, team, general ? INK.bronze : INK.iron);
  if (['wind','strike','cheer'].includes(p.pose)) {
    face(p);
    helmet(p, team, general);
    const down=p.pose==='strike';
    const x=down?78:69, y=down?55:35;
    arm(p,team,[62,53],[x,y]);
    p.paint(limb(x,y,3,down?93:80,down?69:4,2),INK.steel);
    p.line(INK.steel,4,x,y,down?94:81,down?67:4,2);
    p.line(INK.bronze,3,x-5,y+(down?5:-3),x+6,y+(down?-5:2),3);
  } else {
  // 창
  p.paint(limb(77, 20, 1.7, 77, 84, 1.7), INK.leather, { tone: 0.8 });
  p.paint(curve([[76,18],[67,21],[63,28],[71,26],[69,32],[78,24]]),team,{tone:.35});
  p.line(INK.leather,4,76,23,76,80);
  p.paint(ellipse(77, 21, 4.5, 5), team);
  p.paint(shape([[77, 1], [82, 11], [79, 18], [75, 18], [72, 11]], { round: 0.9 }), INK.steel);
  face(p);
  helmet(p, team, general);
  arm(p, team, [62, 53], [76, 60]);
  p.line(INK.steel,4,77,4,77,16).line(INK.steel,1,78,9,78,15);
  p.line(INK.bronze,3,74,23,79,23,2);
  }
  // 방패
  if (ROMAN.has(team)) {
    p.paint(shape([[16, 40], [30, 36], [44, 40], [44, 78], [30, 82], [16, 78]], { round: 0.9 }), INK.bronze);
    p.paint(shape([[19, 43], [30, 39], [41, 43], [41, 75], [30, 79], [19, 75]], { round: 0.9 }), team, { tone: 0.3 });
    for(const x of [20,38]) for(const y of [45,71]) p.dot(INK.bronze,4,x,y,2,2);
    p.line(INK.bronze,4,20,43,30,40).line(INK.bronze,4,30,40,39,43);
    // 군단병의 방패에 양쪽 금빛 날개를 그린다.
    for (const s of [-1,1]) for (let i=0;i<3;i++) {
      p.paint(limb(30+s*4,56+i*4,1.3,30+s*(10-i),48+i*5,1.4), INK.bronze, { tone: .8 });
    }
    p.paint(limb(30, 45, 1.6, 30, 73, 1.6), INK.bronze, { tone: 0.4 }).paint(ellipse(30, 59, 5, 6), INK.bronze, { tone: 0.6 });
    return;
  }
  if (TRIBAL.has(team)) {
    p.paint(ellipse(30, 60, 13, 22), INK.leather).paint(ellipse(30, 60, 10.5, 19), team, { tone: 0.3 });
    p.paint(limb(30, 46, 2, 30, 74, 2), INK.iron, { tone: 0.5 }).paint(ellipse(30, 60, 4.6, 5), INK.iron, { tone: 0.8 });
    return;
  }
  p.paint(ellipse(30, 63, 14, 16), INK.bronze);
  p.paint(ellipse(30, 63, 11, 13), team, { tone: 0.3 });
  for(const [dx,dy] of [[0,11],[0,-11],[9,0],[-9,0]]) {
    p.dot(INK.bronze,4,29+dx,62+dy,2,2);
    p.line(INK.bronze,2,30+dx*.8,63+dy*.8,30+dx*.42,63+dy*.42);
  }
  p.paint(ellipse(30, 63, 4.4, 4.8), INK.bronze, { tone: 0.5 });
}

function archer(p, team, general, branch) {
  if (general) cape(p, team);
  // 화살통
  const arrows = team === INK.wa ? [] : [[17, 35], [22, 33], [27, 34]];
  if (arrows.length) p.paint(limb(25, 47, 6, 34, 67, 5), INK.leather);
  for (const [x, y] of arrows) {
    p.line(INK.leather, 3, x, y, x + 3, y + 10, 1);
    p.paint(ellipse(x, y, 2.4, 4), INK.cream);
  }
  legs(p);
  body(p, team, INK.leather);
  const pull=p.pose==='wind'?39:p.pose==='strike'?72:60;
  arm(p, team, [36, 54], [pull-3, 59]);
  face(p);
  if (branch === 'cross' || branch === 'javelin') {
    helmet(p, team, general);
    if (branch === 'cross') {
      p.paint(limb(42,65,4,87,46,3),INK.leather);
      p.paint(curve([[56,31],[75,45],[82,70],[71,50]]),INK.steel);
      p.paint(limb(53,58,1,92,43,1),INK.cream);
    } else {
      p.paint(limb(34,82,2,85,22,2),INK.leather);
      p.paint(shape([[78,26],[92,14],[85,31]]),INK.steel);
    }
    arm(p,team,[62,53],[71,54]);
    return;
  }
  if (team === INK.wa) {
    // 조총
    hat(p, team);
    p.paint(limb(54, 60, 3.6, 70, 55, 2.8), INK.leather, { tone: 0.5 }).paint(limb(66, 55, 2, 93, 48, 1.8), INK.iron, { tone: 0.5 });
    p.paint(ellipse(72, 50, 2.4, 2.4), INK.dawn, { tone: 2 });
    arm(p, team, [62, 53], [76, 56]);
    return;
  }
  headband(p, team, general);
  // 활과 화살
  const bow = [[73, 24], [82, 33], [86, 45], [86, 57], [82, 69], [73, 78]];
  p.line(INK.cream, 4, 73, 25, pull, 57).line(INK.cream, 4, pull, 57, 73, 77);
  bow.slice(1).forEach(([x, y], i) => p.paint(limb(bow[i][0], bow[i][1], 2.6, x, y, 2.6), INK.bronze, { edge: false }));
  for(const [x,y] of [[76,29],[84,43],[84,60],[76,72]]) p.dot(INK.leather,0,x,y,4,3);
  if(p.pose!=='strike') {
  p.line(INK.cream, 3, pull-2, 56, 90, 51, 2);
  p.paint(shape([[95, 50], [87, 47], [88, 55]], { round: 0 }), INK.steel, { tone: 0.5 });
  }
  arm(p, team, [62, 53], [83, 52]);
}

// 두 손으로 긴 창(사리사)을 겨누고, 작은 방패는 목에 건다.
// 소가죽 방패, 짧은 창, 머리띠. 샤카 편 두 진영에 공통으로 사용한다.
function nguni(p,team,general,type){
  legs(p);
  p.paint(curve([[32,44],[62,44],[58,65],[67,76],[29,76],[37,65]]),INK.leather);
  p.paint(limb(33,50,3,62,65,3),team,{tone:1});
  face(p);
  p.paint(ellipse(47,19,20,12),INK.hair);
  p.paint(limb(28,24,4,67,22,4),team,{tone:1});
  if (general) p.paint(ellipse(33,11,3,10,-20),INK.cream);
  arm(p,INK.skin,[59,50],[70,58]);
  if (type==='archer') drawnBow(p,72,51,0,{size:.8});
  else {
    p.paint(limb(65,74,2,78,33,2),INK.leather);
    p.paint(limb(78,33,4,84,16,.4),INK.steel);
    p.paint(ellipse(29,58,14,24,-8),team);
    for(const dy of [-11,-4,4,11]) p.paint(limb(21,58+dy,1,36,56+dy,2),INK.cream);
    p.paint(limb(26,33,2,32,82,2),INK.leather);
  }
  p.recolor(deep);
}
function spear(p, team, general) {
  // 팔랑크스의 뒤 대열을 겹친 장창으로 표현한다.
  if (team === INK.macedon) for (const x of [44,60]) {
    p.paint(limb(x,77,1.5,x+26,13,1.5), INK.leather);
    p.paint(shape([[x+30,3],[x+30,14],[x+22,12]]), INK.steel);
  }
  if (general) cape(p, team);
  legs(p);
  body(p, team, general ? INK.bronze : [INK.macedon, INK.greek, INK.seleucid].includes(team) ? INK.cream : INK.leather);
  face(p);
  helmet(p, team, general);
  if(p.pose==='strike'){
    p.paint(limb(6,56,2,89,50,2),INK.leather);
    p.paint(shape([[95,49],[81,46],[82,55]]),INK.steel);
    p.line(team,2,78,48,78,56,4);
  } else {
  // 화면을 비스듬히 가로지르는 창과 뒤끝의 청동 물미
  p.paint(limb(3, 74, 1.9, 88, 25, 1.7), INK.leather, { tone: 0.9 }).paint(limb(2, 75, 2.4, 9, 71, 2.2), INK.bronze, { tone: 0.8 });
  p.paint(shape([[96, 20], [90, 29], [83, 31], [84, 23]], { round: 0.8 }), INK.steel, { tone: 0.6 }).paint(ellipse(81, 29, 3.2, 3.2), team, { tone: 0.6 });
  }
  p.paint(ellipse(37, 61, 13, 13), INK.bronze).paint(ellipse(37, 61, 10, 10), team, { tone: 0.3 });
  for (let i = 0; i < 8; i += 1) p.line(INK.bronze, 4, 37 + Math.cos(i * 0.785) * 4, 61 + Math.sin(i * 0.785) * 4, 37 + Math.cos(i * 0.785) * 8, 61 + Math.sin(i * 0.785) * 8, 1);
  p.paint(ellipse(37, 61, 3.4, 3.4), INK.bronze, { tone: 0.9 });
  arm(p, team, [61, 53], p.pose==="strike"?[72,51]:[68, 38]);
}

// 발끝까지 내려오는 옷
function gown(p, ink, team) {
  p.paint(ellipse(41, 83, 7, 3.4), INK.black).paint(ellipse(56, 83, 7, 3.4), INK.black, { tone: 0.4 });
  p.paint(curve([[37, 47], [59, 47], [65, 62], [69, 80], [58, 82], [48, 80], [38, 82], [27, 80], [31, 62]]), ink, {
    detail: (x) => (Math.floor(x) % 8 === 0 ? -1 : 0),
  });
  p.paint(shape([[42, 47], [48, 60], [54, 47]], { round: 0.3 }), INK.cream);
  p.paint(limb(33, 65, 2.8, 63, 65, 2.8), team, { tone: 0.4 }).paint(limb(48, 66, 2.4, 46, 78, 2), team, { tone: 0.6 });
}

// 두루마리와 횃불을 든 지중해 쪽 책사
function engineer(p, team, general) {
  gown(p, INK.cream, team);
  p.paint(curve([[34, 47], [46, 48], [58, 62], [66, 80], [54, 80], [42, 66], [32, 60]]), team, { detail: (x, y) => (Math.floor(x - y * 0.5) % 7 === 0 ? -1 : 0) });
  p.paint(limb(36, 54, 6, 29, 65, 4.6), INK.cream, { tone: -0.2 });
  p.paint(limb(22, 60, 4, 38, 68, 4), INK.bamboo, { tone: 0.8 }).paint(ellipse(21, 59.5, 3, 5, 20), INK.bamboo, { tone: -0.6 });
  face(p);
  const hair = TRIBAL.has(team) ? INK.ginger : INK.hair;
  p.paint(ellipse(46, 25, 20, 16), hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 34, tone: 0.3 });
  for (const [x, y] of [[32, 14], [41, 9], [51, 9], [60, 15]]) p.paint(ellipse(x, y, 6, 5), hair, { tone: 0.6 });
  p.paint(limb(28, 25, 2, 65, 23, 2), general ? INK.bronze : team, { tone: 0.8 });
  p.paint(curve([[44, 45], [54, 46], [63, 42], [62, 52], [54, 57], [46, 52]]), hair, { tone: 0.4 });
  p.paint(limb(77, 74, 2.6, 78, 34, 3.4), INK.leather, { tone: 0.6 }).paint(limb(73, 35, 2, 83, 35, 2), general ? INK.bronze : team, { tone: 0.6 });
  p.paint(curve([[70, 32], [68, 22], [74, 18], [77, 4], [83, 15], [89, 22], [86, 32]]), INK.dawn, { tone: 0.9 });
  p.paint(curve([[74, 32], [74, 25], [78, 15], [82, 25], [82, 32]]), INK.dawn, { tone: 2.6, edge: false });
  arm(p, INK.cream, [61, 54], [76, 60]);
}

// 모닥불 계책을 낸 초원의 책사. 횃불을 든다.
function firekeeper(p, team, general) {
  gown(p, team, INK.bronze);
  p.paint(limb(37, 49, 4.4, 59, 49, 4.4), INK.hide, { tone: 0.5, detail: fur }).paint(limb(36, 54, 6, 29, 65, 4.6), team, { tone: -0.2 });
  p.paint(ellipse(28, 66, 4.4, 4.2), INK.skin, { tone: 0.2 });
  face(p);
  p.paint(curve([[52, 45], [58, 46], [58, 55], [54, 59], [51, 52]]), INK.hair, { tone: 0.4 });
  riderHelmet(p, team, general);
  p.paint(limb(77, 80, 2.4, 77, 36, 3.2), INK.leather, { tone: 0.6 }).paint(limb(73, 36, 2.2, 82, 36, 2.2), general ? INK.bronze : team, { tone: 0.6 });
  p.paint(curve([[69, 34], [67, 24], [73, 19], [76, 5], [82, 16], [88, 23], [85, 34]]), INK.dawn, { tone: 0.9 });
  p.paint(curve([[73, 34], [73, 27], [77, 17], [81, 27], [81, 34]]), INK.dawn, { tone: 2.6, edge: false });
  arm(p, team, [61, 54], [76, 60]);
}

// 깃털 부채를 든 책사
function strategist(p, team, general) {
  if (RIDERS.has(team)) {
    firekeeper(p, team, general);
    return;
  }
  if (WEST.has(team)) {
    engineer(p, team, general);
    return;
  }
  gown(p, team, INK.bronze);
  p.paint(limb(36, 54, 6, 29, 65, 4.6), team, { tone: -0.2 });
  // 허리에 낀 죽간
  p.paint(shape([[22, 60], [35, 57], [37, 69], [24, 72]], { round: 0.5 }), INK.bamboo, { detail: (x) => (Math.floor(x) % 3 === 0 ? -1.2 : 0) });
  face(p);
  if (TURBANS.has(team)) scholar(p, team, general);
  else if (CLERKS.has(team)) clerk(p, team, general);
  else if (IRANIC.has(team) || INDIC.has(team) || FRANKISH.has(team) || team === INK.persia || team === INK.manju) helmet(p, team, general);
  else {
    p.paint(ellipse(46, 25, 20, 16), INK.hair, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 34, tone: 0.3 });
    p.paint(shape([[30, 18], [33, 2], [58, 2], [62, 18]], { round: 0.6 }), INK.black, { tone: 0.8 });
    p.paint(limb(28, 19, 2.6, 64, 19, 2.6), general ? INK.bronze : team, { tone: 0.6 });
  }
  p.paint(curve([[56, 45], [61, 46], [60, 56], [56, 60], [54, 53]]), INK.hair, { tone: 0.4 });
  p.paint(limb(76, 62, 1.8, 78, 46, 1.8), INK.leather);
  for (const [x, y, turn] of [[66, 34, -38], [73, 28, -14], [82, 28, 12], [89, 34, 36]]) p.paint(ellipse(x, y, 4.8, 13, turn), INK.cream, { tone: 0.5 });
  p.paint(ellipse(78, 45, 5, 4), general ? INK.bronze : team, { tone: 0.6 });
  arm(p, team, [61, 54], [75, 60]);
}

// 약초와 약을 지닌 의원
function healer(p, team, general) {
  // 등에 진 약상자
  p.paint(shape([[14, 44], [34, 42], [35, 68], [15, 70]], { round: 0.7 }), INK.leather, { tone: 0.3 });
  p.line(INK.bronze, 3, 15, 53, 34, 51, 2).line(INK.bronze, 3, 15, 61, 34, 59, 2);
  gown(p, INK.cream, team);
  p.paint(limb(37, 48, 3.4, 59, 48, 3.4), team, { tone: 0.5 });
  face(p);
  if (RIDERS.has(team)) riderHelmet(p, team, false);
  else if (TURBANS.has(team)) scholar(p, team, general);
  else if (CLERKS.has(team)) friar(p, general);
  else if (IRANIC.has(team) || INDIC.has(team) || FRANKISH.has(team) || team === INK.persia) helmet(p, team, false);
  else {
    p.paint(ellipse(46, 24, 20, 16.5), INK.cream, { clip: (x, y) => y < 29 - (x - 46) * 0.12 || x < 32, tone: 0.2 });
    p.paint(limb(28, 27, 3, 66, 26, 3), team, { tone: 0.6 });
  }
  if (RIDERS.has(team)) p.paint(ellipse(56, 16, 3.6, 3.6), general ? INK.bronze : INK.cream, { tone: 0.9 });
  else if (!WEST.has(team) && !TURBANS.has(team) && !CLERKS.has(team) && !IRANIC.has(team) && !INDIC.has(team) && !FRANKISH.has(team) && team !== INK.persia) p.paint(ellipse(33, 9, 6, 5), general ? INK.bronze : team, { tone: 0.5 });
  else if (general && WEST.has(team)) p.paint(ellipse(48, 18, 4.5, 4.5), INK.bronze, { tone: 0.8 });
  // 허리에 찬 호리병
  p.paint(ellipse(35, 71, 5.4, 5.6), INK.bamboo, { tone: 0.6 }).paint(ellipse(35, 63.5, 3.4, 3.6), INK.bamboo, { tone: 0.8 });
  // 약초를 묶은 지팡이
  p.paint(limb(77, 24, 1.9, 77, 84, 1.9), INK.leather, { tone: 0.8 });
  for (const [x, y, turn] of [[69, 20, -50], [77, 12, 0], [85, 20, 50]]) p.paint(ellipse(x, y, 5, 10, turn), INK.leaf, { tone: 0.9 });
  p.paint(limb(73, 28, 2.4, 81, 28, 2.4), team, { tone: 0.8 });
  arm(p, INK.cream, [62, 53], [76, 60]);
}

function cavalry(p, team, general) {
  horse(p, team, general ? INK.black : INK.horse);
  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  body(p, team, general ? INK.bronze : INK.iron);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.5 });
  p.place(0.74, 5, 0);
  face(p);
  helmet(p, team, general);
  p.place();
  if(p.pose==='strike'){
    p.paint(limb(22,46,2,87,42,2),INK.leather);
    p.paint(shape([[95,41],[82,37],[83,46]]),INK.steel);
  } else {
  // 긴 창
  p.paint(limb(28, 58, 1.7, 86, 20, 1.7), INK.leather, { tone: 0.8 });
  p.paint(ellipse(83, 22, 4, 4), team);
  p.paint(shape([[95, 13], [90, 23], [84, 21], [87, 15]], { round: 0.8 }), INK.steel);
  }
  arm(p.place(0.74, 5, 0), team, [58, 53], [66, 60]);
  p.place();
}

// 달리는 말 위에서 활을 당긴다.
function horsearcher(p, team, general) {
  horse(p, team, general ? INK.hide : INK.ginger, { mane: general ? INK.black : INK.hair });
  // 안장에 찬 화살통
  p.paint(limb(27, 42, 4.6, 33, 58, 4), INK.leather, { tone: 0.5 });
  for (const [x, y] of [[21, 31], [25, 29], [29, 30]]) p.line(INK.leather, 3, x, y, x + 2, y + 10, 1).paint(ellipse(x, y, 2, 3.4), INK.cream);
  p.place(0.74, 5, 0);
  if (general) cape(p, team);
  body(p, team, general ? INK.bronze : INK.leather);
  p.place();
  p.paint(limb(43, 54, 5, 49, 64, 4), INK.leather).paint(ellipse(51, 68, 5.6, 3.4), INK.black, { tone: 0.5 });
  p.place(0.74, 5, 0);
  face(p);
  helmet(p, team, general);
  p.place();
  const [x, y] = drawnBow(p, 79, 32, -12, { size: 0.9 });
  p.paint(limb(37, 42, 4.4, x, y, 3.6), team, { tone: -0.2 }).paint(ellipse(x, y, 3.2, 3.1), INK.skin, { tone: 0.4 });
  p.paint(limb(52, 43, 4.2, 75, 34, 3.4), team, { tone: 0.2 }).paint(ellipse(78, 33, 3.3, 3.2), INK.skin, { tone: 0.5 });
}

// 몰이꾼을 태운 전투 코끼리. 장수로 나오는 수루스는 엄니 하나가 부러졌다.
function elephant(p, team, general) {
  const wrinkle = (x, y) => (Math.floor(y + Math.sin(x * 0.4) * 1.5) % 7 === 0 ? -0.8 : 0.1);
  const leg = (x, tone) => {
    p.paint(limb(x, 60, 9, x + 1, 80, 7), INK.hide, { tone, detail: wrinkle });
    for (const dx of [-4, 1, 6]) p.dot(INK.cream, 3, x + dx - 1, 82, 3, 3);
  };
  p.paint(curve([[12, 40], [5, 48], [4, 62], [7, 70], [10, 68], [9, 56], [16, 46]]), INK.hide, { tone: -0.5 });
  leg(30, -1.2);
  leg(66, -1.2);
  p.paint(ellipse(42, 50, 34, 21), INK.hide, { detail: wrinkle });
  leg(18, -0.1);
  leg(54, -0.1);
  // 코와 엄니
  p.paint(limb(80, 46, 8, 88, 60, 5.6), INK.hide, { detail: wrinkle });
  p.paint(limb(88, 60, 5.6, 85, 74, 4), INK.hide, { tone: -0.2, detail: wrinkle }).paint(limb(85, 74, 4, 90, 80, 3.2), INK.hide, { tone: 0.2 });
  p.paint(ellipse(73, 38, 16, 17), INK.hide, { tone: 0.2 });
  p.paint(limb(80, 53, 3.4, general ? 86 : 92, general ? 57 : 62, general ? 3 : 2), INK.cream, { tone: 0.6 });
  if (!general) p.paint(limb(92, 62, 2, 95, 56, 1.2), INK.cream, { tone: 0.8 });
  p.dot(INK.hair, -1, 80, 36, 4, 4).dot(INK.cream, 4, 82, 36).line(INK.hide, 0, 78, 34, 84, 34, 1);
  // 이마 가리개
  p.paint(curve([[74, 22], [84, 24], [88, 32], [80, 32], [72, 29]]), team, { tone: 0.5 });
  p.paint(ellipse(81, 28, 2.6, 2.6), INK.bronze, { tone: 0.9 });
  // 등 덮개
  p.paint(curve([[18, 31], [40, 27], [58, 31], [60, 48], [55, 62], [38, 65], [20, 62], [14, 48]]), team, { detail: (x) => (Math.floor(x) % 9 === 0 ? -0.9 : 0) });
  p.line(INK.bronze, 4, 17, 58, 38, 62, 2).line(INK.bronze, 4, 38, 62, 57, 58, 2);
  p.paint(ellipse(62, 42, 11, 15, 12), INK.hide, { tone: 0.5, detail: wrinkle }).paint(ellipse(63, 43, 7, 11, 12), INK.skin, { tone: -1.3, edge: false });
  if (general) {
    // 등에 얹은 망루
    p.paint(shape([[18, 14], [48, 14], [50, 33], [16, 33]], { round: 0.5 }), INK.leather, { tone: 0.4, detail: (x) => (Math.floor(x) % 7 === 0 ? -1.2 : 0) });
    for (const x of [18, 28, 38]) p.paint(shape([[x, 9], [x + 7, 9], [x + 7, 16], [x, 16]], { round: 0.4 }), INK.leather, { tone: 0.6 });
    p.line(INK.bronze, 4, 16, 29, 50, 29, 2);
    for (const [x, y] of [[26, 20], [40, 20]]) p.paint(ellipse(x, y + 2, 4.4, 4.4), team, { tone: 0.6 });
  }
  // 몰이꾼
  p.place(0.4, 44, 0);
  body(p, team, general ? INK.bronze : INK.leather);
  p.paint(limb(77, 20, 2.4, 60, 84, 2.4), INK.leather, { tone: 0.8 }).paint(shape([[79, 6], [84, 18], [80, 25], [74, 22]], { round: 0.9 }), INK.steel);
  face(p);
  if (general) helmet(p, team, false);
  else headband(p, team, false);
  arm(p, team, [60, 53], [70, 58]);
  p.place();
}

// 총과 대포는 어느 진영이나 그 진영의 투구를 쓰고 다룬다.
function musket(p, team, general) {
  if (general) cape(p, team);
  legs(p);
  body(p, team, INK.leather);
  arm(p, team, [36, 54], [57, 59]);
  face(p);
  helmet(p, team, general);
  p.paint(limb(54, 60, 3.6, 70, 55, 2.8), INK.leather, { tone: 0.5 }).paint(limb(66, 55, 2, 93, 48, 1.8), INK.iron, { tone: 0.5 });
  p.paint(ellipse(72, 50, 2.4, 2.4), INK.dawn, { tone: 2 });
  arm(p, team, [62, 53], [76, 56]);
}

function cannon(p, team, general) {
  if (team === INK.tangut) {
    camelSling(p, team, () => {
      legs(p);
      body(p, team, general ? INK.bronze : INK.leather);
      face(p);
      helmet(p, team, general);
      arm(p, team, [62, 53], [72, 40]);
    });
    return;
  }
  const man = () => {
    legs(p);
    body(p, team, general ? INK.bronze : INK.leather);
    face(p);
    helmet(p, team, general);
    arm(p, team, [62, 53], [79, 56]);
  };
  if (TREBUCHET.has(team)) trebuchet(p, team, man);
  else modern.crew(p, man);
}

function shield(p, team, general) {
  infantry(p, team, general);
  p.paint(shape([[10,39],[33,33],[55,39],[54,74],[33,85],[11,74]]), INK.bronze);
  p.paint(shape([[15,43],[33,38],[50,43],[49,71],[33,80],[16,71]]), team);
  for(const direction of [-1,1]) {
    for(const offset of [0,7,14]) {
      p.line(INK.bronze,3,33+direction*4,57+offset*.45,33+direction*14,46+offset,2);
    }
    for(const y of [42,69]) p.dot(INK.bronze,4,32+direction*16,y,2,2);
  }
  p.paint(limb(33,41,2,33,77,2), INK.bronze);
  p.paint(ellipse(33,57,10,10), INK.steel);
  p.paint(ellipse(33,57,6,6), INK.bronze);
}

function mountain(p, team, general) {
  if (general) cape(p, team);
  p.paint(ellipse(26,52,15,21), INK.leather);
  p.paint(ellipse(24,39,15,8), INK.cream);
  legs(p);
  body(p, team, INK.leather);
  face(p);
  helmet(p, team, general);
  p.paint(limb(34,45,3,57,66,3), INK.cream);
  p.paint(limb(81,24,2,71,81,2), INK.leather);
  p.paint(shape([[61,31],[72,21],[83,19],[94,28],[81,26],[71,28]]), INK.steel);
  arm(p, team, [62,53], [76,60]);
  arm(p, team, [32,51], [42,61]);
}

const DRAW = { shield, mountain, musket, cannon, infantry, spear, archer, cavalry, horsearcher, elephant, chariot, strategist, healer };

const drawing = (team, type) => (modern.MODERN.has(team) && modern[type]) || (NILE.has(team) && nile[type]) || (INDIC.has(team) && indic[type]) || (MANDE.has(team) && mande[type]) || (ANDEAN.has(team) && andean[type]) || (isAztec(team) && aztec[type]) || (ASHURIC.has(team) && ashuric[type]) || (BAYON.has(team) && bayon[type]) || (SUVANNA.has(team) && suvanna(team, type)) || (team === INK.lion && lions[type]) || ((ZHOU.has(team) || WARRING.has(team)) && type === 'chariot' && zhouChariot) || (team === INK.herd && type === 'elephant' && wild) || DRAW[type];

// 전용 모습이 있는 장수. 열전의 주인공은 병과가 같아도 다르게 그린다.
export const heroes = Object.keys(HEROES);

// flip: 왼쪽을 보게 그린다. sea: 배를 탄 모습으로 그린다. hero: 열전의 주인공이면 그 이름
// 장수 고유 그림을 가리지 않도록 왼쪽 상단의 군기에 병종 문양을 새긴다.
const crests = {
  wing:[1,7,31,126,60,24,8], helm:[8,28,62,127,93,73,65],
  bow:[12,18,17,127,17,18,12], cross:[8,62,73,8,28,8,8],
  spear:[2,7,6,8,16,32,64], tower:[85,127,62,42,62,54,119],
  fang:[65,99,119,54,54,20,20], feather:[7,15,30,28,56,32,64],
  horse:[18,62,111,126,30,60,126], flower:[8,28,107,119,42,28,8],
  rocket:[8,28,92,127,42,8,42], moon:[28,50,96,97,99,62,28],
  eagle:[73,127,62,28,42,8,28], pikes:[21,21,42,42,84,84,40],
  sun:[42,8,28,119,28,8,42], blade:[1,3,6,76,56,48,72],
  crown:[8,73,107,127,62,0,62], star:[8,8,127,62,28,54,34],
  crescent:[30,48,98,103,98,48,30], tusk:[65,99,99,54,54,28,8],
};
function standard(p, branch, team) {
  // 병종별 무구와 마갑. 눈과 손을 가리지 않도록 하단에 둔다.
  switch (branch.id) {
    case 'gaema':
    case 'heavy': {
      const metal = branch.id === 'gaema' ? INK.iron : INK.steel;
      p.paint(shape([[20,53],[54,54],[66,47],[70,64],[59,75],[22,73]]),metal,{detail:scales});
      p.paint(limb(68,42,5,60,56,6),metal,{detail:scales});
      p.paint(limb(24,69,2,58,71,2),INK.bronze);
      break;
    }
    case 'tiger':
      p.paint(ellipse(34,57,16,12),INK.bronze);
      for (let x=24;x<=44;x+=10) p.paint(shape([[x,49],[x+6,49],[x+5,63]]),INK.black);
      break;
    case 'flower':
      for (let i=0;i<6;i++) p.paint(ellipse(34+8*Math.cos(i*Math.PI/3),58+8*Math.sin(i*Math.PI/3),4,4),INK.cream);
      p.paint(ellipse(34,58,5,5),INK.bronze);
      break;
    case 'white':
    case 'immortal':
      p.paint(ellipse(36,61,15,16),INK.bronze);
      p.paint(ellipse(36,61,12,13),branch.id==='white'?INK.cream:team);
      p.paint(ellipse(36,61,6,7),INK.steel);
      break;
    case 'rocket':
      for(let i=0;i<4;i++) {
        const x=57+i*8;
        p.paint(limb(x,74,3,x+8,45,3),INK.leather);
        p.paint(shape([[x+5,47],[x+11,47],[x+11,36]]),INK.bronze);
      }
      p.paint(limb(53,65,3,88,65,3),INK.iron);
      break;
    case 'tusk':
      p.paint(shape([[18,45],[48,46],[47,67],[32,74],[18,65]]),team);
      p.paint(limb(21,63,2,33,71,2),INK.bronze).paint(limb(33,71,2,45,64,2),INK.bronze);
      break;
    case 'samurai':
      p.paint(limb(32,22,2,48,30,3),INK.bronze).paint(limb(48,30,3,63,20,2),INK.bronze);
      break;
    case 'siege':
      p.paint(ellipse(33,71,13,13),INK.iron).paint(ellipse(33,71,9,9),INK.leather);
      p.paint(ellipse(33,71,4,4),INK.bronze);
      break;
  }
  p.paint(shape([[2,4],[29,4],[29,31],[16,38],[2,31]]),INK.bronze);
  p.paint(shape([[5,7],[26,7],[26,29],[16,34],[5,29]]),INK.black);
  p.paint(limb(6,31,1.6,25,31,1.6),team);
  crests[branch.mark].forEach((row,y) => {
    for (let x=0;x<7;x++) if (row & (64>>x)) {
      p.paint(flat(5+3*x,7+3*y,3,3),INK.cream,{edge:false,tone:1});
    }
  });
}

export function drawUnit(side, type, general, flip = false, sea = !DRAW[type], hero = null, branch = null, pose = '') {
  const p = new Pixels({ mirror: flip });
  p.pose = pose;
  if (sea) {
    SHIPS[type](p, INK[side], general, HEROES[hero]);
    return p.finish(1).shadow(48, 84, 46, 4, INK.black);
  }
  const draw = HEROES[hero]?.draw ?? drawing(INK[side], type);
  if (!HEROES[hero] && ['zulu','ndwandwe'].includes(side) && ['spear','infantry','archer','healer'].includes(type)) nguni(p,INK[side],general,type);
  else if (draw === archer) draw(p, INK[side], general, branch);
  else draw(p, INK[side], general);
  if (!HEROES[hero] && MANDE.has(INK[side])) p.recolor(deep);
  if (!HEROES[hero] && (ANDEAN.has(INK[side]) || isAztec(INK[side]))) p.recolor(weathered);
  if (!HEROES[hero] && ASHURIC.has(INK[side])) p.recolor(sunned(INK[side]));
  if (!HEROES[hero] && (BAYON.has(INK[side]) || (SUVANNA.has(INK[side]) && !hired(INK[side], type)))) p.recolor(bronzed);
  if (!HEROES[hero] && (NILE.has(INK[side]) || INDIC.has(INK[side]))) p.recolor(tanned);
  if (corps[branch]) standard(p, corps[branch], INK[side]);
  // 재질별 반사광은 원본 도트를 만들 때 한 번만 계산한다.
  for(let i=0;i<p.ink.length;i++) {
    const ink=p.ink[i];
    if((ink!==INK.iron && ink!==INK.steel && ink!==INK.bronze)||p.tone[i]<0) continue;
    const x=i%p.size, y=Math.floor(i/p.size);
    const band=Math.floor((x+y*.46)/p.fine)%19;
    if(band<3 && p.tone[i]>=1) p.tone[i]=Math.min(4,p.tone[i]+2);
    else if(band>13 && p.tone[i]>0) p.tone[i]--;
  }
  const span={ cavalry:40, horsearcher:40, elephant:42, cannon:40, chariot:42 }[type] ?? 27;
  p.finish(1);
  // 발끝에 짙은 접지 그림자를 두고 양옆으로 흐리게 한다.
  const center=flip?50:46;
  p.each(ellipse(center,85,span,4.6), i=>{
    const x=(i%p.size+.5)/p.fine;
    if(!p.ink[i]) p.set(i,INK.black,-1,Math.round(40+85*Math.max(0,1-Math.abs(x-center)/span)));
  });
  return p;
}

// 산 위에 세운 깃발
export function drawFlag(side, wind=0) {
  const p = new Pixels();
  for (const [x, y] of [[62, 14], [22, 24], [42, 6]]) {
    p.paint(limb(x, y, 1.8, x, y + 58, 1.8), INK.leather, { tone: 0.8 });
    p.paint(curve([[x + 2, y + 3], [x + 14, y + 1], [x + 27, y + 5 + wind], [x + 24, y + 14 + wind], [x + 27, y + 24 + wind], [x + 14, y + 21], [x + 2, y + 24]], { round: 0.5 }), INK[side], {
      detail: (px) => (Math.floor(px) % 8 < 2 ? -0.9 : 0),
    });
    p.paint(ellipse(x, y - 1, 3, 3), INK.bronze, { tone: 0.6 });
  }
  return p.finish(1);
}

// 부대가 아닌 사람과 짐승
const PEOPLE = {
  // 설원에 주저앉은 귀환군 병사. 창을 내려놓고 두 손으로 외투를 여민다.
  stragglerXE(p) {
    p.paint(limb(9,82,2,80,67,2),INK.leather).paint(shape([[78,64],[91,64],[79,71]]),INK.steel);
    p.paint(ellipse(30,59,21,23),INK.bronze).paint(ellipse(30,59,17,19),INK.chu);
    p.paint(curve([[30,37],[60,34],[71,67],[58,78],[21,73]]),INK.chu);
    p.paint(limb(49,69,10,68,55,8),INK.leather).paint(limb(68,55,8,78,78,5),INK.hide);
    p.paint(ellipse(48,29,16,17),INK.tan).paint(ellipse(48,19,18,15),INK.bronze,{clip:(x,y)=>y<26});
    p.paint(limb(30,25,2,65,26,2),INK.snow);
    for(const x of [40,52])p.paint(limb(x,32,1,x+4,33,1),INK.black);
    p.paint(limb(31,47,6,48,57,5),INK.cream).paint(limb(63,46,6,48,57,5),INK.cream);
    p.paint(ellipse(48,56,7,5),INK.tan);
  },
  // 척준경이 구출하거나 호위하는 일행은 행동하는 부대와 구별한다.
  pairCK(p) {
    for(const [x,y,coat] of [[66,22,INK.goryeo],[29,30,INK.cream]]) {
      p.paint(curve([[x-13,y+14],[x+13,y+14],[x+20,82],[x-17,82]]),coat,{tone:1});
      p.paint(ellipse(x,y,14,16),INK.tan).paint(ellipse(x,y-11,15,7),INK.hair);
      p.paint(limb(x-13,y-6,2.2,x+13,y-6,2.2),INK.goryeo);
      for(const dx of [-5,5])p.dot(INK.hair,0,x+dx,y+2,3,2);
      p.paint(limb(x-12,y+21,4,x,y+33,4),coat).paint(limb(x+12,y+21,4,x,y+33,4),coat);
      p.paint(ellipse(x,y+32,7,5),INK.skin);
    }
    p.paint(limb(24,61,2,70,55,2),INK.leather);
  },
  commandCK(p) {
    for(const [x,y,metal] of [[65,25,INK.iron],[30,32,INK.steel]]){
      p.paint(limb(x,y+23,17,x,76,16),INK.goryeo);
      p.paint(ellipse(x,y,14,16),INK.tan);
      p.paint(ellipse(x,y-7,17,15),metal,{clip:(u,v)=>v<y-3});
      p.paint(limb(x-17,y-3,2,x+17,y-3,2),INK.bronze).paint(ellipse(x,y-22,4,4),INK.rome);
      for(const dx of [-5,5])p.dot(INK.hair,0,x+dx,y+2,3,2);
      p.paint(shape([[x-9,y+8],[x,y+10],[x+9,y+8],[x+5,y+23],[x,y+26],[x-6,y+21]]),INK.hair);
      p.paint(limb(x-13,y+31,3,x+11,y+39,3),INK.cream);
    }
  },
  kingCK(p) {
    p.paint(curve([[27,45],[65,45],[87,73],[70,86],[24,86],[9,72]]),INK.rome,{tone:0.8});
    p.paint(limb(27,69,4,66,69,4),INK.bronze);
    p.paint(ellipse(48,32,17,18),INK.skin);
    p.paint(shape([[28,26],[33,6],[62,6],[68,26]]),INK.black);
    p.paint(limb(10,19,2,85,19,2),INK.iron).paint(ellipse(48,18,4,4),INK.bronze);
    for(const dx of [-6,6])p.dot(INK.hair,0,48+dx,33,4,2);
    p.paint(limb(32,47,2,48,59,2),INK.cream).paint(limb(48,59,2,62,47,2),INK.cream);
  },
  // 도리아가 접근해 예인할 배다. 코로니의 두 척은 활대가 얽혀 있다.
  merchantAD(p) {
    sail(p,31,4,0.7);
    sail(p,0,30,0.76);
  },
  condHR(p) {
    sail(p,4,11,1);
    p.paint(shape([[56,14],[56,3],[87,3],[81,8],[87,14]]),INK.rome);
    p.paint(ellipse(67,9,4,3),INK.bronze);
  },
  // 양규가 직접 다가가 풀어 주는 주민. 양쪽을 묶은 줄과 흰 옷으로 구분한다.
  villagerYG(p) {
    for (const [x,y,size,ink] of [[61,33,0.8,INK.sand],[33,29,1,INK.cream]]) {
      p.paint(curve([[x-10,y+12],[x+9,y+12],[x+21*size,79],[x+4,85],[x-21*size,81]]),ink,{tone:0.8});
      p.paint(ellipse(x,y,14*size,16*size),INK.skin).paint(ellipse(x,y-10,14*size,8*size),INK.hair);
      p.paint(ellipse(x-3,y-16,6*size,5*size),INK.hair);
      for (const dx of [-5,4]) p.dot(INK.hair,0,x+dx,y+2,3,2);
      p.paint(limb(x-9,y+19,4,x,y+31,4),ink).paint(limb(x+9,y+19,4,x,y+31,4),ink);
      p.paint(ellipse(x,y+29,6,4),INK.skin);
    }
    p.paint(limb(26,63,2.6,68,67,2.6),INK.leather);
    p.paint(ellipse(47,63,4,5),INK.leather,{tone:1});
  },
  // 훗날의 혜제와 노원공주
  children(p) {
    const child = (x, y, size, ink) => {
      const at = (dx, dy) => [x + dx * size, y + dy * size];
      p.paint(curve([at(-9, 22), at(9, 22), at(14, 46), at(0, 49), at(-14, 46)]), ink, { detail: (px) => (Math.floor(px) % 7 === 0 ? -1 : 0) });
      for (const side of [-1, 1]) {
        p.paint(limb(...at(side * 9, 26), 4 * size, ...at(side * 13, 37), 3.4 * size), ink, { tone: 0.3 });
        p.paint(ellipse(...at(side * 10, -9), 5.5 * size, 5 * size), INK.hair, { tone: 0.5 });
      }
      p.paint(ellipse(...at(0, 7), 15 * size, 14 * size), INK.skin, { tone: 0.8 });
      p.paint(ellipse(...at(0, 1), 15.5 * size, 12 * size), INK.hair, { clip: (px, py) => py < y + 1 * size, tone: 0.4 });
      for (const side of [-1, 1]) p.dot(INK.hair, -1, Math.round(x + side * 6 * size) - 1, Math.round(y + 7 * size), 3, 4);
      p.dot(INK.skin, 0, Math.round(x) - 2, Math.round(y + 15 * size), 4, 1);
      p.paint(limb(...at(-8, 31), 2 * size, ...at(8, 31), 2 * size), INK.bronze);
    };
    child(32, 26, 1.1, INK.han);
    child(65, 36, 0.95, INK.cream);
  },
  // 뿔에 횃불을 단 소 떼
  oxen(p) {
    const ox = (x, y, size, coat) => {
      const at = (dx, dy) => [x + dx * size, y + dy * size];
      for (const [dx, tone] of [[-13, -0.9], [9, -0.9], [-18, 0], [4, 0]]) p.paint(limb(...at(dx, 8), 4 * size, ...at(dx, 22), 3 * size), coat, { tone });
      p.paint(ellipse(...at(-6, 0), 20 * size, 12 * size), coat).paint(ellipse(...at(14, -7), 9 * size, 8.5 * size), coat, { tone: 0.3 }).paint(ellipse(...at(21, -4), 5 * size, 4.6 * size), INK.sand, { tone: 0.4 });
      p.dot(INK.hair, -1, Math.round(x + 15 * size), Math.round(y - 9 * size), 3, 3);
      for (const side of [-1, 1]) {
        const [hx, hy] = at(13 + side * 6, -14);
        p.paint(limb(hx, hy, 1.6, hx + side * 3, hy - 7, 1.4), INK.cream);
        p.paint(curve([[hx + side * 3 - 5, hy - 7], [hx + side * 3 - 5, hy - 14], [hx + side * 3, hy - 26], [hx + side * 3 + 5, hy - 14], [hx + side * 3 + 5, hy - 7]]), INK.dawn, { tone: 1.2 });
        p.paint(ellipse(hx + side * 3, hy - 11, 2.6, 5), INK.dawn, { tone: 2.8, edge: false });
      }
    };
    ox(60, 42, 0.8, INK.leather);
    ox(36, 58, 1, INK.horse);
  },
  // 산길에 지쳐 주저앉은 늙은 스승
  tutor(p) {
    p.paint(limb(70, 20, 1.8, 74, 82, 1.8), INK.leather, { tone: 0.8 });
    p.paint(curve([[36, 44], [58, 44], [66, 64], [80, 74], [78, 84], [24, 84], [28, 62]]), INK.cream, { detail: (x, y) => (Math.floor(x - y * 0.3) % 7 === 0 ? -1 : 0) });
    p.paint(limb(58, 50, 5, 72, 56, 3.6), INK.cream, { tone: 0.4 }).paint(ellipse(73, 56, 4, 4), INK.skin, { tone: 0.6 });
    p.paint(ellipse(47, 30, 15, 15), INK.skin, { tone: 0.8 });
    p.paint(curve([[33, 30], [30, 20], [38, 13], [50, 12], [61, 18], [62, 28], [55, 20], [42, 20]]), INK.silver, { tone: 0.6 });
    p.paint(curve([[36, 34], [47, 38], [59, 34], [58, 46], [48, 56], [38, 46]]), INK.silver, { tone: 0.8, detail: (x) => (Math.floor(x) % 4 === 0 ? -0.9 : 0) });
    for (const x of [41, 52]) p.dot(INK.hair, -1, x, 30, 3, 3).dot(INK.silver, 1, x - 1, 26, 5, 1);
    p.paint(ellipse(34, 85, 7, 4), INK.leather, { tone: 0.4 }).paint(ellipse(70, 85, 7, 4), INK.leather, { tone: 0.4 });
  },
};

export function drawPerson(name) {
  const p = new Pixels();
  PEOPLE[name](p);
  return p.finish(1).shadow(48, 82, 34, 5, INK.black);
}
