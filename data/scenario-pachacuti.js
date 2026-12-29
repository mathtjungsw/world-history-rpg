import { adapted as say, commentary as note, record } from './stories/lines.js';
import { paSocma, paCurampa, paOmasuyo } from './battles/pachacuti/roads.js';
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
  { id:'paSocmaStory', name:'서로를 볼 수 있는 거리', lines:[
    record('사르미엔토 25장',null,'카이토 다음에는 소크마와 치라케스를 쳤다고 한다. 두 고을의 우두머리들은 앞서 온 잉카 군대에도 맞선 적이 있었다.',{scene:'paCourt'}),
    say('incaRocca','아버지가 누구에게 군대를 맡기셨지?'),
    say('pachacuti','형님께요. 저더러 앞에 서지 말라는 겁니까?'),
    say('incaRocca','아니, 뒤돌아볼 때 내가 보이는 데까지 가라는 거다. 나도 네 얼굴을 보아야 할 것 아니냐.')
  ]},
  { id:'paSocma', name:paSocma.title, battle:at(paSocma,2,2) },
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
  { id:'paCurampaStory', name:'누가 길 아래로 내려갈까', lines:[
    record('시에사 데 레온 47장',null,'쿠스코는 로케 유팡키가 맡았다. 아푸리막을 건넌 왕은 산 위의 요새에 흩어져 살던 사람들에게 한데 모여 마을을 이루라 했다.',{scene:'paBridge'}),
    say('pachacuti','물길 하나만 파면 온 마을이 쓰지 않겠느냐?'),
    say('tupacUasco','누가 먼저 물을 댈지 정하는 건 누구요? 산 위에서는 그걸 집집마다 자기가 정했을 텐데.'),
    record('시에사 데 레온 47장',null,'쿠람파 사람들이 그 명령을 비웃었다는 말이 왕에게 전해졌다.')
  ]},
  { id:'paCurampa', name:paCurampa.title, battle:at(paCurampa,21,21.25) },
  { id: 'sorasField', name: '소라스의 들', battle: at(sorasField, 22, 21) },
  { id: 'vilcasRock', name: '빌카스의 바위', battle: at(vilcasRock, 24, 23.75) },
  { id: 'rockMercy', name: '바위에서 내려온 사람들', lines: rockMercy },
  { id: 'acosSling', name: '아코스의 돌팔매', battle: at(acosSling, 26, 23.25) },
  { id: 'goldenCornice', name: '황금 띠', lines: goldenCornice },
  { id: 'condesuyoGorge', name: '콘데수요의 협곡', battle: at(condesuyoGorge, 27, 26.5) },
  { id:'paOmasuyoStory', name:'선물로 싣고 온 천', lines:[
    note('시에사 데 레온 52~53장',null,'시에사의 책에서는 콘데수요를 다시 찾기 전에 남쪽으로 떠났다. 그 여정을 따라 아야비리까지 거슬러 가 보자.',{scene:'paColla'}),
    record('시에사 데 레온 52장',null,'아야비리와 코파코파에서 잉카군이 주민들을 죽였다. 들에서 조상을 부르는 생존자들이 있었다. 빈 집터에는 다른 고을 사람들이 옮겨 왔다.'),
    say('mamaAnahuarqui','그 집에 들어갈 사람들이 남기고 온 집은 누가 채울까요?'),
    say(null,'오마수요 길을 가던 짐꾼들이 멈췄다. 마주 오는 이들은 선물 받을 손에 돌을 들고 있었다.')
  ]},
  { id:'paOmasuyo', name:paOmasuyo.title, battle:at(paOmasuyo,28,28) },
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
