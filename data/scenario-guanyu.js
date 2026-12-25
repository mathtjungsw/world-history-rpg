import { at } from './battles/army.js';
import { beihaiSiege, daxingBlade, hulaoGate, snowWangzhong, warmWine } from './battles/guanyu/oath.js';
import { hanjinShips, huarongBlade } from './battles/guanyu/river.js';
import { donglingPass, luoyangArrow, stationFire, templeAmbush, threeDrums, yanjinBlade, yellowFerry } from './battles/guanyu/road.js';
import { fancheng, maicheng, qingni, sevenArmies, sizhong } from './battles/liubei/fall.js';
import { baimaYan, changshaGate, cutRoad } from './battles/liubei/jing.js';
import { guanyuShallows } from './battles/liubei/shu.js';
import { chezhouGate, xiapiHill } from './battles/liubei/xu.js';
import { beardLetter, boarDream, boneScrape, humbleLetter, ifThatHunt, openRoad, singleBlade, templeLamp, tigerDaughter, twoGraves, whiteClothes } from './stories/guanyu/river.js';
import { answerToZhangliao, besideBrother, cupStillWarm, hubanCandle, huntAtXu, monkSword, mountedArcher, redHareGift, robeOnBlade, saltLake, sealedGifts, sleeplessReunion, threePromises, wifeOfQin } from './stories/guanyu/road.js';

// 관우 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 관우가 직접 싸우거나 지휘한 전투만 넣었고, 열한 개는 유비 편에서 만든 전투를 다시 쓴다.
export const steps = [
  { id: 'saltLake', name: '소금 못을 떠난 사람', lines: saltLake },
  { id: 'besideBrother', name: '하루 종일 곁에 서서', lines: besideBrother },
  { id: 'daxingBlade', name: '대흥산의 첫 칼', battle: at(daxingBlade, 2, 1.5) },
  { id: 'mountedArcher', name: '이름 없는 마궁수', lines: mountedArcher },
  { id: 'warmWine', name: '식지 않은 술', battle: at(warmWine, 3, 1.5) },
  { id: 'cupStillWarm', name: '아직 따뜻한 잔', lines: cupStillWarm },
  { id: 'hulaoGate', name: '여포를 둘러싼 세 사람', battle: at(hulaoGate, 5, 4.25, 'gongsunzan jianyong caocao kongrong') },
  { id: 'beihaiSiege', name: '북해의 누런 물결', battle: at(beihaiSiege, 7, 5.5, 'taishici liubei kongrong jianyong zhangfei') },
  { id: 'wifeOfQin', name: '하비에서 한 부탁', lines: wifeOfQin },
  { id: 'huntAtXu', name: '허도의 사냥터', lines: huntAtXu },
  { id: 'chezhouGate', name: '차주의 성문', battle: at(chezhouGate, 9, 8.75, 'mizhu chendao sunqian chendeng zhangfei jianyong xiahoubo') },
  { id: 'snowWangzhong', name: '눈 속에 거둔 칼', battle: at(snowWangzhong, 13, 10.25) },
  { id: 'xiapiHill', name: '하비에 홀로 남은 관우', battle: at(xiapiHill, 15, 9.75) },
  { id: 'threePromises', name: '세 가지 약속', lines: threePromises },
  { id: 'redHareGift', name: '낡은 옷과 붉은 말', lines: redHareGift },
  { id: 'answerToZhangliao', name: '장료의 물음', lines: answerToZhangliao },
  { id: 'baimaYan', name: '만 군사 속의 안량', battle: at(baimaYan, 16, 12.75) },
  { id: 'yanjinBlade', name: '황하 기슭의 문추', battle: at(yanjinBlade, 18, 14.5) },
  { id: 'sealedGifts', name: '봉해 두고 간 선물', lines: sealedGifts },
  { id: 'robeOnBlade', name: '칼끝으로 받은 비단옷', lines: robeOnBlade },
  { id: 'donglingPass', name: '첫째 관문, 동령관', battle: at(donglingPass, 18, 15.25) },
  { id: 'luoyangArrow', name: '둘째 관문, 낙양의 화살', battle: at(luoyangArrow, 20, 18) },
  { id: 'monkSword', name: '스님의 계도', lines: monkSword },
  { id: 'templeAmbush', name: '셋째 관문, 휘장 뒤의 칼', battle: at(templeAmbush, 22, 17.5) },
  { id: 'hubanCandle', name: '등잔 아래의 책', lines: hubanCandle },
  { id: 'stationFire', name: '넷째 관문, 형양의 불', battle: at(stationFire, 23, 21.75, 'huban pujing huhua liaohua sunqian zhoucang') },
  { id: 'yellowFerry', name: '다섯째 관문, 황하 나루', battle: at(yellowFerry, 25, 24.25) },
  { id: 'threeDrums', name: '북소리 세 번', battle: at(threeDrums, 28, 28) },
  { id: 'sleeplessReunion', name: '부러진 북채', lines: sleeplessReunion },
  { id: 'hanjinShips', name: '한진에 닿은 배', battle: at(hanjinShips, 31, 30.25, 'liuqi zhaoyun zhangfei zhugeliang jianyong chendao liufeng') },
  { id: 'ifThatHunt', name: '그날 사냥터에서', lines: ifThatHunt },
  { id: 'huarongBlade', name: '화용도의 길목', battle: at(huarongBlade, 32, 26.25) },
  { id: 'openRoad', name: '열어 준 길', lines: openRoad },
  { id: 'cutRoad', name: '끊어진 북쪽 길', battle: at(cutRoad, 33, 28.75, 'guanping mifang chendao liufeng jianyong') },
  { id: 'changshaGate', name: '장사의 늙은 활', battle: at(changshaGate, 34, 33.5, 'guanping liufeng chendao jianyong yiji mifang liaohua') },
  { id: 'beardLetter', name: '수염에게 온 편지', lines: beardLetter },
  { id: 'qingni', name: '심구의 뱃길', battle: at(qingni, 36, 32.75) },
  { id: 'guanyuShallows', name: '관우의 여울', battle: at(guanyuShallows, 37, 34.75) },
  { id: 'singleBlade', name: '칼 한 자루의 만남', lines: singleBlade },
  { id: 'tigerDaughter', name: '거절한 혼담', lines: tigerDaughter },
  { id: 'boneScrape', name: '뼈를 긁는 소리', lines: boneScrape },
  { id: 'boarDream', name: '발을 무는 돼지', lines: boarDream },
  { id: 'sevenArmies', name: '물에 잠긴 일곱 군', battle: at(sevenArmies, 38, 36.75, 'guanping liaohua zhaolei xiahoulan zhoucang') },
  { id: 'humbleLetter', name: '공손한 편지', lines: humbleLetter },
  { id: 'fancheng', name: '몇 판만 남은 번성', battle: at(fancheng, 40, 37.25) },
  { id: 'sizhong', name: '네 무덤의 서황', battle: at(sizhong, 41, 33.25, 'guanping liaohua zhaolei xiahoulan zhoucang') },
  { id: 'whiteClothes', name: '흰옷 입은 뱃사공', lines: whiteClothes },
  { id: 'maicheng', name: '맥성에서 나가는 길', battle: at(maicheng, 42, 36) },
  { id: 'twoGraves', name: '제후의 예로 묻힌 사람', lines: twoGraves },
  { id: 'templeLamp', name: '사당의 등불', lines: templeLamp },
];
