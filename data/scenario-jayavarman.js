import { at } from './battles/army.js';
import { burningCity, candleShadow, champaRoad, faceTowers, lateReturn, longWait, princeWife, swornFour } from './stories/jayavarman/exile.js';
import { boatReading, landReading, bridalCity, forestKitchen, malyangPrince, motherTemple, reedBoats } from './stories/jayavarman/king.js';
import { faceClosing, fireHouses, raisedPrince, sisterStele, stoneSmile, twoKings, uncleReturn } from './stories/jayavarman/stone.js';
import { chekKatang, thirtyMen } from './battles/jayavarman/young.js';
import { forestAmbush, jayashri, tonleSap } from './battles/jayavarman/lake.js';
import { brokenBorder, vijayaGate } from './battles/jayavarman/champa.js';

// 원래 전투 일곱 곳의 ID와 전장을 유지한다. 다섯 곳은 지형 적용 뒤 이야기와 완독 재현으로 분리한다.
// 비디야난다나에게 맡긴 말리앙의 싸움과 장수들을 보낸 1193년부터의 싸움은 이야기로만 다룬다.
export const steps = [
  { id: 'faceTowers', name: '얼굴 탑 아래', lines: faceTowers },
  { id: 'princeWife', name: '떠나는 남편', lines: princeWife },
  { id: 'champaRoad', name: '비자야로 가는 길', lines: champaRoad },
  { id: 'chekKatang', name: '체크 카탕 산성', battle: at(chekKatang, 1, 2) },
  { id: 'thirtyMen', name: '남은 서른 명', battle: at(thirtyMen, 2, 3.25) },
  { id: 'swornFour', name: '맹세한 네 사람', lines: swornFour },
  { id: 'lateReturn', name: '늦은 귀국', lines: lateReturn },
  { id: 'candleShadow', name: '촛불 속의 모습', lines: candleShadow },
  { id: 'longWait', name: '오래 참은 사람', lines: longWait },
  { id: 'burningCity', name: '불타는 앙코르', lines: burningCity },
  { id: 'forestKitchen', name: '숲속의 부엌', lines: forestKitchen },
  { id: 'forestAmbush', name: '숲속의 매복', battle: at(forestAmbush, 4, 3) },
  { id: 'reedBoats', name: '갈대 속의 배', lines: reedBoats },
  { id: 'tonleSapStory', name: '물 위에서 읽은 시', lines: boatReading },
  { id: 'tonleSap', name: '톤레사프의 배 싸움', battle: at(tonleSap, 6, 5.5) },
  { id: 'jayashriStory', name: '땅 위에서 읽은 시', lines: landReading },
  { id: 'jayashri', name: '자야슈리의 싸움터', battle: at(jayashri, 8, 7.75) },
  { id: 'bridalCity', name: '신부 같은 도시', lines: bridalCity },
  { id: 'malyangPrince', name: '말리앙과 참의 왕자', lines: malyangPrince },
  { id: 'motherTemple', name: '어머니의 절', lines: motherTemple },
  { id: 'brokenBorder', name: '다시 넘어온 국경', battle: at(brokenBorder, 10, 8.25) },
  { id: 'vijayaGate', name: '비자야의 성문', battle: at(vijayaGate, 12, 13.75) },
  { id: 'twoKings', name: '두 왕의 물그릇', lines: twoKings },
  { id: 'raisedPrince', name: '길러 준 왕자', lines: raisedPrince },
  { id: 'sisterStele', name: '언니가 쓴 비문', lines: sisterStele },
  { id: 'fireHouses', name: '불이 있는 집', lines: fireHouses },
  { id: 'uncleReturn', name: '작은아버지의 싸움', lines: uncleReturn },
  { id: 'stoneSmile', name: '돌에 새긴 얼굴', lines: stoneSmile },
  { id: 'faceClosing', name: '어두워지는 얼굴', lines: faceClosing },
];
