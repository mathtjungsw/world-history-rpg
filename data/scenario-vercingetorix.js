import { mission, prepareMissions } from './campaigns/group28-missions.js';
import { adapted } from './stories/lines.js';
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
  { id: 'retakeGergovia', name: '게르고비아로 돌아온 청년', battle: at(retakeGergovia, 1, 0.5) },
  { id: 'calledKing', name: '왕이라 불린 사람', lines: calledKing },
  { id: 'sixFeetOfSnow', name: '여섯 자의 눈', lines: sixFeetOfSnow },
  { id: 'gorgobina', name: '보이족의 성을 에워싸다', battle: at(gorgobina, 2, 2.5) },
  { id: 'cavalryAhead', name: '앞서간 기병', battle: at(cavalryAhead, 5, 5.25) },
  { id: 'twentyTowns', name: '하루에 태운 스무 곳', lines: twentyTowns },
  { id: 'hungryLegions', name: '흩어진 로마 식량대', battle: at(hungryLegions, 7, 8.25, 'arvernianDruid vercassivellaunus critognatus lucterius gaulArcher cotuatus') },
  { id: 'calledTraitor', name: '배신자라는 말', lines: calledTraitor },
  { id: 'avaricumNight', name: '문을 막은 여인들', lines: avaricumNight },
  { id: 'eightHundred', name: '팔백 명의 밤길', battle: at(eightHundred, 9, 9.25) },
  { id: 'nameThatGrew', name: '지고도 높아진 이름', lines: nameThatGrew },
  { id: 'brokenBridges', name: '끊어 놓은 다리', lines: brokenBridges },
  { id: 'dailyRiders', name: '날마다 내려가는 기병', battle: at(dailyRiders, 12, 11.75) },
  { id: 'whiteHill', name: '한밤에 빼앗긴 언덕', battle: at(whiteHill, 13, 11, 'arvernianDruid vercassivellaunus avaricumSurvivor cotuatus critognatus teutomatus lucterius') },
  { id: 'litaviccusLie', name: '리타비쿠스의 눈물', lines: litaviccusLie },
  { id: 'fabiusCamp', name: '두 군단만 남은 진영', battle: at(fabiusCamp, 15, 15) },
  { id: 'emptyHilltop', name: '투구를 쓴 짐꾼들', lines: emptyHilltop },
  { id: 'gergoviaWall', name: '게르고비아의 성벽', battle: at(gergoviaWall, 17, 17.25) },
  { id: 'tenthLegion', name: '언덕 아래의 제10군단', battle: at(tenthLegion, 19, 15.75, 'arvernianDruid gaulArcher critognatus lucterius cotuatus vercassivellaunus teutomatus avaricumSurvivor') },
  ...mission('vgRefusal','다시 펼쳐진 전열','tenthLegion','plain','hold','로마군','로마 정찰대',[
    adapted(null,'카이사르가 이튿날 다시 군단을 늘어세웠다. 성 아래의 기병들 사이로 흙먼지가 한 줄 일었다.',{scene:'mountainPass'}),
    adapted('gaulArcher','저들이 언덕을 오르던 날에는 한발 늦을까 뛰어 내려왔습니다. 오늘은 왜 기다립니까?'),
    adapted('vercingetorix','발밑을 보게. 어제 저들이 그토록 힘들게 올라온 길을 우리가 왜 내려가야 하나?'),
  ],'들판에 나온 기병을 견제하고 언덕을 지켜라.'),
  { id: 'whyNotDown', name: '내려가지 않은 까닭', lines: whyNotDown },
  { id: 'bibracteVote', name: '비브락테의 한목소리', lines: bibracteVote },
  { id: 'threeColumns', name: '두 번 뚫겠다는 맹세', battle: at(threeColumns, 20, 19.75, 'arvernianDruid critognatus eporedorix avaricumSurvivor gaulArcher vercassivellaunus teutomatus lucterius litaviccus viridomarus') },
  ...mission('vgBank','강가에 남은 보병','threeColumns','river','hold','로마군','게르만 기병대',[
    adapted(null,'기병들이 앞뒤로 로마군을 에워쌌다. 강가의 보병들 눈에는 언덕 위의 말들이 한 줌 검은 점으로 보였다.',{scene:'brokenBridge'}),
    adapted('gaulArcher','언덕을 내려오는 말들이 보입니다. 우리 기병이 아닙니다!'),
    adapted('vercingetorix','그 뒤에 우리 사람들이 쫓겨 오고 있다. 물을 등진 채 길을 열어 줘라.'),
  ],'흩어지는 기병을 받아 내며 강변을 지켜라.'),
  { id: 'roadToAlesia', name: '알레시아로 가는 길', battle: at(roadToAlesia, 22, 24, 'arvernianDruid gaulArcher vercassivellaunus eporedorix avaricumSurvivor teutomatus lucterius litaviccus viridomarus') },
  { id: 'plainRiders', name: '성문을 닫아라', battle: at(plainRiders, 24, 23.75, 'arvernianDruid vercassivellaunus critognatus teutomatus avaricumSurvivor gaulArcher litaviccus viridomarus eporedorix') },
  { id: 'secondWatch', name: '말없이 떠난 기병', lines: secondWatch },
  { id: 'wallBuilders', name: '벽을 쌓는 사람들', battle: at(wallBuilders, 26, 25.5) },
  { id: 'thirtyDays', name: '서른 날이 지난 뒤', lines: thirtyDays },
  { id: 'reliefHill', name: '움직이는 언덕', lines: reliefHill },
  { id: 'reliefArrives', name: '들판을 메운 기병', battle: at(reliefArrives, 29, 28.25, 'viridomarus eporedorixYoung lucterius arvernianDruid mandubianChief vercassivellaunus sedulius gaulArcher critognatus avaricumSurvivor teutomatus') },
  { id: 'midnightHorn', name: '한밤의 나팔', battle: at(midnightHorn, 31, 31, 'viridomarus vercassivellaunus arvernianDruid avaricumSurvivor mandubianChief sedulius eporedorixYoung lucterius gaulArcher critognatus teutomatus') },
  { id: 'northCamp', name: '산 뒤에 숨은 육만', lines: northCamp },
  ...mission('vgFlat','들판 쪽의 깊은 도랑','steepWall','plain','pair','로마군','참호 수비대',[
    adapted(null,'성에서 내려온 사람들이 땅에 길게 뻗은 그림자를 따라갔다. 한낮에도 바닥이 보이지 않는 도랑 앞에 발걸음이 멎었다.',{scene:'alesia'}),
    adapted('gaulArcher','흙을 가져다 부어도 맞은편 말뚝 끝밖에 안 보입니다.'),
    adapted('vercingetorix','앞사람을 밀지 마라. 도랑 앞에서 몸을 돌릴 자리부터 만들어라.'),
  ],'참호 앞의 저지선을 밀어내고 비탈로 길을 내라.'),
  { id: 'steepWall', name: '갈고리로 뜯어낸 벽', battle: at(steepWall, 34, 33.25) },
  { id: 'lastDay', name: '붉은 망토가 보일 때까지', battle: at(lastDay, 36, 34, 'arvernianDruid critognatus avaricumSurvivor mandubianChief teutomatus commius viridomarus eporedorixYoung lucterius gaulArcher') },
  ...mission('vgBack','성으로 되돌아가는 길','lastDay','gorge','hold','로마군','포위군',[
    adapted(null,'산 너머 올랐던 먼지가 가라앉았다. 성 안에서 나온 사람들에게 돌아가라는 소리가 넘어왔다. 돌아갈 곳이 남은 사람은 이쪽뿐이었다.',{scene:'alesia'}),
    adapted('gaulArcher','방금까지 저기서 우리 이름을 부르고 있었는데요.'),
    adapted('vercingetorix','나도 들었다. 이 길로 올라갈 사람의 이름을 하나라도 더 불러라.'),
  ],'성으로 물러나는 대열의 뒤를 지켜라.'),
  { id: 'offerMe', name: '나를 내놓겠다', lines: offerMe },
  { id: 'seatedCaesar', name: '앉아 있는 카이사르', lines: seatedCaesar },
  { id: 'sixYears', name: '여섯 해', lines: sixYears },
]);
prepareMissions(steps);
