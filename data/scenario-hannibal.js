import { alps } from './battles/hannibal/alps.js';
import { cannae } from './battles/hannibal/cannae.js';
import { falernus } from './battles/hannibal/falernus.js';
import { rhone } from './battles/hannibal/rhone.js';
import { tagus } from './battles/hannibal/tagus.js';
import { trasimene } from './battles/hannibal/trasimene.js';
import { trebia } from './battles/hannibal/trebia.js';
import { zama } from './battles/hannibal/zama.js';
import { alpsAfter, alpsBefore, marsh, ticinus } from './stories/hannibal/alps.js';
import { epilogue, exile, peace, recall } from './stories/hannibal/fall.js';
import { cannaeAfter, cannaeBefore, dictator, gates } from './stories/hannibal/italy.js';
import { commander, march, oath, rhoneAfter, saguntum } from './stories/hannibal/rise.js';

// 한니발 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'oath', name: '아홉 살의 맹세', lines: oath },
  { id: 'commander', name: '젊은 총사령관', lines: commander },
  { id: 'tagus', name: '타구스강 전투', battle: tagus },
  { id: 'saguntum', name: '전쟁과 평화', lines: saguntum },
  { id: 'march', name: '이탈리아로 가는 길', lines: march },
  { id: 'rhone', name: '론강 도하', battle: rhone },
  { id: 'rhone-after', name: '뗏목을 탄 코끼리', lines: rhoneAfter },
  { id: 'alps-before', name: '하늘에 닿은 산', lines: alpsBefore },
  { id: 'alps', name: '알프스의 좁은 길', battle: alps },
  { id: 'alps-after', name: '이탈리아가 보이는 고개', lines: alpsAfter },
  { id: 'ticinus', name: '티키누스강의 소년', lines: ticinus },
  { id: 'trebia', name: '트레비아 전투', battle: trebia },
  { id: 'marsh', name: '늪과 한쪽 눈', lines: marsh },
  { id: 'trasimene', name: '트라시메노호 전투', battle: trasimene },
  { id: 'dictator', name: '굼뜬 독재관', lines: dictator },
  { id: 'falernus', name: '불붙은 소 떼', battle: falernus },
  { id: 'cannae-before', name: '기스코라는 이름', lines: cannaeBefore },
  { id: 'cannae', name: '칸나이 전투', battle: cannae },
  { id: 'cannae-after', name: '이기는 법과 쓰는 법', lines: cannaeAfter },
  { id: 'gates', name: '로마의 성문 앞', lines: gates },
  { id: 'recall', name: '다시 아프리카로', lines: recall },
  { id: 'zama', name: '자마 전투', battle: zama },
  { id: 'peace', name: '웃는 한니발', lines: peace },
  { id: 'exile', name: '돛을 빌린 밤', lines: exile },
  { id: 'epilogue', name: '맹세의 끝', lines: epilogue },
];
