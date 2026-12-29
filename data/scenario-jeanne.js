import { mission, prepareMissions } from './campaigns/group26-missions.js';
import { adapted } from './stories/lines.js';
import { at, built } from './battles/army.js';
import { beaugency, jargeau, jargeauSuburb, meungBridge, patay, patayHedge, troyes } from './battles/jeanne/loire.js';
import { compiegne, lagny, margny, melun, pontLeveque } from './battles/jeanne/oise.js';
import { augustins, boulevard, grainBoats, islandRetreat, nightRoad, saintLoup, tourelles } from './battles/jeanne/orleans.js';
import { laCharite, montepilloy, paris, saintPierre, windmills } from './battles/jeanne/paris.js';
import { arrowLetter, buriedSword, cattleRoad, chinonHall, fairyTree, gardenVoice, letCome, notAorB, notWoken, quailHunt, redDress, shadFish, sundayMass, windTurns } from './stories/jeanne/orleans.js';
import { armorGift, beadsLaugh, fatherRides, holyWater, lagnyBaby, lochesDoor, reimsCrown, sheepWish, talbotAnswer, whiteLady, wifePromise } from './stories/jeanne/reims.js';
import { beaurevoirLadies, chainedCell, motherPlea, plankEscape, sevenYears, stateOfGrace, unreadPaper, woodenCross } from './stories/jeanne/rouen.js';

// 잔 다르크 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = built('west', [
  { id: 'gardenVoice', name: '아버지의 뜰', lines: gardenVoice },
  { id: 'fairyTree', name: '요정의 나무', lines: fairyTree },
  { id: 'cattleRoad', name: '소 떼를 몰고 간 길', lines: cattleRoad },
  { id: 'redDress', name: '붉은 옷의 아이', lines: redDress },
  { id: 'letCome', name: '무슨 일이 생기든', lines: letCome },
  { id: 'nightRoad', name: '열하루 밤길', battle: at(nightRoad, 1, 2.75) },
  { id: 'chinonHall', name: '시농성의 임금', lines: chinonHall },
  { id: 'quailHunt', name: '메추라기 사냥', lines: quailHunt },
  { id: 'notAorB', name: 'A도 B도 몰라요', lines: notAorB },
  { id: 'buriedSword', name: '땅속의 칼과 흰 깃발', lines: buriedSword },
  { id: 'windTurns', name: '바람이 바뀌다', lines: windTurns },
  { id: 'grainBoats', name: '생루 앞을 지나는 배', battle: at(grainBoats, 2, -50.25) },
  { id: 'notWoken', name: '깨우지 않은 시동', lines: notWoken },
  { id: 'saintLoup', name: '생루 요새', battle: at(saintLoup, 3, 3.5) },
  { id: 'arrowLetter', name: '화살에 묶은 편지', lines: arrowLetter },
  { id: 'islandRetreat', name: '섬으로 물러나는 길', battle: at(islandRetreat, 5, 3, 'dunois xaintrailles cousinot villars gaucourt pasquerel partada florent boussac basque pierreArc') },
  { id: 'augustins', name: '오귀스탱 요새', battle: at(augustins, 7, 7) },
  { id: 'shadFish', name: '저녁에 먹을 물고기', lines: shadFish },
  { id: 'boulevard', name: '투렐 앞의 흙 요새', battle: at(boulevard, 10, 8.5) },
  { id: 'tourelles', name: '깃발이 벽에 닿을 때', battle: at(tourelles, 12, 12.75) },
  { id: 'sundayMass', name: '일요일의 미사', lines: sundayMass },
  { id: 'lochesDoor', name: '문을 두드리다', lines: lochesDoor },
  { id: 'wifePromise', name: '공작 부인과의 약속', lines: wifePromise },
  { id: 'jargeauSuburb', name: '자르조의 성 밖', battle: at(jargeauSuburb, 15, 15.75, 'pasquerel aulon xaintrailles cousinot termes dunois laHire florent boussac vendome maitreJean guyLaval pierreArc') },
  { id: 'jargeau', name: '자르조의 사다리', battle: at(jargeau, 16, 15.75) },
  { id: 'meungBridge', name: '묑의 다리', battle: at(meungBridge, 18, 20, 'laHire pasquerel maitreJean cousinot pierreArc dunois aulon florent xaintrailles boussac vendome guyLaval termes') },
  { id: 'beaugency', name: '보장시의 네모난 탑', battle: at(beaugency, 21, 20.5, 'maitreJean pasquerel aulon vendome cousinot richemont dunois laHire florent xaintrailles boussac guyLaval pierreArc termes') },
  { id: 'patayHedge', name: '사슴이 달려간 울타리', battle: at(patayHedge, 25, 22.5) },
  { id: 'patay', name: '파테', battle: at(patay, 26, 23.75, 'laHire richemont termes boussac pasquerel cousinot xaintrailles dunois aulon florent guyLaval vendome pierreArc') },
  { id: 'talbotAnswer', name: '탤벗의 대답', lines: talbotAnswer },
  { id: 'holyWater', name: '성수를 뿌린 수사', lines: holyWater },
  { id: 'troyes', name: '트루아의 해자', battle: at(troyes, 28, 27.75) },
  { id: 'reimsCrown', name: '랭스의 깃발', lines: reimsCrown },
  { id: 'fatherRides', name: '아버지가 온 날', lines: fatherRides },
  { id: 'sheepWish', name: '양 떼가 있는 곳으로', lines: sheepWish },
  { id: 'montepilloy', name: '먼지 속의 몽테필루아', battle: at(montepilloy, 30, 23, 'pasquerel regnault boussac vendome lore dunois xaintrailles albret aulon guyLaval gaucourt pierreArc termes') },
  { id: 'windmills', name: '풍차 언덕의 겨루기', battle: at(windmills, 31, 31.25, 'laHire dunois aulon vendome guyLaval xaintrailles pasquerel albret regnault maitreJean boussac lore gaucourt pierreArc') },
  ...mission('jdBank','파리 외곽의 첫 도랑','paris','fort','strike','파리 수비대','바깥 보루 수비대',[
    adapted(null,'풍차 언덕에서 살피던 성벽이 눈앞에 닿았다. 생토노레 문으로 가려면 바깥 방어선과 두 도랑을 지나야 했다.',{scene:'saintDenis'}),
    adapted('alencon','낮은 둑을 지나면 땅이 꺼집니다. 뒤에 있는 사람은 발밑이 보이지 않을 겁니다.'),
    adapted('jeanne','제가 먼저 내려갈게요. 깃발이 보이는 동안만 따라와요.'),
  ],'바깥 보루를 밀어내고 첫 도랑으로 가는 길을 여세요.'),
  { id: 'paris', name: '파리의 생토노레 문', battle: at(paris, 32, 31.25, 'laHire dunois albret regnault guyLaval pasquerel xaintrailles aulon maitreJean boussac vendome lore pierreArc') },
  { id: 'armorGift', name: '생드니에 바친 갑옷', lines: armorGift },
  { id: 'beadsLaugh', name: '직접 만지세요', lines: beadsLaugh },
  ...mission('jdFirst','발꿈치에 박힌 화살','saintPierre','fort','hold','생피에르 수비대','성문 수비대',[
    adapted(null,'파리에 들어가지 못한 뒤 왕은 대군을 해산했다. 가을이 깊어 갈 때 잔은 알브레와 함께 생피에르르무티에로 갔다.',{scene:'bourgesHouse'}),
    adapted('aulon','성벽 밑까지 가는 사이 사다리를 든 사람들이 쓰러집니다.'),
    adapted('jeanne','들고 온 걸 내려놔요. 다친 사람부터 같이 데리고 나와요.'),
  ],'첫 공격이 막혔어요. 밀려나는 병사들 곁을 지키세요.'),
  { id: 'saintPierre', name: '오만 명과 함께', battle: at(saintPierre, 33, 30.75) },
  { id: 'whiteLady', name: '오지 않는 흰 여인', lines: whiteLady },
  { id: 'laCharite', name: '라샤리테의 추위', battle: at(laCharite, 35, 35.25) },
  { id: 'melun', name: '믈룅의 도랑', battle: at(melun, 37, 35, 'pierreArc pasquerel xaintrailles foucault baretta kennedy metz lore maitreJean') },
  ...mission('jdHedge','울타리 앞에서 두 번','lagny','grove','hold','프랑케의 병사들','산울타리의 궁병대',[
    adapted(null,'라니 부근에서 프랑케 다라스의 무리가 산울타리에 기대어 활을 겨눴다. 말을 타고 덮쳐서는 좀체 다가갈 수 없었다.',{scene:'lagnyChurch'}),
    adapted(null,'한 병사가 소리쳤다. “두 길 모두 막혔습니다. 마을까지 다녀올 동안만 기다려 주십시오.”'),
    adapted('jeanne','사람들을 데려오면 제가 어디 서 있는지 알려 주세요. 이 자리에서 움직이지 않을게요.'),
  ],'울타리 쪽의 반격을 버티고 지원을 기다리세요.'),
  { id: 'lagny', name: '라니의 산울타리', battle: at(lagny, 38, 35.5, 'kennedy baretta aulon xaintrailles metz pasquerel pierreArc lore maitreJean') },
  { id: 'lagnyBaby', name: '라니의 아기', lines: lagnyBaby },
  { id: 'pontLeveque', name: '퐁레베크의 새벽', battle: at(pontLeveque, 40, 36.75) },
  { id: 'margny', name: '마르니의 언덕', battle: at(margny, 41, 36.75, 'pierreArc pasquerel xaintrailles flavy regnault baretta kennedy chabannes foucault maitreJean') },
  ...mission('jdClair','클레루아 쪽에서 온 원군','margny','plain','hold','부르고뉴군','증원 기병대',[
    adapted(null,'마르니에서 밀려난 군사들이 돌아왔다. 언덕 너머 클레루아 쪽에서도 부르고뉴군이 다가왔다.',{scene:'crepyRoad'}),
    adapted('aulon','아까 쫓아낸 깃발은 저만큼 뒤에 있습니다. 앞에 온 자들은 새 군사입니다.'),
    adapted('jeanne','그럼 한 번 더 막아요. 우리 뒤에는 아직 다리에 닿지 못한 사람들이 있어요.'),
  ],'증원대를 저지하고 다리로 가는 길을 지키세요.'),
  { id: 'compiegne', name: '올라간 다리', battle: at(compiegne, 42, 35.5, 'baretta pasquerel kennedy maitreJean xaintrailles chabannes foucault') },
  { id: 'plankEscape', name: '널빤지 두 장', lines: plankEscape },
  { id: 'beaurevoirLadies', name: '보르부아의 부인들', lines: beaurevoirLadies },
  { id: 'chainedCell', name: '루앙의 쇠사슬', lines: chainedCell },
  { id: 'stateOfGrace', name: '은총에 대한 물음', lines: stateOfGrace },
  { id: 'unreadPaper', name: '읽지 못한 종이', lines: unreadPaper },
  { id: 'woodenCross', name: '나무 십자가', lines: woodenCross },
  { id: 'sevenYears', name: '일곱 해가 지나기 전에', lines: sevenYears },
  { id: 'motherPlea', name: '어머니의 청', lines: motherPlea },
]);
prepareMissions(steps);
