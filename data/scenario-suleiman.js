import { at } from './battles/army.js';
import { englishBastion, flagOnWall, greatTower, lastBastion, lowerTown } from './battles/suleiman/danube.js';
import { esztergom, fehervar, riverNight, snowPass, van } from './battles/suleiman/east.js';
import { buda1529, koszeg, mohacsCharge, mohacsKing, viennaGate, viennaSortie } from './battles/suleiman/hungary.js';
import { causeway, twoTowns } from './battles/suleiman/sziget.js';
import { burningTents, coldBreakfast, dravaBridge, emperorsShadow, falconKeeper, kettles, laughingOne, oldKnight, tenthSultan, threeCoffins, threeStatues, youngKing } from './stories/suleiman/dawn.js';
import { babyKing, clayBowl, emptyRoom, forestQuran, fourMinarets, lastMarch, lastSupper, lawgiver, redBeard, roundCity, runawayPrince, silentDrum, silentTent, starClock, statuesOfMen, thirteenDays, zrinyiSortie } from './stories/suleiman/dusk.js';

// 술레이만 대제 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 술레이만이 몸소 나간 원정의 싸움만 담는다.
// 사바츠와 페트로바라딘, 프레베자, 몰타는 술레이만이 없는 곳에서 벌어져 이야기로 다루고, 시게트바르의 마지막 출격은 그가 숨진 뒤라 이야기로 다룬다.
export const steps = [
  { id: 'tenthSultan', name: '열 번째 술탄', lines: tenthSultan },
  { id: 'lowerTown', name: '베오그라드의 아랫성', battle: at(lowerTown, 1, 6.5) },
  { id: 'greatTower', name: '성채의 큰 탑', battle: at(greatTower, 7, 11) },
  { id: 'threeCoffins', name: '개선과 작은 관', lines: threeCoffins },
  { id: 'englishBastion', name: '로도스, 잉글랜드 보루', battle: at(englishBastion, 13, 15, 'ayasP sinanM hamonM ahmedH kasimP ilyasY piriM baliAga') },
  { id: 'flagOnWall', name: '벽 위의 깃발', battle: at(flagOnWall, 17, 24, 'ilyasY ayasP sinanM mustafaC kurtogluM kasimP hamonM piriM ahmedH') },
  { id: 'lastBastion', name: '겨울비 속의 보루', battle: at(lastBastion, 20, 22.5) },
  { id: 'oldKnight', name: '늙은 기사단장', lines: oldKnight },
  { id: 'falconKeeper', name: '매를 돌보던 벗', lines: falconKeeper },
  { id: 'kettles', name: '뒤엎은 솥', lines: kettles },
  { id: 'dravaBridge', name: '끊어 버린 다리', lines: dravaBridge },
  { id: 'mohacsCharge', name: '모하치, 쇠의 돌격', battle: at(mohacsCharge, 25, 24.5, 'baliBey behramP hamonM husrevB skenderC ayasP sinanM kasimP mihaloglu') },
  { id: 'mohacsKing', name: '모하치, 비 내리는 저녁', battle: at(mohacsKing, 27, 32.5, 'ilyasY sinanM behramP hamonM husrevB kasimP skenderC ayasP mihaloglu') },
  { id: 'youngKing', name: '스무 살의 왕', lines: youngKing },
  { id: 'threeStatues', name: '조각상 셋', lines: threeStatues },
  { id: 'laughingOne', name: '웃는 이', lines: laughingOne },
  { id: 'buda1529', name: '부다를 되찾다', battle: at(buda1529, 32, 35.25) },
  { id: 'coldBreakfast', name: '빈의 식은 아침밥', lines: coldBreakfast },
  { id: 'viennaSortie', name: '빈, 새벽의 출격', battle: at(viennaSortie, 36, 37.25, 'baliBey hamonM husrevB skenderC ayasP kasimP sinanM behramP mihaloglu') },
  { id: 'viennaGate', name: '빈, 케른트너 문', battle: at(viennaGate, 40, 42.25, 'sinanM behramP hamonM ayasP kasimP mihaloglu baliBey husrevB skenderC') },
  { id: 'burningTents', name: '불타는 천막', lines: burningTents },
  { id: 'koszeg', name: '쾨세그, 여덟 개의 깃발', battle: at(koszeg, 45, 50.75, 'ilyasY nasuhM sinanM behramP husrevB ayasP kasimP baliBey hamonM skenderC') },
  { id: 'emperorsShadow', name: '만나지 못한 두 황제', lines: emperorsShadow },
  { id: 'snowPass', name: '자그로스의 눈길', battle: at(snowPass, 49, 55.25, 'hamonM sinanM ayasP husrevB behramP ilyasY ulamaP skenderC') },
  { id: 'roundCity', name: '칼리프의 도시', lines: roundCity },
  { id: 'lastSupper', name: '벗과 먹은 저녁', lines: lastSupper },
  { id: 'redBeard', name: '붉은 수염', lines: redBeard },
  { id: 'thirteenDays', name: '열사흘 만의 다리', lines: thirteenDays },
  { id: 'riverNight', name: '부다, 강가의 밤', battle: at(riverNight, 51, 55, 'orhanT nasuhM hadimSP hamonM rustemP ulamaP ilyasY karaAhmed') },
  { id: 'babyKing', name: '천막에 온 아기 왕', lines: babyKing },
  { id: 'starClock', name: '별을 보여 주는 시계', lines: starClock },
  { id: 'esztergom', name: '에스테르곰, 강 위의 바위', battle: at(esztergom, 57, 64.5, 'nasuhM karaAhmed ulamaP hamonM rustemP hadimSP ilyasY yahyaoglu') },
  { id: 'fehervar', name: '왕들의 도시', battle: at(fehervar, 62, 65.75) },
  { id: 'runawayPrince', name: '도망 온 왕자', lines: runawayPrince },
  { id: 'van', name: '호숫가의 바위산, 반', battle: at(van, 67, 74.5) },
  { id: 'silentTent', name: '소리 없는 천막', lines: silentTent },
  { id: 'statuesOfMen', name: '조각상 같은 사람들', lines: statuesOfMen },
  { id: 'fourMinarets', name: '시난의 돔', lines: fourMinarets },
  { id: 'emptyRoom', name: '비어 버린 방', lines: emptyRoom },
  { id: 'clayBowl', name: '질그릇', lines: clayBowl },
  { id: 'lastMarch', name: '열세 번째 원정', lines: lastMarch },
  { id: 'twoTowns', name: '시게트바르의 두 도시', battle: at(twoTowns, 72, 75.25) },
  { id: 'causeway', name: '늪을 건너는 둑길', battle: at(causeway, 77, 77) },
  { id: 'silentDrum', name: '울리지 않는 큰북', lines: silentDrum },
  { id: 'zrinyiSortie', name: '즈리니의 마지막 옷', lines: zrinyiSortie },
  { id: 'forestQuran', name: '숲속의 목소리', lines: forestQuran },
  { id: 'lawgiver', name: '법을 세운 이', lines: lawgiver },
];
