import { mission, prepareMissions } from './campaigns/group24-missions.js';
import { hwajun, seopyeong, jeoryeong, rescue, day, jangdo, sally, myo } from './stories/yisunsin/channels.js';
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
  { id: 'geonwon', name: '건원보 전투', battle: at(geonwon, 1, 1.25) },
  { id: 'josan', name: '녹둔도로 가는 길', lines: josan },
  { id: 'noktundo', name: '녹둔도 전투', battle: at(noktundo, 3, 1.5) },
  { id: 'plain-clothes', name: '흰옷의 군사', lines: plainClothes },
  { id: 'sijeon', name: '시전부락 전투', battle: at(sijeon, 4, 4.25) },
  { id: 'jeongeup', name: '정읍현감', lines: jeongeup },
  { id: 'turtle-ship', name: '거북 모양의 배', lines: turtleShip },
  { id: 'sortie', name: '나아가 싸울 뿐', lines: sortie },
  { id: 'okpo', name: '옥포 해전', battle: at(okpo, 8, 3.25) },
  { id: 'happo', name: '합포 해전', battle: at(happo, 10, 13.25) },
  { id: 'jeokjinpo', name: '적진포 해전', battle: at(jeokjinpo, 12, 15.5) },
  { id: 'okpo-after', name: '꿈속의 노인', lines: okpoAfter },
  { id: 'sacheon', name: '사천 해전', battle: at(sacheon, 15, 5.5) },
  { id: 'dangpo', name: '어깨에 박힌 탄환', lines: dangpo },
  { id: 'dangpo-battle', name: '당포 해전', battle: at(dangpoBattle, 18, 20) },
  { id: 'dangpo-after', name: '적이 오면 싸울 뿐', lines: dangpoAfter },
  { id: 'danghangpo', name: '당항포 해전', battle: at(danghangpo, 20, 23) },
  { id: 'danghang-after', name: '남겨 둔 배 한 척', lines: danghangAfter },
  { id: 'yulpo', name: '율포 해전', battle: at(yulpo, 22, 24.5) },
  { id: 'narrow-sea', name: '견내량의 좁은 물', lines: narrowSea },
  { id: 'hansando', name: '한산도 대첩', battle: at(hansando, 25, 9.75) },
  { id: 'small-harbor', name: '쇠로 감싼 배', lines: smallHarbor },
  { id: 'angolpo', name: '안골포 해전', battle: at(angolpo, 27, 9.75) },
  { id: 'root', name: '적의 뿌리', lines: root },
  { id: 'jangnimpo', name: '장림포 해전', battle: at(jangnimpo, 29, 31.5) },
  ...mission('yiHwajun', '화준구미 해전', 'dadaepo', 'bay', 'strike', '일본 수군', '물목의 지휘선', hwajun,
    '파도에 앞뒤 배가 갈라진다. 물목의 지휘선을 먼저 쳐서 뒤따르는 배에 길을 내라.'),
  { id: 'dadaepo', name: '다대포 해전', battle: at(dadaepo, 31, 36.75) },
  ...mission('yiSeopyeong', '서평포 해전', 'dadaepo', 'sea', 'pair', '일본 수군', '서평포 지휘선', seopyeong,
    '선봉을 그냥 지나치면 뒤가 위험하다. 선봉과 지휘선을 함께 끊어라.'),
  ...mission('yiJeoryeong', '절영도 해전', 'dadaepo', 'strait', 'pair', '일본 수군', '섬 앞 지휘선', jeoryeong,
    '섬을 끼고 나가 두 배를 잡는다. 작은 배가 부산 쪽으로 나갈 틈을 내 주어라.'),
  { id: 'busanpo', name: '부산포 해전', battle: at(busanpo, 35, 15.25) },
  { id: 'right-arm', name: '오른팔을 잃다', lines: rightArm },
  { id: 'ungpo', name: '웅포 해전', battle: at(ungpo, 38, 40.75) },
  ...mission('yiRescue', '웅포의 구원선', 'ungpo', 'bay', 'hold', '일본 수군', '포위선', rescue,
    '이몽구가 진도 배에 닿을 때까지 우리 배로 물목을 버틴다. 적을 따라 안쪽으로 들지 마라.'),
  { id: 'gyeonnaeryang', name: '견내량 방어전', battle: at(gyeonnaeryang, 40, 42.25) },
  { id: 'moonlit', name: '한산도의 달밤', lines: moonlit },
  { id: 'danghang-again', name: '두 번째 당항포 해전', battle: at(danghangAgain, 43, 49) },
  { id: 'letter', name: '돌아가라는 글', lines: letter },
  { id: 'jangmunpo', name: '장문포 해전', battle: at(jangmunpo, 47, 44.5) },
  { id: 'jealousy', name: '땅에 꽂힌 글', lines: jealousy },
  { id: 'prison', name: '옥에 갇힌 통제사', lines: prison },
  { id: 'mother', name: '캄캄한 바닷가', lines: mother },
  { id: 'twelve', name: '아직 열두 척', lines: twelve },
  { id: 'eoran', name: '어란포 해전', battle: at(eoran, 48, 50.25, 'anwi songyeojong gimeungham') },
  { id: 'baeseol', name: '달아난 장수', lines: baeseol },
  ...mission('yiDay', '벽파진의 낮 추격전', 'byeokpajin', 'sea', 'strike', '일본 수군', '정찰 지휘선', day,
    '먼저 나온 적의 지휘선을 노려라. 빈자리를 보고도 뒷배가 오지 못하도록.'),
  { id: 'byeokpajin', name: '벽파진 해전', battle: at(byeokpajin, 50, 50.5) },
  { id: 'eve', name: '죽고자 하면 산다', lines: eve },
  { id: 'myeongnyang', name: '명량 대첩', battle: at(myeongnyang, 53, 25.25) },
  { id: 'luck', name: '하늘이 내린 행운', lines: luck },
  { id: 'son-myeon', name: '막내아들 면', lines: sonMyeon },
  { id: 'ally', name: '이야라고 불린 사람', lines: ally },
  { id: 'jeorido', name: '절이도 해전', battle: at(jeorido, 54, 52.5, 'yuhyeong gimeungham songhuirip hwangsedeuk') },
  { id: 'cup', name: '집어 던진 술잔', lines: cup },
  ...mission('yiJangdo', '장도 해전', 'yegyo', 'bay', 'strike', '일본 수군', '장도 지휘선', jangdo,
    '성 동쪽 장도의 지휘선을 쳐라. 포로가 있을 수 있으니 물에 든 사람을 잘 살펴라.'),
  ...mission('yiSally', '왜교성 앞 수륙 합공', 'yegyo', 'sea', 'pair', '일본 수군', '수채 지휘선', sally,
    '우리가 선봉이다. 적의 앞배와 지휘선을 쳐서 뒤따르는 배들이 성 앞까지 들어오게 하라.'),
  { id: 'yegyo', name: '순천 왜교성 전투', battle: at(yegyo, 55, 57.5) },
  ...mission('yiMyo', '묘도 앞 봉쇄전', 'yegyo', 'strait', 'hold', '일본 수군', '돌파 지휘선', myo,
    '배 사이를 벌리지 마라. 물목을 지키며 성에서 나오는 배를 되돌려 보내라.'),
  { id: 'last-night', name: '바다에 떨어진 별', lines: lastNight },
  { id: 'noryang', name: '노량 해전', battle: at(noryang, 56, 27.5) },
  { id: 'star', name: '내 죽음을 알리지 마라', lines: star },
  { id: 'epilogue', name: '충무', lines: epilogue },
];

prepareMissions(steps);
