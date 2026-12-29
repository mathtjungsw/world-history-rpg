import { mission, prepareMissions } from './campaigns/group25-missions.js';
import { adapted as reply, record as reading } from './stories/lines.js';
import { at, built } from './battles/army.js';
import { chaeroneia, haimos, istros, lyginos, maidoi, pelion, thebai } from './battles/alexander/greece.js';
import { granikos, halikarnassos, miletos, sagalassos } from './battles/alexander/ionia.js';
import { antilibanos, gaza, issos, tyros, tyrosSea } from './battles/alexander/levant.js';
import { artakoana, chase, gates, gaugamela, uxioi } from './battles/alexander/persia.js';
import { iaxartes, kyropolis } from './battles/alexander/steppe.js';
import { aornos, aspasioi, hydaspes, kossaioi, malloi, massaga, sangala } from './battles/alexander/india.js';
import { ada, babylon, behind, bronze, cloak, cyprus, eagle, fire, helmet, island, knot, medicine, notSteal, oracle, parmenionsAnswer, secondWay, tentOfDarius, wall, winter } from './stories/alexander/asia.js';
import { blackRobes, boat, farewell, farthest, hyphasis, kinsmen, likeAKing, massagaEve, oxus, patroklos, riverNights, spear, stain, taxiles, wagons, waterPoured, whiteTunic, wings, worldAfter } from './stories/alexander/east.js';
import { crown, decoy, hellespont, horse, longing, regent, rumor, sacredBand, sky, sunlight, teacher, timokleia, wedding } from './stories/alexander/rise.js';

// 기존 출전 순서와 저장은 유지하고 추천만 바꾼다.
const phalanx = at(chaeroneia, 3, -53, 'kleitos perdikkas parmenion eumenes krateros antipatros ptolemaios');
phalanx.muster.suggest = ['kleitos','perdikkas','eumenes','krateros'];

// 알렉산드로스 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = built('classic', [
  { id: 'horse', name: '그림자를 무서워한 말', lines: horse },
  { id: 'teacher', name: '미에자의 숲', lines: teacher },
  { id: 'regent', name: '왕의 인장', lines: regent },
  { id: 'maidoi', name: '마이도이 원정', battle: at(maidoi, 1, -54.75) },
  { id: 'sacred-band', name: '신성대', lines: sacredBand },
  { id: 'chaeroneia', name: '카이로네이아 전투', battle: phalanx },
  { id: 'wedding', name: '의자에서 의자로', lines: wedding },
  { id: 'crown', name: '스무 살의 왕', lines: crown },
  { id: 'haimos', name: '하이모스 고개 전투', battle: at(haimos, 4, -2.5) },
  { id: 'decoy', name: '등 뒤의 적', lines: decoy },
  { id: 'lyginos', name: '리기노스강 전투', battle: at(lyginos, 5, -5.5) },
  { id: 'longing', name: '강 건너의 그리움', lines: longing },
  { id: 'istros', name: '다뉴브강 도하', battle: at(istros, 8, -6.5) },
  { id: 'sky', name: '하늘이 무너질까', lines: sky },
  ...mission("axRing","펠리온의 포위망","pelion","fort","strike","일리리아","클레이토스의 전위",[
    reading("아리아노스 『원정기』 1권 5장",null,"다뉴브에서 남쪽으로 돌아섰다. 클레이토스가 펠리온에 틀어박혔다. 성으로 다가가는 길마다 산 위에서 내려다볼 수 있었다.",{scene:'siege'}),
    reply("langaros","성으로만 가시면 산에 있는 자들이 뒤를 따를 겁니다."),
    reply('alexander',"오늘 밤 저자들이 성 안에서 잘지 산에서 잘지 보자."),
  ],"성 밖의 전위를 밀어내라."),
  ...mission("axFord","펠리온의 좁은 여울","pelion","river","hold","타울란티오이","글라우키아스의 추격대",[
    reading("아리아노스 『원정기』 1권 6장",null,"글라우키아스의 군대까지 합류했다. 왕은 밀집 대형을 이리저리 돌려 길을 내고, 뒤에 처진 군사를 강 건너로 불러들이려 했다.",{scene:'river'}),
    reply("perdikkas","앞줄이 다 건너면 돌아서서 보라고 했습니다."),
    reply('alexander',"뒤에 남은 대열이 어디까지 왔는지 보일 것이다. 강 건너에서 엄호해라."),
  ],"후미가 건너도록 물가를 지켜라."),
  { id: 'pelion', name: '펠리온 야습', battle: at(pelion, 9, -10.25) },
  { id: 'rumor', name: '왕이 죽었다는 소문', lines: rumor },
  { id: 'thebai', name: '테바이 전투', battle: at(thebai, 11, -14.25, 'kleandros eumenes krateros philippos nikanor langaros koinos') },
  { id: 'timokleia', name: '티모클레이아', lines: timokleia },
  { id: 'sunlight', name: '햇빛을 가리지 마시오', lines: sunlight },
  { id: 'hellespont', name: '희망이 남지', lines: hellespont },
  { id: 'granikos', name: '그라니코스강 전투', battle: at(granikos, 13, -15.75) },
  { id: 'bronze', name: '스물다섯 개의 청동상', lines: bronze },
  { id: 'eagle', name: '바닷가의 독수리', lines: eagle },
  ...mission("axPort","밀레토스 육상 공격","granikos","fort","strike","밀레토스 수비군","성의 방어대",[
    reading("아리아노스 『원정기』 1권 19장",null,"성을 향한 공격이 라데섬 함대가 움직일 신호였다. 육지에서 성벽을 허물려는 동안 페르시아 함선들이 바다 쪽에서 기회를 엿봤다.",{scene:'siege'}),
    reply("parmenion","제독에게는 무슨 깃발을 보낼까요?"),
    reply('alexander',"무너지는 성벽을 보게 하시오. 저 섬에서도 보일 겁니다."),
  ],"육지 쪽 성벽의 방어대를 제압하라."),
  { id: 'miletos', name: '밀레토스 앞바다 해전', battle: at(miletos, 14, -17.5) },
  { id: 'ada', name: '어머니 아다', lines: ada },
  ...mission("axMyndus","뮌도스의 밤","halikarnassos","fort","hold","카리아 수비군","해안 수비대",[
    reading("아리아노스 『원정기』 1권 20장",null,"뮌도스에 밤에 들어올 수 있도록 도와주겠다는 약속을 받았다. 왕은 공성 기계를 끌고 가지 않고 밤길을 달렸다.",{scene:'siege'}),
    reply("ptolemaios","횃불이 보일 곳은 저기입니다. 벌써 성 아래인데 불빛 하나 없군요."),
    reply('alexander',"여기서 아침까지 기다리면 뒤에서 다른 횃불을 보게 될 거다."),
  ],"철수할 길을 잃지 않게 후미를 엄호하라."),
  ...mission("axMoat","할리카르나소스의 해자","halikarnassos","fort","hold","페르시아","야간 출격대",[
    reading("아리아노스 『원정기』 1권 21장",null,"성벽 앞의 해자를 메우며 공성 기계를 밀어 넣었다. 밤이 되자 성안에서 불을 든 군사들이 기계를 향해 쏟아져 나왔다.",{scene:'siege'}),
    reply("perdikkas","불씨 하나만 튀어도 며칠을 들인 일이 다 탑니다."),
    reply('alexander',"어둠에 대고 창을 던지지 말게. 불을 들고 오는 쪽을 겨눠라."),
  ],"공성 기계 앞의 작업로를 지켜라."),
  { id: 'halikarnassos', name: '할리카르나소스 공성전', battle: at(halikarnassos, 15, -22) },
  { id: 'winter', name: '겨울의 산', lines: winter },
  ...mission("axPass","테르메소스의 산문","sagalassos","gorge","strike","테르메소스","산길 경비대",[
    reading("아리아노스 『원정기』 1권 27장",null,"길 양쪽으로 산이 치솟았다. 알렉산드로스는 고개 앞에 진을 쳐서 오늘은 더 갈 생각이 없는 것처럼 보였다.",{scene:'camp'}),
    reply("parmenion","저 위에서도 저녁을 지어 먹겠군요."),
    reply('alexander',"집이 이렇게 가까운데 굳이 산에서 먹겠소? 얼마나 남는지 봅시다."),
  ],"고갯길 경비대를 물리쳐라."),
  { id: 'sagalassos', name: '사갈라소스 전투', battle: at(sagalassos, 16, -24.5) },
  { id: 'knot', name: '고르디온의 매듭', lines: knot },
  { id: 'medicine', name: '편지와 약', lines: medicine },
  ...mission("axSoli","솔로이에서 보낸 이레","issos","gorge","pair","킬리키아 산지 세력","산지의 본대",[
    reading("아리아노스 『원정기』 2권 5장",null,"병상에서 일어난 왕이 솔로이에서 산으로 올라갔다. 킬리키아의 산악 지대에는 아직 무기를 거두지 않은 사람들이 있었다.",{scene:'camp'}),
    reply("parmenion","저들 가운데 벌써 말을 보내 온 마을이 있습니다."),
    reply('alexander',"길을 열겠다는 사람이 어느 마을에서 왔는지부터 물으시오."),
  ],"저항하는 본대와 선봉대의 진지를 돌파하라."),
  { id: 'behind', name: '엇갈린 두 군대', lines: behind },
  { id: 'issos', name: '이소스 전투', battle: at(issos, 17, -20, 'philippos ptolemaios koinos philotas perdikkas krateros balakros nikanor') },
  { id: 'tent-of-darius', name: '다리우스의 천막', lines: tentOfDarius },
  { id: 'island', name: '바다 위의 성', lines: island },
  { id: 'antilibanos', name: '안티레바논의 밤', battle: at(antilibanos, 18, -24.5) },
  { id: 'cyprus', name: '돌아온 불빛', lines: cyprus },
  { id: 'tyros-sea', name: '티로스 앞바다 해전', battle: at(tyrosSea, 19, -27.25, 'krateros nikanor koinos balakros perdikkas ptolemaios hephaistion') },
  { id: 'wall', name: '바람 없는 아침', lines: wall },
  { id: 'tyros', name: '티로스 공성전', battle: at(tyros, 20, -29.5) },
  { id: 'parmenions-answer', name: '내가 파르메니온이라면', lines: parmenionsAnswer },
  { id: 'gaza', name: '가자 공성전', battle: at(gaza, 22, -30.75) },
  { id: 'oracle', name: '보릿가루로 그린 도시', lines: oracle },
  { id: 'not-steal', name: '승리를 훔치지 않는다', lines: notSteal },
  { id: 'gaugamela', name: '가우가멜라 전투', battle: at(gaugamela, 24, -30.25) },
  { id: 'babylon', name: '바빌론의 문', lines: babylon },
  { id: 'uxioi', name: '욱시오이의 고개', battle: at(uxioi, 25, -32.25) },
  { id: 'second-way', name: '또 하나의 길', lines: secondWay },
  { id: 'gates', name: '페르시아 관문 전투', battle: at(gates, 27, -38) },
  { id: 'fire', name: '페르세폴리스의 불', lines: fire },
  { id: 'helmet', name: '투구 속의 물', lines: helmet },
  { id: 'chase', name: '다리우스 추격', battle: at(chase, 29, -37.5) },
  { id: 'cloak', name: '왕의 망토', lines: cloak },
  { id: 'white-tunic', name: '흰 옷', lines: whiteTunic },
  ...mission("axMard","숲으로 들어간 마르도이","artakoana","grove","strike","마르도이","숲의 매복대",[
    reading("아리아노스 『원정기』 3권 24장",null,"히르카니아를 지나 산과 숲 사이로 들어갔다. 마르도이 사람들은 큰 군대가 그 험한 곳까지 들어오리라 여기지 않았다.",{scene:'camp'}),
    reply("krateros","길이 이렇게 좁으니 앞의 병사 몇 사람만 싸울 수 있습니다."),
    reply('alexander',"뒤쪽 대열은 길을 하나 더 찾게. 숲에 어두운 쪽은 우리다."),
  ],"숲길의 매복대를 밀어내라."),
  { id: 'artakoana', name: '아르타코아나 급습', battle: at(artakoana, 31, -38.75) },
  { id: 'black-robes', name: '막사 안의 그늘', lines: blackRobes },
  { id: 'oxus', name: '옥수스강을 건너', lines: oxus },
  ...mission("axLeg","마라칸다 너머의 비탈","kyropolis","gorge","strike","소그디아나 산지 세력","비탈 방어대",[
    reading("아리아노스 『원정기』 3권 30장",null,"마라칸다를 지나던 길에 식량을 구하러 간 병사들이 습격을 당했다. 공격한 이들은 가파른 산 위로 올라갔다.",{scene:'camp'}),
    reply("ptolemaios","처음 올라간 자들이 화살을 피하지 못하고 내려옵니다."),
    reply('alexander',"식량을 구하러 보냈을 때 호위를 붙였어야 했어. 이번엔 내가 같이 가지."),
  ],"높은 곳에서 쏘는 방어대를 꺾어라."),
  ...mission("axGaza","소그디아나의 가자","kyropolis","fort","strike","소그디아나 봉기군","흙벽의 수비대",[
    reading("아리아노스 『원정기』 4권 2장",null,"주둔군을 죽이고 봉기한 사람들이 일곱 성에 모였다. 왕은 가장 가까운 가자로 향했다. 지중해 연안에서 싸운 가자와 이름이 같았다.",{scene:'siege'}),
    reply("krateros","공성 기계를 전부 이리로 보내겠습니까?"),
    reply('alexander',"그대는 키로폴리스를 지켜보게. 여기 사람들이 그쪽으로 모여들면 더 어려워진다."),
  ],"흙벽 뒤 수비대를 제압하라."),
  ...mission("axFive","이틀 사이의 다섯 성","kyropolis","fort","pair","소그디아나 봉기군","이웃 성의 수비대",[
    reading("아리아노스 『원정기』 4권 2장",null,"가자를 공격한 날 다시 이웃 성으로 진격했다. 한 성에서 다음 성으로 소식이 전해지기도 전에 군대가 먼저 도착할 기세였다.",{scene:'siege'}),
    reply("ptolemaios","우리가 갈 때마다 사람들이 담을 넘습니다. 짐까지 던져 놓고 갑니다."),
    reply('alexander',"어느 길로 달아나는지 보고하라. 저 길 끝에도 성이 하나 있다."),
  ],"이웃 성의 방어대와 선봉대를 물리쳐라."),
  { id: 'kyropolis', name: '키로폴리스 공성전', battle: at(kyropolis, 33, -38, 'perdikkas philippos eumenes balakros leonnatos ptolemaios koinos') },
  { id: 'farthest', name: '가장 먼 알렉산드리아', lines: farthest },
  { id: 'iaxartes', name: '야크사르테스강 전투', battle: at(iaxartes, 35, -41.25) },
  { id: 'spear', name: '한 자루의 창', lines: spear },
  { id: 'wings', name: '날개 달린 병사', lines: wings },
  { id: 'wagons', name: '불태운 수레', lines: wagons },
  { id: 'aspasioi', name: '아스파시오이 전투', battle: at(aspasioi, 38, -44.75) },
  ...mission("axValley","아리가이온 들판의 세 길","aspasioi","grove","pair","산지 연합군","들판의 본대",[
    reading("아리아노스 『원정기』 4권 25장",null,"불타 버린 아리가이온 근처에서 적의 모닥불을 살폈다. 군대를 셋으로 나눠 한쪽은 높은 곳으로, 왕이 있는 부대는 들판으로 보냈다.",{scene:'camp'}),
    reply("ptolemaios","아래에 남으신 군사가 저쪽에서 다 보일 겁니다."),
    reply('alexander',"우리가 적어 보여야 내려올 것이다. 위에 남은 자들은 그대가 맡게."),
  ],"평지에 나선 본대와 선봉대를 격파하라."),
  { id: 'massaga-eve', name: '흐르는 피', lines: massagaEve },
  { id: 'massaga', name: '마사가 공성전', battle: at(massaga, 39, -47.5) },
  { id: 'stain', name: '얼룩', lines: stain },
  ...mission("axOra","오라로 돌린 행군","massaga","fort","strike","오라 수비군","오라의 방어대",[
    reading("아리아노스 『원정기』 4권 27장",null,"바지라로 가려던 왕에게 이웃 군대가 오라에 몰래 들어가려 한다는 소식이 닿았다. 코이노스의 부대가 남고 왕은 방향을 틀었다.",{scene:'siege'}),
    reply("koinos","여길 비우면 성 안의 사람들이 빠져나올 겁니다."),
    reply('alexander',"그대가 그걸 보게. 나는 저쪽 성으로 들어가는 군사를 상대하겠다."),
  ],"오라의 방어대를 제압하라."),
  { id: 'aornos', name: '아오르노스 바위', battle: at(aornos, 41, -50.5) },
  { id: 'taxiles', name: '친절로 겨루다', lines: taxiles },
  { id: 'river-nights', name: '소란한 밤', lines: riverNights },
  ...mission("axChariots","먼저 온 포로스의 아들","hydaspes","river","strike","포로스의 군대","전차 호위대",[
    reading("아리아노스 『원정기』 5권 14장",null,"어둠 속에서 강을 건넌 부대 앞에 기병과 전차가 나타났다. 포로스의 아들이 언제 도착했는지는 원정에 참가한 사람들의 기록도 엇갈린다.",{scene:'river'}),
    reply("ptolemaios","저 땅은 물을 잔뜩 먹었습니다. 전차 바퀴가 도는 게 보이십니까?"),
    reply('alexander',"말발굽도 빠진다. 굳은 땅이 있는 쪽부터 돌아가게."),
  ],"전차를 따르는 호위대를 돌파하라."),
  { id: 'hydaspes', name: '히다스페스강 전투', battle: at(hydaspes, 43, -50.5, 'seleukos perdikkas philippos tauron krateros lysimachos hephaistion ptolemaios') },
  { id: 'like-a-king', name: '왕답게', lines: likeAKing },
  ...mission("axCarts","상갈라의 수레 세 겹","sangala","plain","pair","카타이오이","수레 진지 중앙",[
    reading("아리아노스 『원정기』 5권 22장",null,"상갈라 성 밖 낮은 언덕에 수레를 세 겹으로 둘러친 진지가 있었다. 말이 넘기 어려운 벽을 바퀴 달린 물건으로 만들었다.",{scene:'camp'}),
    reply("ptolemaios","사람이 한 명씩 비집고 지날 틈은 있습니다."),
    reply('alexander',"그렇다면 나도 걸어서 들어가야겠군. 말을 뒤로 물려라."),
  ],"진지 중앙과 선봉대를 무너뜨려라."),
  { id: 'sangala', name: '상갈라 전투', battle: at(sangala, 44, -52.5) },
  { id: 'hyphasis', name: '돌아서는 강', lines: hyphasis },
  ...mission("axDry","물 없는 길 끝의 성","malloi","fort","strike","말로이","첫 성의 방어대",[
    reading("아리아노스 『원정기』 6권 6장",null,"밤새 물 없는 길을 건넌 원정군이 첫 성 앞에 닿았다. 병사들이 들판의 무방비한 주민들을 공격했다. 살아남은 이들은 성으로 달아났다.",{scene:'siege'}),
    reply("perdikkas","먼지를 보고도 우리 군대가 이 길로 왔다고 믿지 못한 모양입니다."),
    reply('alexander',"들판에 흩어진 병사들을 불러라. 성벽 앞에 모여라."),
  ],"성 안의 방어대를 돌파하라."),
  ...mission("axBrah","브라만의 성채","malloi","fort","pair","말로이 지역 수비군","성채 수비대",[
    reading("아리아노스 『원정기』 6권 7장",null,"히드라오테스강을 따라 추격한 왕은 브라만들의 성으로 향했다. 외벽 안쪽에는 다시 몸을 숨길 높은 곳이 있었다.",{scene:'siege'}),
    reply("peukestas","바깥벽을 넘어가면 안쪽은 보이지 않습니다."),
    reply('alexander',"한 번 들어간 부대가 혼자 싸우지 않게 뒤를 붙여라."),
  ],"외곽 선봉대와 성채 수비대를 상대하라."),
  ...mission("axBank","히드라오테스 맞은편","malloi","river","strike","말로이","건너편의 대열",[
    reading("아리아노스 『원정기』 6권 8장",null,"말로이 군대가 강 건너편에 대형을 갖췄다. 왕은 기병과 함께 먼저 건넜다. 뒤따라오는 보병이 합류하기까지 수가 크게 모자랐다.",{scene:'river'}),
    reply("peukestas","맞은편에서 우리가 몇 명인지 세고 있습니다."),
    reply('alexander',"강 이쪽까지 건너온 수만 헤아린다면 금세 돌아서겠군."),
  ],"건너편의 대열을 돌파하라."),
  { id: 'malloi', name: '말로이의 성', battle: at(malloi, 46, -51.5) },
  { id: 'boat', name: '배 위에서 든 손', lines: boat },
  ...mission("axOxy","옥시카노스의 첫 성","malloi","fort","strike","옥시카노스의 군대","첫 성의 수비대",[
    reading("아리아노스 『원정기』 6권 16장",null,"부상에서 회복한 왕은 배를 타고 인더스강을 내려갔다. 옥시카노스가 사절을 보내지 않자 궁수와 기병을 데리고 그의 땅으로 들어갔다.",{scene:'siege'}),
    reply("peukestas","이번에는 사다리가 몇 개나 되는지 먼저 세어 두었습니다."),
    reply('alexander',"내 방패를 대신 든 사람에게 오늘은 내 순서도 맡겨야겠군."),
  ],"첫 성의 수비대를 제압하라."),
  ...mission("axSecond","옥시카노스의 두 번째 성","malloi","fort","pair","옥시카노스의 군대","두 번째 성의 수비대",[
    reading("아리아노스 『원정기』 6권 16장",null,"첫 성을 얻고 곧장 두 번째 큰 성으로 향했다. 이번에는 이 땅의 통치자가 직접 성 안에 있었다.",{scene:'siege'}),
    reply("peukestas","저 성에는 코끼리가 있습니다. 타고 달아난다면 길을 내주지 않겠습니다."),
    reply('alexander',"성문을 살피게. 그 큰 짐승을 숨겨 나갈 수는 없겠지."),
  ],"지휘대와 선봉대를 격파하라."),
  ...mission("axOre","오레이타이 평원","malloi","plain","strike","오레이타이","평원 저항군",[
    reading("아리아노스 『원정기』 6권 21장",null,"바닷길을 떠나는 함대와 떨어져 사막 가장자리를 따라갔다. 왕은 기병을 작은 무리로 나눠 오레이타이의 들을 넓게 훑었다.",{scene:'camp'}),
    reply("hephaistion","배가 머물 만한 곳도 찾으라고 하셨지요. 저 마을부터 살필까요?"),
    reply('alexander',"사람이 많이 모여 사는 곳이라면 물이 있을 거야. 뒤따라오는 병사들에게 길을 알려 주게."),
  ],"평원에서 저항하는 대열을 돌파하라."),
  { id: 'water-poured', name: '쏟아 버린 물', lines: waterPoured },
  { id: 'kinsmen', name: '나의 친척', lines: kinsmen },
  { id: 'patroklos', name: '파트로클로스', lines: patroklos },
  { id: 'kossaioi', name: '코사이오이 겨울 원정', battle: at(kossaioi, 49, -53.25, 'philippos peukestas seleukos tauron') },
  { id: 'farewell', name: '마지막 인사', lines: farewell },
  { id: 'world-after', name: '그 뒤의 세상', lines: worldAfter },
]);
prepareMissions(steps);
