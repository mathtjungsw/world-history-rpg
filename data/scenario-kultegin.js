import { at } from './battles/army.js';
import { balbal, borrow, brothersT, fireNight, gate, guide, name, orphans, sister } from './stories/kultegin/youth.js';
import { alp, beiting, forest, funeral, graze, ninekin, winter } from './stories/kultegin/oguz.js';
import { feast, market, mourners, night716, oldman, sheep, twenty, wallPlan, yieldSeat } from './stories/kultegin/stone.js';
import { bayirku, bolchu, kyrgyz, mingsha, tudun } from './battles/kultegin/youth.js';
import { az, izgil, karaturgesh, karluk, koshu } from './battles/kultegin/west.js';
import { amga, bo, chush, ezginti, kushlagak, togu } from './battles/kultegin/oguz.js';

// 퀼 테긴 편의 순서. 형이 세운 돌비석에 퀼 테긴이 직접 돌격했다고 적힌 싸움만 전투로 담는다. 그가 있었는지 적지 않은 원정과 716년의 정변은 이야기로만 전한다. 근거는 docs/kultegin.md에 적었다.
export const steps = [
  { id: 'orphans', name: '여덟 살과 일곱 살', lines: orphans },
  { id: 'name', name: '어른의 이름', lines: name },
  { id: 'tudun', name: '걸어서 한 돌격', battle: at(tudun, 1, 1) },
  { id: 'borrow', name: '빌린 말 세 마리', lines: borrow },
  { id: 'mingsha', name: '명사', battle: at(mingsha, 3, 4) },
  { id: 'sister', name: '담요 스무 장', lines: sister },
  { id: 'bayirku', name: '호숫가의 흰 말', battle: at(bayirku, 6, 7) },
  { id: 'guide', name: '여름에 한 번 간 길', lines: guide },
  { id: 'kyrgyz', name: '창 깊이의 눈', battle: at(kyrgyz, 8, 9) },
  { id: 'balbal', name: '모자란 못 두 개', lines: balbal },
  { id: 'fireNight', name: '몰래 온 말', lines: fireNight },
  { id: 'bolchu', name: '들불처럼 온 군대', battle: at(bolchu, 11, 12) },
  { id: 'brothersT', name: '탄 고기 반쪽', lines: brothersT },
  { id: 'gate', name: '쇠가 없는 철문', lines: gate },
  { id: 'karaturgesh', name: '배고픈 추격', battle: at(karaturgesh, 13, 15) },
  { id: 'koshu', name: '코슈 투툭', battle: at(koshu, 15, 17) },
  { id: 'beiting', name: '혼자 돌아온 말', lines: beiting },
  { id: 'karluk', name: '거룩한 샘', battle: at(karluk, 18, 20) },
  { id: 'graze', name: '남쪽으로 가는 수레', lines: graze },
  { id: 'az', name: '검은 호수', battle: at(az, 20, 22) },
  { id: 'izgil', name: '이즈길의 언덕', battle: at(izgil, 22, 24) },
  { id: 'alp', name: '언 땅과 삽 두 개', lines: alp },
  { id: 'ninekin', name: '엎어 놓은 그릇', lines: ninekin },
  { id: 'togu', name: '헤엄쳐 건넌 강', battle: at(togu, 25, 27) },
  { id: 'kushlagak', name: '갈색 말 아즈', battle: at(kushlagak, 27, 29) },
  { id: 'bo', name: '지워진 땅 이름', battle: at(bo, 29, 31) },
  { id: 'funeral', name: '일곱 바퀴', lines: funeral },
  { id: 'chush', name: '서 있는 사람들', battle: at(chush, 31, 33) },
  { id: 'ezginti', name: '다섯 번째', battle: at(ezginti, 33, 35) },
  { id: 'winter', name: '어미 없는 말', lines: winter },
  { id: 'amga', name: '봄의 진영', battle: at(amga, 36, 38) },
  { id: 'forest', name: '두 번 식은 국', lines: forest },
  { id: 'night716', name: '세 번 씻은 손', lines: night716 },
  { id: 'yieldSeat', name: '다리가 저린 자리', lines: yieldSeat },
  { id: 'oldman', name: '일흔 넘은 손님', lines: oldman },
  { id: 'wallPlan', name: '벽돌 삼백 장', lines: wallPlan },
  { id: 'feast', name: '소매에 따른 술', lines: feast },
  { id: 'market', name: '재채기하는 말', lines: market },
  { id: 'sheep', name: '말들의 이름', lines: sheep },
  { id: 'mourners', name: '같은 무늬의 담요', lines: mourners },
  { id: 'twenty', name: '스무 날', lines: twenty },
];
