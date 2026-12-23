import { at } from '../battles/army.js';
import { chuheojoLast, gangjuBay, geunpumFall, imjonHold, jomul924, suoLast, ungjuGuard, unjuGate, yeonsanHold, yongjuHold } from '../battles/gyeonhwon/kingdom.js';
import { abuljin, balseongRing, daeudo, eightyMen, horseIsle, hyesan, ilmosanHold, jadoEscape, maegok, yeseongFire } from '../battles/gyeonhwon/late.js';
import { jindoIsle, wuyueShip } from '../battles/gyeonhwon/sea.js';
import { byeokjinSiege, chopal, dokgijin, najuBack, najuSeaway, samnyeonWall, seongsan, yangsanWork } from '../battles/gyeonhwon/storm.js';
import { mujuHold } from '../battles/gyeonhwon/youth.js';

// 견훤 편에서 빼어 따로 모아 둔 차례. 견훤이 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'mujuHold', name: '지훤이 지킨 무주', next: 'sahwajinFirst', battle: at(mujuHold, 29, 27.25, 'hungyeom chuheojo sangdal choipil yonggae bogae sogae neungae jonghun') },
  { id: 'wuyueShip', name: '오월로 가는 배', next: 'geumseongSiege', battle: at(wuyueShip, 50, 46.75) },
  { id: 'jindoIsle', name: '진도의 물길', next: 'geumseongSiege', battle: at(jindoIsle, 52, 45.75, 'choigyeon jihwon jonghun sogae hungyeom gimchong neungae bogae sangdal choipil') },
  { id: 'jomul924', name: '아들들의 조물성', next: 'horseSent', battle: at(jomul924, 68, 70.25, 'hungyeom choipil jonghun minhap singeom chuheojo sangdal gimhwon gwanheun gongdal') },
  { id: 'yeonsanHold', name: '연산진의 길환', next: 'jomul925', battle: at(yeonsanHold, 72, 76.25) },
  { id: 'imjonHold', name: '임존성의 형적', next: 'jomul925', battle: at(imjonHold, 77, 77.75) },
  { id: 'yongjuHold', name: '용주를 지키다', next: 'whyEast', battle: at(yongjuHold, 91, 91.25, 'hungyeom minhap aesik hyobong ubong gudo choigyeon gongdal hanjang deoksul') },
  { id: 'unjuGate', name: '운주 성주 긍준', next: 'whyEast', battle: at(unjuGate, 94, 95.75) },
  { id: 'geunpumFall', name: '근품성에서 빠져나오다', next: 'whyEast', battle: at(geunpumFall, 99, 108.25, 'choigyeon gongdal minhap deoksul hyobong hungyeom gudo hanjang aesik ubong') },
  { id: 'gangjuBay', name: '강주 바다의 윤빈', next: 'whyEast', battle: at(gangjuBay, 100, 97.5, 'hungyeom choigyeon jihwon bogae choipil gimchong neungae jonghun sogae sangdal') },
  { id: 'ungjuGuard', name: '임금을 돌려보낸 웅주', next: 'whyEast', battle: at(ungjuGuard, 103, 101.25) },
  { id: 'chuheojoLast', name: '추허조와 대야성', next: 'whyEast', battle: at(chuheojoLast, 105, 102.5) },
  { id: 'suoLast', name: '마리성의 깃발', next: 'whyEast', battle: at(suoLast, 107, 105) },
  { id: 'seongsan', name: '성산진의 색상', next: 'stormAtSea', battle: at(seongsan, 123, 123.5, 'sangdal jonghun minhap ubong hungyeom choipil hanjang gongdal gudo hyobong') },
  { id: 'byeokjinSiege', name: '이총언의 외로운 성', next: 'stormAtSea', battle: at(byeokjinSiege, 127, 128, 'sangdal hungyeom jonghun gudo choipil aesik gongdal minhap ubong hyobong') },
  { id: 'chopal', name: '초팔성의 흥종', next: 'gangjuRaid', battle: at(chopal, 130, 129.25) },
  { id: 'samnyeonWall', name: '무너지지 않는 삼년산성', next: 'oeogok', battle: at(samnyeonWall, 143, 142, 'hungyeom choigyeon gongdal minhap aesik gudo hanjang deoksul hyobong ubong') },
  { id: 'dokgijin', name: '독기진까지 쫓긴 길', next: 'oeogok', battle: at(dokgijin, 147, 157.25) },
  { id: 'yangsanWork', name: '양산에 성을 쌓는 관흔', next: 'oeogok', battle: at(yangsanWork, 149, 147.25, 'hungyeom gongdal hanjang aesik ubong gudo choigyeon minhap deoksul hyobong') },
  { id: 'najuSeaway', name: '막힌 나주 뱃길', next: 'gochangRing', battle: at(najuSeaway, 163, 169) },
  { id: 'najuBack', name: '되찾은 나주', next: 'gochangRing', battle: at(najuBack, 170, 170, 'hungyeom sangdal jonghun ubong gimchong gudo choipil gongdal choigyeon neungae') },
  { id: 'maegok', name: '등을 돌린 매곡', next: 'yearsOfRetreat', battle: at(maegok, 181, 181, 'hungyeom choigyeon minhap hanjang ubong gudo gongdal aesik deoksul hyobong') },
  { id: 'ilmosanHold', name: '일모산성을 지키다', next: 'yearsOfRetreat', battle: at(ilmosanHold, 185, 184, 'hungyeom gudo minhap hanjang hyobong choigyeon gongdal aesik deoksul ubong') },
  { id: 'yeseongFire', name: '예성강에 들어간 상귀', next: 'yearsOfRetreat', battle: at(yeseongFire, 190, 195.5, 'sangae hungyeom jonghun jihwon gimchong gudo sangdal choipil gongdal ubong') },
  { id: 'horseIsle', name: '저산도의 말 삼백 필', next: 'yearsOfRetreat', battle: at(horseIsle, 194, 199.5, 'hungyeom jonghun jihwon gudo sangae gimchong sangdal choipil gongdal ubong') },
  { id: 'daeudo', name: '대우도의 상애', next: 'yearsOfRetreat', battle: at(daeudo, 198, 202.25) },
  { id: 'balseongRing', name: '발성의 고리', next: 'yearsOfRetreat', battle: at(balseongRing, 203, 203.25, 'sangdal hungyeom choipil gudo singeom jonghun geumgang yeonggyu gwanheun') },
  { id: 'hyesan', name: '혜산성을 넘어', next: 'yearsOfRetreat', battle: at(hyesan, 206, 201, 'hungyeom choipil jonghun yeonggyu gwanheun sangdal geumdal hwangung ubong gudo') },
  { id: 'abuljin', name: '아불진의 나루', next: 'yearsOfRetreat', battle: at(abuljin, 207, 207.5, 'hungyeom choipil jonghun sodal sangdal hwangung yeonggyu gwanheun ubong gudo') },
  { id: 'eightyMen', name: '사탄에 나타난 여든 명', next: 'yearsOfRetreat', battle: at(eightyMen, 210, 208.75, 'hungyeom choipil jonghun yeonggyu gudo sangdal geumdal hwangung gwanheun ubong') },
  { id: 'jadoEscape', name: '자도에서 흩어지다', next: 'yearsOfRetreat', battle: at(jadoEscape, 212, 217.25, 'jonghun yeonggyu gwanheun gudo sangdal hungyeom choipil ubong sodal budal') },
];
