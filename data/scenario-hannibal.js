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
  { id: 'althia', name: '알탈리아 공성전', battle: at(althia, 1, 3.25) },
  { id: 'salmantica', name: '살만티카 전투', battle: at(salmantica, 6, 7.5) },
  { id: 'tagus-before', name: '강을 등지고', lines: tagusBefore },
  { id: 'tagus', name: '타구스강 전투', battle: at(tagus, 11, 9.5) },
  { id: 'saguntum', name: '로마의 벗 사군툼', lines: saguntum },
  { id: 'saguntum-siege', name: '사군툼 공성전', battle: at(saguntumSiege, 16, 19.5) },
  { id: 'saguntum-after', name: '전쟁과 평화', lines: saguntumAfter },
  { id: 'march', name: '이탈리아로 가는 길', lines: march },
  { id: 'rhone', name: '론강 도하', battle: at(rhone, 22, 16) },
  { id: 'rhone-after', name: '뗏목을 탄 코끼리', lines: rhoneAfter },
  { id: 'alps-before', name: '하늘에 닿은 산', lines: alpsBefore },
  { id: 'alps', name: '알프스의 좁은 길', battle: at(alps, 27, 19.25, 'surus hasdrubal himilco mago maharbal hanno synhalus') },
  { id: 'alps-after', name: '꽃을 든 사람들', lines: alpsAfter },
  { id: 'white-rock', name: '흰 바위의 밤', battle: at(whiteRock, 31, 33) },
  { id: 'summit', name: '이탈리아가 보이는 고개', lines: summit },
  { id: 'ticinus', name: '산을 넘어온 소식', lines: ticinus },
  { id: 'ticinus-river', name: '티키누스강 전투', battle: at(ticinusRiver, 35, 38, 'hanno mago synhalus magilus himilco hasdrubal') },
  { id: 'ticinus-after', name: '티키누스강의 소년', lines: ticinusAfter },
  { id: 'trebia', name: '트레비아 전투', battle: at(trebia, 38, 25.25) },
  { id: 'winter', name: '폭풍 탓', lines: winter },
  { id: 'emporium', name: '엠포리움의 새벽', battle: at(emporium, 44, 44) },
  { id: 'victumulae', name: '빅투물라이 전투', battle: at(victumulae, 48, 51, 'hanno hasdrubal synhalus maharbal magilus himilco') },
  { id: 'placentia', name: '플라켄티아 전투', battle: at(placentia, 52, 57.25) },
  { id: 'marsh', name: '늪과 한쪽 눈', lines: marsh },
  { id: 'trasimene', name: '트라시메노호 전투', battle: at(trasimene, 60, 41.75) },
  { id: 'dictator', name: '굼뜬 독재관', lines: dictator },
  { id: 'falernus', name: '불붙은 소 떼', battle: at(falernus, 66, 42.75) },
  { id: 'geronium', name: '게루니움의 언덕', battle: at(geronium, 75, 81.5) },
  { id: 'cannae-before', name: '기스코라는 이름', lines: cannaeBefore },
  { id: 'cannae', name: '칸나이 전투', battle: at(cannae, 82, 52.75) },
  { id: 'cannae-after', name: '이기는 법과 쓰는 법', lines: cannaeAfter },
  { id: 'allies', name: '카푸아의 선택', lines: allies },
  { id: 'nola', name: '놀라의 세 성문', battle: at(nola, 89, 92.5, 'maharbal magilus hasdrubal synhalus carthalo himilco ducarius') },
  { id: 'casilinum', name: '카실리눔 공성전', battle: at(casilinum, 94, 98.5, 'hanno himilco synhalus magilus carthalo maharbal') },
  { id: 'tarentum', name: '타렌툼의 밤', battle: at(tarentum, 101, 104.75, 'himilco hasdrubal synhalus magilus hanno maharbal') },
  { id: 'capua', name: '카푸아 앞 전투', battle: at(capua, 106, 108.5, 'hanno magilus himilco hasdrubal carthalo synhalus') },
  { id: 'silarus', name: '켄테니우스의 장담', battle: at(silarus, 110, 115, 'himilco synhalus hasdrubal hanno maharbal magilus') },
  { id: 'herdonea', name: '헤르도니아 전투', battle: at(herdonea, 115, 118.75, 'hanno himilco hasdrubal synhalus carthalo magilus') },
  { id: 'capua-lines', name: '카푸아의 포위선', battle: at(capuaLines, 122, 125.25, 'magilus maharbal himilco hasdrubal synhalus carthalo') },
  { id: 'gates', name: '로마의 성문 앞', lines: romeWalls },
  { id: 'herdonea-again', name: '다시 헤르도니아', battle: at(herdoneaAgain, 126, 131, 'maharbal magilus hasdrubal synhalus hanno himilco') },
  { id: 'numistro', name: '누미스트로 전투', battle: at(numistro, 132, 137.5, 'magilus carthalo himilco hasdrubal synhalus maharbal') },
  { id: 'canusium', name: '카누시움의 사흘', battle: at(canusium, 138, 142) },
  { id: 'petelia', name: '두 집정관의 정찰', battle: at(petelia, 144, 143.5) },
  { id: 'locri', name: '로크리 구원', battle: at(locri, 150, 151, 'hanno himilco synhalus carthalo magilus') },
  { id: 'grumentum', name: '그루멘툼 전투', battle: at(grumentum, 153, 158) },
  { id: 'metaurus', name: '동생의 머리', lines: metaurus },
  { id: 'croton', name: '크로톤 전투', battle: at(croton, 158, 163) },
  { id: 'recall', name: '다시 아프리카로', lines: recall },
  { id: 'zama', name: '자마 전투', battle: at(zama, 165, 129.75) },
  { id: 'peace', name: '웃는 한니발', lines: peace },
  { id: 'exile', name: '돛을 빌린 밤', lines: exile },
  { id: 'side', name: '시데 앞바다 해전', battle: at(side, 168, 173.25) },
  { id: 'bithynia', name: '납을 채운 항아리', lines: bithynia },
  { id: 'serpents', name: '뱀 항아리 해전', battle: at(serpents, 171, 176.25) },
  { id: 'epilogue', name: '맹세의 끝', lines: epilogue },
]);
