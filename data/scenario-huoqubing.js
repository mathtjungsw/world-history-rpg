import { at } from './battles/army.js';
import { idolRoad, lostRoads, noFather, sunAndWu, tentCouncil, yanzhiSong, youngAttendant } from './stories/huoqubing/young.js';
import { fiveHundredMerchants, fourteenMyriadHorses, horseBoy, pingyangInn, twoKingsFear, whatHouse } from './stories/huoqubing/marquis.js';
import { emptyGate, ganquanDeer, liguangEnd, mountainTomb, oneMemorial, spoiledMeat, wolfMountain } from './stories/huoqubing/north.js';
import { dingxiang, eightHundred } from './battles/huoqubing/first.js';
import { fiveRealms, gaolanMelee, goldenIdol, hunyeSon, sixDays, wuliPass } from './battles/huoqubing/hexi.js';
import { hunyeCamp, junqiFord, juyanLake, ludePlain, qilianSlope, twoKings } from './battles/huoqubing/qilian.js';
import { bijuqiFight, drumAndFlag, gongluRiver, leftWiseKing, zhangquCatch } from './battles/huoqubing/desert.js';

// 곽거병 편의 순서. 『사기』 위장군표기열전의 차례를 따르고 『한서』와 『자치통감』으로 보탰다. 흉노를 치러 나간 여섯 번의 싸움만 전투로 담는다.
export const steps = [
  { id: 'noFather', name: '묻지 않는 아이', lines: noFather },
  { id: 'youngAttendant', name: '서 있는 과녁', lines: youngAttendant },
  { id: 'dingxiang', name: '외삼촌의 군대', battle: at(dingxiang, 1, 5.5) },
  { id: 'eightHundred', name: '팔백 기병', battle: at(eightHundred, 2, 2.75) },
  { id: 'tentCouncil', name: '두 장군이 없는 군막', lines: tentCouncil },
  { id: 'sunAndWu', name: '모래가 없는 병법', lines: sunAndWu },
  { id: 'wuliPass', name: '오려산을 넘어', battle: at(wuliPass, 4, 7.75) },
  { id: 'fiveRealms', name: '호노수의 다섯 왕국', battle: at(fiveRealms, 7, 10.75) },
  { id: 'sixDays', name: '연지산의 엿새', battle: at(sixDays, 10, 12.25) },
  { id: 'gaolanMelee', name: '고란산 아래', battle: at(gaolanMelee, 13, 11.5) },
  { id: 'hunyeSon', name: '혼야왕의 아들', battle: at(hunyeSon, 14, 12) },
  { id: 'goldenIdol', name: '하늘에 제사하는 금인', battle: at(goldenIdol, 15, 17) },
  { id: 'idolRoad', name: '금인을 싣고', lines: idolRoad },
  { id: 'junqiFord', name: '오지 않는 공손오', battle: at(junqiFord, 17, 17) },
  { id: 'juyanLake', name: '거연의 갈대밭', battle: at(juyanLake, 18, 20.75) },
  { id: 'qilianSlope', name: '기련산을 치다', battle: at(qilianSlope, 19, 22.75) },
  { id: 'twoKings', name: '조파노와 두 왕', battle: at(twoKings, 22, 22) },
  { id: 'ludePlain', name: '역득 들판의 다섯 왕', battle: at(ludePlain, 23, 23.5) },
  { id: 'lostRoads', name: '길을 잃은 장군들', lines: lostRoads },
  { id: 'yanzhiSong', name: '산을 잃은 노래', lines: yanzhiSong },
  { id: 'twoKingsFear', name: '단우가 부른다', lines: twoKingsFear },
  { id: 'hunyeCamp', name: '흔들리는 항복', battle: at(hunyeCamp, 25, 25.5) },
  { id: 'fiveHundredMerchants', name: '수레 이만 대', lines: fiveHundredMerchants },
  { id: 'horseBoy', name: '말 기르는 태자', lines: horseBoy },
  { id: 'whatHouse', name: '집은 돌아와서', lines: whatHouse },
  { id: 'pingyangInn', name: '평양의 객사', lines: pingyangInn },
  { id: 'fourteenMyriadHorses', name: '말 십사만 마리', lines: fourteenMyriadHorses },
  { id: 'zhangquCatch', name: '사막을 건너는 가벼운 짐', battle: at(zhangquCatch, 26, 28.25) },
  { id: 'bijuqiFight', name: '비거기를 쫓아', battle: at(bijuqiFight, 27, 31) },
  { id: 'drumAndFlag', name: '깃발과 북', battle: at(drumAndFlag, 30, 29.75) },
  { id: 'gongluRiver', name: '궁려수를 건너', battle: at(gongluRiver, 32, 34) },
  { id: 'leftWiseKing', name: '낭거서산의 좌현왕', battle: at(leftWiseKing, 34, 31.5) },
  { id: 'wolfMountain', name: '산 위의 흙 한 줌', lines: wolfMountain },
  { id: 'spoiledMeat', name: '상한 고기', lines: spoiledMeat },
  { id: 'liguangEnd', name: '늙은 장군의 길', lines: liguangEnd },
  { id: 'emptyGate', name: '참새가 자는 문', lines: emptyGate },
  { id: 'ganquanDeer', name: '사슴이 받았다', lines: ganquanDeer },
  { id: 'oneMemorial', name: '하나 남은 글', lines: oneMemorial },
  { id: 'mountainTomb', name: '기련산을 닮은 무덤', lines: mountainTomb },
];
