import { at } from './battles/army.js';
import { bridge, brothers, crown, ditch, letters, ransom, servant, stable } from './stories/kaloyan/tarnovo.js';
import { captive, carts, comb, crows, lamps, marquis, rousion, tent, twentyfive } from './stories/kaloyan/thrace.js';
import { constantia, varna } from './battles/kaloyan/north.js';
import { orestias, philippopolis, relief, serres } from './battles/kaloyan/emperor.js';
import { apros, breach, didymo, engines, herakleia } from './battles/kaloyan/coast.js';

// 칼로얀 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'stable', name: '말 백 마리', lines: stable },
  { id: 'brothers', name: '문을 등진 의자', lines: brothers },
  { id: 'ransom', name: '사람 값', lines: ransom },
  { id: 'constantia', name: '하루 만에 연 문', battle: at(constantia, 1, 2) },
  { id: 'varna', name: '눕히면 다리, 세우면 사다리', battle: at(varna, 2, 3) },
  { id: 'ditch', name: '없어진 해자', lines: ditch },
  { id: 'letters', name: '왕이라 쓰고 황제라 읽는', lines: letters },
  { id: 'bridge', name: '강 하나 사이', lines: bridge },
  { id: 'crown', name: '낙타와 두 아이', lines: crown },
  { id: 'servant', name: '종이 주인에게 하듯', lines: servant },
  { id: 'orestias', name: '쫓아오지 말라는 약속', battle: at(orestias, 3, 4) },
  { id: 'lamps', name: '등불을 켜 둔 천막', lines: lamps },
  { id: 'serres', name: '같이 들어간 성문', battle: at(serres, 4, 5) },
  { id: 'twentyfive', name: '스물다섯 사람의 맹세', lines: twentyfive },
  { id: 'relief', name: '늦게 온 구원군', battle: at(relief, 5, 6) },
  { id: 'philippopolis', name: '세 손가락 안에 드는 도시', battle: at(philippopolis, 6, 7) },
  { id: 'rousion', name: '왕이 없던 승리', lines: rousion },
  { id: 'apros', name: '작년에도 부서진 성', battle: at(apros, 7, 8) },
  { id: 'herakleia', name: '배를 먼저 본 사람들', battle: at(herakleia, 8, 9) },
  { id: 'crows', name: '언덕이 없는 필리포폴리스', lines: crows },
  { id: 'didymo', name: '강을 옮기는 일', battle: at(didymo, 9, 10) },
  { id: 'captive', name: '탑의 물그릇', lines: captive },
  { id: 'breach', name: '아직 고치지 않은 벽', battle: at(breach, 10, 11) },
  { id: 'carts', name: '수레 삼천 대', lines: carts },
  { id: 'engines', name: '돌 던지는 틀 서른셋', battle: at(engines, 11, 12) },
  { id: 'marquis', name: '갑옷을 안 입은 후작', lines: marquis },
  { id: 'tent', name: '아침의 천막', lines: tent },
  { id: 'comb', name: '좋은 요한, 개 요한', lines: comb },
];
