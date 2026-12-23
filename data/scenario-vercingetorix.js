import { at, built } from './battles/army.js';
import { lastDay, midnightHorn, plainRiders, reliefArrives, roadToAlesia, steepWall, threeColumns, wallBuilders } from './battles/vercingetorix/alesia.js';
import { dailyRiders, fabiusCamp, gergoviaWall, tenthLegion, whiteHill } from './battles/vercingetorix/gergovia.js';
import { cavalryAhead, eightHundred, gorgobina, hungryLegions, retakeGergovia } from './battles/vercingetorix/spring.js';
import { bibracteVote, emptyHilltop, litaviccusLie, northCamp, offerMe, reliefHill, seatedCaesar, secondWatch, sixYears, thirtyDays, whyNotDown } from './stories/vercingetorix/falling.js';
import { avaricumNight, brokenBridges, calledKing, calledTraitor, celtillusSon, nameThatGrew, shoutRelay, sixFeetOfSnow, twentyTowns } from './stories/vercingetorix/rising.js';

// 베르킨게토릭스 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 그가 직접 싸우거나 지휘한 전투만 넣은 짧은 열전이다.
export const steps = built('classic', [
  { id: 'celtillusSon', name: '켈틸루스의 아들', lines: celtillusSon },
  { id: 'shoutRelay', name: '들에서 들로 외친 소식', lines: shoutRelay },
  { id: 'retakeGergovia', name: '게르고비아로 돌아온 청년', battle: at(retakeGergovia, 1, 3.25) },
  { id: 'calledKing', name: '왕이라 불린 사람', lines: calledKing },
  { id: 'sixFeetOfSnow', name: '여섯 자의 눈', lines: sixFeetOfSnow },
  { id: 'gorgobina', name: '보이족의 성을 에워싸다', battle: at(gorgobina, 4, 5) },
  { id: 'cavalryAhead', name: '앞서간 기병', battle: at(cavalryAhead, 9, 10.75) },
  { id: 'twentyTowns', name: '하루에 태운 스무 곳', lines: twentyTowns },
  { id: 'hungryLegions', name: '흩어진 로마 식량대', battle: at(hungryLegions, 13, 17, 'arvernianDruid vercassivellaunus critognatus lucterius gaulArcher cotuatus') },
  { id: 'calledTraitor', name: '배신자라는 말', lines: calledTraitor },
  { id: 'avaricumNight', name: '문을 막은 여인들', lines: avaricumNight },
  { id: 'eightHundred', name: '팔백 명의 밤길', battle: at(eightHundred, 17, 19.5) },
  { id: 'nameThatGrew', name: '지고도 높아진 이름', lines: nameThatGrew },
  { id: 'brokenBridges', name: '끊어 놓은 다리', lines: brokenBridges },
  { id: 'dailyRiders', name: '날마다 내려가는 기병', battle: at(dailyRiders, 23, 26.5) },
  { id: 'whiteHill', name: '한밤에 빼앗긴 언덕', battle: at(whiteHill, 27, 27.5, 'arvernianDruid vercassivellaunus avaricumSurvivor cotuatus critognatus teutomatus lucterius') },
  { id: 'litaviccusLie', name: '리타비쿠스의 눈물', lines: litaviccusLie },
  { id: 'fabiusCamp', name: '두 군단만 남은 진영', battle: at(fabiusCamp, 31, 33) },
  { id: 'emptyHilltop', name: '투구를 쓴 짐꾼들', lines: emptyHilltop },
  { id: 'gergoviaWall', name: '게르고비아의 성벽', battle: at(gergoviaWall, 35, 36.25) },
  { id: 'tenthLegion', name: '언덕 아래의 제10군단', battle: at(tenthLegion, 39, 39.5, 'arvernianDruid gaulArcher critognatus lucterius cotuatus vercassivellaunus teutomatus avaricumSurvivor') },
  { id: 'whyNotDown', name: '내려가지 않은 까닭', lines: whyNotDown },
  { id: 'bibracteVote', name: '비브락테의 한목소리', lines: bibracteVote },
  { id: 'threeColumns', name: '두 번 뚫겠다는 맹세', battle: at(threeColumns, 42, 44.25, 'arvernianDruid critognatus eporedorix avaricumSurvivor gaulArcher vercassivellaunus teutomatus lucterius litaviccus viridomarus') },
  { id: 'roadToAlesia', name: '알레시아로 가는 길', battle: at(roadToAlesia, 46, 48.75, 'arvernianDruid gaulArcher vercassivellaunus eporedorix avaricumSurvivor teutomatus lucterius litaviccus viridomarus') },
  { id: 'plainRiders', name: '성문을 닫아라', battle: at(plainRiders, 50, 51.75, 'arvernianDruid vercassivellaunus critognatus teutomatus avaricumSurvivor gaulArcher litaviccus viridomarus eporedorix') },
  { id: 'secondWatch', name: '말없이 떠난 기병', lines: secondWatch },
  { id: 'wallBuilders', name: '벽을 쌓는 사람들', battle: at(wallBuilders, 52, 53) },
  { id: 'thirtyDays', name: '서른 날이 지난 뒤', lines: thirtyDays },
  { id: 'reliefHill', name: '움직이는 언덕', lines: reliefHill },
  { id: 'reliefArrives', name: '들판을 메운 기병', battle: at(reliefArrives, 57, 60.75, 'viridomarus eporedorixYoung lucterius arvernianDruid mandubianChief vercassivellaunus sedulius gaulArcher critognatus avaricumSurvivor teutomatus') },
  { id: 'midnightHorn', name: '한밤의 나팔', battle: at(midnightHorn, 61, 63, 'viridomarus vercassivellaunus arvernianDruid avaricumSurvivor mandubianChief sedulius eporedorixYoung lucterius gaulArcher critognatus teutomatus') },
  { id: 'northCamp', name: '산 뒤에 숨은 육만', lines: northCamp },
  { id: 'steepWall', name: '갈고리로 뜯어낸 벽', battle: at(steepWall, 65, 65.25) },
  { id: 'lastDay', name: '붉은 망토가 보일 때까지', battle: at(lastDay, 68, 68.25, 'arvernianDruid critognatus avaricumSurvivor mandubianChief teutomatus commius viridomarus eporedorixYoung lucterius gaulArcher') },
  { id: 'offerMe', name: '나를 내놓겠다', lines: offerMe },
  { id: 'seatedCaesar', name: '앉아 있는 카이사르', lines: seatedCaesar },
  { id: 'sixYears', name: '여섯 해', lines: sixYears },
]);
