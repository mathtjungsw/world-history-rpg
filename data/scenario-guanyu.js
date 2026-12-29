import { mission, prepareMissions } from './campaigns/group28-missions.js';
import { adapted } from './stories/lines.js';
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
  ...mission('gyXiapiWall','하비성 밖의 군막','chezhouGate','fort','hold','여포군','하비 출격대',[
    adapted(null,'하비에 내려앉은 겨울 안개에 망루가 잠겼다. 불을 쬐던 관우는 성문 쪽에서 들린 소리에 몸을 일으켰다.',{scene:'hanCamp'}),
    adapted('liubei','그 안의 누가 살아 나올지, 그 뒤에는 어느 편에 서게 될지 우리가 어찌 알겠는가.'),
    adapted('guanyu','오늘 지킬 곳은 이 군막 앞이오. 안개가 걷히면 도로 뵙지요.'),
  ],'출격한 여포군을 저지하고 포위 진영을 지키시오.'),
  { id: 'wifeOfQin', name: '하비에서 한 부탁', lines: wifeOfQin },
  { id: 'huntAtXu', name: '허도의 사냥터', lines: huntAtXu },
  { id: 'chezhouGate', name: '차주의 성문', battle: at(chezhouGate, 9, 8.75, 'mizhu chendao sunqian chendeng zhangfei jianyong xiahoubo') },
  { id: 'snowWangzhong', name: '눈 속에 거둔 칼', battle: at(snowWangzhong, 13, 10.25) },
  { id: 'xiapiHill', name: '하비에 홀로 남은 관우', battle: at(xiapiHill, 15, 9.75) },
  { id: 'threePromises', name: '세 가지 약속', lines: threePromises },
  { id: 'redHareGift', name: '낡은 옷과 붉은 말', lines: redHareGift },
  { id: 'answerToZhangliao', name: '장료의 물음', lines: answerToZhangliao },
  ...mission('gyBaimaRide','백마까지 십여 리','baimaYan','plain','beat','원소군','길목 경계대',[
    adapted(null,'연진에 적을 묶어 둔 사이 조조군은 짐을 가볍게 하고 백마로 달렸다. 맨 앞에 두 장수가 나란히 섰다.',{scene:'hanTentNight'}),
    adapted('zhangliao','백마가 가깝소. 저쪽에서도 이제는 우리를 볼 수 있겠지.'),
    adapted('guanyu','내가 앞길을 트겠소. 문원은 내 말이 어디로 가는지 지켜봐 주오.'),
  ],'안량의 진영까지 이르는 길을 여시오.'),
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
  ...mission('gyHanjin','다시 한진에서','cutRoad','river','hold','조조군','서황과 만총의 부대',[
    adapted(null,'피란길에 배를 댔던 한진 나루였다. 물이 빠져 드러난 돌 위에 서황과 만총의 깃발이 섰다.',{scene:'xiakouShips'}),
    adapted('guanping','처음 여기에 왔을 땐 배에 한 사람이라도 더 태우려 고삐까지 풀어 버렸지요.'),
    adapted('guanyu','그래. 이번에는 저들이 누구를 강 건너로 보내려는지 보자꾸나.'),
  ],'한진의 물길을 두고 적의 공세를 버텨 내라.'),
  { id: 'changshaGate', name: '장사의 늙은 활', battle: at(changshaGate, 34, 33.5, 'guanping liufeng chendao jianyong yiji mifang liaohua') },
  { id: 'qingni', name: '심구의 뱃길', battle: at(qingni, 36, 32.75) },
  { id: 'beardLetter', name: '수염에게 온 편지', lines: beardLetter },
  { id: 'guanyuShallows', name: '관우의 여울', battle: at(guanyuShallows, 37, 34.75) },
  { id: 'singleBlade', name: '칼 한 자루의 만남', lines: singleBlade },
  { id: 'tigerDaughter', name: '거절한 혼담', lines: tigerDaughter },
  { id: 'boneScrape', name: '뼈를 긁는 소리', lines: boneScrape },
  { id: 'boarDream', name: '발을 무는 돼지', lines: boarDream },
  ...mission('gyPangArrow','흰 말을 탄 궁수','sizhong','plain','hold','조조군','방덕의 선봉',[
    adapted(null,'한수에 가을물이 차기 전이었다. 번성 밖에서 흰 말이 달릴 때마다 관우의 병사들이 몸을 낮췄다.',{scene:'hanCamp'}),
    adapted('guanping','저 말에 탄 자가 다시 활을 잡았습니다!'),
    adapted('guanyu','말의 빛깔에 온 대열이 매달렸다가는 그 뒤에서 오는 창을 놓친다.'),
  ],'방덕의 공세를 버티고 진영을 수습하라.'),
  ...mission('gyDike','높은 둑을 향한 뱃머리','sevenArmies','river','pair','조조군','둑 위의 수비대',[
    adapted(null,'한수가 넘치자 어제의 길은 물에 잠기고, 조금 높은 둑이 섬이 되었다. 물살을 비껴 노를 젓는 병사들 머리 위로 화살이 날았다.',{scene:'fanchengFlood'}),
    adapted('guanping','물 위에 선 사람들은 모두 저 둑을 보고 있습니다.'),
    adapted('guanyu','물이 불었다고 활시위까지 풀린 건 아니다. 뱃머리를 한꺼번에 돌리지 마라.'),
  ],'둑에서 버티는 두 부대를 무너뜨려라.'),
  { id: 'sevenArmies', name: '물에 잠긴 일곱 군', battle: at(sevenArmies, 38, 36.75, 'guanping liaohua zhaolei xiahoulan zhoucang') },
  { id: 'humbleLetter', name: '공손한 편지', lines: humbleLetter },
  { id: 'fancheng', name: '몇 판만 남은 번성', battle: at(fancheng, 40, 37.25) },
  ...mission('gyXiangyang','한수 남쪽의 포위망','fancheng','fort','hold','조조군','여상의 양양 수비대',[
    adapted(null,'번성에서 강을 건너온 전령이 신발을 벗어 물을 쏟았다. 양양 쪽의 포위를 풀 것인가 묻는 편지가 손에 들려 있었다.',{scene:'hanCamp'}),
    adapted('guanping','강 한쪽만 지키면 병력을 더 모을 수 있습니다.'),
    adapted('guanyu','그 한쪽에 배를 대고 적이 건너오면 어찌하겠느냐. 오늘은 양쪽의 불을 다 밝혀라.'),
  ],'양양 성벽 밖 포위망을 유지하라.'),
  { id: 'sizhong', name: '네 무덤의 서황', battle: at(sizhong, 41, 33.25, 'guanping liaohua zhaolei xiahoulan zhoucang') },
  ...mission('gyRetreat','쫓겨 들어간 포위망','sizhong','grove','hold','조조군','서황의 추격대',[
    adapted(null,'포위선을 지키려고 팠던 구덩이와 사슴뿔처럼 얽은 나무가 거꾸로 길을 막았다. 서황의 군대가 등을 바짝 따라왔다.',{scene:'whiteSails'}),
    adapted('guanping','우리 손으로 만든 길인데도 앞이 막혔습니다!'),
    adapted('guanyu','말에서 내려라. 보병이 빠져나가기도 전에 말부터 들이밀 작정이냐.'),
  ],'추격을 버티며 번성에서 병력을 거두어라.'),
  { id: 'whiteClothes', name: '흰옷 입은 뱃사공', lines: whiteClothes },
  { id: 'maicheng', name: '맥성에서 나가는 길', battle: at(maicheng, 42, 36) },
  { id: 'twoGraves', name: '제후의 예로 묻힌 사람', lines: twoGraves },
  { id: 'templeLamp', name: '사당의 등불', lines: templeLamp },
];
prepareMissions(steps);
