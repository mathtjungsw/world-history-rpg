import { angolpo } from './battles/yisunsin/angolpo.js';
import { busanpo } from './battles/yisunsin/busanpo.js';
import { hansando } from './battles/yisunsin/hansando.js';
import { myeongnyang } from './battles/yisunsin/myeongnyang.js';
import { noktundo } from './battles/yisunsin/noktundo.js';
import { noryang } from './battles/yisunsin/noryang.js';
import { okpo } from './battles/yisunsin/okpo.js';
import { sacheon } from './battles/yisunsin/sacheon.js';
import { eve, mother, prison, twelve } from './stories/yisunsin/fall.js';
import { childhood, plainClothes, turtleShip, upright } from './stories/yisunsin/rise.js';
import { dangpo, moonlit, narrowSea, okpoAfter, rightArm, root, smallHarbor, sortie } from './stories/yisunsin/sea.js';
import { ally, epilogue, lastNight, luck, sonMyeon, star } from './stories/yisunsin/star.js';

// 이순신 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'childhood', name: '나무 활을 멘 아이', lines: childhood },
  { id: 'upright', name: '베지 못한 오동나무', lines: upright },
  { id: 'noktundo', name: '녹둔도 전투', battle: noktundo },
  { id: 'plain-clothes', name: '흰옷의 군사', lines: plainClothes },
  { id: 'turtle-ship', name: '거북 모양의 배', lines: turtleShip },
  { id: 'sortie', name: '나아가 싸울 뿐', lines: sortie },
  { id: 'okpo', name: '옥포 해전', battle: okpo },
  { id: 'okpo-after', name: '꿈속의 노인', lines: okpoAfter },
  { id: 'sacheon', name: '사천 해전', battle: sacheon },
  { id: 'dangpo', name: '적이 오면 싸울 뿐', lines: dangpo },
  { id: 'narrow-sea', name: '견내량의 좁은 물', lines: narrowSea },
  { id: 'hansando', name: '한산도 대첩', battle: hansando },
  { id: 'small-harbor', name: '쇠로 감싼 배', lines: smallHarbor },
  { id: 'angolpo', name: '안골포 해전', battle: angolpo },
  { id: 'root', name: '적의 뿌리', lines: root },
  { id: 'busanpo', name: '부산포 해전', battle: busanpo },
  { id: 'right-arm', name: '오른팔을 잃다', lines: rightArm },
  { id: 'moonlit', name: '한산도의 달밤', lines: moonlit },
  { id: 'prison', name: '옥에 갇힌 통제사', lines: prison },
  { id: 'mother', name: '캄캄한 바닷가', lines: mother },
  { id: 'twelve', name: '아직 열두 척', lines: twelve },
  { id: 'eve', name: '죽고자 하면 산다', lines: eve },
  { id: 'myeongnyang', name: '명량 대첩', battle: myeongnyang },
  { id: 'luck', name: '하늘이 내린 행운', lines: luck },
  { id: 'son-myeon', name: '막내아들 면', lines: sonMyeon },
  { id: 'ally', name: '이야라고 불린 사람', lines: ally },
  { id: 'last-night', name: '바다에 떨어진 별', lines: lastNight },
  { id: 'noryang', name: '노량 해전', battle: noryang },
  { id: 'star', name: '내 죽음을 알리지 마라', lines: star },
  { id: 'epilogue', name: '충무', lines: epilogue },
];
