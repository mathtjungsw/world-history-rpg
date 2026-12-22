import { at } from './battles/army.js';
import { dalan } from './battles/genghis/dalan.js';
import {
  alashai, bamiyan, bukhara, huailai, huihepu, keyimen, lingzhou, otrar, samarkand, taliqan, termez, yehuling,
} from './battles/genghis/empires.js';
import { indus } from './battles/genghis/indus.js';
import { jejeer } from './battles/genghis/jejeer.js';
import { juyong } from './battles/genghis/juyong.js';
import { kharakhaljid } from './battles/genghis/kharakhaljid.js';
import { koiten } from './battles/genghis/koiten.js';
import { merkit } from './battles/genghis/merkit.js';
import { naqu } from './battles/genghis/naqu.js';
import { buyiruk, hulaan, irtysh, jurkin, karadal, nemurges, onan, ulja } from './battles/genghis/tribes.js';
import {
  anda, arrowWound, ashes, cliff, epilogue, farewell, goldenBuddha, greatKhan, heirs, ironGate, lastRide, leap, longBeard, naya, parwan, unicorn,
  westward, wildFox,
} from './stories/genghis/empire.js';
import { abandoned, cangue, childhood, eightHorses, khan, moonlight, sableCoat } from './stories/genghis/rise.js';
import {
  archer, baljuna, cartWheel, emptyFires, falseFeast, gurkhan, jelmeNight, kettles, manyFires, silverCradle, threeDays,
} from './stories/genghis/war.js';

// 칭기즈 칸 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'childhood', name: '핏덩이를 쥔 아이', lines: childhood },
  { id: 'abandoned', name: '그림자밖에 벗이 없다', lines: abandoned },
  { id: 'cangue', name: '양털 수레', lines: cangue },
  { id: 'eight-horses', name: '여덟 마리의 말', lines: eightHorses },
  { id: 'sable-coat', name: '검은담비 외투', lines: sableCoat },
  { id: 'merkit', name: '메르키트 야습', battle: at(merkit, 1, 0) },
  { id: 'moonlight', name: '달빛 아래에서', lines: moonlight },
  { id: 'khan', name: '칭기즈 칸', lines: khan },
  { id: 'dalan', name: '달란 발주트 전투', battle: at(dalan, 3, 0) },
  { id: 'kettles', name: '꺾은 화살', lines: kettles },
  { id: 'ulja', name: '울자강 전투', battle: at(ulja, 7, 12.5, 'khasar jelme huildar dodai boorchu jurchedei belgutei subutai khubilai') },
  { id: 'silver-cradle', name: '은 요람과 금고리', lines: silverCradle },
  { id: 'jurkin', name: '주르킨 전투', battle: at(jurkin, 10, 11.5) },
  { id: 'gurkhan', name: '열한 부족의 맹세', lines: gurkhan },
  { id: 'koiten', name: '쿠이텐 전투', battle: at(koiten, 14, 6.75, 'khasar mukhali jurchedei subutai boorchu belgutei huildar khubilai dodai') },
  { id: 'onan', name: '오논강 전투', battle: at(onan, 16, 20.25) },
  { id: 'jelme-night', name: '젤메의 밤', lines: jelmeNight },
  { id: 'archer', name: '화살을 쏜 사람', lines: archer },
  { id: 'nemurges', name: '달란 네무르게스 전투', battle: at(nemurges, 21, 23, 'mukhali jurchedei subutai khubilai chilaun borokhul jebe khasar huildar jelme') },
  { id: 'cart-wheel', name: '수레바퀴의 높이', lines: cartWheel },
  { id: 'buyiruk', name: '키질바시 호수 전투', battle: at(buyiruk, 24, 26.5) },
  { id: 'empty-fires', name: '빈 모닥불', lines: emptyFires },
  { id: 'hulaan', name: '홀라안 쿠트 구원전', battle: at(hulaan, 28, 26, 'chilaun jebe khasar mukhali borokhul jurchedei') },
  { id: 'false-feast', name: '거짓 잔치', lines: falseFeast },
  { id: 'kharakhaljid', name: '카라칼지드 사막 전투', battle: at(kharakhaljid, 29, 18) },
  { id: 'baljuna', name: '발주나의 흙탕물', lines: baljuna },
  { id: 'jejeer', name: '제제에르 산의 기습', battle: at(jejeer, 32, 18.25) },
  { id: 'three-days', name: '사흘을 싸운 사람', lines: threeDays },
  { id: 'many-fires', name: '별보다 많은 불', lines: manyFires },
  { id: 'naqu', name: '나쿠 절벽 전투', battle: at(naqu, 38, 17.5) },
  { id: 'cliff', name: '절벽의 아침', lines: cliff },
  { id: 'karadal', name: '카라달 후자우르 전투', battle: at(karadal, 43, 48) },
  { id: 'naya', name: '거짓 없는 사람', lines: naya },
  { id: 'irtysh', name: '이르티시강 전투', battle: at(irtysh, 49, 50.25) },
  { id: 'anda', name: '안다의 마지막', lines: anda },
  { id: 'great-khan', name: '아홉 꼬리의 흰 깃발', lines: greatKhan },
  { id: 'golden-buddha', name: '사막 너머의 나라', lines: goldenBuddha },
  { id: 'keyimen', name: '극이문 전투', battle: at(keyimen, 54, 58.75, 'jurchedei chilaun dodai jafar jebe subutai mukhali boorchu khasar borokhul') },
  { id: 'wild-fox', name: '무너진 둑', lines: wildFox },
  { id: 'yehuling', name: '야호령 전투', battle: at(yehuling, 60, 62.5, 'jurchedei boorchu khubilai khasar borokhul jafar jebe subutai chilaun tolui') },
  { id: 'huihepu', name: '회하보 전투', battle: at(huihepu, 64, 78.5, 'jurchedei khasar chilaun jafar mukhali tolui subutai boorchu khubilai dodai') },
  { id: 'arrow-wound', name: '서경의 화살', lines: arrowWound },
  { id: 'huailai', name: '회래 전투', battle: at(huailai, 67, 70.75) },
  { id: 'iron-gate', name: '쇳물로 막은 문', lines: ironGate },
  { id: 'juyong', name: '거용관 전투', battle: at(juyong, 75, 49.5) },
  { id: 'long-beard', name: '긴 수염의 선비', lines: longBeard },
  { id: 'heirs', name: '네 아들', lines: heirs },
  { id: 'otrar', name: '오트라르 공성전', battle: at(otrar, 81, 87) },
  { id: 'westward', name: '서쪽으로', lines: westward },
  { id: 'bukhara', name: '부하라 추격전', battle: at(bukhara, 87, 89.75) },
  { id: 'samarkand', name: '사마르칸트 전투', battle: at(samarkand, 92, 94.25) },
  { id: 'ashes', name: '잿더미가 된 도시', lines: ashes },
  { id: 'termez', name: '테르메즈 공성전', battle: at(termez, 96, 104.75, 'jelme ogedei chucai dodai tolui jurchedei khubilai chilaun shigi jafar') },
  { id: 'taliqan', name: '탈레칸 산성 공성전', battle: at(taliqan, 103, 111.25, 'jurchedei jelme chucai dodai boorchu khubilai chilaun shigi jafar') },
  { id: 'bamiyan', name: '바미안 공성전', battle: at(bamiyan, 111, 122.5, 'khubilai chilaun jelme jafar tolui jurchedei boorchu ogedei chucai dodai') },
  { id: 'parwan', name: '생쌀을 씹으며', lines: parwan },
  { id: 'indus', name: '인더스강 전투', battle: at(indus, 116, 83.5) },
  { id: 'leap', name: '강물로 뛰어든 사람', lines: leap },
  { id: 'unicorn', name: '뿔 하나 달린 짐승', lines: unicorn },
  { id: 'last-ride', name: '말에서 떨어진 칸', lines: lastRide },
  { id: 'alashai', name: '하란산 전투', battle: at(alashai, 118, 122.25) },
  { id: 'lingzhou', name: '영주 전투', battle: at(lingzhou, 125, 133, 'jurchedei khubilai chilaun shigi jafar dodai tolui subutai boorchu jelme chucai') },
  { id: 'farewell', name: '마지막 길', lines: farewell },
  { id: 'epilogue', name: '초원의 바람', lines: epilogue },
];
