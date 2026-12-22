import { at } from './battles/army.js';
import { angolpo } from './battles/yisunsin/angolpo.js';
import { busanpo } from './battles/yisunsin/busanpo.js';
import { hansando } from './battles/yisunsin/hansando.js';
import { danghangpo, dadaepo, dangpoBattle, happo, jangnimpo, jeokjinpo, yulpo } from './battles/yisunsin/imjin.js';
import {
  byeokpajin, danghangAgain, eoran, gyeonnaeryang, jangmunpo, jeorido, ungpo, yegyo,
} from './battles/yisunsin/later.js';
import { myeongnyang } from './battles/yisunsin/myeongnyang.js';
import { noktundo } from './battles/yisunsin/noktundo.js';
import { geonwon, sijeon } from './battles/yisunsin/north.js';
import { noryang } from './battles/yisunsin/noryang.js';
import { okpo } from './battles/yisunsin/okpo.js';
import { sacheon } from './battles/yisunsin/sacheon.js';
import { baeseol, eve, mother, prison, twelve } from './stories/yisunsin/fall.js';
import { childhood, jeongeup, josan, plainClothes, turtleShip, upright } from './stories/yisunsin/rise.js';
import {
  danghangAfter, dangpo, dangpoAfter, jealousy, letter, moonlit, narrowSea, okpoAfter, rightArm, root, smallHarbor, sortie,
} from './stories/yisunsin/sea.js';
import { ally, cup, epilogue, lastNight, luck, sonMyeon, star } from './stories/yisunsin/star.js';

// 이순신 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'childhood', name: '나무 활을 멘 아이', lines: childhood },
  { id: 'upright', name: '베지 못한 오동나무', lines: upright },
  { id: 'geonwon', name: '건원보 전투', battle: at(geonwon, 1, 2) },
  { id: 'josan', name: '녹둔도로 가는 길', lines: josan },
  { id: 'noktundo', name: '녹둔도 전투', battle: at(noktundo, 4, 2.25) },
  { id: 'plain-clothes', name: '흰옷의 군사', lines: plainClothes },
  { id: 'sijeon', name: '시전부락 전투', battle: at(sijeon, 6, 7.5) },
  { id: 'jeongeup', name: '정읍현감', lines: jeongeup },
  { id: 'turtle-ship', name: '거북 모양의 배', lines: turtleShip },
  { id: 'sortie', name: '나아가 싸울 뿐', lines: sortie },
  { id: 'okpo', name: '옥포 해전', battle: at(okpo, 10, 5.75) },
  { id: 'happo', name: '합포 해전', battle: at(happo, 13, 18.5) },
  { id: 'jeokjinpo', name: '적진포 해전', battle: at(jeokjinpo, 17, 22.25) },
  { id: 'okpo-after', name: '꿈속의 노인', lines: okpoAfter },
  { id: 'sacheon', name: '사천 해전', battle: at(sacheon, 22, 13.5) },
  { id: 'dangpo', name: '어깨에 박힌 탄환', lines: dangpo },
  { id: 'dangpo-battle', name: '당포 해전', battle: at(dangpoBattle, 25, 28.25) },
  { id: 'dangpo-after', name: '적이 오면 싸울 뿐', lines: dangpoAfter },
  { id: 'danghangpo', name: '당항포 해전', battle: at(danghangpo, 30, 34.5) },
  { id: 'danghang-after', name: '남겨 둔 배 한 척', lines: danghangAfter },
  { id: 'yulpo', name: '율포 해전', battle: at(yulpo, 35, 39.25) },
  { id: 'narrow-sea', name: '견내량의 좁은 물', lines: narrowSea },
  { id: 'hansando', name: '한산도 대첩', battle: at(hansando, 41, 27.75) },
  { id: 'small-harbor', name: '쇠로 감싼 배', lines: smallHarbor },
  { id: 'angolpo', name: '안골포 해전', battle: at(angolpo, 44, 27) },
  { id: 'root', name: '적의 뿌리', lines: root },
  { id: 'jangnimpo', name: '장림포 해전', battle: at(jangnimpo, 48, 52) },
  { id: 'dadaepo', name: '다대포 해전', battle: at(dadaepo, 52, 58) },
  { id: 'busanpo', name: '부산포 해전', battle: at(busanpo, 57, 36.75) },
  { id: 'right-arm', name: '오른팔을 잃다', lines: rightArm },
  { id: 'ungpo', name: '웅포 해전', battle: at(ungpo, 61, 66.25) },
  { id: 'gyeonnaeryang', name: '견내량 방어전', battle: at(gyeonnaeryang, 67, 71) },
  { id: 'moonlit', name: '한산도의 달밤', lines: moonlit },
  { id: 'danghang-again', name: '두 번째 당항포 해전', battle: at(danghangAgain, 74, 80.25) },
  { id: 'letter', name: '돌아가라는 글', lines: letter },
  { id: 'jangmunpo', name: '장문포 해전', battle: at(jangmunpo, 78, 78.75) },
  { id: 'jealousy', name: '땅에 꽂힌 글', lines: jealousy },
  { id: 'prison', name: '옥에 갇힌 통제사', lines: prison },
  { id: 'mother', name: '캄캄한 바닷가', lines: mother },
  { id: 'twelve', name: '아직 열두 척', lines: twelve },
  { id: 'eoran', name: '어란포 해전', battle: at(eoran, 81, 85.25) },
  { id: 'baeseol', name: '달아난 장수', lines: baeseol },
  { id: 'byeokpajin', name: '벽파진 해전', battle: at(byeokpajin, 84, 84) },
  { id: 'eve', name: '죽고자 하면 산다', lines: eve },
  { id: 'myeongnyang', name: '명량 대첩', battle: at(myeongnyang, 87, 63, 'songyeojong songhuirip nadaeyong gimeungham yuhyeong') },
  { id: 'luck', name: '하늘이 내린 행운', lines: luck },
  { id: 'son-myeon', name: '막내아들 면', lines: sonMyeon },
  { id: 'ally', name: '이야라고 불린 사람', lines: ally },
  { id: 'jeorido', name: '절이도 해전', battle: at(jeorido, 89, 87, 'yuhyeong gimeungham songhuirip hwangsedeuk') },
  { id: 'cup', name: '집어 던진 술잔', lines: cup },
  { id: 'yegyo', name: '순천 왜교성 전투', battle: at(yegyo, 91, 95, 'yuhyeong songhuirip deungjaryong anwi uineung gimeungham songyeojong nadaeyong') },
  { id: 'last-night', name: '바다에 떨어진 별', lines: lastNight },
  { id: 'noryang', name: '노량 해전', battle: at(noryang, 94, 68.25) },
  { id: 'star', name: '내 죽음을 알리지 마라', lines: star },
  { id: 'epilogue', name: '충무', lines: epilogue },
];
