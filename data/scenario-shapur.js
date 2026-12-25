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
  { id: 'paintedProphet', name: '그림을 그리는 예언자', lines: paintedProphet },
  { id: 'nisibisWall', name: '갈라진 니시비스', battle: at(nisibisWall, 9, 9.25) },
  { id: 'boyEmperor', name: '소년 황제', lines: boyEmperor },
  { id: 'resainaRetreat', name: '레사이나에서 물러서다', battle: at(resainaRetreat, 13, 10) },
  { id: 'fatherInLaw', name: '멈추라고 말하던 사람', lines: fatherInLaw },
  { id: 'misicheField', name: '미시케의 큰 싸움', battle: at(misicheField, 14, 10.5) },
  { id: 'halfMillion', name: '오십만 데나리우스', lines: halfMillion },
  { id: 'armenianCrown', name: '아르메니아의 왕관', lines: armenianCrown },
  { id: 'barbalissos', name: '바르발리소스의 육만 명', battle: at(barbalissos, 14, 13.75) },
  { id: 'mareadesGuide', name: '길잡이 마레아데스', lines: mareadesGuide },
  { id: 'antiochStreets', name: '안티오크의 큰길', battle: at(antiochStreets, 16, 16.5) },
  { id: 'betterAntioch', name: '안티오크보다 나은 도시', lines: betterAntioch },
  { id: 'emesaSlingers', name: '에메사의 사제', battle: at(emesaSlingers, 17, 12.5) },
  { id: 'camelsRiver', name: '강에 던진 선물', lines: camelsRiver },
  { id: 'duraMines', name: '두라, 땅 밑의 싸움', battle: at(duraMines, 19, 14.5) },
  { id: 'buriedStreet', name: '흙에 묻힌 거리', lines: buriedStreet },
  { id: 'edessaSiege', name: '카르하이와 에데사', battle: at(edessaSiege, 20, 17.25) },
  { id: 'plagueCamp', name: '병든 진영', lines: plagueCamp },
  { id: 'valerianField', name: '칠만 명과 황제', battle: at(valerianField, 21, 15.75) },
  { id: 'capturedEmperor', name: '사로잡힌 황제', lines: capturedEmperor },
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
