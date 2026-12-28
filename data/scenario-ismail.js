import { at } from './battles/army.js';
import { baraniFire, bearArrow, dreamGulistan, lahijanBread, redHat, snowFort } from './stories/ismail/hat.js';
import { emptyTabas, envoyQambar, iliasGone, ironCage, strawPrice, twelveNames } from './stories/ismail/crown.js';
import { breadAgain, emptySeats, fatherBones, goldenApple, khanzadaHome, khatai, lionForest, najmFall, selimLetter, staffSpindle } from './stories/ismail/dusk.js';
import { baku, jabani, kurFord, mantash, sharur } from './battles/ismail/rise.js';
import { almaQulaq, firuzkuh, gulkhandan, usta, yazd } from './battles/ismail/crown.js';
import { chaldiran, darband, kharput, mahmudi, mervGate } from './battles/ismail/empire.js';

// 이스마일 1세 편의 순서. 이스마일이 몸소 싸우거나 현장에서 이끈 싸움만 전투로 담고, 장수들이 대신 나간 싸움과 싸우지 않고 들어간 도시는 이야기로 넘긴다.
export const steps = [
  { id: 'redHat', name: '붉은 모자', lines: redHat },
  { id: 'lahijanBread', name: '라히잔으로 온 빵', lines: lahijanBread },
  { id: 'snowFort', name: '문이 셋인 눈 성', lines: snowFort },
  { id: 'baraniFire', name: '켜 두고 떠난 모닥불', lines: baraniFire },
  { id: 'mantash', name: '짐을 뒤지는 사이', battle: at(mantash, 1, 4) },
  { id: 'bearArrow', name: '화살 하나와 칠천 명', lines: bearArrow },
  { id: 'kurFord', name: '말을 탄 채 강으로', battle: at(kurFord, 2, 6) },
  { id: 'jabani', name: '시르반의 왕', battle: at(jabani, 3, 11) },
  { id: 'baku', name: '망루가 무너진 자리', battle: at(baku, 5, 12) },
  { id: 'dreamGulistan', name: '어느 쪽을 갖고 싶은가', lines: dreamGulistan },
  { id: 'sharur', name: '낙타로 만든 벽', battle: at(sharur, 7, 11) },
  { id: 'twelveNames', name: '책 한 권의 도시', lines: twelveNames },
  { id: 'envoyQambar', name: '흐릿한 대답', lines: envoyQambar },
  { id: 'almaQulaq', name: '사슬에 묶인 대포', battle: at(almaQulaq, 9, 13) },
  { id: 'iliasGone', name: '빈 안장', lines: iliasGone },
  { id: 'gulkhandan', name: '네 방향의 굴', battle: at(gulkhandan, 11, 14) },
  { id: 'firuzkuh', name: '화살 천 발', battle: at(firuzkuh, 13, 17) },
  { id: 'usta', name: '이백 명의 산길', battle: at(usta, 15, 16) },
  { id: 'ironCage', name: '돌려놓은 강', lines: ironCage },
  { id: 'yazd', name: '두 달의 골목', battle: at(yazd, 17, 20) },
  { id: 'emptyTabas', name: '타바스의 열린 문', lines: emptyTabas },
  { id: 'strawPrice', name: '지푸라기 한 줌', lines: strawPrice },
  { id: 'kharput', name: '첫눈이 오기 전에', battle: at(kharput, 19, 24) },
  { id: 'goldenApple', name: '황금 사과', lines: goldenApple },
  { id: 'lionForest', name: '바그다드의 숲', lines: lionForest },
  { id: 'darband', name: '철의 문', battle: at(darband, 21, 22) },
  { id: 'fatherBones', name: '나무에 그은 금', lines: fatherBones },
  { id: 'staffSpindle', name: '지팡이와 물레', lines: staffSpindle },
  { id: 'mervGate', name: '메르브의 이레', battle: at(mervGate, 23, 23) },
  { id: 'mahmudi', name: '다리에 남긴 삼백 기', battle: at(mahmudi, 25, 26) },
  { id: 'khanzadaHome', name: '동생에게 가는 길', lines: khanzadaHome },
  { id: 'najmFall', name: '졌다는 말', lines: najmFall },
  { id: 'selimLetter', name: '언덕 위의 불빛', lines: selimLetter },
  { id: 'chaldiran', name: '일곱 번 닿은 사슬', battle: at(chaldiran, 27, 29) },
  { id: 'emptySeats', name: '빈 방석', lines: emptySeats },
  { id: 'khatai', name: '하타이의 시', lines: khatai },
  { id: 'breadAgain', name: '물에 적신 빵', lines: breadAgain },
];
