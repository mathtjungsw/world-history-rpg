import { mission } from './campaigns/group24-missions.js';
import { prepareFrontier } from './campaigns/group34-shapur.js';
import { adapted as say, commentary, disputed } from './stories/lines.js';
import { at } from './battles/army.js';
import { appointedDay, fireTower, firstYear, hiddenSon, kingOfKings, nadiraPigeon, twoCrowns } from './stories/shapur/young.js';
import { armenianCrown, betterAntioch, boyEmperor, buriedStreet, camelsRiver, fatherInLaw, halfMillion, mareadesGuide, paintedProphet } from './stories/shapur/rome.js';
import { bishapurFloor, caesarsDam, capturedEmperor, cliffKing, emptyTents, lastName, letterDried, macrianusReply, plagueCamp, riderThrough, severedHand } from './stories/shapur/emperor.js';
import { gilanMountains, hatraWalls, hormozdgan, khwarazmPlain } from './battles/shapur/prince.js';
import { misicheField, nisibisWall, resainaRetreat } from './battles/shapur/gordian.js';
import { antiochStreets, barbalissos, duraMines, emesaSlingers } from './battles/shapur/syria.js';
import { caesareaGate, ciliciaShore, edessaSiege, valerianField } from './battles/shapur/valerian.js';
import { ctesiphonWalls, euphratesFord } from './battles/shapur/palmyra.js';

// 샤푸르 1세 편의 순서. 비문의 세 번의 로마 전쟁을 뼈대로 하고, 비문이 적지 않은 패배는 로마와 비잔티움의 기록에서 가져왔다.
export const steps = [
  { id: 'fireTower', name: '탑에 새기는 글', lines: fireTower },
  { id: 'hiddenSon', name: '숨긴 아들', lines: hiddenSon },
  { id: 'appointedDay', name: '싸울 날을 정하다', lines: appointedDay },
  { id: 'hormozdgan', name: '호르미즈다간 들판', battle: at(hormozdgan, 1, 0.75) },
  { id: 'kingOfKings', name: '왕 중의 왕', lines: kingOfKings },
  { id: 'hatraWalls', name: '사막의 둥근 성벽', battle: at(hatraWalls, 2, 2.25) },
  { id: 'nadiraPigeon', name: '나디라의 비둘기', lines: nadiraPigeon },
  { id: 'twoCrowns', name: '두 개의 관', lines: twoCrowns },
  { id: 'firstYear', name: '왕의 첫해', lines: firstYear },
  { id: 'gilanMountains', name: '안개 낀 길란의 산', battle: at(gilanMountains, 5, 3.75) },
  { id: 'khwarazmPlain', name: '화라즘의 바람', battle: at(khwarazmPlain, 7, 6.5) },
  { id: 'nisibisWall', name: '니시비스의 첫 포위', battle: at(nisibisWall, 9, 9.25) },
  ...mission('shHarran','카르하이의 두 길','nisibisWall','fort','pair','로마','카르하이 성문장',[
    disputed('카르하이와 니시비스의 연대',null,'하란은 로마 사람들이 카르하이라고 부른 도시다. 두 도시를 샤푸르가 공략했다는 해석을 따라 하트라 전후의 일로 그린다.',{scene:'ssLetter'}),
    say('shapur','북쪽에서 오는 사람은 하란을 묻고 저쪽 사내는 카르하이를 찾는군. 안내꾼이 두 사람을 한길로 보냈다.'),
    say('hormizdScribe','보고서도 두 장입니다. 한 성을 두 번 세면 안 되겠지요.'),
    say('shapur','성은 하나지만 지킬 길은 둘이다. 앞의 부대를 밀고 문 안의 대장을 찾아라.')
  ],'선봉대가 문 밖으로 나왔다. 먼저 저들을 치고 남쪽 문으로 들어가 성문장을 꺾어라.'),
  { id: 'paintedProphet', name: '그림을 그리는 예언자', lines: paintedProphet },
  { id: 'boyEmperor', name: '소년 황제', lines: boyEmperor },
  { id: 'resainaRetreat', name: '레사이나의 다리목', battle: at(resainaRetreat, 13, 10) },
  { id: 'fatherInLaw', name: '멈추라고 말하던 사람', lines: fatherInLaw },
  { id: 'misicheField', name: '미시케의 큰 싸움', battle: at(misicheField, 14, 10.5) },
  { id: 'halfMillion', name: '왕이 새긴 오십만', lines: halfMillion },
  { id: 'armenianCrown', name: '아르메니아의 왕관', lines: armenianCrown },
  { id: 'barbalissos', name: '바르발리소스의 육만 명', battle: at(barbalissos, 14, 13.75) },
  { id: 'mareadesGuide', name: '길잡이 마레아데스', lines: mareadesGuide },
  { id: 'antiochStreets', name: '안티오크의 큰길', battle: at(antiochStreets, 16, 16.5) },
  { id: 'betterAntioch', name: '안티오크보다 나은 도시', lines: betterAntioch },
  { id: 'emesaSlingers', name: '에메사의 사제', battle: at(emesaSlingers, 17, 12.5) },
  { id: 'duraMines', name: '두라, 땅 밑의 싸움', battle: at(duraMines, 19, 14.5) },
  { id: 'buriedStreet', name: '흙에 묻힌 거리', lines: buriedStreet },
  ...mission('shNisibis','다시 니시비스로','edessaSiege','fort','beat','로마','니시비스 수비장',[
    disputed('이라니카 · 니시비스',null,'로마가 되찾았던 니시비스를 다시 포위한 시점은 불확실하다. 여기서는 세 번째 원정에 둔 해석을 따른다.',{scene:'ssRuinedFields'}),
    say('shapur','저 돌을 본 기억이 있구나. 금이 간 자리까지 그대로다.'),
    say('hormizdScribe','벽이 스스로 갈라질 거라 여기는 자도 있습니다.'),
    say('shapur','틈이 있었으면 저쪽이 먼저 메웠겠지. 길이 끊겨도 갈 수 있도록 양쪽 문으로 군사를 보내라.')
  ],'물가를 돌아 두 문에 붙어라. 벽이 갈라지기를 기다릴 수는 없다. 안에서 지휘하는 수비장을 쳐라.'),
  ...mission('shCarrhae','카르하이의 포위선','edessaSiege','plain','hold','로마','카르하이 기동대',[
    commentary('샤푸르의 비문 · 세 번째 전쟁',null,'비문은 카르하이와 에데사를 함께 포위했다고 썼다. 두 곳에서 벌어진 일을 차례로 살펴본다.',{scene:'ssRomanCamp'}),
    say('shapur','아까 저 길을 지나간 사내가 왜 또 지나가느냐?'),
    say(null,'옆에 선 병사가 고개를 흔들었다. 같은 빛깔의 망토였다. 이번에는 말에 탄 사람이 여럿이었다.'),
    say('shapur','성 안팎에서 신호를 주고받는다. 우리 등이 비지 않게 그 길부터 막아라.')
  ],'성 밖을 오가는 로마군이 포위선을 끊으려 한다. 여기서 네 턴을 버티거나 적을 모두 물리쳐라.'),
  { id: 'edessaSiege', name: '에데사 성문 앞', battle: at(edessaSiege, 20, 17.25) },
  { id: 'plagueCamp', name: '병든 진영', lines: plagueCamp },
  { id: 'valerianField', name: '칠만 명과 황제', battle: at(valerianField, 21, 15.75) },
  { id: 'capturedEmperor', name: '사로잡힌 황제', lines: capturedEmperor },
  { id: 'camelsRiver', name: '강에 던진 선물', lines: camelsRiver },
  { id: 'macrianusReply', name: '사모사타의 답장', lines: macrianusReply },
  { id: 'caesareaGate', name: '카이사레아의 데모스테네스', battle: at(caesareaGate, 23, 20.5) },
  { id: 'riderThrough', name: '뚫고 나간 사람', lines: riderThrough },
  { id: 'ciliciaShore', name: '바다에서 온 발리스타', battle: at(ciliciaShore, 24, 24, 'karenPeroz bahramGilan elephantMaster courtPhysician kartir hormizdScribe sapperMaster perozAspbed vahunam surenSasan papakHazaruft') },
  { id: 'emptyTents', name: '비어 버린 천막', lines: emptyTents },
  { id: 'euphratesFord', name: '유프라테스의 나루', battle: at(euphratesFord, 26, 23.5) },
  { id: 'ctesiphonWalls', name: '크테시폰의 성벽', battle: at(ctesiphonWalls, 27, 23.75) },
  { id: 'letterDried', name: '적지 않는 책', lines: letterDried },
  { id: 'caesarsDam', name: '황제의 다리', lines: caesarsDam },
  { id: 'bishapurFloor', name: '비샤푸르의 바닥 그림', lines: bishapurFloor },
  { id: 'severedHand', name: '비단에 싼 손', lines: severedHand },
  { id: 'cliffKing', name: '절벽의 왕', lines: cliffKing },
  { id: 'lastName', name: '마지막 이름', lines: lastName },
];

prepareFrontier(steps);
