import { at } from './battles/army.js';
import { comet, dagger, home, hunt, marius, tongues, travel } from './stories/eupator/young.js';
import { couch, dardanos, freed, greece, monime, thirty } from './stories/eupator/asia.js';
import { bonfire, garden, horses, mine, pirate } from './stories/eupator/calm.js';
import { lifted, mule, reply, snake, wait } from './stories/eupator/storm.js';
import { alps, burned, grass, hill, hypsi, interp, sinope } from './stories/eupator/last.js';
import { kappa, laodi, patara, pitane, rhodos, strato } from './battles/eupator/rise.js';
import { achaioi, halys } from './battles/eupator/calm.js';
import { chalke, kabeira, kyzikos, perin } from './battles/eupator/third.js';
import { arsan, komana, lykos, zela } from './battles/eupator/back.js';
import { chotene, dasteira, korax, rescue } from './battles/eupator/last.js';

// 미트리다테스 6세 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'comet', name: '별이 시끄러운 해', lines: comet },
  { id: 'hunt', name: '지붕 없는 일곱 해', lines: hunt },
  { id: 'home', name: '이마의 흉터', lines: home },
  { id: 'tongues', name: '할 일 없는 통역관', lines: tongues },
  { id: 'travel', name: '침대 두 개 값', lines: travel },
  { id: 'dagger', name: '두 군대 앞에서', lines: dagger },
  { id: 'marius', name: '한 가지 말', lines: marius },
  { id: 'kappa', name: '동생이 온 날', battle: at(kappa, 1, 2) },
  { id: 'freed', name: '낫을 덮은 천', lines: freed },
  { id: 'laodi', name: '성벽 앞의 전령', battle: at(laodi, 2, 3) },
  { id: 'strato', name: '빗장을 건 도시', battle: at(strato, 3, 4) },
  { id: 'monime', name: '휘어진 마룻바닥', lines: monime },
  { id: 'thirty', name: '서른 번째 날', lines: thirty },
  { id: 'rhodos', name: '섬이 안 비켜 준다', battle: at(rhodos, 4, 5) },
  { id: 'patara', name: '자르지 않은 나무', battle: at(patara, 5, 6) },
  { id: 'greece', name: '세지 못한 사람들', lines: greece },
  { id: 'couch', name: '침대 밑의 왕', lines: couch },
  { id: 'pitane', name: '바다 쪽 문', battle: at(pitane, 6, 7) },
  { id: 'dardanos', name: '한마디면 되는 날', lines: dardanos },
  { id: 'halys', name: '강가의 두 진영', battle: at(halys, 7, 8) },
  { id: 'bonfire', name: '바다에서 보이는 불', lines: bonfire },
  { id: 'achaioi', name: '눈길의 이웃', battle: at(achaioi, 8, 9) },
  { id: 'garden', name: '이름표를 먹은 사람', lines: garden },
  { id: 'mine', name: '이게 다 내 거야', lines: mine },
  { id: 'horses', name: '이름 없는 막내', lines: horses },
  { id: 'chalke', name: '닫힌 문 앞', battle: at(chalke, 9, 10) },
  { id: 'kyzikos', name: '포위한 쪽이 포위된 날', battle: at(kyzikos, 10, 11) },
  { id: 'perin', name: '한 층 더 높은 집', battle: at(perin, 11, 12) },
  { id: 'pirate', name: '해적의 배', lines: pirate },
  { id: 'kabeira', name: '사슴 한 마리', battle: at(kabeira, 12, 13) },
  { id: 'mule', name: '금을 실은 노새', lines: mule },
  { id: 'reply', name: '두 가지 대답', lines: reply },
  { id: 'wait', name: '늪에서 보낸 육백 일', lines: wait },
  { id: 'arsan', name: '화살을 뒤로 쏘는 강', battle: at(arsan, 13, 14) },
  { id: 'lykos', name: '돌아온 할아버지', battle: at(lykos, 14, 15) },
  { id: 'snake', name: '렌즈콩만큼', lines: snake },
  { id: 'komana', name: '바람이 말린 싸움', battle: at(komana, 15, 16) },
  { id: 'zela', name: '진흙 도랑', battle: at(zela, 16, 17) },
  { id: 'lifted', name: '높이 들린 손', lines: lifted },
  { id: 'rescue', name: '안장 위에는 아무도 없었다', battle: at(rescue, 17, 18) },
  { id: 'dasteira', name: '그림자에 던진 창', battle: at(dasteira, 17, 18) },
  { id: 'hypsi', name: '편자와 신발 한 짝', lines: hypsi },
  { id: 'chotene', name: '돌멩이 인사', battle: at(chotene, 18, 19) },
  { id: 'interp', name: '일흔 가지 말의 시장', lines: interp },
  { id: 'korax', name: '두 번째 겨울 바닷가', battle: at(korax, 19, 20) },
  { id: 'burned', name: '타 버린 배', lines: burned },
  { id: 'alps', name: '손가락 두 마디', lines: alps },
  { id: 'hill', name: '마지막 부탁', lines: hill },
  { id: 'sinope', name: '벗이 아는 흉터', lines: sinope },
  { id: 'grass', name: '첫 통역', lines: grass },
];
