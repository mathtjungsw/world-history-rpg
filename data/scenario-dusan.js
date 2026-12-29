import { at } from './battles/army.js';
import { crowns, exile, feud, helena, mourners, zvecan } from './stories/dusan/young.js';
import { galiko, guests, must, pristina, speech, syrg } from './stories/dusan/king.js';
import { athos, crown, horses, law, relja, ships } from './stories/dusan/crown.js';
import { bobovac, last, letters, quake, quarrel, ragusa, today, winter } from './stories/dusan/tsar.js';
import { axios, banja, nerodim, velbuzd } from './battles/dusan/young.js';
import { janina, ser, serres, voden } from './battles/dusan/king.js';
import { edessa, novi, rudnik } from './battles/dusan/tsar.js';

// 스테판 두샨 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'exile', name: '돌을 세는 아이들', lines: exile },
  { id: 'crowns', name: '귀까지 내려온 왕관', lines: crowns },
  { id: 'banja', name: '짓밟힌 성 니콜라오스 교회', battle: at(banja, 1, 2) },
  { id: 'velbuzd', name: '정오의 나팔', battle: at(velbuzd, 2, 3) },
  { id: 'mourners', name: '적을 위해 우는 사람들', lines: mourners },
  { id: 'feud', name: '문만 남은 집', lines: feud },
  { id: 'nerodim', name: '아버지의 집으로 가는 길', battle: at(nerodim, 3, 4) },
  { id: 'zvecan', name: '책의 빈칸', lines: zvecan },
  { id: 'helena', name: '거꾸로 온 선물', lines: helena },
  { id: 'syrg', name: '문을 다 아는 손님', lines: syrg },
  { id: 'axios', name: '열쇠를 아는 손님', battle: at(axios, 4, 5) },
  { id: 'galiko', name: '냇가에서 멈춘 일', lines: galiko },
  { id: 'guests', name: '이레 동안의 손님', lines: guests },
  { id: 'voden', name: '버리고 온 천막', battle: at(voden, 5, 6) },
  { id: 'pristina', name: '말을 빌려 타고 온 황제', lines: pristina },
  { id: 'speech', name: '스물네 명과 한 사람', lines: speech },
  { id: 'must', name: '포도밭에 진 군대', lines: must },
  { id: 'ser', name: '성벽 위의 대답', battle: at(ser, 6, 7) },
  { id: 'relja', name: '날개 달린 사람', lines: relja },
  { id: 'horses', name: '걸어서 돌아온 기병', lines: horses },
  { id: 'serres', name: '길 한가운데의 열쇠', battle: at(serres, 7, 8) },
  { id: 'crown', name: '부활절의 황제', lines: crown },
  { id: 'athos', name: '발밑만 보는 사람들', lines: athos },
  { id: 'janina', name: '죽은 총독의 땅', battle: at(janina, 8, 9) },
  { id: 'law', name: '황제를 막는 줄', lines: law },
  { id: 'ships', name: '배 네 척', lines: ships },
  { id: 'bobovac', name: '바위 위의 아이', lines: bobovac },
  { id: 'novi', name: '강어귀의 새 성', battle: at(novi, 9, 10) },
  { id: 'ragusa', name: '바다 쪽 문', lines: ragusa },
  { id: 'quarrel', name: '꿈에 나오는 사람', lines: quarrel },
  { id: 'edessa', name: '한겨울의 사다리', battle: at(edessa, 10, 11) },
  { id: 'winter', name: '눈길로 나간 사람들', lines: winter },
  { id: 'quake', name: '물을 건넌 이웃', lines: quake },
  { id: 'rudnik', name: '나무로 막은 길', battle: at(rudnik, 11, 12) },
  { id: 'letters', name: '왕이라고 쓴 편지', lines: letters },
  { id: 'last', name: '세다 만 돌', lines: last },
  { id: 'today', name: '이어서 세지 못한 돌', lines: today },
];
