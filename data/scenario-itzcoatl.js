import { at } from './battles/army.js';
import { brokenBowls, chalkFeathers, godOnBack, greensSeller, landShare, livingHead, openedCage, steamBath, twoNights, veiledSun, whiteCotton } from './stories/itzcoatl/revolt.js';
import { bentMaize, burnedBooks, fourNames, lockOfHair, sickTooth, skirtEnvoys, smellWar, stolenBaskets, tableHands, wideRoad } from './stories/itzcoatl/lords.js';
import { boysReturn, carvedFaces, danceGirls, goldSnake, threeSeats } from './stories/itzcoatl/crown.js';
import { antHill, canalDock, hillFire, smallDrum, threeDayDike } from './battles/itzcoatl/tepanec.js';
import { acolhuaBridge, coyoacanTemple, ocolcoField, piercedWall, snakeWall, swordDance } from './battles/itzcoatl/lake.js';
import { boysCanoes, warmValley } from './battles/itzcoatl/crown.js';

// 이츠코아틀 편의 순서. 책마다 차례가 달라 아스카포찰코까지는 익스틀릴소치틀과 뒤란을 엮고, 그 뒤는 뒤란과 치말파인을 따른다. 왕이 직접 싸우거나 군대를 보낸 싸움만 전투로 담는다.
export const steps = [
  { id: 'greensSeller', name: '까만 유리 뱀', lines: greensSeller },
  { id: 'twoNights', name: '두 가지 밤', lines: twoNights },
  { id: 'veiledSun', name: '가렸던 해', lines: veiledSun },
  { id: 'livingHead', name: '상자와 살아 있는 사람', lines: livingHead },
  { id: 'godOnBack', name: '신을 업고', lines: godOnBack },
  { id: 'chalkFeathers', name: '흰 흙과 깃털', lines: chalkFeathers },
  { id: 'brokenBowls', name: '깨진 그릇', lines: brokenBowls },
  { id: 'openedCage', name: '문을 연 사람', lines: openedCage },
  { id: 'canalDock', name: '틀라텔롤코의 부두', battle: at(canalDock, 1, 2.25) },
  { id: 'threeDayDike', name: '사흘의 흙담', battle: at(threeDayDike, 2, 5.25) },
  { id: 'smallDrum', name: '등에 진 작은 북', battle: at(smallDrum, 5, 4) },
  { id: 'whiteCotton', name: '재스민 군대', lines: whiteCotton },
  { id: 'hillFire', name: '산 위의 불', battle: at(hillFire, 7, 6.25) },
  { id: 'antHill', name: '개미 언덕의 도시', battle: at(antHill, 8, 8.25) },
  { id: 'steamBath', name: '따뜻한 한증막', lines: steamBath },
  { id: 'landShare', name: '나눈 땅', lines: landShare },
  { id: 'snakeWall', name: '뱀 담의 테나유칸', battle: at(snakeWall, 11, 9.5) },
  { id: 'acolhuaBridge', name: '아콜우아칸의 다리', battle: at(acolhuaBridge, 13, 11.25) },
  { id: 'stolenBaskets', name: '찢어진 바구니', lines: stolenBaskets },
  { id: 'sickTooth', name: '어금니가 아픈 사람', lines: sickTooth },
  { id: 'skirtEnvoys', name: '웃옷 열둘, 치마 열둘', lines: skirtEnvoys },
  { id: 'smellWar', name: '냄새 전쟁', lines: smellWar },
  { id: 'swordDance', name: '쿠에쿠엑스의 칼춤', battle: at(swordDance, 15, 15.5) },
  { id: 'coyoacanTemple', name: '코요아칸의 신전', battle: at(coyoacanTemple, 16, 17) },
  { id: 'lockOfHair', name: '머리칼 한 줌', lines: lockOfHair },
  { id: 'fourNames', name: '네 사람의 칭호', lines: fourNames },
  { id: 'burnedBooks', name: '불탄 그림책', lines: burnedBooks },
  { id: 'tableHands', name: '잔칫상의 손', lines: tableHands },
  { id: 'bentMaize', name: '꺾인 옥수수', lines: bentMaize },
  { id: 'ocolcoField', name: '오콜코 들판', battle: at(ocolcoField, 19, 18.25) },
  { id: 'piercedWall', name: '구멍 뚫린 담', battle: at(piercedWall, 20, 20.5) },
  { id: 'wideRoad', name: '양쪽에서 걷는 길', lines: wideRoad },
  { id: 'threeSeats', name: '세 자리', lines: threeSeats },
  { id: 'goldSnake', name: '제 몸을 문 금뱀', lines: goldSnake },
  { id: 'danceGirls', name: '춤추러 오라', lines: danceGirls },
  { id: 'boysCanoes', name: '소년들의 배', battle: at(boysCanoes, 22, 22.5) },
  { id: 'boysReturn', name: '돌아온 아이들', lines: boysReturn },
  { id: 'warmValley', name: '골짜기 너머의 도시', battle: at(warmValley, 25, 25.75) },
  { id: 'carvedFaces', name: '돌에 새긴 얼굴', lines: carvedFaces },
];
