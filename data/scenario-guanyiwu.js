import { at } from './battles/army.js';
import { caiFall, xingRescue, xingStandoff } from './battles/guanyiwu/lords.js';
import { beier, guzhuCity, lingzhi, yanPlain } from './battles/guanyiwu/north.js';
import { ganshi, juRoad } from './battles/guanyiwu/princes.js';
import { bambooLetter, borderGift, craneCarts, kuiqiuBow, lastQuestion, littleGod, lotusBoat, northWord, oldHorse, whoKnowsMe, windHorse, zhaolingOath } from './stories/guanyiwu/lord.js';
import { boarHunt, daggerAltar, deadPrince, marketFriends, oxHorn, songCart, threeBaths, threeLegs } from './stories/guanyiwu/young.js';

// 관중 편의 순서. 관중이 직접 나섰거나 함께 간 싸움, 그의 말로 시작한 싸움만 전투로 만들었다.
// 장작의 패전과 담, 수나라를 멸한 일처럼 관중의 역할이 보이지 않는 싸움은 이야기로 전한다.
export const steps = [
  { id: 'marketFriends', name: '일곱과 셋', lines: marketFriends },
  { id: 'threeLegs', name: '솥의 세 발', lines: threeLegs },
  { id: 'boarHunt', name: '참외가 익을 때', lines: boarHunt },
  { id: 'juRoad', name: '거나라에서 오는 길', battle: at(juRoad, 3, -0.75, 'qinziL caomo qingfu liangziL gongziyan') },
  { id: 'deadPrince', name: '죽은 척한 공자', lines: deadPrince },
  { id: 'ganshi', name: '물이 마른 간시', battle: at(ganshi, 3, 1.25) },
  { id: 'songCart', name: '수레를 끄는 노래', lines: songCart },
  { id: 'threeBaths', name: '세 번 씻은 사람', lines: threeBaths },
  { id: 'oxHorn', name: '소뿔을 두드리는 노래', lines: oxHorn },
  { id: 'daggerAltar', name: '단 위의 비수', lines: daggerAltar },
  { id: 'northWord', name: '북쪽에서 온 말', lines: northWord },
  { id: 'yanPlain', name: '연나라의 벌판', battle: at(yanPlain, 5, 5.75) },
  { id: 'lingzhi', name: '흙주머니로 메운 골짜기', battle: at(lingzhi, 6, 7.25) },
  { id: 'littleGod', name: '키가 한 자인 신', lines: littleGod },
  { id: 'beier', name: '비이의 시내를 건너다', battle: at(beier, 9, 11.25) },
  { id: 'guzhuCity', name: '고죽의 밤', battle: at(guzhuCity, 11, 13.25) },
  { id: 'oldHorse', name: '늙은 말의 지혜', lines: oldHorse },
  { id: 'borderGift', name: '배웅이 길어진 날', lines: borderGift },
  { id: 'bambooLetter', name: '대쪽 편지', lines: bambooLetter },
  { id: 'xingRescue', name: '형나라를 구하라', battle: at(xingRescue, 14, 18.25, 'baoshuya binxuwu xipeng wukui songhuan chengfu gaoxi guoyi ningqi yonglin') },
  { id: 'craneCarts', name: '수레를 탄 학', lines: craneCarts },
  { id: 'lotusBoat', name: '흔들린 배', lines: lotusBoat },
  { id: 'caiFall', name: '무너진 채나라', battle: at(caiFall, 17, 18, 'chengfu songhuan binxuwu xipeng gaoxi baoshuya weiwen guoyi ningqi') },
  { id: 'windHorse', name: '바람난 말과 소', lines: windHorse },
  { id: 'xingStandoff', name: '형 땅에 멈춘 군대', battle: at(xingStandoff, 18, 18.5, 'chengfu songhuan binxuwu xipeng weiwen gaoxi baoshuya zhengwen guoyi') },
  { id: 'zhaolingOath', name: '소릉의 맹약', lines: zhaolingOath },
  { id: 'kuiqiuBow', name: '섬돌 아래의 절', lines: kuiqiuBow },
  { id: 'lastQuestion', name: '마지막 물음', lines: lastQuestion },
  { id: 'whoKnowsMe', name: '나를 아는 이', lines: whoKnowsMe },
];
