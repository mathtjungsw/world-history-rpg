import { at } from './battles/army.js';
import { chunarBride, dayAfterPraise, farSeat, milletFist, narrowDoor, sharedPlunder, solidDish, thirteenLakhs, tigerName } from './stories/shershah/village.js';
import { churamanSteps, kalpiNews, lahoreAnswer, palanquins, riverTents, silentSails, spadeEnvoy, twoAnswers, umbrella } from './stories/shershah/crown.js';
import { afternoonPrayer, brokenOath, droppedLetter, handOfMillet, horsemenRound, roadsideBread, sevenMonths, wellsAndTrees } from './stories/shershah/road.js';
import { garhiPass, groveVillage, kutbBengal, rohtasGate, surajgarh } from './battles/shershah/bihar.js';
import { banaras, bilgram, chausa, convoy, jaunpur } from './battles/shershah/ganges.js';
import { gakkhar, kalinjar, raisin, samel } from './battles/shershah/hind.js';

// 셰르 샤 편의 순서. 셰르 샤가 몸소 싸우거나 현장에서 이끈 싸움만 전투로 담고, 아들과 장수들이 대신 나간 싸움과 싸우지 않고 들어간 도시는 이야기로 잇는다.
export const steps = [
  { id: 'farSeat', name: '문가의 자리', lines: farSeat },
  { id: 'milletFist', name: '이장이 편 손', lines: milletFist },
  { id: 'groveVillage', name: '도끼로 여는 길', battle: at(groveVillage, 1, 4) },
  { id: 'dayAfterPraise', name: '칭찬 다음 날', lines: dayAfterPraise },
  { id: 'tigerName', name: '호랑이라는 이름', lines: tigerName },
  { id: 'solidDish', name: '단검으로 먹은 음식', lines: solidDish },
  { id: 'chunarBride', name: '강가의 바위 성', lines: chunarBride },
  { id: 'kutbBengal', name: '등 뒤에도 적이 있다', battle: at(kutbBengal, 3, 7) },
  { id: 'sharedPlunder', name: '다섯 사람 몫', lines: sharedPlunder },
  { id: 'surajgarh', name: '언덕 뒤의 사람들', battle: at(surajgarh, 5, 10) },
  { id: 'narrowDoor', name: '삽부터 받은 병사', lines: narrowDoor },
  { id: 'garhiPass', name: '벵골의 문', battle: at(garhiPass, 7, 10) },
  { id: 'thirteenLakhs', name: '열세 라크', lines: thirteenLakhs },
  { id: 'churamanSteps', name: '산성에서 온 답장', lines: churamanSteps },
  { id: 'rohtasGate', name: '빌린 성', battle: at(rohtasGate, 9, 20) },
  { id: 'palanquins', name: '돌려주지 않은 열쇠', lines: palanquins },
  { id: 'banaras', name: '황제의 등 뒤', battle: at(banaras, 11, 22) },
  { id: 'silentSails', name: '강가 계단', lines: silentSails },
  { id: 'jaunpur', name: '공부하던 도시', battle: at(jaunpur, 13, 22) },
  { id: 'spadeEnvoy', name: '삽을 든 장군', lines: spadeEnvoy },
  { id: 'twoAnswers', name: '두 번 곤란한 질문', lines: twoAnswers },
  { id: 'chausa', name: '사흘째 새벽', battle: at(chausa, 15, 25) },
  { id: 'riverTents', name: '황후의 천막', lines: riverTents },
  { id: 'umbrella', name: '문가가 보이는 자리', lines: umbrella },
  { id: 'kalpiNews', name: '비어 있는 다음 줄', lines: kalpiNews },
  { id: 'convoy', name: '낙타 삼백 마리', battle: at(convoy, 17, 30) },
  { id: 'bilgram', name: '카나우지의 진흙', battle: at(bilgram, 19, 28) },
  { id: 'lahoreAnswer', name: '짧은 답장', lines: lahoreAnswer },
  { id: 'gakkhar', name: '호랑이를 보낸 산', battle: at(gakkhar, 21, 28) },
  { id: 'wellsAndTrees', name: '두 코스마다 우물', lines: wellsAndTrees },
  { id: 'horsemenRound', name: '밭을 두른 기병', lines: horsemenRound },
  { id: 'raisin', name: '솥을 녹여라', battle: at(raisin, 23, 33) },
  { id: 'brokenOath', name: '깨진 맹세', lines: brokenOath },
  { id: 'droppedLetter', name: '비단 주머니', lines: droppedLetter },
  { id: 'samel', name: '모래로 쌓은 벽', battle: at(samel, 25, 34) },
  { id: 'handOfMillet', name: '기장 한 줌', lines: handOfMillet },
  { id: 'sevenMonths', name: '흙산 위의 저녁', lines: sevenMonths },
  { id: 'kalinjar', name: '바위산의 칼린자르', battle: at(kalinjar, 27, 36) },
  { id: 'afternoonPrayer', name: '오후 기도 때', lines: afternoonPrayer },
  { id: 'roadsideBread', name: '길가의 빵', lines: roadsideBread },
];
