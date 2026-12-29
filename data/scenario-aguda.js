import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group36-aguda.js';
import { adapted as say, commentary as explain } from './stories/lines.js';
import { at } from './battles/army.js';
import { borrowedArmor, diceBoard, falconRoad, fathersKnee, fiveHundredRiders, headFishFeast, mayNight, stolenKettle, threeCrows, threeYears, wolfDream } from './stories/aguda/tribes.js';
import { auntsCup, cutFace, eightHundred, goldNeverRusts, leaningShoulders, secretRelease, staffOath, threeTaps, whiteHorseFord, willowShooting } from './stories/aguda/rise.js';
import { easternCherish, emptyCity, fiveBirds, ghostOfLiao, lastSummer, unsaddledPardon, untiedStones, warmHouse } from './stories/aguda/empire.js';
import { cliffLeap, liukeNight, redOmen, reedMarsh, shuaiRiver, womuhanWall, xiaohailiFall, zhaosanRefusal } from './battles/aguda/tribes.js';
import { aluRidge, boundaryDitch, chuhedianWind, daluguCity, duckRiver, ningjiangFall, wolunCamp } from './battles/aguda/rise.js';
import { huanglongFall, hubudaRidge, juyongStones, linhuangNoon, reliefRoad } from './battles/aguda/empire.js';

// 완안아골타 편의 순서. 『금사』 태조 본기의 차례를 따랐다. 아골타가 직접 싸우거나 지휘한 싸움만 전투로 담는다.
export const steps = [
  { id: 'fathersKnee', name: '아버지의 무릎', lines: fathersKnee },
  { id: 'threeCrows', name: '까마귀 세 마리', lines: threeCrows },
  { id: 'womuhanWall', name: '투구 없는 스물셋', battle: at(womuhanWall, 1, 3) },
  { id: 'cliffLeap', name: '아버지께는 비밀로', battle: at(cliffLeap, 3, 7.5) },
  { id: 'mayNight', name: '오월 보름 전에', lines: mayNight },
  { id: 'reedMarsh', name: '갈대밭의 마산', battle: at(reedMarsh, 5, 8.5) },
  { id: 'shuaiRiver', name: '솔수의 밤길', battle: at(shuaiRiver, 7, 12.25) },
  { id: 'redOmen', name: '붉은 기운과 큰 눈', battle: at(redOmen, 11, 10.75) },
  { id: 'liukeNight', name: '갑사 서른 명', battle: at(liukeNight, 13, 14) },
  ...mission('agWuta','돌아가는 길의 오탑성','liukeNight','fort','hold','오탑성','오탑성 수비장',[
    explain('금사 태조 본기',null,'류가를 친 뒤 아골타는 오탑성으로 군대를 돌렸다. 올 때 뒤따르던 병사가 솥을 빼앗긴 바로 그 성이다.',{scene:'agKettle'}),
    say('kettleMan','깃발을 보니 돌아오는군요. 저 양반이 속을 끓인 게 정말 이 낡은 솥 때문이겠습니까?'),
    say('aguda','길을 내주겠다는 말만 믿고 뒤에 남은 사람은 또 무슨 일을 겪을지 모른다.')
  ],'네 차례 동안 성 밖에서 길을 지켜라. 먼저 무기를 내려놓는 사람은 들여보낸다.'),
  { id: 'stolenKettle', name: '빼앗긴 솥', lines: stolenKettle },
  { id: 'diceBoard', name: '쌍륙판과 칼집', lines: diceBoard },
  { id: 'borrowedArmor', name: '받지 않은 갑옷', lines: borrowedArmor },
  { id: 'xiaohailiFall', name: '요나라는 물러나시오', battle: at(xiaohailiFall, 17, 18) },
  { id: 'threeYears', name: '비단을 맨 지팡이', lines: threeYears },
  { id: 'falconRoad', name: '해동청의 길', lines: falconRoad },
  { id: 'headFishFeast', name: '춤추지 않은 사람', lines: headFishFeast },
  { id: 'zhaosanRefusal', name: '따르지 않은 두 사람', battle: at(zhaosanRefusal, 18, 21.75) },
  { id: 'fiveHundredRiders', name: '함주의 오백 기', lines: fiveHundredRiders },
  { id: 'wolfDream', name: '이리를 맞힌 꿈', lines: wolfDream },
  { id: 'leaningShoulders', name: '기대앉은 어깨', lines: leaningShoulders },
  { id: 'eightHundred', name: '겨우 팔백 명', lines: eightHundred },
  { id: 'auntsCup', name: '숙모의 술잔', lines: auntsCup },
  { id: 'staffOath', name: '래류수의 맹세', lines: staffOath },
  { id: 'boundaryDitch', name: '경계의 도랑', battle: at(boundaryDitch, 20, 22) },
  ...mission('agRescue','투구를 벗은 구원자','boundaryDitch','plain','beat','요군','포위대장',[
    explain('금사 태조 본기',null,'앞서 나간 사람들을 막으러 달려갔던 알본이 기병 몇 명과 함께 적진에 갇혔다. 아골타가 직접 그쪽으로 말을 몰았다.',{scene:'agShoulder'}),
    say('zonggan','이쪽입니다! 아버님, 이쪽을 보세요!'),
    say('aguda','네 얼굴은 보이는데 내 얼굴이 안 보이느냐. 자, 이제 보이겠지.')
  ],'포위대장을 몰아내고 고립된 사람들에게 돌아올 길을 내라.'),
  { id: 'ningjiangFall', name: '영강주의 동쪽 문', battle: at(ningjiangFall, 22, 25.25) },
  { id: 'secretRelease', name: '풀려난 사람들', lines: secretRelease },
  { id: 'threeTaps', name: '세 번 들린 머리', lines: threeTaps },
  { id: 'duckRiver', name: '깨지는 얼음길', battle: at(duckRiver, 26, 23.75) },
  { id: 'chuhedianWind', name: '출하점의 큰바람', battle: at(chuhedianWind, 27, 27.25) },
  { id: 'wolunCamp', name: '알론락의 모닥불', battle: at(wolunCamp, 29, 33.75) },
  { id: 'goldNeverRusts', name: '변하지 않는 것', lines: goldNeverRusts },
  ...mission('agRight','달로고의 높은 언덕','daluguCity','gorge','beat','요군','좌군 기장',[
    explain('금사 태조 본기',null,'황룡부 쪽에서 방향을 돌린 금군은 달로고성 앞 높은 곳에 진을 잡았다. 모량호가 우익을 맡았다.',{scene:'agGold'}),
    say('zongxiong','제가 이 비탈을 내려가면 조카의 깃발이 보이시겠습니까?'),
    say('aguda','깃발이 숨으면 저쪽에서 어느 깃발이 움직이는지 보겠다.')
  ],'높은 쪽에서 내려가 좌군 기장을 노린다. 좁은 길을 먼저 내주지 마라.'),
  { id: 'daluguCity', name: '달로고성의 관목 숲', battle: at(daluguCity, 32, 30.75) },
  ...mission('agRing','해 질 무렵의 포위','aluRidge','grove','hold','요군','돌파대장',[
    explain('금사 태조 본기',null,'달로고에서 요군을 쫓아 숙영지에 닿았을 때는 해가 지고 있었다. 금군은 그날 저녁 진을 에워쌌다.',{scene:'agScouts'}),
    say('zongxiong','안에서 쇠가 부딪히는데 칼날 소리하고는 다릅니다.'),
    say('aguda','짐을 다시 싣는 모양이다. 가장 먼저 나온 자를 따라가다 자리를 비우지 마라.')
  ],'새벽까지 네 차례 포위를 유지한다.'),
  { id: 'aluRidge', name: '쟁기를 버린 새벽', battle: at(aluRidge, 33, 35.5) },
  { id: 'willowShooting', name: '버들 쏘기', lines: willowShooting },
  { id: 'whiteHorseFord', name: '채찍이 가리키는 데', lines: whiteHorseFord },
  { id: 'huanglongFall', name: '황룡부', battle: at(huanglongFall, 37, 39.25) },
  { id: 'cutFace', name: '얼굴을 그은 칼', lines: cutFace },
  ...mission('agScout','군량을 감독하던 사람','hubudaRidge','plain','beat','요군','수송대 호위장',[
    explain('금사 태조 본기',null,'아골타가 직접 기병을 거느리고 요군의 동정을 살피러 갔다. 맞은편 길에는 식량을 실어 나르는 수레가 늘어섰다.',{scene:'agCutFace'}),
    say('xieye','우리보다 짐이 무거운데 바퀴 자국이 반대쪽으로 나 있습니다.'),
    say('aguda','수레가 어디서 왔는지보다 지금 누구를 따라가는지가 궁금하군.')
  ],'호위장을 제압하라. 군량을 감독하는 사람에게 길을 물어야겠다.'),
  ...mission('agWing','기다리는 왼쪽 깃발','hubudaRidge','gorge','hold','요군','요 우군장',[
    explain('금사 태조 본기',null,'호보답강에서 아골타는 한꺼번에 군대를 벌리지 않았다. 우익이 먼저 나가 맞붙는 동안 다른 쪽은 신호를 기다렸다.',{scene:'agScouts'}),
    say('xieye','그냥 서 있기만 하니 말이 자꾸 옆으로 가려고 합니다.'),
    say('aguda','먼저 나간 쪽에서 몇 번 맞부딪칠 동안 기다려 다오.')
  ],'네 차례 동안 우익을 버티게 하라. 왼쪽 깃발은 내가 움직인다.'),
  { id: 'hubudaRidge', name: '호보답강', battle: at(hubudaRidge, 41, 38.5) },
  { id: 'easternCherish', name: '새 글자와 돌려보낸 책문', lines: easternCherish },
  { id: 'reliefRoad', name: '길 위의 오천 기병', battle: at(reliefRoad, 43, 42.75) },
  { id: 'linhuangNoon', name: '상경의 한나절', battle: at(linhuangNoon, 44, 44) },
  { id: 'fiveBirds', name: '나란히 탄 말', lines: fiveBirds },
  { id: 'warmHouse', name: '집 한 채', lines: warmHouse },
  { id: 'ghostOfLiao', name: '요나라를 깨뜨린 귀신', lines: ghostOfLiao },
  { id: 'juyongStones', name: '저절로 무너진 바위', battle: at(juyongStones, 48, 46.25) },
  { id: 'untiedStones', name: '풀지 않은 줄', lines: untiedStones },
  { id: 'unsaddledPardon', name: '안장 얹은 말', lines: unsaddledPardon },
  { id: 'emptyCity', name: '빈 성', lines: emptyCity },
  { id: 'lastSummer', name: '부도락의 여름', lines: lastSummer },
];
prepareCampaign(steps);
