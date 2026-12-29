import { mission, prepareMissions } from './campaigns/group29-missions.js';
import { adapted, commentary } from './stories/lines.js';
import { at } from './battles/army.js';
import { daebangSea, jongbal, khitan, royalBanner, sillaCity, yeomsu, yeoseong } from './battles/gwanggaeto/far.js';
import { adan, arisu, gwanmi, paesu, seokhyeon, sugok, westSea } from './battles/gwanggaeto/south.js';
import { brokenOath, carriageAtWall, governorRan, governorsTomb, kinOfGoguryeo, lostTwoCastles, princeGeoryeon, secretPlan, silseongGoesHome, tenThousandArmor, threeThousandLi, whiteFootMonk } from './stories/gwanggaeto/great.js';
import { anotherHostage, followers, keepersOfTomb, stoneOfSixMeters, thirtyNine } from './stories/gwanggaeto/stone.js';
import { eggAndTurtles, eighteenKing, foreverServant, frozenArmy, hostageFromSilla, huntHome, huntingKing, nineTemples, princeOfBow } from './stories/gwanggaeto/young.js';

// 광개토대왕 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 영락 기년과 신라본기에 맞춰 즉위 뒤 실성을 만난다. 친정과 파견은 구분한다.
export const steps = [
  { id: 'princeOfBow', name: '활을 든 태자', lines: princeOfBow },
  { id: 'eggAndTurtles', name: '거북이 놓은 다리', lines: eggAndTurtles },
  { id: 'eighteenKing', name: '열여덟의 영락대왕', lines: eighteenKing },
  { id: 'hostageFromSilla', name: '신라에서 온 볼모', lines: hostageFromSilla },
  { id: 'seokhyeon', name: '석현의 열 성', battle: at(seokhyeon, 1, 6.75, 'galno jinjasa goik silseong modulu maenggwang') },
  { id: 'khitan', name: '돌아온 만 명', battle: at(khitan, 4, 3.75, 'yeommo goik jinjasa silseong galno maenggwang') },
  { id: 'gwanmi', name: '일곱 갈래 길', battle: at(gwanmi, 6, 5.75) },
  { id: 'huntingKing', name: '사냥터의 왕', lines: huntingKing },
  { id: 'nineTemples', name: '평양의 아홉 절', lines: nineTemples },
  { id: 'sugok', name: '수곡성 아래의 오천 기', battle: at(sugok, 8, 8) },
  { id: 'yeomsu', name: '소금물 가의 육칠백 영', battle: at(yeomsu, 10, 10, 'galno modulu yeommo goik jinjasa maenggwang silseong') },
  { id: 'huntHome', name: '사냥하며 돌아오는 길', lines: huntHome },
  { id: 'paesu', name: '패수 위의 칠천', battle: at(paesu, 11, 10) },
  { id: 'frozenArmy', name: '청목령의 눈', lines: frozenArmy },
  { id: 'whiteFootMonk', name: '발이 흰 스님', lines: whiteFootMonk },
  { id: 'westSea', name: '바다로 내려간 왕', battle: at(westSea, 13, 11.5, 'maenggwang damsi galno jinjasa silseong modulu yeommo goik') },
  ...mission('ggYeongpal','비문에 먼저 새긴 성','adan','fort','beat','백제군','영팔성 수비대',[
    commentary('광개토왕비 영락 6년',null,'백제 원정에 나선 왕의 군대가 취한 성 가운데 영팔성이 먼저 새겨졌다. 성들을 찾아가는 순서와 개별 전술은 상상으로 이었다.',{scene:'gungnaeThrone'}),
    adapted(null,'말에 오르려던 담덕의 귀에 성 이름을 서툴게 되뇌는 소리가 들렸다. 병사가 손바닥에 글자를 쓰다 지웠다.'),
    adapted('gwanggaeto','오늘 밤은 내가 물을 때 그 이름만 대면 된다. 다음 성은 그때 함께 외우자.'),
  ],'영팔성 수비대를 물리치고 성으로 통하는 길을 여시오.'),
  { id: 'adan', name: '강이 보이는 아단성', battle: at(adan, 14, 14.75) },
  ...mission('ggGucheon','성 이름이 끝나는 곳','adan','fort','pair','백제군','구천성 수비대',[
    commentary('광개토왕비 영락 6년',null,'아단성 다음에도 성들의 이름이 길게 이어진다. 구천성 뒤에는 글자가 닳았고, 조금 건너 백제 도성이 보인다.',{scene:'greatStone'}),
    adapted(null,'영팔성 앞에서 손바닥에 글자를 쓰던 병사의 갑옷 안에 이제 작은 나뭇조각들이 한 움큼이다.'),
    adapted('gwanggaeto','길이 둘이니 하나씩 맡자. 서로 다른 곳으로 간다 해도 만날 곳의 이름은 같구나. 구천성이다.'),
  ],'두 길을 가로막은 구천성 수비대와 선봉대를 꺾으시오.'),
  ...mission('ggSortie','도성에서 나온 군사들','adan','plain','hold','백제군','백제 출격대',[
    commentary('광개토왕비 영락 6년',null,'왕이 이끈 군대가 도성에 다가서자 백제군이 여러 차례 나와 싸웠다. 고구려군 뒤에는 아직 강을 건널 채비를 하는 이들이 있다.',{scene:'eastCastle'}),
    adapted(null,'맨 앞에 선 군사가 활을 들어 보였다. 시위가 다 젖어 있었다. 담덕이 자기 활을 건넸다.'),
    adapted('gwanggaeto','건널 사람들까지 싸움에 끌어들이진 말자. 여기서 저들을 받아 내겠다.'),
  ],'백제군의 출격을 막아 강을 건널 시간을 버시오.'),
  { id: 'arisu', name: '아리수를 건너다', battle: at(arisu, 16, 16.25) },
  { id: 'foreverServant', name: '무릎 꿇은 왕', lines: foreverServant },
  { id: 'brokenOath', name: '어긴 맹세', lines: brokenOath },
  { id: 'secretPlan', name: '비밀 계책', lines: secretPlan },
  { id: 'sillaCity', name: '신라성에 가득한 왜', battle: at(sillaCity, 18, 16.25) },
  { id: 'jongbal', name: '임나가라의 종발성', battle: at(jongbal, 19, 18.25) },
  { id: 'lostTwoCastles', name: '잃어버린 두 성', lines: lostTwoCastles },
  { id: 'silseongGoesHome', name: '열 해 만의 귀향', lines: silseongGoesHome },
  { id: 'governorRan', name: '밥상을 두고 달아난 자사', lines: governorRan },
  { id: 'daebangSea', name: '대방 앞바다의 이은 배', battle: at(daebangSea, 22, 20.5) },
  { id: 'royalBanner', name: '길을 끊은 왕의 깃발', battle: at(royalBanner, 24, 23.75) },
  { id: 'carriageAtWall', name: '수레를 타고 들어가겠다', lines: carriageAtWall },
  { id: 'threeThousandLi', name: '얼어붙은 삼천 리', lines: threeThousandLi },
  { id: 'tenThousandArmor', name: '갑옷 일만 벌', lines: tenThousandArmor },
  { id: 'kinOfGoguryeo', name: '집안사람에게 보낸 편지', lines: kinOfGoguryeo },
  { id: 'governorsTomb', name: '벽화 속의 유주자사', lines: governorsTomb },
  { id: 'princeGeoryeon', name: '태자 거련', lines: princeGeoryeon },
  { id: 'yeoseong', name: '동부여의 여성', battle: at(yeoseong, 29, 25.75, 'galno modulu goik yeommo maenggwang') },
  { id: 'followers', name: '스스로 따라온 사람들', lines: followers },
  { id: 'anotherHostage', name: '또 하나의 볼모', lines: anotherHostage },
  { id: 'keepersOfTomb', name: '무덤을 지킬 사람', lines: keepersOfTomb },
  { id: 'thirtyNine', name: '서른아홉', lines: thirtyNine },
  { id: 'stoneOfSixMeters', name: '들판에 선 돌', lines: stoneOfSixMeters },
];
prepareMissions(steps);
