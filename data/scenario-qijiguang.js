import { at } from './battles/army.js';
import { calmSea, flowerArts, mandarinDuck, minersOfYiwu, poorHouse, silverBundles, smokeOverBeijing, strippedRank, wangzhiTrap, womenOnWall } from './stories/qijiguang/sea.js';
import { beheadedSon, dragonTiger, emptyFeast, heavenlyTroops, nightChairs, pingyuanToast, poisonSugar, powderRope, ringCake, threeGenerals, tideWaiting, xinghuaDawn } from './stories/qijiguang/south.js';
import { brickTowers, cartsAndCannon, koreanGuest, lastWinter, patronGone, sevenHarms, standInRain, whiteClothes } from './stories/qijiguang/wall.js';
import { cenHarbor, dragonHill, geBay, oneMonth } from './battles/qijiguang/first.js';
import { baishuiyang, flowerStreet, gualingRiver, longSand, oneLane, pineBranch, wisteriaPass, xinheFort } from './battles/qijiguang/taizhou.js';
import { dongyingBay, hengyuMud, lindunCamps, oxField, shangfangNest } from './battles/qijiguang/fujian.js';
import { fishBridge, horseNose, pinghaiNest, pinghaiVan } from './battles/qijiguang/pinghai.js';
import { caipiRidge, eightTowers, stoneHorse, threeNests, wangcangPing } from './battles/qijiguang/xianyou.js';
import { nanaoLanding, wupingHall, yongningChase } from './battles/qijiguang/island.js';
import { changtuCatch, foxHunt, liaodongRescue, peachPass, qingshanMouth } from './battles/qijiguang/north.js';

// 척계광 편의 순서. 『명사』 척계광 열전의 차례를 따르고 『주해도편』과 『담양민주의』로 보탰다. 척계광이 직접 싸우거나 지휘한 싸움만 전투로 담는다.
export const steps = [
  { id: 'poorHouse', name: '창문 네 짝', lines: poorHouse },
  { id: 'smokeOverBeijing', name: '북경의 연기', lines: smokeOverBeijing },
  { id: 'calmSea', name: '물결이 잔잔하기를', lines: calmSea },
  { id: 'wangzhiTrap', name: '약속의 덫', lines: wangzhiTrap },
  { id: 'cenHarbor', name: '잠항의 왼쪽 길', battle: at(cenHarbor, 1, 1.25) },
  { id: 'oneMonth', name: '기한 한 달', battle: at(oneMonth, 2, 0.75) },
  { id: 'strippedRank', name: '벼슬을 빼앗기다', lines: strippedRank },
  { id: 'flowerArts', name: '보기 좋은 무예', lines: flowerArts },
  { id: 'geBay', name: '갈부와 남만', battle: at(geBay, 3, 5) },
  { id: 'minersOfYiwu', name: '의오의 광부들', lines: minersOfYiwu },
  { id: 'mandarinDuck', name: '원앙진 열두 명', lines: mandarinDuck },
  { id: 'dragonHill', name: '용산의 두령들', battle: at(dragonHill, 4, 3.5) },
  { id: 'womenOnWall', name: '성벽 위의 부인', lines: womenOnWall },
  { id: 'xinheFort', name: '신하소의 성 밖', battle: at(xinheFort, 6, 6.75) },
  { id: 'flowerStreet', name: '밥도 먹기 전에, 화가', battle: at(flowerStreet, 7, 6.25) },
  { id: 'gualingRiver', name: '과릉강의 끝', battle: at(gualingRiver, 9, 11.5) },
  { id: 'pineBranch', name: '솔가지를 든 군사들', battle: at(pineBranch, 11, 12.25) },
  { id: 'oneLane', name: '상계령의 외길', battle: at(oneLane, 13, 13) },
  { id: 'baishuiyang', name: '백수양의 주씨네 집', battle: at(baishuiyang, 15, 17.75) },
  { id: 'silverBundles', name: '은 꾸러미', lines: silverBundles },
  { id: 'wisteriaPass', name: '등령의 세 갈래 길', battle: at(wisteriaPass, 16, 18) },
  { id: 'longSand', name: '장사의 배', battle: at(longSand, 18, 19.5) },
  { id: 'shangfangNest', name: '상방의 산적', battle: at(shangfangNest, 21, 20.5) },
  { id: 'ringCake', name: '구멍 뚫린 떡', lines: ringCake },
  { id: 'tideWaiting', name: '썰물을 기다리며', lines: tideWaiting },
  { id: 'hengyuMud', name: '갯벌을 건너, 횡서', battle: at(hengyuMud, 22, 20) },
  { id: 'emptyFeast', name: '잔치에서 사라진 장군', lines: emptyFeast },
  { id: 'oxField', name: '우전의 밤', battle: at(oxField, 23, 23.25) },
  { id: 'lindunCamps', name: '임돈의 예순 진영', battle: at(lindunCamps, 24, 24.25) },
  { id: 'xinghuaDawn', name: '흥화의 새벽', lines: xinghuaDawn },
  { id: 'dongyingBay', name: '동영오에 닿은 배', battle: at(dongyingBay, 26, 25.5) },
  { id: 'pingyuanToast', name: '평원대의 술', lines: pingyuanToast },
  { id: 'heavenlyTroops', name: '옷에 새긴 두 글자', lines: heavenlyTroops },
  { id: 'threeGenerals', name: '세 장군', lines: threeGenerals },
  { id: 'pinghaiVan', name: '평해위의 새벽', battle: at(pinghaiVan, 27, 27) },
  { id: 'pinghaiNest', name: '바람에 붙은 불', battle: at(pinghaiNest, 28, 27.25) },
  { id: 'nightChairs', name: '밤의 가마', lines: nightChairs },
  { id: 'horseNose', name: '마비의 뒷산', battle: at(horseNose, 30, 28.5) },
  { id: 'fishBridge', name: '다리를 건너는 적', battle: at(fishBridge, 31, 33) },
  { id: 'powderRope', name: '밧줄에 매단 화약', lines: powderRope },
  { id: 'stoneHorse', name: '석마에서 버티기', battle: at(stoneHorse, 32, 33) },
  { id: 'eightTowers', name: '여공거 여덟 채', battle: at(eightTowers, 33, 33.5) },
  { id: 'threeNests', name: '동쪽 소굴과 서쪽 소굴', battle: at(threeNests, 35, 32.5) },
  { id: 'wangcangPing', name: '왕창평의 낮밥', battle: at(wangcangPing, 36, 32.75) },
  { id: 'poisonSugar', name: '설탕에 탄 독', lines: poisonSugar },
  { id: 'caipiRidge', name: '채비령의 사탕수수밭', battle: at(caipiRidge, 37, 35.5, 'hushouren dingmao zhangyuanxun wangrulong lichaoM armySurgeon tanlun wangdaokun jinke zhujiulong chenhao gengzongyuan') },
  { id: 'beheadedSon', name: '아들을 베었다는 이야기', lines: beheadedSon },
  { id: 'yongningChase', name: '영녕까지 쫓아서', battle: at(yongningChase, 38, 38.5) },
  { id: 'nanaoLanding', name: '남오에 오르다', battle: at(nanaoLanding, 39, 39) },
  { id: 'wupingHall', name: '오평의 누각', battle: at(wupingHall, 40, 42) },
  { id: 'dragonTiger', name: '용과 호랑이', lines: dragonTiger },
  { id: 'sevenHarms', name: '일곱 가지 해로움', lines: sevenHarms },
  { id: 'qingshanMouth', name: '청산구의 첫 손님', battle: at(qingshanMouth, 43, 46) },
  { id: 'standInRain', name: '빗속의 삼천 명', lines: standInRain },
  { id: 'brickTowers', name: '속이 빈 망루', lines: brickTowers },
  { id: 'cartsAndCannon', name: '바퀴 달린 성벽', lines: cartsAndCannon },
  { id: 'foxHunt', name: '희봉구의 여우 사냥', battle: at(foxHunt, 45, 44.25) },
  { id: 'peachPass', name: '도림구의 빈손', battle: at(peachPass, 46, 48.75) },
  { id: 'changtuCatch', name: '동가구의 포로', battle: at(changtuCatch, 48, 50.5) },
  { id: 'whiteClothes', name: '흰옷 입은 동호리', lines: whiteClothes },
  { id: 'liaodongRescue', name: '요동으로 가는 수레', battle: at(liaodongRescue, 50, 48.25) },
  { id: 'patronGone', name: '믿어 준 사람', lines: patronGone },
  { id: 'lastWinter', name: '바다 소리', lines: lastWinter },
  { id: 'koreanGuest', name: '평원대의 비석', lines: koreanGuest },
];
