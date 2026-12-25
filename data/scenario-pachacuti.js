import { at } from './battles/army.js';
import { carmencaHill, caytoTown, dryGrass, ichupampa, pacaRiver, uscovilcaStatue } from './battles/pachacuti/cusco.js';
import { acosSling, condesuyoGorge, hatunColla, huanancancha, huancaraTown, huataTowns, lampaPlain, ollantayTampu, sorasField, vilcasRock } from './battles/pachacuti/empire.js';
import { chancaStatue, clayCity, cutBraids, emptyCity, fatherLeaves, fatherSilence, ichuReply, pumaSkin, quipuOpening, springMirror, stoneWarriors, sunFringe, trampleSpoils, youngestSon } from './stories/pachacuti/cusco.js';
import { brotherReturns, chasquiRoad, clayMountains, cloudHouse, collaReply, flowerSong, goldenCornice, grassBridge, hiddenHeir, lakeIsland, nightMasons, potterStone, quipuClosing, rockMercy } from './stories/pachacuti/empire.js';

// 파차쿠티 편의 순서. 파차쿠티가 직접 싸우거나 이끈 싸움만 전투로 만들었다.
// 아우와 아들이 이끈 북쪽 원정은 이야기로 넘어간다.
export const steps = [
  { id: 'quipuOpening', name: '붉은 끈의 매듭', lines: quipuOpening },
  { id: 'youngestSon', name: '셋째 아들 쿠시', lines: youngestSon },
  { id: 'caytoTown', name: '카이토의 신치', battle: at(caytoTown, 1, 0.25) },
  { id: 'chancaStatue', name: '상을 멘 사람들', lines: chancaStatue },
  { id: 'fatherLeaves', name: '떠나는 아버지', lines: fatherLeaves },
  { id: 'emptyCity', name: '텅 빈 도시', lines: emptyCity },
  { id: 'springMirror', name: '샘물의 거울', lines: springMirror },
  { id: 'pumaSkin', name: '퓨마의 가죽', lines: pumaSkin },
  { id: 'carmencaHill', name: '카르멘카의 함정', battle: at(carmencaHill, 2, 2.5) },
  { id: 'uscovilcaStatue', name: '우스코빌카의 상', battle: at(uscovilcaStatue, 4, 2.75) },
  { id: 'stoneWarriors', name: '일어선 돌', lines: stoneWarriors },
  { id: 'trampleSpoils', name: '밟지 않은 전리품', lines: trampleSpoils },
  { id: 'dryGrass', name: '마른 풀 골짜기', battle: at(dryGrass, 5, 6.5) },
  { id: 'ichuReply', name: '이추팜파의 대답', lines: ichuReply },
  { id: 'ichupampa', name: '이추팜파의 도끼', battle: at(ichupampa, 8, 7.25) },
  { id: 'cutBraids', name: '잘라 낸 머리카락', lines: cutBraids },
  { id: 'sunFringe', name: '태양의 붉은 술', lines: sunFringe },
  { id: 'clayCity', name: '흙으로 빚은 도시', lines: clayCity },
  { id: 'pacaRiver', name: '파카의 강가', battle: at(pacaRiver, 10, 10.75) },
  { id: 'fatherSilence', name: '아버지의 방', lines: fatherSilence },
  { id: 'huanancancha', name: '아야마르카의 왕', battle: at(huanancancha, 13, 15.5) },
  { id: 'potterStone', name: '도공의 항아리', lines: potterStone },
  { id: 'ollantayTampu', name: '탐푸의 두 신치', battle: at(ollantayTampu, 16, 15.25) },
  { id: 'huataTowns', name: '와타의 세 신치', battle: at(huataTowns, 17, 16.5) },
  { id: 'huancaraTown', name: '완카라의 대답', battle: at(huancaraTown, 20, 21.5) },
  { id: 'grassBridge', name: '아푸리막의 풀다리', lines: grassBridge },
  { id: 'sorasField', name: '소라스의 들', battle: at(sorasField, 22, 21) },
  { id: 'vilcasRock', name: '빌카스의 바위', battle: at(vilcasRock, 24, 23.75) },
  { id: 'rockMercy', name: '바위에서 내려온 사람들', lines: rockMercy },
  { id: 'acosSling', name: '아코스의 돌팔매', battle: at(acosSling, 26, 23.25) },
  { id: 'goldenCornice', name: '황금 띠', lines: goldenCornice },
  { id: 'condesuyoGorge', name: '콘데수요의 협곡', battle: at(condesuyoGorge, 27, 26.5) },
  { id: 'collaReply', name: '코야 왕의 대답', lines: collaReply },
  { id: 'hatunColla', name: '아툰코야의 왕', battle: at(hatunColla, 29, 32.25) },
  { id: 'lakeIsland', name: '티티카카의 섬', lines: lakeIsland },
  { id: 'chasquiRoad', name: '달리는 소식', lines: chasquiRoad },
  { id: 'brotherReturns', name: '돌아오지 못한 아우', lines: brotherReturns },
  { id: 'clayMountains', name: '흙으로 빚은 산', lines: clayMountains },
  { id: 'nightMasons', name: '밤에 달아난 석수', lines: nightMasons },
  { id: 'lampaPlain', name: '람파의 들', battle: at(lampaPlain, 31, 29.75) },
  { id: 'cloudHouse', name: '구름 위의 집', lines: cloudHouse },
  { id: 'hiddenHeir', name: '숨겨 키운 아들', lines: hiddenHeir },
  { id: 'flowerSong', name: '들꽃의 노래', lines: flowerSong },
  { id: 'quipuClosing', name: '풀리지 않는 매듭', lines: quipuClosing },
];
