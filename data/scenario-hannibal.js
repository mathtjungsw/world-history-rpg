import { mission, prepareMissions } from './campaigns/group24-missions.js';
import { adapted, record } from './stories/lines.js';
import { at, built } from './battles/army.js';
import { alps } from './battles/hannibal/alps.js';
import { cannae } from './battles/hannibal/cannae.js';
import { falernus } from './battles/hannibal/falernus.js';
import { serpents, side } from './battles/hannibal/exile.js';
import {
  canusium, capua, capuaLines, casilinum, croton, geronium, grumentum, herdonea, herdoneaAgain, locri, nola, numistro, petelia, silarus, tarentum,
} from './battles/hannibal/italy.js';
import { rhone } from './battles/hannibal/rhone.js';
import { tagus } from './battles/hannibal/tagus.js';
import { trasimene } from './battles/hannibal/trasimene.js';
import { trebia } from './battles/hannibal/trebia.js';
import {
  althia, emporium, placentia, saguntumSiege, salmantica, ticinusRiver, victumulae, whiteRock,
} from './battles/hannibal/young.js';
import { zama } from './battles/hannibal/zama.js';
import { alpsAfter, alpsBefore, marsh, summit, ticinus, ticinusAfter, winter } from './stories/hannibal/alps.js';
import { bithynia, epilogue, exile, peace, recall } from './stories/hannibal/fall.js';
import { allies, cannaeAfter, cannaeBefore, dictator, metaurus, romeWalls } from './stories/hannibal/italy.js';
import { commander, march, oath, rhoneAfter, saguntum, saguntumAfter, tagusBefore } from './stories/hannibal/rise.js';

// 한니발 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = built('classic', [
  { id: 'oath', name: '아홉 살의 맹세', lines: oath },
  { id: 'commander', name: '젊은 총사령관', lines: commander },
  { id: 'althia', name: '알탈리아 공성전', battle: at(althia, 1, 0.25) },
  { id: 'salmantica', name: '살만티카 전투', battle: at(salmantica, 2, 2.25) },
  ...mission('hbArbocala','아르부칼라의 긴 포위','salmantica','fort','strike','바카이이족','아르부칼라 수비대',[
    record('폴리비오스 『역사』 3권',null,'살만티카를 친 한니발은 같은 바카이이족의 도시 아르부칼라로 향했다. 이곳은 넓고 성을 지킬 사람도 많았다. 앞선 공성전과 같은 속도로 길을 재기 어려웠다.',{scene:'punicSiege'}),
    adapted(null,'군량을 세는 병사가 살만티카에서 으레 하던 대로 자루를 두 더미로 갈라 놓았다. “갈 때 먹을 것, 올 때 먹을 것입니다.”'),
    adapted('hannibal','가운데 한 더미가 빠졌구나. 이 성 아래서 먹을 몫이다.'),
  ],'수비대가 보루를 비우지 않는다. 아르부칼라 수비대를 꺾어 길을 내라.'),
  { id: 'tagus-before', name: '강을 등지고', lines: tagusBefore },
  { id: 'tagus', name: '타구스강 전투', battle: at(tagus, 5, 1) },
  { id: 'saguntum', name: '로마의 벗 사군툼', lines: saguntum },
  { id: 'saguntum-siege', name: '사군툼 공성전', battle: at(saguntumSiege, 6, 6.5) },
  { id: 'saguntum-after', name: '전쟁과 평화', lines: saguntumAfter },
  { id: 'march', name: '이탈리아로 가는 길', lines: march },
  { id: 'rhone', name: '론강 도하', battle: at(rhone, 8, -1) },
  { id: 'rhone-after', name: '뗏목을 탄 코끼리', lines: rhoneAfter },
  { id: 'alps-before', name: '하늘에 닿은 산', lines: alpsBefore },
  { id: 'alps', name: '알프스의 좁은 길', battle: at(alps, 10, -0.25, 'surus hasdrubal himilco mago maharbal hanno synhalus') },
  { id: 'alps-after', name: '꽃을 든 사람들', lines: alpsAfter },
  { id: 'white-rock', name: '흰 바위의 밤', battle: at(whiteRock, 11, 11.25) },
  { id: 'summit', name: '이탈리아가 보이는 고개', lines: summit },
  ...mission('hbTaurini','타우리니의 거절','white-rock','fort','strike','타우리니족','타우리니 수비대',[
    record('폴리비오스 『역사』 3권',null,'알프스를 내려온 한니발은 군대를 쉬게 한 뒤 인수브레스족과 싸우던 타우리니족에게 접근했다. 화친을 얻으려 했으나 거절당했다. 이탈리아에서 만난 첫 이웃은 적이 되었다.',{scene:'punicSiege'}),
    adapted(null,'한 병사가 길잡이를 향해 손을 폈다. “산만 넘으면 우리 편이 기다린다고 하지 않았소?”'),
    adapted('hannibal','그대도 봤지. 들판에 마을이 몇 개였더냐. 모두 같은 편일 수 있겠느냐.'),
  ],'성이 길목을 내려다본다. 타우리니 수비대가 버티는 곳에 힘을 모아라.'),
  { id: 'ticinus', name: '산을 넘어온 소식', lines: ticinus },
  { id: 'ticinus-river', name: '티키누스강 전투', battle: at(ticinusRiver, 13, 12.5, 'hanno mago synhalus magilus himilco hasdrubal') },
  { id: 'ticinus-after', name: '티키누스강의 소년', lines: ticinusAfter },
  { id: 'trebia', name: '트레비아 전투', battle: at(trebia, 14, -4.75) },
  { id: 'winter', name: '폭풍 탓', lines: winter },
  { id: 'emporium', name: '엠포리움의 새벽', battle: at(emporium, 16, 14.5) },
  { id: 'victumulae', name: '빅투물라이 전투', battle: at(victumulae, 18, 19.25, 'hanno hasdrubal synhalus maharbal magilus himilco') },
  { id: 'placentia', name: '플라켄티아 전투', battle: at(placentia, 21, 21.75) },
  { id: 'marsh', name: '늪과 한쪽 눈', lines: marsh },
  { id: 'trasimene', name: '트라시메노호 전투', battle: at(trasimene, 22, 1.5) },
  { id: 'dictator', name: '굼뜬 독재관', lines: dictator },
  { id: 'falernus', name: '불붙은 소 떼', battle: at(falernus, 26, -3) },
  { id: 'geronium', name: '게루니움의 언덕', battle: at(geronium, 28, 30.25) },
  { id: 'cannae-before', name: '기스코라는 이름', lines: cannaeBefore },
  { id: 'cannae', name: '칸나이 전투', battle: at(cannae, 30, -2.25) },
  { id: 'cannae-after', name: '이기는 법과 쓰는 법', lines: cannaeAfter },
  { id: 'allies', name: '카푸아의 선택', lines: allies },
  ...mission('hbNuceria','누케리아의 한 벌','nola','fort','hold','누케리아 수비군','누케리아 방어대',[
    record('리비우스 『로마사』 23권',null,'한니발은 놀라와 네아폴리스에서 발길을 돌려 누케리아를 포위했다. 성을 치면서 안쪽의 유력자에게는 여러 차례 조건을 전했다. 쉽게 답이 오지 않았다.',{scene:'punicSiege'}),
    adapted(null,'성문 너머에서 똑같은 질문이 돌아왔다. “문을 열면 무엇을 들고 나갈 수 있소?”'),
    adapted('hannibal','저 사람은 안에 있던 것을 얼마나 가져갈지 묻는데, 나는 남아서 싸울 사람이 얼마나 될지만 셌구나.'),
  ],'교섭이 이어질 때까지 포위망을 지켜라. 네 턴을 버틴다.'),
  { id: 'nola', name: '놀라의 세 성문', battle: at(nola, 32, 33, 'maharbal magilus hasdrubal synhalus carthalo himilco ducarius') },
  { id: 'casilinum', name: '카실리눔 공성전', battle: at(casilinum, 35, 38, 'hanno himilco synhalus magilus carthalo maharbal') },
  ...mission('hbCumae','쿠마이의 두 탑','nola','fort','strike','로마군','성문 앞 경비대',[
    record('리비우스 『로마사』 23권',null,'카푸아의 동맹군을 구하러 급히 달려간 한니발은 이미 끝난 싸움터를 보았다. 해안의 쿠마이를 노리려면 공성 장비부터 가져와야 했다. 성안에서는 그라쿠스가 성벽 위에 탑을 세웠다.',{scene:'punicSiege'}),
    adapted(null,'바퀴 달린 탑이 나아갈 때마다 꼭대기의 병사가 손으로 높이를 재고는 고개를 저었다. “아직도 저쪽이 높습니다.”'),
    adapted('hannibal','성벽 위에 다시 탑을 얹을 줄이야. 저기서 이 아래로 무엇을 던질 수 있을지부터 따져 보자.'),
  ],'탑 곁의 군사들을 모아라. 성문 앞 경비대를 쳐서 접근로를 열어라.'),
  ...mission('hbNolaTwo','두 번째 놀라의 들판','nola','plain','hold','로마군과 놀라군','마르켈루스의 본대',[
    record('리비우스 『로마사』 23권',null,'쿠마이에서 물러난 한니발은 놀라 쪽으로 돌아왔다. 주변에서 물자를 약탈하느라 군사들은 멀리 흩어졌다. 가까이서 싸움 소리가 나자 일부가 진영으로 돌아서기 시작했다.',{scene:'punicCamp'}),
    adapted(null,'“뿔피리를 한 번 더 불까요?” 나팔수가 들판 끝을 내다봤다.'),
    adapted('hannibal','곡식을 빼앗긴 사람들 귀에도 들릴 것이다. 저 성 밖에 서 있는 이들이 누구 쪽에 설 것 같으냐.'),
  ],'흩어진 군사가 돌아올 길을 남겨라. 네 턴 동안 이 들판에서 버틴다.'),
  ...mission('hbNolaThree','셋째 여름의 말발굽','nola','plain','strike','로마군','놀라 앞 지휘대',[
    record('리비우스 『로마사』 24권',null,'기원전 214년. 이번에도 놀라 안의 일부가 문을 열어 주겠다고 했다. 마르켈루스는 먼저 병력을 들였다. 한밤중 진영 저편으로 기병을 내보낸 뒤 보병을 정렬시켰다.',{scene:'punicCamp'}),
    adapted(null,'말을 돌려 온 파수병이 낮은 소리로 보고했다. “건너편의 말 울음이 아까보다 적습니다.”'),
    adapted('hannibal','기병을 아끼는 것일까. 벌써 어디로 보내고 없는 것일까. 뒤에 선 군사에게도 눈을 뜨고 있으라 해라.'),
  ],'뒤를 비우지 말고 보병이 서 있는 들판의 지휘대를 꺾어라.'),
  { id: 'tarentum', name: '타렌툼의 밤', battle: at(tarentum, 37, 37.5, 'himilco hasdrubal synhalus magilus hanno maharbal') },
  { id: 'capua', name: '카푸아 앞 전투', battle: at(capua, 41, 42, 'hanno magilus himilco hasdrubal carthalo synhalus') },
  { id: 'silarus', name: '켄테니우스의 장담', battle: at(silarus, 43, 44.75, 'himilco synhalus hasdrubal hanno maharbal magilus') },
  { id: 'herdonea', name: '헤르도니아 전투', battle: at(herdonea, 46, 47.5, 'hanno himilco hasdrubal synhalus carthalo magilus') },
  { id: 'capua-lines', name: '카푸아의 포위선', battle: at(capuaLines, 50, 50.5, 'magilus maharbal himilco hasdrubal synhalus carthalo') },
  ...mission('hbCollina','콜리나 문 앞의 기병','capua-lines','plain','hold','로마군','플라쿠스의 기병대',[
    record('리비우스 『로마사』 26권',null,'카푸아의 포위선을 뚫지 못한 한니발은 로마를 위협해 포위군을 끌어내려 했다. 기병 이천을 직접 이끌고 콜리나 문 근처까지 다가가자 플라쿠스가 기병을 내보냈다.',{scene:'punicSiege'}),
    adapted(null,'기병 하나가 말고삐를 팽팽하게 당겼다. “이토록 가까이서 보니 문짝에 박힌 못까지 세겠습니다.”'),
    adapted('hannibal','문짝에 박힌 못보다 저 문으로 나오는 말이 몇 필인지 세어라. 카푸아의 포위망에 빈자리가 생겼는지 알아야 한다.'),
  ],'성문 앞에서 네 턴 동안 정찰대를 지켜라. 성을 점령하는 일이 아니다.'),
  { id: 'gates', name: '로마의 성문 앞', lines: romeWalls },
  { id: 'herdonea-again', name: '다시 헤르도니아', battle: at(herdoneaAgain, 52, 53.75, 'maharbal magilus hasdrubal synhalus hanno himilco') },
  { id: 'numistro', name: '누미스트로 전투', battle: at(numistro, 55, 55.5, 'magilus carthalo himilco hasdrubal synhalus maharbal') },
  { id: 'canusium', name: '카누시움의 사흘', battle: at(canusium, 58, 57.75) },
  { id: 'petelia', name: '두 집정관의 정찰', battle: at(petelia, 60, 57.25) },
  ...mission('hbSalapia','살라피아의 인장','locri','fort','hold','살라피아 수비군','성문 수비대',[
    record('리비우스 『로마사』 27권',null,'마르켈루스의 죽음 뒤 한니발은 그의 인장을 손에 넣었다. 살라피아에 집정관이 오겠다는 글을 보내고, 로마군에서 이탈한 자들을 앞세워 성문으로 다가갔다.',{scene:'night'}),
    adapted(null,'맨 앞의 병사가 방패를 고쳐 쥐었다. “어제까지 함께 보초를 서던 놈이 저를 알아보면 어쩝니까?”'),
    adapted('hannibal','어제까지 그대가 누구와 함께 서 있었기에 오늘 그 자리에 세웠겠느냐.'),
  ],'문을 통과한 병사들과 떨어지지 마라. 네 턴을 견뎌 뒤에 선 병사들이 빠질 틈을 만든다.'),
  { id: 'locri', name: '로크리 구원', battle: at(locri, 61, 58.5, 'hanno himilco synhalus carthalo magilus') },
  { id: 'grumentum', name: '그루멘툼 전투', battle: at(grumentum, 62, 62.75) },
  ...mission('hbVenusia','베누시아의 발자국','croton','gorge','hold','로마군','네로의 추격대',[
    record('리비우스 『로마사』 27권',null,'그루멘툼을 떠날 때 한니발은 말을 탄 병사들을 남겨 진영에 아직 사람이 있는 것처럼 보이게 했다. 네로가 빈 군영을 확인하고 발자국을 쫓아 베누시아 근처까지 따라붙었다.',{scene:'night'}),
    adapted(null,'대열 뒤에서 달려온 기병이 말에서 미끄러져 내렸다. “진영은 속였습니다. 길에 남은 흔적마저 지울 수는 없었습니다.”'),
    adapted('hannibal','저쪽도 이만큼 달려왔으니 숨 돌릴 때가 있을 것이다. 날이 저물면 산으로 들어간다.'),
  ],'추격대가 대열을 가르지 못하게 하라. 네 턴을 버텨 산길로 물러설 시간을 벌어라.'),
  { id: 'metaurus', name: '동생의 머리', lines: metaurus },
  ...mission('hbLocriAgain','다시 로크리의 성벽으로','croton','fort','hold','로마군과 로크리군','스키피오의 출격대',[
    record('리비우스 『로마사』 29권',null,'기원전 205년. 로크리에서 카르타고군이 성채에 갇혔다. 한니발은 직접 성벽 아래를 돌다 곁에 선 이가 쇠뇌에 맞는 것을 보았다. 사다리를 준비하는 동안 바다 쪽에서 배가 들어왔다.',{scene:'punicSiege'}),
    adapted(null,'“지난번엔 저기서 우리가 오기를 기다리던 사람들이 깃발을 흔들었지요.” 병사가 망루를 가리켰다.'),
    adapted('hannibal','저번에도 저 망루에 사람이 한 명만 서 있지는 않았다. 지금 누구에게 신호를 보내는지 살펴라.'),
  ],'성문 앞으로 나온 적을 막아라. 우리 병력이 성채에서 빠질 수 있게 네 턴을 버틴다.'),
  { id: 'croton', name: '크로톤 전투', battle: at(croton, 64, 64) },
  { id: 'recall', name: '다시 아프리카로', lines: recall },
  { id: 'zama', name: '자마 전투', battle: at(zama, 66, 29.5) },
  { id: 'peace', name: '웃는 한니발', lines: peace },
  { id: 'exile', name: '돛을 빌린 밤', lines: exile },
  { id: 'side', name: '시데 앞바다 해전', battle: at(side, 67, 70.75) },
  { id: 'bithynia', name: '납을 채운 항아리', lines: bithynia },
  { id: 'serpents', name: '뱀 항아리 해전', battle: at(serpents, 69, 70) },
  { id: 'epilogue', name: '맹세의 끝', lines: epilogue },
]);

prepareMissions(steps);
