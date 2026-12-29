import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group35-huoqubing.js';
import { adapted as say, commentary as explain } from './stories/lines.js';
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
  ...mission('hqRanks','돌아갈 말 한 필','eightHundred','plain','pair','흉노','당호 휘하 대장',[
    explain('사기 위장군표기열전',null,'위청이 정양에서 다시 나갈 무렵 곽거병은 팔백 기와 본대를 멀리 벗어났다. 상국과 당호를 잡은 전과를 이 기습의 한 장면으로 그린다.',{scene:'hqArchery'}),
    say('desertGuide','길을 표시할 사람도 남기지 않습니까? 돌아가는 길에 이 들판은 다 똑같아 보일 텐데요.'),
    say('huoqubing','사람은 다 데려간다. 뒤돌아보는 말이 어디로 귀를 세우는지만 봐 둬라.')
  ],'저기 두 무리 사이로 들어간다. 선봉대와 당호 휘하 대장을 노려라.'),
  { id: 'eightHundred', name: '팔백 기병', battle: at(eightHundred, 2, 2.75) },
  { id: 'tentCouncil', name: '두 장군이 없는 군막', lines: tentCouncil },
  { id: 'sunAndWu', name: '모래가 없는 병법', lines: sunAndWu },
  { id: 'wuliPass', name: '오려산을 넘어', battle: at(wuliPass, 4, 7.75) },
  { id: 'fiveRealms', name: '호노수의 다섯 왕국', battle: at(fiveRealms, 7, 10.75) },
  ...mission('hqSon','놓친 말고삐','fiveRealms','river','beat','흉노','후위 기병장',[
    explain('사기 권111 · 한서 권55',null,'단우의 아들을 잡기 바랐다는 글과 거의 잡을 뻔했다는 글이 전한다. 엿새간의 전투 중 추격을 한 장면으로 그린다.',{scene:'hqIdol'}),
    say('desertGuide','저 앞 흰 말이 왕자의 것이라는데, 맨몸으로 달려갑니다. 고삐가 물에 끌려요.'),
    say('huoqubing','말이 누구 것이든 사람은 안 보이는군. 강을 따라간다.')
  ],'먼저 저들의 후위를 돌파하자. 주인 없는 말을 쫓아 대열을 흩뜨리지 마라.'),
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
  ...mission('hqLeft','말머리를 돌려','bijuqiFight','plain','pair','흉노 좌익','좌대장 휘하 부장',[
    explain('사기 위장군표기열전',null,'비거기를 친 뒤 곽거병은 방향을 바꾸어 좌대장의 군대를 공격했다. 깃발이 보이는 곳까지 길을 연 싸움과 깃발을 빼앗은 싸움을 이어 본다.',{scene:'hqHorses'}),
    say('ligan','저쪽에서 북이 울립니다. 말들도 듣고 걸음을 바꿉니다.'),
    say('huoqubing','소리만 좇지 마라. 우리보다 먼저 거기로 가고 있는 자들이 있다.')
  ],'좌대장의 진으로 들어가는 선봉대와 부장을 쳐라. 북은 그다음이다.'),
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
prepareCampaign(steps);
