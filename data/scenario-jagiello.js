import { at } from './battles/army.js';
import { baptism, gameCarts, maid, secretPaper, straw, twoArmies } from './stories/jagiello/youth.js';
import { bridge, brothers, jadwiga, lightning, peace, samogitia, twoSwords, wine, zofia } from './stories/jagiello/king.js';
import { brotherCage, crownRoad, nightingale, pears, ring, todayTomb } from './stories/jagiello/dusk.js';
import { marienwerder, trakai82, trakai83, vilnius, wilkenberg } from './battles/jagiello/vilnia.js';
import { brest, grodno, kamieniec, olsztyn, opole, wielun } from './battles/jagiello/castles.js';
import { bydgoszcz, dabrowno, grunwald, malbork, radzyn } from './battles/jagiello/grunwald.js';
import { bischofswerder, brodnica, drweca, golub, heilsberg, holland, kowalewo, nidzica } from './battles/jagiello/vistula.js';
import { lutsk, stir } from './battles/jagiello/styr.js';

// 야기에우워 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'straw', name: '가지 세 토막', lines: straw },
  { id: 'secretPaper', name: '상자 속의 종이', lines: secretPaper },
  { id: 'vilnius', name: '다시 열린 문', battle: at(vilnius, 1, 2) },
  { id: 'trakai82', name: '적인 줄 안 깃발', battle: at(trakai82, 2, 3) },
  { id: 'twoArmies', name: '스키르가일라의 약속', lines: twoArmies },
  { id: 'maid', name: '안 맞는 치마', lines: maid },
  { id: 'trakai83', name: '마흔 날의 호수', battle: at(trakai83, 3, 4) },
  { id: 'wilkenberg', name: '풀 뜯는 말들', battle: at(wilkenberg, 4, 5) },
  { id: 'marienwerder', name: '강 가운데 새 성', battle: at(marienwerder, 5, 6) },
  { id: 'baptism', name: '두 번 물은 것', lines: baptism },
  { id: 'gameCarts', name: '고기 수레', lines: gameCarts },
  { id: 'brest', name: '창 백서른 자루', battle: at(brest, 6, 7) },
  { id: 'kamieniec', name: '나무 사이의 탑', battle: at(kamieniec, 7, 8) },
  { id: 'grodno', name: '소나무가 끊은 사슬', battle: at(grodno, 9, 10) },
  { id: 'brothers', name: '두 번째로 돌아온 사촌', lines: brothers },
  { id: 'olsztyn', name: '거짓 소문', battle: at(olsztyn, 10, 11) },
  { id: 'wielun', name: '돌이 떨어진 성주', battle: at(wielun, 11, 12) },
  { id: 'opole', name: '상인의 자루', battle: at(opole, 12, 13) },
  { id: 'jadwiga', name: '금실 휘장', lines: jadwiga },
  { id: 'bydgoszcz', name: '바구니 울타리', battle: at(bydgoszcz, 13, 14) },
  { id: 'bridge', name: '물에 띄워 온 다리', lines: bridge },
  { id: 'dabrowno', name: '세 시간', battle: at(dabrowno, 14, 15) },
  { id: 'twoSwords', name: '칼집 없는 칼', lines: twoSwords },
  { id: 'grunwald', name: '짚 띠를 두른 군대', battle: at(grunwald, 15, 16) },
  { id: 'wine', name: '부서진 술통', lines: wine },
  { id: 'malbork', name: '비스와강의 붉은 성', battle: at(malbork, 16, 17) },
  { id: 'radzyn', name: '방패로 막은 문', battle: at(radzyn, 17, 18) },
  { id: 'samogitia', name: '꺼지지 않는 불', lines: samogitia },
  { id: 'nidzica', name: '불 꺼진 방앗간', battle: at(nidzica, 18, 19) },
  { id: 'heilsberg', name: '주교의 도시', battle: at(heilsberg, 19, 20) },
  { id: 'holland', name: '정원의 도둑', battle: at(holland, 20, 21) },
  { id: 'bischofswerder', name: '이튿날의 도시', battle: at(bischofswerder, 22, 23) },
  { id: 'brodnica', name: '거짓 편지', battle: at(brodnica, 23, 24) },
  { id: 'lightning', name: '맑은 날의 벼락', lines: lightning },
  { id: 'zofia', name: '아무도 안 물어본 것', lines: zofia },
  { id: 'drweca', name: '강가의 미사', battle: at(drweca, 24, 25) },
  { id: 'golub', name: '강에 빠진 탑', battle: at(golub, 25, 26) },
  { id: 'kowalewo', name: '짚으로 덮은 바퀴', battle: at(kowalewo, 26, 27) },
  { id: 'peace', name: '꼭 마흔 해', lines: peace },
  { id: 'pears', name: '소매 속의 배', lines: pears },
  { id: 'crownRoad', name: '오지 않은 왕관', lines: crownRoad },
  { id: 'brotherCage', name: '뜯어 보는 편지', lines: brotherCage },
  { id: 'stir', name: '아우의 옷', battle: at(stir, 27, 28) },
  { id: 'lutsk', name: '그만 쏘라는 명령', battle: at(lutsk, 28, 29) },
  { id: 'nightingale', name: '두 마디면 돼', lines: nightingale },
  { id: 'ring', name: '마흔여덟 해의 반지', lines: ring },
  { id: 'todayTomb', name: '문 앞의 나뭇가지', lines: todayTomb },
];
