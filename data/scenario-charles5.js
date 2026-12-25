import { at } from './battles/army.js';
import { ghentBirth, goldenCrown, motherRoom, paviaNews, sevilleWedding, wormsHall } from './stories/charles5/youth.js';
import { bakersOffer, barcelonaFleet, blackClothes, eightMiles, halfPastEleven, lastAshore, lateSeason, tunisGate } from './stories/charles5/sea.js';
import { aliveOrDead, emptyChair, farmersHorses, fifthToast, ghostEmperor, hollowArmor, horsePortrait, lanternRetreat, nowEmperor, parisRoad, rainyPass, winterStays } from './stories/charles5/war.js';
import { boyInGarden, clockRoom, lastSaddle, nowIGo, spectacles, woodenHut } from './stories/charles5/dusk.js';
import { algiersHill, floodRiver, goletta, oliveGrove, stormBridge, wells } from './battles/charles5/africa.js';
import { duren, landrecies, metzSnow, renty, saintDizier } from './battles/charles5/france.js';
import { elbeFord, ingolstadt, lochauWood, nordlingen } from './battles/charles5/empire.js';

// 카를 5세 편의 순서. 파비아처럼 장군들이 대신 이긴 싸움은 이야기로 넘기고, 황제가 몸소 나간 원정의 싸움만 전투로 담는다.
export const steps = [
  { id: 'ghentBirth', name: '겐트의 아이', lines: ghentBirth },
  { id: 'motherRoom', name: '말이 통하지 않는 나라', lines: motherRoom },
  { id: 'goldenCrown', name: '금화로 얻은 왕관', lines: goldenCrown },
  { id: 'wormsHall', name: '보름스의 두 젊은이', lines: wormsHall },
  { id: 'paviaNews', name: '남이 이긴 싸움', lines: paviaNews },
  { id: 'sevilleWedding', name: '세비야의 결혼', lines: sevilleWedding },
  { id: 'barcelonaFleet', name: '바르셀로나의 돛', lines: barcelonaFleet },
  { id: 'oliveGrove', name: '카르타고의 올리브 숲', battle: at(oliveGrove, 1, 0.75) },
  { id: 'bakersOffer', name: '독을 거절하다', lines: bakersOffer },
  { id: 'goletta', name: '골레타의 탑', battle: at(goletta, 2, 2.25) },
  { id: 'eightMiles', name: '진흙물을 빠는 길', lines: eightMiles },
  { id: 'wells', name: '우물가의 싸움', battle: at(wells, 4, 2.75) },
  { id: 'tunisGate', name: '튀니스의 문', lines: tunisGate },
  { id: 'blackClothes', name: '검은 옷', lines: blackClothes },
  { id: 'lateSeason', name: '시월이라는 항구', lines: lateSeason },
  { id: 'algiersHill', name: '알제 위의 언덕', battle: at(algiersHill, 6, 10.25) },
  { id: 'halfPastEleven', name: '열한 시 반', lines: halfPastEleven },
  { id: 'stormBridge', name: '폭풍 속의 다리', battle: at(stormBridge, 10, 7.25) },
  { id: 'floodRiver', name: '돛대로 놓은 다리', battle: at(floodRiver, 11, 9.75) },
  { id: 'lastAshore', name: '마지막까지 남을 사람', lines: lastAshore },
  { id: 'duren', name: '뒤렌의 흙벽', battle: at(duren, 12, 10.5) },
  { id: 'ghostEmperor', name: '죽었다던 황제', lines: ghostEmperor },
  { id: 'hollowArmor', name: '헐거운 갑옷', lines: hollowArmor },
  { id: 'landrecies', name: '란드르시 앞의 네 시간', battle: at(landrecies, 14, 10.75) },
  { id: 'lanternRetreat', name: '등불 하나를 앞세운 왕', lines: lanternRetreat },
  { id: 'saintDizier', name: '생디지에의 성벽', battle: at(saintDizier, 15, 14) },
  { id: 'emptyChair', name: '의자 하나', lines: emptyChair },
  { id: 'parisRoad', name: '파리를 앞에 두고', lines: parisRoad },
  { id: 'aliveOrDead', name: '살든 죽든', lines: aliveOrDead },
  { id: 'ingolstadt', name: '잉골슈타트의 낮은 참호', battle: at(ingolstadt, 18, 17) },
  { id: 'fifthToast', name: '산 자들을 위한 잔', lines: fifthToast },
  { id: 'nordlingen', name: '뇌르틀링겐의 안개', battle: at(nordlingen, 19, 18.5) },
  { id: 'winterStays', name: '눈 속에 남은 사람', lines: winterStays },
  { id: 'farmersHorses', name: '한스와 그레테', lines: farmersHorses },
  { id: 'elbeFord', name: '엘베강의 여울', battle: at(elbeFord, 21, 23.25) },
  { id: 'lochauWood', name: '로하우 숲의 저녁', battle: at(lochauWood, 23, 22.5) },
  { id: 'nowEmperor', name: '이제는 황제라 부르시오?', lines: nowEmperor },
  { id: 'horsePortrait', name: '말 위의 그림', lines: horsePortrait },
  { id: 'rainyPass', name: '비 내리는 고개', lines: rainyPass },
  { id: 'metzSnow', name: '메스의 눈밭', battle: at(metzSnow, 25, 27.75) },
  { id: 'woodenHut', name: '나쁜 날씨', lines: woodenHut },
  { id: 'lastSaddle', name: '마지막 안장', lines: lastSaddle },
  { id: 'renty', name: '랑티의 언덕', battle: at(renty, 29, 27) },
  { id: 'spectacles', name: '안경을 쓴 연설', lines: spectacles },
  { id: 'clockRoom', name: '시계 두 개', lines: clockRoom },
  { id: 'boyInGarden', name: '속이 보이는 시계', lines: boyInGarden },
  { id: 'nowIGo', name: '이제 갑니다', lines: nowIGo },
];
