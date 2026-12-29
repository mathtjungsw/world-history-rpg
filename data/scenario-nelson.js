import { adapted as say } from './stories/lines.js';
import { hyeres, finale, genoa, secondFrigate, sound } from './battles/nelson/coast.js';
import { at } from './battles/army.js';
import { blindEye, boulogneBoats, copenhagen, genereux, nileVan, orientFire, redoutable, trafalgar } from './battles/nelson/admiral.js';
import { alassio, bastia, caIra, calvi, melpomene, sabina, siegeTrain } from './battles/nelson/agamemnon.js';
import { cadizBoats, patentBridge, stVincent, tenerife } from './battles/nelson/captain.js';
import { castleSanJuan, sanBartolome, turksIsland } from './battles/nelson/young.js';
import { boyOnDeck, caracciolo, huntForFleet, ownGazette, rightArm, swordsToNorwich, uselessAdmiral } from './stories/nelson/captain.js';
import { boulogneNight, cockpit, homeward, lastMorning, longWatch, nelsonTouch, twoHouses, waxSeal } from './stories/nelson/glory.js';
import { goldenOrb, halfPay, iceBear, lawOfSea, noFear, riverFever, snowRoad, threeRules, twelveBoard } from './stories/nelson/young.js';
import { nelsonMeets } from './stories/wellington/young.js';

// 허레이쇼 넬슨 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 넬슨이 몸소 싸우거나 지휘한 싸움만 넣었다.
// 몸소 가지 않은 불로뉴의 밤 습격과 트라팔가르의 마지막은 이야기로 전한다. 대기실에서 웰링턴을 만나는 이야기는 웰링턴 편의 것을 다시 쓴다.
export const steps = [
  { id: 'noFear', name: '두려움이 무엇인가요', lines: noFear },
  { id: 'snowRoad', name: '명예에 맡긴 눈길', lines: snowRoad },
  { id: 'twelveBoard', name: '열두 살의 갑판', lines: twelveBoard },
  { id: 'iceBear', name: '흰곰과 소년', lines: iceBear },
  { id: 'goldenOrb', name: '빛나는 구슬', lines: goldenOrb },
  { id: 'sanBartolome', name: '맨발로 뛰어오른 포대', battle: at(sanBartolome, 1, 0.25) },
  { id: 'castleSanJuan', name: '밀림 속의 산후안 요새', battle: at(castleSanJuan, 3, 2.5) },
  { id: 'riverFever', name: '이긴 사람이 없는 강', lines: riverFever },
  { id: 'turksIsland', name: '터크스섬의 숨은 포대', battle: at(turksIsland, 5, 6.75) },
  { id: 'lawOfSea', name: '섬에서 가장 미움받는 함장', lines: lawOfSea },
  { id: 'halfPay', name: '순무밭의 다섯 해', lines: halfPay },
  { id: 'threeRules', name: '소년들에게 준 규칙 셋', lines: threeRules },
  { id: 'melpomene', name: '사르데냐 앞바다의 다섯 척', battle: at(melpomene, 6, 10) },
  { id: 'bastia', name: '바스티아의 언덕 포대', battle: at(bastia, 10, 10) },
  { id: 'calvi', name: '칼비의 모래와 자갈', battle: at(calvi, 12, 10.75) },
  { id: 'ownGazette', name: '나 혼자만의 관보', lines: ownGazette },
  { id: 'caIra', name: '제 키의 곱절인 배, 사이라', battle: at(caIra, 13, 14) },
  { id: 'nlHyeresStory', name:'함미에 세운 사람', lines:[
    say(null,'사이라와 싸운 뒤 아가멤논의 신호수는 뒤를 보는 버릇이 생겼다. 함장이 남보다 먼저 달려가니 신호를 보내는 제독은 늘 뒤에 있었다.',{scene:'victoryQuarter'}),
    say('nelson','앞을 보는 사람은 여기 많다. 자네만은 내 어깨 너머로 제독의 깃발을 보게.'),
    say(null,'7월의 프랑스 남쪽 바다. 적의 마지막 배와 영국의 첫 배가 급격히 가까워졌다.'),
  ] },
  { id: 'nlHyeres', name: hyeres.title, battle: at(hyeres, 14, 15) },
  { id: 'alassio', name: '알라시오만의 보트들', battle: at(alassio, 15, 16.5) },
  { id: 'nlFinaleStory', name:'바다에서 본 산길', lines:[
    say(null,'산을 넘는 수레가 며칠에 걸쳐 옮기는 짐을 돛단배 몇 척이 하룻밤에 날랐다. 알라시오 다음으로 수송선이 몸을 숨긴 곳은 피날레였다.',{scene:'huntForFleet'}),
    say('nelson','짐을 다 부린 배라면 물 위로 더 높이 뜨지. 저 배가 물에 잠긴 깊이를 보게.'),
    say(null,'긴 망원경이 포대에서 선창 아래로 내려갔다.'),
  ] },
  { id: 'nlFinale', name: finale.title, battle: at(finale, 16, 17) },
  { id: 'siegeTrain', name: '만토바로 가던 대포', battle: at(siegeTrain, 18, 18.75) },
  { id: 'nlGenoaStory', name:'귀항하지 않은 보트', lines:[
    say(null,'넬슨이 새로 옮겨 탄 배의 이름은 캡틴이었다. 제노바 앞에서 세 수병이 사라졌다. 수색하러 간 보트 쪽에서 포성이 들렸다.',{scene:'victoryQuarter'}),
    say('nelson','처음 불빛이 보인 자리를 해도에 표시하게. 이 항구에는 서로 다른 깃발이 걸려 있어.'),
    say(null,'연기가 걷히자 포대 아래 보급선이 보였다. 그 뒤는 사람들이 사는 집이었다.'),
  ] },
  { id: 'nlGenoa', name: genoa.title, battle: at(genoa, 19, 21) },
  { id: 'sabina', name: '한밤의 두 프리깃', battle: at(sabina, 20, 25) },
  { id: 'nlTowStory', name:'두 배를 이은 줄', lines:[
    say(null,'막 항복을 받은 사비나로 하디와 수병들이 건너갔다. 두 배의 거리는 밧줄 길이만큼이었다. 뒤쪽 어둠에서 다른 돛이 나타났다.',{scene:'longWatch'}),
    say('nelson','우리가 저 배를 끌고는 돌아설 수 없다. 하디가 보도록 등불을 들어라.'),
    say(null,'팽팽하던 줄 한가운데가 처음으로 물에 닿았다.'),
  ] },
  { id: 'nlTow', name: secondFrigate.title, battle: at(secondFrigate, 22, 24) },
  { id: 'stVincent', name: '세인트빈센트곶, 줄을 벗어난 배', battle: at(stVincent, 24, 25.5) },
  { id: 'patentBridge', name: '산니콜라스를 건너서', battle: at(patentBridge, 26, 25.5) },
  { id: 'swordsToNorwich', name: '겨드랑이에 낀 칼들', lines: swordsToNorwich },
  { id: 'cadizBoats', name: '카디스의 밤, 보트 위의 칼', battle: at(cadizBoats, 29, 31.25) },
  { id: 'tenerife', name: '산타크루스의 방파제', battle: at(tenerife, 32, 28.5, 'bowenR troubridgeT hosteW jeffersonM fremantleT thompsonTB millerR hoodSam') },
  { id: 'rightArm', name: '다리 둘과 팔 하나', lines: rightArm },
  { id: 'uselessAdmiral', name: '왼손잡이 제독', lines: uselessAdmiral },
  { id: 'huntForFleet', name: '사라진 함대를 찾아서', lines: huntForFleet },
  { id: 'nileVan', name: '아부키르만, 해 질 녘의 닻', battle: at(nileVan, 33, 38, 'hoodSam berryE troubridgeT thompsonTB jeffersonM saumarezJ millerR louisT ballA') },
  { id: 'orientFire', name: '불타는 오리앙', battle: at(orientFire, 36, 39) },
  { id: 'boyOnDeck', name: '바다가 멈춘 몇 분', lines: boyOnDeck },
  { id: 'caracciolo', name: '나폴리의 얼룩', lines: caracciolo },
  { id: 'genereux', name: '제네뢰를 뒤쫓아', battle: at(genereux, 39, 43.25, 'berryE parkerET foleyT jeffersonM ballA louisT hallowellB') },
  { id: 'twoHouses', name: '뜯긴 채 돌아온 편지', lines: twoHouses },
  { id: 'nlSoundStory', name:'성벽 반대쪽의 물빛', lines:[
    say(null,'영국은 북유럽의 무장 중립 동맹을 깨려고 함대를 보냈다. 덴마크와 스웨덴 사이에 좁은 해협이 놓여 있었다.',{scene:'huntForFleet'}),
    say('nelson','포를 보겠다고 모두 같은 쪽에 서지 말게. 반대 해안에서도 연기가 나는지 봐야 하네.'),
    say(null,'물길잡이의 손이 스웨덴 쪽 해안을 따라 움직였다.'),
  ] },
  { id: 'nlSound', name: sound.title, battle: at(sound, 40, 44) },
  { id: 'copenhagen', name: '코펜하겐, 왕의 물길', battle: at(copenhagen, 42, 45) },
  { id: 'blindEye', name: '보이지 않는 신호', battle: at(blindEye, 44, 47.5, 'riouE blighW fremantleT stewartCol jeffersonM murrayNav thompsonTB gravesR hardyT') },
  { id: 'waxSeal', name: '밀랍으로 봉한 편지', lines: waxSeal },
  { id: 'boulogneBoats', name: '불로뉴 앞의 떠 있는 포대', battle: at(boulogneBoats, 47, 50.75) },
  { id: 'boulogneNight', name: '쇠사슬에 묶인 배들', lines: boulogneNight },
  { id: 'longWatch', name: '두 해의 기다림', lines: longWatch },
  { id: 'nelsonMeets', name: '대기실의 두 사람', lines: nelsonMeets },
  { id: 'nelsonTouch', name: '넬슨 터치', lines: nelsonTouch },
  { id: 'lastMorning', name: '영국은 기대한다', lines: lastMorning },
  { id: 'trafalgar', name: '트라팔가르, 두 줄의 기둥', battle: at(trafalgar, 48, 49.25, 'harveyE fremantleT pellewI hardyT berryE scottA blackwoodH pascoJ beattyW') },
  { id: 'redoutable', name: '르두타블의 돛대 위', battle: at(redoutable, 52, 56) },
  { id: 'cockpit', name: '닻을 내려, 하디', lines: cockpit },
  { id: 'homeward', name: '찢어 나눈 깃발', lines: homeward },
];
