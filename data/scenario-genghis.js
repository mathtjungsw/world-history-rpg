import { dalan } from './battles/genghis/dalan.js';
import { indus } from './battles/genghis/indus.js';
import { jejeer } from './battles/genghis/jejeer.js';
import { juyong } from './battles/genghis/juyong.js';
import { kharakhaljid } from './battles/genghis/kharakhaljid.js';
import { koiten } from './battles/genghis/koiten.js';
import { merkit } from './battles/genghis/merkit.js';
import { naqu } from './battles/genghis/naqu.js';
import { anda, epilogue, greatKhan, heirs, lastRide, leap, longBeard, unicorn, westward, wildFox } from './stories/genghis/empire.js';
import { abandoned, cangue, childhood, eightHorses, khan, moonlight, sableCoat } from './stories/genghis/rise.js';
import { archer, baljuna, falseFeast, jelmeNight, kettles, manyFires, threeDays } from './stories/genghis/war.js';

// 칭기즈 칸 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'childhood', name: '핏덩이를 쥔 아이', lines: childhood },
  { id: 'abandoned', name: '그림자밖에 벗이 없다', lines: abandoned },
  { id: 'cangue', name: '양털 수레', lines: cangue },
  { id: 'eight-horses', name: '여덟 마리의 말', lines: eightHorses },
  { id: 'sable-coat', name: '검은담비 외투', lines: sableCoat },
  { id: 'merkit', name: '메르키트 야습', battle: merkit },
  { id: 'moonlight', name: '달빛 아래에서', lines: moonlight },
  { id: 'khan', name: '칭기즈 칸', lines: khan },
  { id: 'dalan', name: '달란 발주트 전투', battle: dalan },
  { id: 'kettles', name: '꺾은 화살', lines: kettles },
  { id: 'koiten', name: '쿠이텐 전투', battle: koiten },
  { id: 'jelme-night', name: '젤메의 밤', lines: jelmeNight },
  { id: 'archer', name: '화살을 쏜 사람', lines: archer },
  { id: 'false-feast', name: '거짓 잔치', lines: falseFeast },
  { id: 'kharakhaljid', name: '카라칼지드 사막 전투', battle: kharakhaljid },
  { id: 'baljuna', name: '발주나의 흙탕물', lines: baljuna },
  { id: 'jejeer', name: '제제에르 산의 기습', battle: jejeer },
  { id: 'three-days', name: '사흘을 싸운 사람', lines: threeDays },
  { id: 'many-fires', name: '별보다 많은 불', lines: manyFires },
  { id: 'naqu', name: '나쿠 절벽 전투', battle: naqu },
  { id: 'anda', name: '안다의 마지막', lines: anda },
  { id: 'great-khan', name: '아홉 꼬리의 흰 깃발', lines: greatKhan },
  { id: 'wild-fox', name: '야호령', lines: wildFox },
  { id: 'juyong', name: '거용관 전투', battle: juyong },
  { id: 'long-beard', name: '긴 수염의 선비', lines: longBeard },
  { id: 'heirs', name: '네 아들', lines: heirs },
  { id: 'westward', name: '서쪽으로', lines: westward },
  { id: 'indus', name: '인더스강 전투', battle: indus },
  { id: 'leap', name: '강물로 뛰어든 사람', lines: leap },
  { id: 'unicorn', name: '뿔 하나 달린 짐승', lines: unicorn },
  { id: 'last-ride', name: '마지막 길', lines: lastRide },
  { id: 'epilogue', name: '초원의 바람', lines: epilogue },
];
