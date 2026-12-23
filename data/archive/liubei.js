import { at } from '../battles/army.js';
import { fancheng, huangyuanRevolt, maicheng, qingni, sevenArmies, shangyongLost, sizhong, wuzigui, yidao, yongan } from '../battles/liubei/fall.js';
import { bajun, emptyCamp, fangling, mamingge, shangyong, wakou, xiabian, xindao, zizhong } from '../battles/liubei/han.js';
import { baimaYan, changshaGate, cutRoad, guiyang, jianglingRear } from '../battles/liubei/jing.js';
import { deyang, guanyuShallows, jiameng, jiangyang, jiangzhou, riverAdou } from '../battles/liubei/shu.js';
import { xiapiHill, xiapiNight } from '../battles/liubei/xu.js';
import { boneScrape, headlessGeneral } from '../stories/liubei/king.js';

// 유비 편에서 빼어 따로 모아 둔 차례. 유비가 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'xiapiNight', name: '장비가 잃은 하비', next: 'shiting', battle: at(xiapiNight, 25, 30) },
  { id: 'xiapiHill', name: '하비에 홀로 남은 관우', next: 'guanyuTaken', battle: at(xiapiHill, 63, 57.5, 'mizhu guanping chendeng xiahoubo') },
  { id: 'baimaYan', name: '만 군사 속의 안량', next: 'guanyuTaken', battle: at(baimaYan, 64, 61.75) },
  { id: 'cutRoad', name: '끊어진 북쪽 길', next: 'wuling', battle: at(cutRoad, 98, 94, 'mifang chendao jianyong liufeng guanping') },
  { id: 'jianglingRear', name: '강릉성 뒤편', next: 'wuling', battle: at(jianglingRear, 99, 99, 'zhoutai chendao lusu zhaolei lingtong ganning liufeng') },
  { id: 'changshaGate', name: '장사의 늙은 활', next: 'lingling', battle: at(changshaGate, 103, 105, 'guanping liufeng chendao jianyong yiji mifang liaohua') },
  { id: 'guiyang', name: '계양의 조범', next: 'lingling', battle: at(guiyang, 107, 107.75) },
  { id: 'riverAdou', name: '강 위의 아두', next: 'banquetFu', battle: at(riverAdou, 114, 113.25) },
  { id: 'jiameng', name: '곽준의 한 해', next: 'luocheng', battle: at(jiameng, 128, 130.75) },
  { id: 'qingni', name: '심구의 뱃길', next: 'luocheng', battle: at(qingni, 131, 129.75) },
  { id: 'jiangzhou', name: '강주의 엄안', next: 'luochengFall', battle: at(jiangzhou, 140, 136) },
  { id: 'headlessGeneral', name: '머리 잘리는 장군', next: 'luochengFall', lines: headlessGeneral },
  { id: 'jiangyang', name: '조운의 바깥 물길', next: 'luochengFall', battle: at(jiangyang, 140, 138, 'liufeng mifang liaohua chendao') },
  { id: 'deyang', name: '덕양 길의 장예', next: 'luochengFall', battle: at(deyang, 143, 139.25, 'zhugeliang liufeng chendao mifang leitong') },
  { id: 'guanyuShallows', name: '관우의 여울', next: 'guangshi', battle: at(guanyuShallows, 150, 148.25, 'guanping zhoucang liaohua mifang xiahoulan liufeng') },
  { id: 'bajun', name: '파군을 되찾다', next: 'guangshi', battle: at(bajun, 151, 150.25) },
  { id: 'wakou', name: '좁은 산길의 장합', next: 'guangshi', battle: at(wakou, 154, 155.75, 'leitong weiyan wulan chendao huangquan yanyan') },
  { id: 'xiabian', name: '돌아오지 못한 하변', next: 'guangshi', battle: at(xiabian, 157, 153.25) },
  { id: 'mamingge', name: '마명각의 잔도', next: 'guangshi', battle: at(mamingge, 158, 147.75) },
  { id: 'emptyCamp', name: '온몸이 담력', next: 'arrowRain', battle: at(emptyCamp, 164, 160.75, 'zhangzhu zhangyiBogong weiyan liufeng chendao') },
  { id: 'fangling', name: '방릉으로 간 맹달', next: 'kingHanzhong', battle: at(fangling, 170, 166.5, 'lifu chendao xiahoulan mifang') },
  { id: 'shangyong', name: '상용으로 간 유봉', next: 'kingHanzhong', battle: at(shangyong, 172, 174.75, 'lifu xiahoulan zhangzhu chendao') },
  { id: 'boneScrape', name: '뼈를 긁는 소리', next: 'fanchengNews', lines: boneScrape },
  { id: 'sevenArmies', name: '물에 잠긴 일곱 군', next: 'fanchengNews', battle: at(sevenArmies, 174, 176.25) },
  { id: 'fancheng', name: '몇 판만 남은 번성', next: 'fanchengNews', battle: at(fancheng, 181, 179) },
  { id: 'zizhong', name: '5천으로 수만을', next: 'fanchengNews', battle: at(zizhong, 183, 179) },
  { id: 'sizhong', name: '네 무덤의 서황', next: 'fanchengNews', battle: at(sizhong, 184, 179) },
  { id: 'maicheng', name: '맥성에서 나가는 길', next: 'fanchengNews', battle: at(maicheng, 185, 180.5, 'liaohua zhoucang zhaolei') },
  { id: 'shangyongLost', name: '버림받은 상용', next: 'featherCanopy', battle: at(shangyongLost, 186, 180, 'zhangzhu lifu chendao xiahoulan') },
  { id: 'xindao', name: '신도현의 에움', next: 'featherCanopy', battle: at(xindao, 188, 189) },
  { id: 'wuzigui', name: '무협을 나서다', next: 'xiaoting', battle: at(wuzigui, 192, 189.25, 'furong chenshi shamoke xiangchong zhaorong zhangnan') },
  { id: 'yidao', name: '이도에 갇힌 손환', next: 'xiaoting', battle: at(yidao, 193, 193.75) },
  { id: 'yongan', name: '영안에 온 조운', next: 'huangquanLoyal', battle: at(yongan, 204, 201, 'mazhong wuban zhaorong chenshi zhangyiBogong liyan xiangchong') },
  { id: 'huangyuanRevolt', name: '남안협의 황원', next: 'baidiWill', battle: at(huangyuanRevolt, 206, 207) },
];
