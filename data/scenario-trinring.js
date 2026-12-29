import { at } from './battles/army.js';
import { barefoot, emptySeat, guest, likeness, openGate, pact, pot, redRidge, saltlake, scholar, twoBoys } from './stories/trinring/pot.js';
import { coldSpring, eastward, gungton, hunt, lastPot, millet, seeds, toadSong, wedding, westRoad, wildFox, yellow } from './stories/trinring/seeds.js';
import { dafei, qinghai, songzhou, wuhai } from './battles/trinring/lake.js';
import { lintao, suluohan, tsongkha, yanqi, yinshi } from './battles/trinring/west.js';

// 가르친링 편의 순서. 친링이 직접 이끌었다고 적힌 싸움만 전투로 담는다. 싸우지 않고 돌아선 성과 형제들이 따로 싸운 곳, 싸우기 전에 군대가 흩어진 마지막은 이야기로만 전한다. 근거는 docs/trinring.md에 적었다.
export const steps = [
  { id: 'pot', name: '이 빠진 냄비', lines: pot },
  { id: 'saltlake', name: '왼쪽은 어제 뱉었소', lines: saltlake },
  { id: 'wuhai', name: '진흙에 빠진 바퀴', battle: at(wuhai, 1, 1) },
  { id: 'dafei', name: '대비천', battle: at(dafei, 3, 4) },
  { id: 'pact', name: '말 몇 필', lines: pact },
  { id: 'scholar', name: '신발 속의 모래', lines: scholar },
  { id: 'openGate', name: '박자가 고른 북소리', lines: openGate },
  { id: 'qinghai', name: '오지 않는 먼지', battle: at(qinghai, 6, 7) },
  { id: 'barefoot', name: '맨발로 걸어온 아들', lines: barefoot },
  { id: 'likeness', name: '아버지를 닮은 포로', lines: likeness },
  { id: 'redRidge', name: '숨이 찬 사신', lines: redRidge },
  { id: 'twoBoys', name: '어깨까지 오는 투구', lines: twoBoys },
  { id: 'guest', name: '풀지 않은 보따리', lines: guest },
  { id: 'songzhou', name: '익어 버린 메밀밭', battle: at(songzhou, 8, 9) },
  { id: 'emptySeat', name: '남은 숟가락', lines: emptySeat },
  { id: 'westRoad', name: '모래 저쪽의 말', lines: westRoad },
  { id: 'yanqi', name: '누구에게 여는 문', battle: at(yanqi, 11, 12) },
  { id: 'yinshi', name: '오월의 눈', battle: at(yinshi, 13, 15) },
  { id: 'wedding', name: '양이 아는 풀 맛', lines: wedding },
  { id: 'coldSpring', name: '갚은 밥값', lines: coldSpring },
  { id: 'lintao', name: '봉화 세 번', battle: at(lintao, 15, 17) },
  { id: 'gungton', name: '끓이지 않은 저녁', lines: gungton },
  { id: 'millet', name: '좁쌀 한 자루', lines: millet },
  { id: 'suluohan', name: '어깨를 붙인 야크', battle: at(suluohan, 18, 20) },
  { id: 'seeds', name: '겨자씨 심는 대신', lines: seeds },
  { id: 'wildFox', name: '들여우의 강', lines: wildFox },
  { id: 'hunt', name: '가득 찬 화살통', lines: hunt },
  { id: 'tsongkha', name: '총카의 겨울', battle: at(tsongkha, 20, 22) },
  { id: 'lastPot', name: '한 숟가락씩', lines: lastPot },
  { id: 'toadSong', name: '대답 없는 노래', lines: toadSong },
  { id: 'eastward', name: '남은 반 줌', lines: eastward },
  { id: 'yellow', name: '노란 꽃', lines: yellow },
];
