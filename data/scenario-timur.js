import { mission } from './campaigns/group24-missions.js';
import { prepareTimur } from './campaigns/group31-timur.js';
import { adapted as A, commentary as C } from './stories/lines.js';
import { at } from './battles/army.js';
import { astarabadNight, balkhFall, heratGates, qamarAmbush, tiflisWinter, urganchSiege, zaranjTrap } from './battles/timur/crown.js';
import { bhatnirWalls, delhiElephants, gangesDay, katorSnow } from './battles/timur/india.js';
import { kunduzcha, shahMansurCharge, terekRiver, tikritRock, whiteCastle } from './battles/timur/north.js';
import { aleppoField, ankaraField, baghdadHeat, damascusRear, kurtinRock, sivasTowers, smyrnaCastle, thunderHill } from './battles/timur/west.js';
import { karshiNight, mireBattle, sistanArrow, sixtyRiders, stoneBridge } from './battles/timur/youth.js';
import { blackClothes, branches, brokenOath, chains, climber, drumAndBanner, fleas, hafiz, ironGates, isfahan, keshBoy, lameLeg, longNorth, melon, nails, orphanPrince, pearls, ringHunt, sonsArrow, twoBooks, volgaFeast, wineOfShiraz } from './stories/timur/dawn.js';
import { afterwards, blueDomes, burning, clavijo, grandson, hundredThousand, ibnKhaldun, kingAndKing, mosque, ninetyThousand, otrar, ropes, scholars, threeDays, twoLetters, weddings, wells } from './stories/timur/dusk.js';


const khwarazm='유네스코, 티무르 시대의 중앙아시아';
const fort='아나톨리아의 티무르 공성전 연구';
const india='야즈디, 승리의 책 · 인도 원정';
const geo='조지아 백과사전 · 티무르';

// 티무르 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 티무르가 몸소 싸우거나 지휘한 싸움만 담는다.
// 이스파한과 델리의 포로처럼 싸움이 아니라 사람을 죽인 일은 전투로 만들지 않고 이야기로 전한다.
export const steps = [
  { id: 'twoBooks', name: '두 권의 책', lines: twoBooks },
  { id: 'keshBoy', name: '케시의 아이', lines: keshBoy },
  { id: 'sixtyRiders', name: '사막의 예순 명', battle: at(sixtyRiders, 1, 2, 'tollun ilchiB akbughaT jakuB aljaiT') },
  { id: 'fleas', name: '벼룩 들끓는 외양간', lines: fleas },
  { id: 'sistanArrow', name: '시스탄의 화살', battle: at(sistanArrow, 2, 3.25) },
  { id: 'lameLeg', name: '절름발이라는 이름', lines: lameLeg },
  { id: 'stoneBridge', name: '돌다리의 불빛', battle: at(stoneBridge, 4, 4.5) },
  { id: 'branches', name: '나뭇가지와 먼지', lines: branches },
  { id: 'mireBattle', name: '진창 싸움', battle: at(mireBattle, 5, 7.25, 'tollun ilchiB akbughaT muayyadA aljaiT sayfuddinT') },
  { id: 'chains', name: '골목에 친 사슬', lines: chains },
  { id: 'brokenOath', name: '아내의 귀걸이', lines: brokenOath },
  { id: 'karshiNight', name: '카르시의 밤', battle: at(karshiNight, 7, 8.25) },
  { id: 'drumAndBanner', name: '북과 깃발', lines: drumAndBanner },
  { id: 'balkhFall', name: '발흐, 벗의 성', battle: at(balkhFall, 10, 12.25, 'tollun barakaS sayfuddinT mubashirB sarayMulk muayyadA umarShaykhT aqtimurB akbughaT shaykhAliB') },
  { id: 'pearls', name: '진주 한 줌', lines: pearls },
  ...mission('tmKath','카트, 두 주인의 땅','balkhFall','fort','pair','호라즘 수비군','카트 수비대',[
    C(khwarazm,null,'1372년. 티무르는 옛 차가타이 울루스에 속했던 두 도시를 돌려달라고 했다. 호라즘을 다스리던 후사인 수피는 이를 거절했다.',{scene:'drumAndBanner'}),
    A('tollun','발흐에서 그 이름을 마지막으로 듣는 줄 알았습니다. 이번에도 후사인입니까?'),
    A('timur','이번에는 내 처남이 아니다. 저 사람은 내게 빌린 게 없다고 하더구나.')
  ],'성문 앞에 나오는 선봉대를 꺾고 카트 수비대를 물려라.'),
  { id: 'qamarAmbush', name: '이백 명만 남은 날', battle: at(qamarAmbush, 12, 14.5) },
  { id: 'blackClothes', name: '검푸른 옷', lines: blackClothes },
  { id: 'orphanPrince', name: '갈대밭의 왕자', lines: orphanPrince },
  { id: 'melon', name: '금쟁반의 참외', lines: melon },
  { id: 'urganchSiege', name: '우르겐치, 석 달 열엿새', battle: at(urganchSiege, 15, 16.5) },
  { id: 'heratGates', name: '헤라트의 정원 담장', battle: at(heratGates, 18, 18.5, 'barakaS mubashirB khitayB sayfuddinT tollun umarShaykhT miranshahT aqtimurB sarayMulk jakuB') },
  { id: 'ironGates', name: '뜯겨 간 철문', lines: ironGates },
  { id: 'zaranjTrap', name: '자란지, 달아나는 척', battle: at(zaranjTrap, 20, 21.25) },
  { id: 'nails', name: '문에 박힌 못까지', lines: nails },
  { id: 'astarabadNight', name: '아스타라바드, 숲의 밤', battle: at(astarabadNight, 23, 24.75, 'mubashirB shaykhAliB barakaS khitayB sayfuddinT sarayMulk aqtimurB umarShaykhT tollun') },
  { id: 'tiflisWinter', name: '트빌리시의 겨울', battle: at(tiflisWinter, 24, 27, 'umarShaykhT miranshahT aqtimurB mubashirB khitayB tollun barakaS shaykhAliB sarayMulk osmanAbbas') },
  { id: 'ringHunt', name: '사냥의 고리', lines: ringHunt },
  ...mission('tmVan','반, 성주가 떠난 뒤','tiflisWinter','fort','beat','반성 수비군','성벽 엄호대',[
    C(fort,null,'1387년. 동부 아나톨리아로 진군한 티무르의 군영에 반성의 지배자가 찾아왔다. 그가 항복하고도 절벽 위에서는 화살이 날아왔다.',{scene:'ringHunt'}),
    A('tollun','항복을 받았다고 사다리를 다 풀어 버렸는데요. 성안 사람들이 소식을 못 들었을까요?'),
    A('timur','들었겠지. 그 사람의 말 한마디에 제 목숨을 맡기지 않을 뿐이다.')
  ],'두 문에 병력을 나누어 성벽 엄호대를 몰아내라.'),
  { id: 'isfahan', name: '이스파한의 북소리', lines: isfahan },
  { id: 'hafiz', name: '점 하나의 값', lines: hafiz },
  { id: 'longNorth', name: '북쪽 끝의 돌', lines: longNorth },
  { id: 'kunduzcha', name: '쿤두즈차, 일곱 부대', battle: at(kunduzcha, 25, 24.5, 'sayfuddinT muhammadSultanT miranshahT osmanAbbas shaykhAliB sulaymanShahT shahMalikT sarayMulk tollun') },
  { id: 'volgaFeast', name: '볼가의 잔치', lines: volgaFeast },
  { id: 'whiteCastle', name: '하얀 성', battle: at(whiteCastle, 26, 31, 'muhammadSultanT pirMuhammadJ shahrukhT barakaS mubashirB tollun osmanAbbas sulaymanShahT sarayMulk shahMalikT') },
  { id: 'climber', name: '말 한 필의 사나이', lines: climber },
  { id: 'shahMansurCharge', name: '시라즈, 투구를 친 칼', battle: at(shahMansurCharge, 29, 31) },
  { id: 'wineOfShiraz', name: '시라즈의 붉은 술', lines: wineOfShiraz },
  { id: 'tikritRock', name: '티크리트, 붉은 줄', battle: at(tikritRock, 30, 31.5) },
  { id: 'sonsArrow', name: '언덕의 화살 한 대', lines: sonsArrow },
  ...mission('tmMardin','마르딘, 비운 시장','tikritRock','fort','hold','마르딘 수비군','외성 수비대',[
    C(fort,null,'1394년 3월. 지난겨울 시장에 들어간 군사들이 살해된 뒤 티무르는 마르딘의 지배자 이사를 붙잡았다. 날이 풀리자 다시 성을 에워쌌다.',{scene:'sonsArrow'}),
    A('tollun','빈 상점마다 덧문이 반쯤 열려 있었습니다. 오늘은 말을 시장에 매지 마십시오.'),
    A('timur','먼저 사다리를 나르는 사람에게 큰 방패를 붙여라. 저 문틈을 보아야 한다.')
  ],'성 밖에서 네 턴 동안 버텨 사다리를 옮길 시간을 벌어라.'),
  ...mission('tmAmid','아미드의 검은 돌','tikritRock','fort','pair','아미드 수비군','성문 수비대',[
    C(fort,null,'1394년 4월. 지금의 디야르바크르인 아미드에 군대가 닿았다. 돌과 화살이 쏟아지는 가운데 땅을 팔 병사들이 성벽을 향했다.',{scene:'ironGates'}),
    A('tollun','벽 아래서 돌이 울립니다. 파는 이와 그 소리를 듣는 이, 어느 쪽 손이 먼저 멎을까요?'),
    A('timur','방패를 앞세워라. 귀를 땅에 붙일 틈을 주지 않겠다.')
  ],'선봉대와 성문 수비대를 꺾어 굴 파는 병사를 엄호하라.'),
  ...mission('tmAvnik','아브니크, 일곱 해 만에','tikritRock','fort','beat','카라코윤루','아브니크 성채대',[
    C(fort,null,'1387년에는 험준해서 지나친 아브니크였다. 1394년, 티무르의 군대가 이번에는 투석기까지 끌고 돌아왔다.',{scene:'climber'}),
    A('tollun','저 바위에는 풀 한 포기 안 났군요. 일곱 해 전 돌려세운 말들은 벌써 늙었는데.'),
    A('timur','수레를 쉬게 해라. 오늘부터 돌이 저 돌을 친다.')
  ],'투석기가 성벽을 두드리는 동안 아브니크 성채대를 몰아내라.'),
  { id: 'terekRiver', name: '테레크강, 부러진 창', battle: at(terekRiver, 34, 32.75, 'osmanAbbas sayfuddinT muhammadSultanT jahanshahB rustamT barakaS shahMalikT allahdadT sulaymanShahT sarayMulk fazlullahT tollun') },
  { id: 'blueDomes', name: '푸른 돔의 도시', lines: blueDomes },
  { id: 'ropes', name: '다섯 번 내린 밧줄', lines: ropes },
  { id: 'katorSnow', name: '카토르의 눈 산', battle: at(katorSnow, 35, 37.75, 'mubashirB allahdadT aqbughaC barakaS tollun fazlullahT nuruddinT sulaymanShahT jahanshahB') },
  ...mission('tmNusrat','호숫가의 방진','bhatnirWalls','river','pair','누스라트 휘하 군대','누스라트의 본대',[
    C(india,null,'1398년 가을. 인더스를 건너 툴람바를 떠난 티무르에게 누스라트가 물가에 진을 쳤다는 보고가 왔다. 티무르는 기병을 양 날개에, 호라산 보병을 가운데에 두었다.',{scene:'ropes'}),
    A('tollun','오늘은 말 탄 이들이 걷는 사람들 걸음에 맞춰야겠군요.'),
    A('timur','먼저 나가서 물에 등을 보이지 마라. 가운데에서 길을 낼 때까지 기다려라.')
  ],'선봉대와 누스라트의 본대를 꺾어 물가를 확보하라.'),
  { id: 'bhatnirWalls', name: '바트니르, 사막의 성', battle: at(bhatnirWalls, 37, 38.5) },
  ...mission('tmLoni','로니, 문밖의 노인','bhatnirWalls','fort','beat','델리 술탄국','로니의 성문대',[
    C(india,null,'바트니르를 지나 야무나강을 건넜다. 델리 맞은편 로니에서 한 노인이 성을 나와 항복을 청했다. 수비군은 성문을 굳게 닫았다.',{scene:'ironGates'}),
    A('tollun','반성에서도 이랬습니다. 한 사람이 나와도 문은 닫혀 있었지요.'),
    A('timur','그렇다면 저 노인이 성안의 모든 입을 대신할 수는 없겠군.')
  ],'방어선의 빈 곳을 찾아 로니의 성문대를 꺾어라.'),
  ...mission('tmRiver','자한누마, 강 건너의 선봉','bhatnirWalls','river','hold','델리 술탄국','델리 기병대',[
    C(india,null,'티무르는 델리를 살피러 자한누마로 나갔다. 말루 칸이 코끼리와 기병을 이끌고 나타났을 때 선봉은 아직 물 건너에 있었다.',{scene:'ropes'}),
    A('tollun','저 소리는 수레바퀴가 아닙니다. 물을 건너서도 발 구르는 소리가 들립니다.'),
    A('timur','여울을 비우고 활을 든 사람을 보내라. 저편에 남은 자들이 빠져나올 때까지다.')
  ],'지원 부대를 보내는 동안 강가에서 네 턴을 지켜라.'),
  { id: 'hundredThousand', name: '델리 앞의 포로들', lines: hundredThousand },
  { id: 'delhiElephants', name: '델리의 코끼리', battle: at(delhiElephants, 39, 37, 'khalilSultanT allahdadT sulaymanShahT husaynG mubashirB fazlullahT tollun nuruddinT shahMalikT barakaS jahanshahB') },
  { id: 'threeDays', name: '델리의 사흘', lines: threeDays },
  ...mission('tmMirat','메루트, 돌 밑의 흙','gangesDay','fort','pair','메루트 수비군','메루트 성벽대',[
    C(india,null,'1399년 초. 델리를 떠나자 메루트 요새에서 항복을 거절했다는 전갈이 왔다. 티무르가 말을 달려 도착한 날, 부대마다 벽 아래를 팔 곳을 배정했다.',{scene:'nails'}),
    A('tollun','티크리트에서는 붉은 끈으로 자리를 나눴지요. 이번에는 벽이 휘어서 끈이 모자랍니다.'),
    A('timur','끈이 닿지 않는 곳에는 등을 세워라. 해가 져도 파야 한다.')
  ],'성문 사이로 들어가 선봉대와 메루트 성벽대를 물려라.'),
  { id: 'gangesDay', name: '갠지스, 하루 세 번', battle: at(gangesDay, 40, 36.5, 'nuruddinT shahMalikT sulaymanShahT barakaS fazlullahT mubashirB pirMuhammadJ khalilSultanT jahanshahB tollun') },
  ...mission('tmBahruz','시왈릭, 골짜기 입구','gangesDay','gorge','beat','바흐루즈 휘하 군대','산길 방어대',[
    C(india,null,'1399년 초. 갠지스 일대를 떠난 군대는 시왈릭 구릉으로 향했다. 바흐루즈의 군사가 높은 곳을 지키고 있었다. 티무르는 골짜기 어귀에서 부대를 나눴다.',{scene:'ropes'}),
    A('tollun','이 좁은 길로는 양 떼도 한 번에 못 지나갑니다.'),
    A('timur','입구에서 양쪽으로 갈라져 올라가라. 전령은 여기서 나를 찾으면 된다.')
  ],'양쪽의 높은 길로 나가 산길 방어대를 제압하라.'),
  { id: 'mosque', name: '돌을 끄는 코끼리', lines: mosque },
  ...mission('tmSagimi','사기미강의 저항','sivasTowers','river','pair','조지아 왕국','기오르기 왕의 본대',[
    C(geo,null,'1400년 봄. 티무르는 다시 조지아로 들어갔다. 옛 적 바그라트의 아들 기오르기 7세가 카르틀리의 강가를 막아섰다.',{scene:'ringHunt'}),
    A('tollun','그때 손을 묶인 임금 곁에는 저 아들이 없었습니다. 오늘은 아들이 우리 앞에 있군요.'),
    A('timur','여울 건너를 보라. 저들도 우리가 오는 길을 벌써 여러 번 보았다.')
  ],'물길을 막는 선봉대와 기오르기 왕의 본대를 격파하라.'),
  ...mission('tmGori','고리, 산길의 틈','sivasTowers','fort','hold','조지아 왕국','고리의 기동대',[
    C(geo,null,'추격군이 고리성을 에워쌌다. 기오르기의 군대에게는 서쪽 산성들로 통하는 길이 남아 있었다.',{scene:'climber'}),
    A('tollun','포위한 깃발이 나무 하나를 사이에 두고 보이지 않습니다. 저쪽은 산을 아는 사람들이고요.'),
    A('timur','깃발을 못 보면 고삐를 쥔 손으로 옆 사람을 붙잡아라.')
  ],'고리성 바깥에서 포위 대열을 네 턴 동안 유지하라.'),
  { id: 'twoLetters', name: '두 임금의 편지', lines: twoLetters },
  { id: 'sivasTowers', name: '시바스, 불타는 버팀목', battle: at(sivasTowers, 40, 44.75, 'shahMalikT allahdadT barakaS rustamT fazlullahT tollun abuBakrT nuruddinT sulaymanShahT jahanshahB') },
  { id: 'wells', name: '지켜진 말, 어긴 약속', lines: wells },
  { id: 'aleppoField', name: '알레포, 성 밖으로 나온 군대', battle: at(aleppoField, 42, 42.25, 'miranshahT shahMalikT jahanshahB allahdadT sulaymanShahT fazlullahT tollun shahrukhT husaynG nuruddinT rustamT barakaS karaOsman') },
  { id: 'scholars', name: '누가 순교자인가', lines: scholars },
  { id: 'damascusRear', name: '다마스쿠스, 뒤를 친 군대', battle: at(damascusRear, 43, 42.5, 'miranshahT shahMalikT allahdadT barakaS rustamT fazlullahT tollun abuBakrT nuruddinT jahanshahB sulaymanShahT karaOsman') },
  { id: 'ibnKhaldun', name: '역사가의 식사', lines: ibnKhaldun },
  { id: 'burning', name: '붉은 하늘', lines: burning },
  { id: 'baghdadHeat', name: '바그다드, 막대 위의 투구', battle: at(baghdadHeat, 45, 49.25, 'shahrukhT abuBakrT sulaymanShahT allahdadT fazlullahT karaOsman tollun shahMalikT miranshahT rustamT jahanshahB barakaS') },
  { id: 'ninetyThousand', name: '백스무 개의 탑', lines: ninetyThousand },
  ...mission('tmTortum','토르툼, 조약 뒤의 성','baghdadHeat','fort','beat','조지아 수비군','토르툼 수비대',[
    C(geo,null,'1401년, 조지아와 맺은 샴코리 조약에는 길을 지키겠다는 약속이 들어 있었다. 그런데 토르툼성 앞에서는 다시 군대가 마주쳤다.',{scene:'twoLetters'}),
    A('tollun','길이 열렸다고 들었습니다. 저 성 사람들도 같은 말을 들었을까요?'),
    A('timur','사신은 떠났다. 오늘 저 문에서 우리를 맞는 것은 사신이 아니다.')
  ],'성문 앞을 장악하고 토르툼 수비대를 꺾어라.'),
  { id: 'ankaraField', name: '앙카라, 목마른 군대', battle: at(ankaraField, 47, 47, 'abuBakrT nuruddinT jahanshahB barakaS fazlullahT tollun allahdadT rustamT husaynG shahrukhT miranshahT karaOsman shahMalikT sulaymanShahT') },
  { id: 'thunderHill', name: '바예지트의 언덕', battle: at(thunderHill, 49, 52, 'shahMalikT allahdadT rustamT fazlullahT tollun nuruddinT abuBakrT miranshahT karaOsman muhammadSultanT husaynG sulaymanShahT jahanshahB barakaS') },
  { id: 'kingAndKing', name: '두 임금', lines: kingAndKing },
  { id: 'smyrnaCastle', name: '스미르나, 바다를 막은 발판', battle: at(smyrnaCastle, 51, 56, 'abuBakrT allahdadT fazlullahT tollun rustamT pirMuhammadJ barakaS nuruddinT sulaymanShahT muhammadSultanT miranshahT jahanshahB karaOsman') },
  { id: 'grandson', name: '깨뜨린 북', lines: grandson },
  { id: 'kurtinRock', name: '쿠르틴, 바위 위의 염소', battle: at(kurtinRock, 54, 56.75, 'shahMalikT allahdadT barakaS fazlullahT rustamT nuruddinT miranshahT shahrukhT tollun sulaymanShahT jahanshahB abuBakrT karaOsman') },
  { id: 'clavijo', name: '카스티야에서 온 사신', lines: clavijo },
  { id: 'weddings', name: '카니길의 혼례', lines: weddings },
  { id: 'otrar', name: '얼어붙은 강', lines: otrar },
  { id: 'afterwards', name: '푸른 돔 아래', lines: afterwards },
];

prepareTimur(steps);
