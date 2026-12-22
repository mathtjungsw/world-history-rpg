import { at } from './battles/army.js';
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
export const steps = [
  { id: 'oath', name: '아홉 살의 맹세', lines: oath },
  { id: 'commander', name: '젊은 총사령관', lines: commander },
  { id: 'althia', name: '알탈리아 공성전', battle: at(althia, 1, 3.25) },
  { id: 'salmantica', name: '살만티카 전투', battle: at(salmantica, 6, 7.25) },
  { id: 'tagus-before', name: '강을 등지고', lines: tagusBefore },
  { id: 'tagus', name: '타구스강 전투', battle: at(tagus, 10, 9.25) },
  { id: 'saguntum', name: '로마의 벗 사군툼', lines: saguntum },
  { id: 'saguntum-siege', name: '사군툼 공성전', battle: at(saguntumSiege, 15, 17.25) },
  { id: 'saguntum-after', name: '전쟁과 평화', lines: saguntumAfter },
  { id: 'march', name: '이탈리아로 가는 길', lines: march },
  { id: 'rhone', name: '론강 도하', battle: at(rhone, 21, 15) },
  { id: 'rhone-after', name: '뗏목을 탄 코끼리', lines: rhoneAfter },
  { id: 'alps-before', name: '하늘에 닿은 산', lines: alpsBefore },
  { id: 'alps', name: '알프스의 좁은 길', battle: at(alps, 26, 15.25) },
  { id: 'alps-after', name: '꽃을 든 사람들', lines: alpsAfter },
  { id: 'white-rock', name: '흰 바위의 밤', battle: at(whiteRock, 29, 30.75) },
  { id: 'summit', name: '이탈리아가 보이는 고개', lines: summit },
  { id: 'ticinus', name: '산을 넘어온 소식', lines: ticinus },
  { id: 'ticinus-river', name: '티키누스강 전투', battle: at(ticinusRiver, 33, 35.5, 'hanno mago synhalus magilus himilco hasdrubal') },
  { id: 'ticinus-after', name: '티키누스강의 소년', lines: ticinusAfter },
  { id: 'trebia', name: '트레비아 전투', battle: at(trebia, 37, 22.75) },
  { id: 'winter', name: '폭풍 탓', lines: winter },
  { id: 'emporium', name: '엠포리움의 새벽', battle: at(emporium, 42, 42.5, 'himilco synhalus hanno magilus') },
  { id: 'victumulae', name: '빅투물라이 전투', battle: at(victumulae, 46, 48.25, 'hanno hasdrubal synhalus maharbal magilus himilco') },
  { id: 'placentia', name: '플라켄티아 전투', battle: at(placentia, 49, 53.5) },
  { id: 'marsh', name: '늪과 한쪽 눈', lines: marsh },
  { id: 'trasimene', name: '트라시메노호 전투', battle: at(trasimene, 55, 37.25) },
  { id: 'dictator', name: '굼뜬 독재관', lines: dictator },
  { id: 'falernus', name: '불붙은 소 떼', battle: at(falernus, 62, 39.75, 'maharbal himilco synhalus mago magilus hanno carthalo') },
  { id: 'geronium', name: '게루니움의 언덕', battle: at(geronium, 68, 75.25) },
  { id: 'cannae-before', name: '기스코라는 이름', lines: cannaeBefore },
  { id: 'cannae', name: '칸나이 전투', battle: at(cannae, 76, 45.5) },
  { id: 'cannae-after', name: '이기는 법과 쓰는 법', lines: cannaeAfter },
  { id: 'allies', name: '카푸아의 선택', lines: allies },
  { id: 'nola', name: '놀라의 세 성문', battle: at(nola, 81, 84.5, 'magilus himilco hasdrubal synhalus maharbal carthalo ducarius') },
  { id: 'casilinum', name: '카실리눔 공성전', battle: at(casilinum, 86, 91) },
  { id: 'tarentum', name: '타렌툼의 밤', battle: at(tarentum, 93, 96.75, 'magilus himilco synhalus hanno maharbal hasdrubal') },
  { id: 'capua', name: '카푸아 앞 전투', battle: at(capua, 98, 99) },
  { id: 'silarus', name: '켄테니우스의 장담', battle: at(silarus, 104, 107.75, 'himilco synhalus hasdrubal hanno maharbal magilus') },
  { id: 'herdonea', name: '헤르도니아 전투', battle: at(herdonea, 109, 112.25, 'hanno carthalo hasdrubal synhalus magilus himilco') },
  { id: 'capua-lines', name: '카푸아의 포위선', battle: at(capuaLines, 114, 115.75) },
  { id: 'gates', name: '로마의 성문 앞', lines: romeWalls },
  { id: 'herdonea-again', name: '다시 헤르도니아', battle: at(herdoneaAgain, 118, 121.25, 'hanno magilus hasdrubal synhalus maharbal himilco') },
  { id: 'numistro', name: '누미스트로 전투', battle: at(numistro, 123, 127.75, 'magilus maharbal himilco hasdrubal synhalus carthalo') },
  { id: 'canusium', name: '카누시움의 사흘', battle: at(canusium, 131, 134) },
  { id: 'petelia', name: '두 집정관의 정찰', battle: at(petelia, 135, 134.5) },
  { id: 'locri', name: '로크리 구원', battle: at(locri, 140, 141.5, 'magilus himilco synhalus hanno carthalo') },
  { id: 'grumentum', name: '그루멘툼 전투', battle: at(grumentum, 146, 149.5, 'maharbal magilus himilco hasdrubal synhalus hanno') },
  { id: 'metaurus', name: '동생의 머리', lines: metaurus },
  { id: 'croton', name: '크로톤 전투', battle: at(croton, 152, 157.25, 'maharbal carthalo hasdrubal synhalus magilus himilco') },
  { id: 'recall', name: '다시 아프리카로', lines: recall },
  { id: 'zama', name: '자마 전투', battle: at(zama, 157, 120.5) },
  { id: 'peace', name: '웃는 한니발', lines: peace },
  { id: 'exile', name: '돛을 빌린 밤', lines: exile },
  { id: 'side', name: '시데 앞바다 해전', battle: at(side, 160, 166.5) },
  { id: 'bithynia', name: '납을 채운 항아리', lines: bithynia },
  { id: 'serpents', name: '뱀 항아리 해전', battle: at(serpents, 163, 166.25) },
  { id: 'epilogue', name: '맹세의 끝', lines: epilogue },
];
