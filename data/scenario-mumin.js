import { nawazir, tlemcen } from './battles/mumin/expeditions.js';
import { at } from './battles/army.js';
import { bread, clay, dream, ferry, mellala, names, pit } from './stories/mumin/youth.js';
import { foothill, lion, secret } from './stories/mumin/heir.js';
import { boyking, garden, letter, masufa, tagrart, winter } from './stories/mumin/west.js';
import { brothers, mother, palm, shop, sons } from './stories/mumin/debt.js';
import { hasan, heir, koumiya, last, river, rock, tent, vizier, wheat } from './stories/mumin/late.js';
import { aghmat, bahira, ghiyata, tadla, tasha } from './battles/mumin/peak.js';
import { karnata, muluya, oran, sakhra, sebta, sirat } from './battles/mumin/road.js';
import { alu, barghawata, fas, mahdia, marrakush, miknasa, sala, tunis } from './battles/mumin/fall.js';

// 압드 알무민 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'clay', name: '흙 조르는 아이', lines: clay },
  { id: 'dream', name: '접시를 든 꿈', lines: dream },
  { id: 'mellala', name: '동쪽으로 가던 길', lines: mellala },
  { id: 'bread', name: '맡기지 못한 칼', lines: bread },
  { id: 'ferry', name: '빵 한 장의 뱃삯', lines: ferry },
  { id: 'names', name: '이름이 문장이 되는 반', lines: names },
  { id: 'pit', name: '우물 속의 목소리', lines: pit },
  { id: 'aghmat', name: '여드레째 아침', battle: at(aghmat, 1, 2) },
  { id: 'bahira', name: '정원을 등지고', battle: at(bahira, 2, 3) },
  { id: 'secret', name: '문밖의 저녁상', lines: secret },
  { id: 'lion', name: '사자와 말하는 새', lines: lion },
  { id: 'tadla', name: '산 아래 첫 원정', battle: at(tadla, 3, 4) },
  { id: 'tasha', name: '이름이 셋인 바위 성', battle: at(tasha, 4, 5) },
  { id: 'nawazir', name: '물러서면 따라오는 군대', battle: at(nawazir, 4, 5) },
  { id: 'foothill', name: '치지 않은 북', lines: foothill },
  { id: 'ghiyata', name: '산이 먼저 아는 길', battle: at(ghiyata, 5, 6) },
  { id: 'karnata', name: '마른 땅과 진흙', battle: at(karnata, 6, 7) },
  { id: 'winter', name: '천막을 태운 겨울', lines: winter },
  { id: 'masufa', name: '넘어온 사람들', lines: masufa },
  { id: 'sebta', name: '카디의 도시', battle: at(sebta, 7, 8) },
  { id: 'muluya', name: '강가의 요새들', battle: at(muluya, 8, 9) },
  { id: 'tlemcen', name: '두 진영 사이의 도시', battle: at(tlemcen, 9, 10) },
  { id: 'sirat', name: '돌아온 원군', battle: at(sirat, 9, 10) },
  { id: 'sakhra', name: '자랑하는 손님', battle: at(sakhra, 10, 11) },
  { id: 'oran', name: '오란의 벼랑', battle: at(oran, 11, 12) },
  { id: 'tagrart', name: '새 칸', lines: tagrart },
  { id: 'fas', name: '막아 둔 강', battle: at(fas, 12, 13) },
  { id: 'miknasa', name: '올리브밭 너머', battle: at(miknasa, 13, 14) },
  { id: 'sala', name: '빵 한 장의 나루', battle: at(sala, 14, 15) },
  { id: 'marrakush', name: '북이 울릴 때까지', battle: at(marrakush, 15, 16) },
  { id: 'boyking', name: '어린 임금', lines: boyking },
  { id: 'letter', name: '화살 말고 편지', lines: letter },
  { id: 'barghawata', name: '바닷가의 반격', battle: at(barghawata, 16, 17) },
  { id: 'garden', name: '아름다운 광경', lines: garden },
  { id: 'alu', name: '새벽의 움 알알루', battle: at(alu, 17, 18) },
  { id: 'shop', name: '외상값', lines: shop },
  { id: 'palm', name: '종려 덤불의 밤', lines: palm },
  { id: 'mother', name: '귀 하나 달린 항아리', lines: mother },
  { id: 'sons', name: '돌려보낸 식구들', lines: sons },
  { id: 'brothers', name: '스승의 형제들', lines: brothers },
  { id: 'vizier', name: '돌려준 칼', lines: vizier },
  { id: 'wheat', name: '이삭 하나', lines: wheat },
  { id: 'tunis', name: '성벽 앞의 큰 바람', battle: at(tunis, 18, 19) },
  { id: 'hasan', name: '신발 한 짝의 성', lines: hasan },
  { id: 'mahdia', name: '바다로 뻗은 손', battle: at(mahdia, 19, 20) },
  { id: 'tent', name: '바꿔 잔 천막', lines: tent },
  { id: 'rock', name: '승리의 산', lines: rock },
  { id: 'river', name: '세 사람과 빵 한 장', lines: river },
  { id: 'koumiya', name: '사만 명의 친척', lines: koumiya },
  { id: 'heir', name: '지운 이름', lines: heir },
  { id: 'last', name: '줄을 긋지 못한 장', lines: last },
];
