import { at } from '../battles/army.js';
import { dalgo, imjon, jomul1, yeonsanjin } from '../battles/wanggeon/founding.js';
import { cheongju928, gaeun, uiseong, yangsan } from '../battles/wanggeon/hold.js';
import { gokdo, jado, satan, yeseong } from '../battles/wanggeon/unify.js';
import { byeokjin, daeryang, gangjuSea } from '../battles/wanggeon/war.js';

// 왕건 편에서 빼어 따로 모아 둔 차례. 왕건이 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'dalgo', name: '등주를 지난 달고', next: 'eatMeat', battle: at(dalgo, 46, 48.5, 'baehyeongyeong hongyu yugeumpil baksulhui baksugyeong ieom geomsik yeomsang neungdal yunseon') },
  { id: 'jomul1', name: '조물군을 지킨 사람들', next: 'jomul2', battle: at(jomul1, 46, 45, 'wonbong neungdal gonghwon gyeongwon baksugyeong ieom baksumun geomsik yeomsang yunseon') },
  { id: 'yeonsanjin', name: '연산진', next: 'jomul2', battle: at(yeonsanjin, 48, 51.25) },
  { id: 'imjon', name: '임존군', next: 'jomul2', battle: at(imjon, 56, 60.25, 'heowol hongyu yunseon neungdal gyeongwon baksulhui baehyeongyeong geomsik yeomsang wangsunsik') },
  { id: 'gangjuSea', name: '강주 바다의 네 고을', next: 'ungju', battle: at(gangjuSea, 80, 83.5) },
  { id: 'daeryang', name: '대량성', next: 'heungdalGate', battle: at(daeryang, 89, 88.75, 'sinsunggyeom heowol baksugyeong hongyu gimcheol baksumun neungdal gonghwon yeomsang gyeongwon') },
  { id: 'byeokjin', name: '벽진군의 외로운 성', next: 'twoLetters', battle: at(byeokjin, 98, 99) },
  { id: 'cheongju928', name: '남산의 꿈과 청주', next: 'jeosubong', battle: at(cheongju928, 104, 100.5, 'baksulhui neungdal hongyu gyeongwon baehyeongyeong yeomsang heowol baksumun gonghwon yunseon geomsik') },
  { id: 'yangsan', name: '양산에 쌓는 성', next: 'jeosubong', battle: at(yangsan, 105, 111, 'baksugyeong gimcheol gonghwon gyeongwon iyeong heowol baksumun wonbong neungdal hongyu yeomsang geomsik') },
  { id: 'uiseong', name: '의성부의 홍술', next: 'jeosubong', battle: at(uiseong, 111, 108, 'wonbong gimcheol jaechung yeomsang neungdal seonpil heowol iyeong baksumun gonghwon geomsik') },
  { id: 'gaeun', name: '견훤의 고향, 가은', next: 'jeosubong', battle: at(gaeun, 113, 111, 'yeomsang heowol gimcheol wonbong baksulhui iyeong baksumun neungdal geomsik jaechung') },
  { id: 'yeseong', name: '예성강의 사흘', next: 'exileReturns', battle: at(yeseong, 130, 124.75, 'gimeon heowol jonghui choijimong wangsingnyeom yeongchang neungsik neungdal gonghwon') },
  { id: 'gokdo', name: '귀양 온 장군의 배', next: 'exileReturns', battle: at(gokdo, 131, 127.5, 'manse heowol gimeon neungdal jonghui yeongchang neungsik gonghwon') },
  { id: 'satan', name: '사탄을 건넌 여든 명', next: 'balhaePrince', battle: at(satan, 132, 129, 'heowol baksulhui wonbong yunseon neungdal gimcheol baksugyeong gyeongwon baksumun') },
  { id: 'jado', name: '자도에서 다시 만난 신검', next: 'balhaePrince', battle: at(jado, 134, 130.5, 'neungdal baksulhui gimcheol baksugyeong wonbong heowol gyeongwon yunseon baksumun') },
];
