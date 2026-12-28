import { at } from './battles/army.js';
import { huntingTwo, iceNight, kneelingWine, nurseNight, oldRoot, sharpWall, skirtRope, starsSay, thousandGlyphs, twoMoreDays } from './stories/tuobatao/north.js';
import { backScars, brushHead, dustOrCamp, noGrass, northernSpring, rivalGone, scholars } from './stories/tuobatao/west.js';
import { emptySquare, lateBell, princeDoor, riverTop, stoneHistory, sugarcane, swallowTree } from './stories/tuobatao/south.js';
import { chungu, lishui, solstice, tongwan, yunzhong } from './battles/tuobatao/north.js';
import { bailong, egen, fenqu, guzang, helong, hugu } from './battles/tuobatao/west.js';
import { huatai, xuanhu, xuyi } from './battles/tuobatao/river.js';

// 탁발도 편의 순서. 태무제가 몸소 싸우거나 현장에서 이끈 싸움만 전투로 담고, 장수들만 나간 원정과 적을 만나지 못한 원정은 이야기나 문서(docs/tuobatao.md)에 적는다.
export const steps = [
  { id: 'nurseNight', name: '짧은 소매', lines: nurseNight },
  { id: 'yunzhong', name: '쉰 겹의 말', battle: at(yunzhong, 1, 4) },
  { id: 'thousandGlyphs', name: '천 자와 빈칸 하나', lines: thousandGlyphs },
  { id: 'iceNight', name: '며칠 만에 언 강', lines: iceNight },
  { id: 'solstice', name: '동짓날의 손님', battle: at(solstice, 3, 7) },
  { id: 'sharpWall', name: '송곳이 안 들어가는 벽', lines: sharpWall },
  { id: 'tongwan', name: '물러서는 북소리', battle: at(tongwan, 5, 9) },
  { id: 'skirtRope', name: '창에 묶은 치마', lines: skirtRope },
  { id: 'huntingTwo', name: '등을 보인 사냥', lines: huntingTwo },
  { id: 'starsSay', name: '우물은 몇 개입니까', lines: starsSay },
  { id: 'lishui', name: '불탄 천막', battle: at(lishui, 7, 12) },
  { id: 'twoMoreDays', name: '이틀', lines: twoMoreDays },
  { id: 'oldRoot', name: '함께 묶인 닭', lines: oldRoot },
  { id: 'chungu', name: '목마른 고원', battle: at(chungu, 9, 16) },
  { id: 'kneelingWine', name: '무릎 높이의 술', lines: kneelingWine },
  { id: 'scholars', name: '붓이 도망가는 손', lines: scholars },
  { id: 'helong', name: '삼만 명의 참호', battle: at(helong, 11, 20) },
  { id: 'hugu', name: '만 집이 올라간 산', battle: at(hugu, 13, 24) },
  { id: 'rivalGone', name: '혼자 돌아온 말', lines: rivalGone },
  { id: 'bailong', name: '수십 기로 오른 산', battle: at(bailong, 15, 21) },
  { id: 'backScars', name: '등에는 없는 상처', lines: backScars },
  { id: 'noGrass', name: '소가 사는 곳', lines: noGrass },
  { id: 'guzang', name: '풀이 있는 성', battle: at(guzang, 17, 26) },
  { id: 'northernSpring', name: '서쪽 문밖의 샘', lines: northernSpring },
  { id: 'dustOrCamp', name: '먼지를 읽는 법', lines: dustOrCamp },
  { id: 'egen', name: '늦은 추격', battle: at(egen, 19, 30) },
  { id: 'brushHead', name: '붓머리', lines: brushHead },
  { id: 'fenqu', name: '바람이 등을 밀 때', battle: at(fenqu, 21, 30) },
  { id: 'lateBell', name: '늦게 간 명령서', lines: lateBell },
  { id: 'xuanhu', name: '벽 뒤의 벽', battle: at(xuanhu, 23, 35) },
  { id: 'stoneHistory', name: '큰길가의 비석', lines: stoneHistory },
  { id: 'huatai', name: '황하의 북소리', battle: at(huatai, 25, 41) },
  { id: 'sugarcane', name: '사탕수수 백 줄기', lines: sugarcane },
  { id: 'riverTop', name: '얼지 않는 강', lines: riverTop },
  { id: 'xuyi', name: '답장이 온 성', battle: at(xuyi, 27, 41) },
  { id: 'swallowTree', name: '숲에 지은 둥지', lines: swallowTree },
  { id: 'princeDoor', name: '번진 글씨', lines: princeDoor },
  { id: 'emptySquare', name: '빈칸', lines: emptySquare },
];
