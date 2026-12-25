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
  { id: 'merkit', name: '메르키트 야습', battle: at(merkit, 1, -2.75) },
  { id: 'moonlight', name: '달빛 아래에서', lines: moonlight },
  { id: 'khan', name: '칭기즈 칸', lines: khan },
  { id: 'dalan', name: '달란 발주트 전투', battle: at(dalan, 2, -1.25) },
  { id: 'kettles', name: '꺾은 화살', lines: kettles },
  { id: 'ulja', name: '울자강 전투', battle: at(ulja, 3, 6.5) },
  { id: 'silver-cradle', name: '은 요람과 금고리', lines: silverCradle },
  { id: 'jurkin', name: '주르킨 전투', battle: at(jurkin, 7, 6) },
  { id: 'gurkhan', name: '열한 부족의 맹세', lines: gurkhan },
  { id: 'koiten', name: '쿠이텐 전투', battle: at(koiten, 9, 0.75, 'boorchu jurchedei belgutei huildar khasar mukhali subutai khubilai dodai') },
  { id: 'onan', name: '오논강 전투', battle: at(onan, 11, 12) },
  { id: 'jelme-night', name: '젤메의 밤', lines: jelmeNight },
  { id: 'archer', name: '화살을 쏜 사람', lines: archer },
  { id: 'nemurges', name: '달란 네무르게스 전투', battle: at(nemurges, 13, 12.75, 'jebe mukhali jurchedei subutai huildar jelme khasar khubilai chilaun borokhul') },
  { id: 'cart-wheel', name: '수레바퀴의 높이', lines: cartWheel },
  { id: 'buyiruk', name: '키질바시 호수 전투', battle: at(buyiruk, 14, 15.5, 'jebe boorchu jurchedei huildar mukhali khasar subutai chilaun borokhul khubilai') },
  { id: 'empty-fires', name: '빈 모닥불', lines: emptyFires },
  { id: 'hulaan', name: '홀라안 쿠트 구원전', battle: at(hulaan, 18, 17) },
  { id: 'false-feast', name: '거짓 잔치', lines: falseFeast },
  { id: 'kharakhaljid', name: '카라칼지드 사막 전투', battle: at(kharakhaljid, 18, 7.5, 'chilaun khubilai belgutei boorchu jelme mukhali borokhul subutai jebe dodai') },
  { id: 'baljuna', name: '발주나의 흙탕물', lines: baljuna },
  { id: 'jejeer', name: '제제에르 산의 기습', battle: at(jejeer, 19, 2.75) },
  { id: 'three-days', name: '사흘을 싸운 사람', lines: threeDays },
  { id: 'many-fires', name: '별보다 많은 불', lines: manyFires },
  { id: 'naqu', name: '나쿠 절벽 전투', battle: at(naqu, 22, -0.75) },
  { id: 'cliff', name: '절벽의 아침', lines: cliff },
  { id: 'karadal', name: '카라달 후자우르 전투', battle: at(karadal, 24, 24) },
  { id: 'naya', name: '거짓 없는 사람', lines: naya },
  { id: 'irtysh', name: '이르티시강 전투', battle: at(irtysh, 26, 26, 'mukhali khasar khubilai chilaun jelme dodai subutai boorchu jurchedei borokhul') },
  { id: 'anda', name: '안다의 마지막', lines: anda },
  { id: 'great-khan', name: '아홉 꼬리의 흰 깃발', lines: greatKhan },
  { id: 'golden-buddha', name: '사막 너머의 나라', lines: goldenBuddha },
  { id: 'keyimen', name: '극이문 전투', battle: at(keyimen, 28, 30.75, 'jebe mukhali dodai jafar subutai boorchu jurchedei khasar chilaun borokhul') },
  { id: 'wild-fox', name: '무너진 둑', lines: wildFox },
  { id: 'yehuling', name: '야호령 전투', battle: at(yehuling, 30, 31.5, 'jebe jurchedei boorchu borokhul tolui jafar khubilai subutai khasar chilaun') },
  { id: 'huihepu', name: '회하보 전투', battle: at(huihepu, 33, 38.25, 'mukhali chilaun dodai jafar tolui subutai jurchedei boorchu khubilai khasar') },
  { id: 'arrow-wound', name: '서경의 화살', lines: arrowWound },
  { id: 'huailai', name: '회래 전투', battle: at(huailai, 36, 37.75, 'jebe jurchedei subutai khasar chilaun jelme mukhali boorchu khubilai jafar') },
  { id: 'iron-gate', name: '쇳물로 막은 문', lines: ironGate },
  { id: 'juyong', name: '거용관 전투', battle: at(juyong, 38, 11.25) },
  { id: 'long-beard', name: '긴 수염의 선비', lines: longBeard },
  { id: 'heirs', name: '네 아들', lines: heirs },
  { id: 'otrar', name: '오트라르 공성전', battle: at(otrar, 41, 44.25, 'chagatai jochi jebe khubilai jafar chucai tolui subutai boorchu jurchedei') },
  { id: 'westward', name: '서쪽으로', lines: westward },
  { id: 'bukhara', name: '부하라 추격전', battle: at(bukhara, 45, 46) },
  { id: 'samarkand', name: '사마르칸트 전투', battle: at(samarkand, 47, 47.25) },
  { id: 'ashes', name: '잿더미가 된 도시', lines: ashes },
  { id: 'termez', name: '테르메즈 공성전', battle: at(termez, 50, 54.25, 'jelme ogedei jafar dodai tolui jurchedei khubilai chilaun shigi chucai') },
  { id: 'taliqan', name: '탈레칸 산성 공성전', battle: at(taliqan, 54, 58, 'boorchu jelme chucai dodai jurchedei khubilai chilaun shigi jafar') },
  { id: 'bamiyan', name: '바미안 공성전', battle: at(bamiyan, 58, 62, 'jurchedei khubilai chilaun dodai tolui boorchu jelme ogedei jafar chucai') },
  { id: 'parwan', name: '생쌀을 씹으며', lines: parwan },
  { id: 'indus', name: '인더스강 전투', battle: at(indus, 62, 30, 'jebe jurchedei jelme dodai chilaun chucai subutai boorchu khubilai jafar') },
  { id: 'leap', name: '강물로 뛰어든 사람', lines: leap },
  { id: 'unicorn', name: '뿔 하나 달린 짐승', lines: unicorn },
  { id: 'last-ride', name: '말에서 떨어진 칸', lines: lastRide },
  { id: 'alashai', name: '하란산 전투', battle: at(alashai, 64, 64.25) },
  { id: 'lingzhou', name: '영주 전투', battle: at(lingzhou, 67, 68.5, 'jurchedei chilaun jelme shigi jafar chucai tolui subutai boorchu khubilai dodai') },
  { id: 'farewell', name: '마지막 길', lines: farewell },
  { id: 'epilogue', name: '초원의 바람', lines: epilogue },
];
