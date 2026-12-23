import { at } from '../battles/army.js';
import { battleRoad, bunkerHill, concord, greatBridge, lexington, mooresCreek, quebec, sullivansIsland, threeRivers, ticonderoga } from '../battles/washington/boston.js';
import { grantHill } from '../battles/washington/frontier.js';
import { flamborough, kettleCreek, newtown, paulusHook, savannah, stonyPoint, vincennes } from '../battles/washington/midwar.js';
import { fortWashington, pellsPoint, valcour } from '../battles/washington/newyork.js';
import { barrenHill, coochsBridge, fortMercer, fortMifflin, paoli, rhodeIsland } from '../battles/washington/philadelphia.js';
import { bemis, bennington, freeman, highlands, hubbardton, oriskany, ridgefield, stanwix } from '../battles/washington/saratoga.js';
import { blackstock, camden, charleston, cowansFord, cowpens, eutaw, fortMotte, guilford, hangingRock, hobkirk, kingsMountain, ninetySix, springfield } from '../battles/washington/south.js';
import { chesapeake, fallenTimbers, gloucester, greenSpring, griswold } from '../battles/washington/yorktown.js';
import { fraserGrave, sixNations } from '../stories/washington/revolution.js';

// 워싱턴 편에서 빼어 따로 모아 둔 차례. 워싱턴이 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'grantHill', name: '짐수레로 막은 길', next: 'burnedFort', battle: at(grantHill, 10, 11.25) },
  { id: 'lexington', name: '렉싱턴의 풀밭', next: 'armyChosen', battle: at(lexington, 12, 13.75) },
  { id: 'concord', name: '콩코드의 북쪽 다리', next: 'armyChosen', battle: at(concord, 14, 18, 'warrenJ parkerJ salemPoor stark knowlton heath') },
  { id: 'battleRoad', name: '돌담과 나무 사이의 20마일', next: 'armyChosen', battle: at(battleRoad, 17, 17.5, 'buttrick parkerJ salemPoor knowlton gridley stark putnam prescott') },
  { id: 'ticonderoga', name: '타이컨더로가의 새벽', next: 'armyChosen', battle: at(ticonderoga, 18, 22.5, 'thacher stark dearborn salemPoor warnerS') },
  { id: 'bunkerHill', name: '벙커힐의 세 번째 물결', next: 'cambridge', battle: at(bunkerHill, 20, 23, 'thacher stark knowlton warrenJ gridley heath salemPoor dearborn buttrick') },
  { id: 'greatBridge', name: '그레이트브리지의 둑길', next: 'knoxSledge', battle: at(greatBridge, 22, 24.5) },
  { id: 'quebec', name: '눈보라 속의 퀘벡', next: 'knoxSledge', battle: at(quebec, 27, 32.25) },
  { id: 'mooresCreek', name: '널빤지를 뜯은 다리', next: 'dorchester', battle: at(mooresCreek, 30, 34.5) },
  { id: 'threeRivers', name: '트루아리비에르의 늪', next: 'declaration', battle: at(threeRivers, 37, 44.75, 'thacher sullivan maxwell hand arnold wayne') },
  { id: 'sullivansIsland', name: '설리번섬의 야자나무 성', next: 'declaration', battle: at(sullivansIsland, 39, 42.75) },
  { id: 'valcour', name: '밸쿠어섬의 작은 함대', next: 'whitePlains', battle: at(valcour, 51, 52.5) },
  { id: 'pellsPoint', name: '어부들의 돌담', next: 'whitePlains', battle: at(pellsPoint, 55, 55.75) },
  { id: 'fortWashington', name: '강 건너에서 본 워싱턴 요새', next: 'acrossTheRiver', battle: at(fortWashington, 62, 64.25) },
  { id: 'ridgefield', name: '리지필드의 짐수레 담', next: 'frenchMarquis', battle: at(ridgefield, 80, 85.25, 'lamb greeneC heath glover weedon thacher dearborn putnam') },
  { id: 'hubbardton', name: '허버드턴의 뒷막이', next: 'chaddsFord', battle: at(hubbardton, 83, 87, 'thacher dearborn stark lamb stclair poor learned') },
  { id: 'sixNations', name: '갈라진 긴 집', next: 'chaddsFord', lines: sixNations },
  { id: 'oriskany', name: '오리스카니의 너도밤나무', next: 'chaddsFord', battle: at(oriskany, 87, 89.25, 'thacher clintonJ poor learned daytonE lamb gansevoort willett dearborn') },
  { id: 'stanwix', name: '스탠윅스 요새의 깃발', next: 'chaddsFord', battle: at(stanwix, 92, 99.5) },
  { id: 'bennington', name: '베닝턴, 몰리 스타크의 남편', next: 'chaddsFord', battle: at(bennington, 97, 103.25, 'dearborn stclair learned salemPoor lamb thacher poor allen') },
  { id: 'coochsBridge', name: '쿠치 다리의 가벼운 발', next: 'chaddsFord', battle: at(coochsBridge, 101, 103) },
  { id: 'freeman', name: '프리먼 농장의 소총', next: 'germantown', battle: at(freeman, 113, 120) },
  { id: 'paoli', name: '파올리의 총검', next: 'germantown', battle: at(paoli, 120, 127, 'craik smallwood mclane maxwell greeneC hand gistM weedon') },
  { id: 'highlands', name: '허드슨강의 두 클린턴', next: 'saratogaNews', battle: at(highlands, 127, 128.5, 'thacher lamb mcdougall greeneC dearborn putnam heath weedon kosciuszko') },
  { id: 'bemis', name: '베미스 고지의 미친 말', next: 'saratogaNews', battle: at(bemis, 129, 133.25, 'thacher dearborn kosciuszko stark warnerS clintonJ poor learned gates lamb') },
  { id: 'fraserGrave', name: '새러토가의 저녁 식탁', next: 'saratogaNews', lines: fraserGrave },
  { id: 'fortMercer', name: '레드뱅크의 빈 흉벽', next: 'saratogaNews', battle: at(fortMercer, 133, 135) },
  { id: 'fortMifflin', name: '진흙섬의 미플린 요새', next: 'saratogaNews', battle: at(fortMifflin, 135, 139.25) },
  { id: 'barrenHill', name: '배런힐의 낮은 길', next: 'monmouth', battle: at(barrenHill, 144, 157, 'craik mclane poor maxwell hamiltonA wayne greeneC laurens gimat') },
  { id: 'rhodeIsland', name: '로드아일랜드의 물러나는 줄', next: 'cherryValley', battle: at(rhodeIsland, 149, 152.75, 'thacher glover angell lafayette knox greeneC laurens salemPoor weedon') },
  { id: 'kettleCreek', name: '케틀 개울의 이웃', next: 'townDestroyer', battle: at(kettleCreek, 152, 153.75, 'thacher marion thomson sumter sevier lincolnB shelby moultrie') },
  { id: 'vincennes', name: '물에 잠긴 들을 건너 빈센스', next: 'townDestroyer', battle: at(vincennes, 156, 162.25, 'thacher lewisA poor dearborn stark mclane reed willett') },
  { id: 'stonyPoint', name: '스토니포인트의 소리 없는 밤', next: 'townDestroyer', battle: at(stonyPoint, 161, 168.25) },
  { id: 'paulusHook', name: '뉴욕 코앞의 폴러스훅', next: 'townDestroyer', battle: at(paulusHook, 165, 167.25) },
  { id: 'newtown', name: '뉴타운의 옥수수밭', next: 'townDestroyer', battle: at(newtown, 169, 173, 'thacher maxwell dearborn proctor willett poor hand gansevoort daytonE') },
  { id: 'flamborough', name: '플램버러곶의 달빛', next: 'morristown', battle: at(flamborough, 174, 180) },
  { id: 'savannah', name: '서배너의 두 깃발', next: 'morristown', battle: at(savannah, 180, 191.25, 'laurens hugerI thomson marion pickens thacher moultrie sumter leeH') },
  { id: 'charleston', name: '갇힌 도시 찰스턴', next: 'treason', battle: at(charleston, 183, 189.75, 'thacher lamb thomson woodford duplessis pickens laurens marion hugerI') },
  { id: 'springfield', name: '스프링필드의 라웨이 다리', next: 'treason', battle: at(springfield, 187, 190.25) },
  { id: 'hangingRock', name: '행잉록의 매달린 바위', next: 'treason', battle: at(hangingRock, 192, 190.25, 'thacher marion davidsonW hugerI williamsO thomson pickens caswell') },
  { id: 'camden', name: '캠던에 남은 사람', next: 'treason', battle: at(camden, 193, 193, 'thacher howardJ williamsO caswell duplessis kirkwood smallwood stevensE hugerI') },
  { id: 'kingsMountain', name: '킹스마운틴의 사냥꾼들', next: 'mutiny', battle: at(kingsMountain, 194, 206, 'thacher lewisA clarkG morgan davidsonW pickens sumter marion') },
  { id: 'blackstock', name: '블랙스톡 농장의 통나무 헛간', next: 'mutiny', battle: at(blackstock, 203, 200.25, 'thacher pickens davidsonW thomson shelby marion sevier hugerI') },
  { id: 'cowpens', name: '카우펜스의 세 줄', next: 'southernWar', battle: at(cowpens, 204, 211) },
  { id: 'cowansFord', name: '카토바강의 새벽', next: 'southernWar', battle: at(cowansFord, 208, 213.5) },
  { id: 'guilford', name: '길퍼드 재판소의 숲', next: 'southernWar', battle: at(guilford, 214, 215) },
  { id: 'hobkirk', name: '홉커크 언덕의 아침', next: 'southernWar', battle: at(hobkirk, 217, 223) },
  { id: 'fortMotte', name: '불붙인 화살, 모트 부인의 집', next: 'southernWar', battle: at(fortMotte, 222, 227.75) },
  { id: 'ninetySix', name: '나인티식스의 별 모양 보루', next: 'southernWar', battle: at(ninetySix, 225, 234.25, 'thacher campbellW pickens washingtonW hugerI howardJ williamsO kirkwood sumner') },
  { id: 'greenSpring', name: '그린스프링의 둑길', next: 'southernWar', battle: at(greenSpring, 229, 228.25, 'thacher muhlenberg gimat steuben mclane jamesArm campbellW stevensE') },
  { id: 'griswold', name: '그로턴 언덕의 그리스월드 요새', next: 'homeAgain', battle: at(griswold, 232, 237.25, 'heath angell glover greeneC poor thacher lamb knox') },
  { id: 'chesapeake', name: '체서피크만 앞바다의 두 줄', next: 'homeAgain', battle: at(chesapeake, 236, 239.25) },
  { id: 'eutaw', name: '유토의 샘과 벽돌집', next: 'homeAgain', battle: at(eutaw, 240, 243) },
  { id: 'gloucester', name: '글로스터의 두 기병', next: 'redoubt9', battle: at(gloucester, 244, 248.75, 'thacher leeH washingtonW weedon jamesArm viomenil gimat mclane') },
  { id: 'fallenTimbers', name: '쓰러진 나무들의 숲', next: 'wayneWest', battle: at(fallenTimbers, 263, 266.5) },
];
