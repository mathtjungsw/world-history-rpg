import { at } from './battles/army.js';
import { arvad, brokenName, kadeshFirst, simyra, ullaza } from './battles/thutmose/coast.js';
import { arayna, carchemish, hillOfWan, niy, senzar } from './battles/thutmose/euphrates.js';
import { arvadReturn, kadeshTowns, naharin, tikhsi, twoTowns } from './battles/thutmose/group32.js';
import { erkatu, mareOfKadesh, negeb, nuges, tunip, wallOfKadesh } from './battles/thutmose/last.js';
import { aruna, megiddoField, megiddoSiege, threeCities } from './battles/thutmose/megiddo.js';
import { fiftyYears, joinedTheSun, lastTent, needlesAbroad, princeBow, scratchedName } from './stories/thutmose/dusk.js';
import { blueStone, boatsOnCarts, drunkArmy, goldenFlies, hostageSchool, joppaBaskets, newShips, potterKing, stoneGarden, twoStones, vizierChair } from './stories/thutmose/reach.js';
import { aloneKing, donkeysHome, godStops, inkAndBow, leatherRoll, needleOfGold, oldSoldier, qinaNight, shipsOfPunt, spilledVictory, threeFeasts, tjaru, twoThrones, yehemCouncil } from './stories/thutmose/young.js';

// 투트모세 3세 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 연대기와 아메넴하브의 전기에 왕이 몸소 나섰다고 적힌 싸움만 담는다.
// aruna, simyra, niy의 전투는 옛 저장을 위한 원본이다. 본편에는 같은 ID의 이야기가 적용된다.
// 장군 제후티의 요파처럼 부하가 싸운 일과 싸우지 않은 원정은 이야기로 다룬다.
export const steps = [
  { id: 'godStops', name: '걸음을 멈춘 신', lines: godStops },
  { id: 'twoThrones', name: '두 개의 왕좌', lines: twoThrones },
  { id: 'inkAndBow', name: '붓과 활', lines: inkAndBow },
  { id: 'shipsOfPunt', name: '푼트에서 온 배', lines: shipsOfPunt },
  { id: 'oldSoldier', name: '거꾸로 흐르는 강', lines: oldSoldier },
  { id: 'needleOfGold', name: '지붕을 뚫은 돌바늘', lines: needleOfGold },
  { id: 'aloneKing', name: '홀로 남은 왕', lines: aloneKing },
  { id: 'tjaru', name: '차루의 새벽', lines: tjaru },
  { id: 'yehemCouncil', name: '예헴의 장막', lines: yehemCouncil },
  { id: 'aruna', name: '아루나의 좁은 길', battle: at(aruna, 1, 4) },
  { id: 'qinaNight', name: '키나 시내의 밤', lines: qinaNight },
  { id: 'megiddoField', name: '메기도의 새벽', battle: at(megiddoField, 3, 4.5, 'pekhsukher nehiK tjaneni intefH nebamunD amenmoseC yamunedjeh dediM montuiywy') },
  { id: 'spilledVictory', name: '놓친 도시', lines: spilledVictory },
  { id: 'megiddoSiege', name: '아시아인을 에워싼 울타리', battle: at(megiddoSiege, 6, 5.75) },
  { id: 'donkeysHome', name: '당나귀를 타고 간 왕들', lines: donkeysHome },
  { id: 'leatherRoll', name: '가죽 두루마리', lines: leatherRoll },
  { id: 'threeCities', name: '레바논 기슭의 세 도시', battle: at(threeCities, 8, 10.25) },
  { id: 'threeFeasts', name: '테베의 세 잔치', lines: threeFeasts },
  { id: 'blueStone', name: '아시리아의 푸른 돌', lines: blueStone },
  { id: 'stoneGarden', name: '돌에 새긴 정원', lines: stoneGarden },
  { id: 'newShips', name: '바다로 가는 군대', lines: newShips },
  { id: 'brokenName', name: '이름이 깨진 도시', battle: at(brokenName, 11, 12.5) },
  { id: 'arvad', name: '아르다타의 과수원', battle: at(arvad, 14, 19.5, 'nehiK dediM intefH nebamunD tjaneni montuiywy amenmoseC sennefer thutyG yamunedjeh') },
  { id: 'drunkArmy', name: '날마다 잔칫날', lines: drunkArmy },
  { id: 'kadeshFirst', name: '강 사이의 카데시', battle: at(kadeshFirst, 19, 18.25, 'nehiK thutyG nebamunD dediM montuiywy pekhsukher yamunedjeh amenmoseC sennefer') },
  { id: 'goldenFlies', name: '금 파리 두 마리', lines: goldenFlies },
  { id: 'simyra', name: '다시 돌아선 시미라', battle: at(simyra, 21, 21.25) },
  { id: 'arvadReturn', name: '다시 꺾인 아르다타의 가지', battle: at(arvadReturn, 22, 23) },
  { id: 'ullaza', name: '짧은 시간에, 울라자', battle: at(ullaza, 23, 25.75, 'pekhsukher nehiK intefH thutyG nebamunD amenemheb amenmoseC yamunedjeh montuiywy dediM') },
  { id: 'hostageSchool', name: '테베의 교실', lines: hostageSchool },
  { id: 'joppaBaskets', name: '요파의 바구니', lines: joppaBaskets },
  { id: 'boatsOnCarts', name: '수레에 실린 배', lines: boatsOnCarts },
  { id: 'senzar', name: '절벽 위의 센자르', battle: at(senzar, 26, 31, 'pekhsukher nehiK thutyG nebamunD intefH yamunedjeh minmoseB amenmoseC montuiywy dediM') },
  { id: 'naharin', name: '왕 앞의 포로 셋', battle: at(naharin, 27, 30) },
  { id: 'hillOfWan', name: '완의 언덕', battle: at(hillOfWan, 29, 29.25, 'yamunedjeh pekhsukher nehiK minmoseB dediM thutyG amenmoseC nebamunD tjaneni') },
  { id: 'carchemish', name: '카르케미시, 산염소 떼처럼', battle: at(carchemish, 31, 27.75, 'nehiK thutyG nebamunC amenmoseC dediM pekhsukher minmoseB nebamunD tjaneni montuiywy') },
  { id: 'twoStones', name: '나란히 선 두 비석', lines: twoStones },
  { id: 'tikhsi', name: '티크시의 지워진 지명', battle: at(tikhsi, 32, 31) },
  { id: 'niy', name: '니이의 코끼리', battle: at(niy, 32, 33.5) },
  { id: 'potterKing', name: '그릇을 그리는 왕', lines: potterKing },
  { id: 'twoTowns', name: '자히에서 잡혀 온 사람들', battle: at(twoTowns, 33, 33) },
  { id: 'arayna', name: '서로 엎어지며, 아라이나', battle: at(arayna, 34, 31.75, 'pekhsukher nehiK thutyG intefH amenmoseC nebamunD yamunedjeh minmoseB dediM montuiywy') },
  { id: 'vizierChair', name: '재상의 의자', lines: vizierChair },
  { id: 'nuges', name: '다시 찾은 누게스', battle: at(nuges, 35, 37.5, 'nehiK amenemheb thutyG nebamunD dediM pekhsukher sennefer yamunedjeh montuiywy intefH') },
  { id: 'negeb', name: '사막길의 샤수', battle: at(negeb, 39, 42.5) },
  { id: 'erkatu', name: '바닷길의 에르카투', battle: at(erkatu, 41, 42.25) },
  { id: 'tunip', name: '튜니프의 왕', battle: at(tunip, 43, 44.25, 'nehiK thutyG nebamunD intefH dediM amenemheb minmoseB yamunedjeh sennefer amenmoseC') },
  { id: 'kadeshTowns', name: '카데시 땅의 세 고을', battle: at(kadeshTowns, 45, 45) },
  { id: 'mareOfKadesh', name: '암말 한 마리', battle: at(mareOfKadesh, 46, 46.5, 'pekhsukher nehiK thutyG minmoseB sennefer dediM yamunedjeh intefH nebamunD amenmoseC') },
  { id: 'wallOfKadesh', name: '카데시가 새로 쌓은 벽', battle: at(wallOfKadesh, 49, 52.25) },
  { id: 'lastTent', name: '두 늙은 왕', lines: lastTent },
  { id: 'scratchedName', name: '지워진 이름', lines: scratchedName },
  { id: 'fiftyYears', name: '쉰 해의 물길', lines: fiftyYears },
  { id: 'princeBow', name: '왕자의 활', lines: princeBow },
  { id: 'joinedTheSun', name: '해와 하나가 되다', lines: joinedTheSun },
  { id: 'needlesAbroad', name: '흩어진 돌바늘', lines: needlesAbroad },
];
