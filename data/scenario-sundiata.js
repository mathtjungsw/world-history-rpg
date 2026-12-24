import { at } from './battles/army.js';
import { diaghanNight, kitaMountain } from './battles/sundiata/empire.js';
import { kirinaArrow, kirinaMorning, koulikoro, sossoCity } from './battles/sundiata/kirina.js';
import { kankigne, memaHills, negueboria, tabonValley } from './battles/sundiata/return.js';
import { baobabLeaf, buffaloDo, burnedNiani, crawlingBoy, ghanaCourt, griotOpening, huntersShells, ironBar, marketGreens, memaKing, nineWitches, potsherds, secretRoom, stolenGriot, viceroy, woriGame } from './stories/sundiata/exile.js';
import { blackCave, bouncedSpear, cockSpur, emptySosso, fakoliComes, griotClosing, horseSkins, jinnPool, kurukanFuga, nianiReturn, sankaraniRiver, sibiMuster, tabonFriend } from './stories/sundiata/king.js';

// 순디아타 케이타 편의 순서. 순디아타가 직접 싸우거나 이끈 싸움만 전투로 만들었다.
// 파콜리와 티라마칸이 따로 이끈 싸움은 이야기로 넘어간다.
export const steps = [
  { id: 'griotOpening', name: '그리오의 첫마디', lines: griotOpening },
  { id: 'huntersShells', name: '조개껍질 열두 개', lines: huntersShells },
  { id: 'buffaloDo', name: '도의 들소', lines: buffaloDo },
  { id: 'crawlingBoy', name: '기어다니는 왕자', lines: crawlingBoy },
  { id: 'baobabLeaf', name: '바오바브 잎 한 줌', lines: baobabLeaf },
  { id: 'ironBar', name: '휘어진 쇠 지팡이', lines: ironBar },
  { id: 'nineWitches', name: '아홉 마녀의 자루', lines: nineWitches },
  { id: 'stolenGriot', name: '빼앗긴 그리오', lines: stolenGriot },
  { id: 'woriGame', name: '목숨을 건 놀이', lines: woriGame },
  { id: 'ghanaCourt', name: '가나의 궁궐', lines: ghanaCourt },
  { id: 'memaKing', name: '메마의 왕', lines: memaKing },
  { id: 'memaHills', name: '메마의 첫 출전', battle: at(memaHills, 1, 5.25, 'memaRider kolonkan memaBowman moussaTounkara mandingBory') },
  { id: 'viceroy', name: '왕 다음의 자리', lines: viceroy },
  { id: 'secretRoom', name: '일곱 층 탑의 방', lines: secretRoom },
  { id: 'burnedNiani', name: '불타는 니아니', lines: burnedNiani },
  { id: 'marketGreens', name: '장터의 푸성귀', lines: marketGreens },
  { id: 'potsherds', name: '깨진 질그릇과 깃털', lines: potsherds },
  { id: 'tabonValley', name: '타본의 골짜기', battle: at(tabonValley, 7, 10.25) },
  { id: 'tabonFriend', name: '기다리던 벗', lines: tabonFriend },
  { id: 'negueboria', name: '언덕 위의 검은 옷', battle: at(negueboria, 12, 13.75) },
  { id: 'bouncedSpear', name: '튕겨 나간 창', lines: bouncedSpear },
  { id: 'kankigne', name: '캉키녜의 밤', battle: at(kankigne, 17, 18, 'kolonkan singbinMara wagadouRider memaRider memaBowman kountounManian franKamara mandingBory manjanBerete') },
  { id: 'sibiMuster', name: '시비의 평원', lines: sibiMuster },
  { id: 'cockSpur', name: '흰 수탉의 비밀', lines: cockSpur },
  { id: 'fakoliComes', name: '거꾸로 든 창', lines: fakoliComes },
  { id: 'kirinaMorning', name: '키리나의 아침', battle: at(kirinaMorning, 21, 23.25, 'franKamara kamandjan kolonkan ballaFasseke nanaTriban singbinMara tiramakan mandingBory siaraKonate faonyConde wagadouRider memaRider') },
  { id: 'kirinaArrow', name: '흰 수탉의 발톱', battle: at(kirinaArrow, 24, 29, 'tiramakan franKamara kamandjan kolonkan nanaTriban singbinMara mandingBory siaraKonate faonyConde wagadouRider memaRider') },
  { id: 'koulikoro', name: '쿨리코로로 가는 길', battle: at(koulikoro, 28, 31.5, 'tiramakan kolonkan ballaFasseke franKamara siaraKonate mandingBory memaRider kamandjan wagadouRider nanaTriban') },
  { id: 'blackCave', name: '검은 동굴', lines: blackCave },
  { id: 'sossoCity', name: '소소의 하루아침', battle: at(sossoCity, 31, 37) },
  { id: 'emptySosso', name: '사라진 도시', lines: emptySosso },
  { id: 'diaghanNight', name: '디아간의 기병', battle: at(diaghanNight, 38, 42.25) },
  { id: 'kitaMountain', name: '키타의 산', battle: at(kitaMountain, 43, 49) },
  { id: 'jinnPool', name: '산속의 못', lines: jinnPool },
  { id: 'horseSkins', name: '신발이나 지어라', lines: horseSkins },
  { id: 'kurukanFuga', name: '열두 자루의 창', lines: kurukanFuga },
  { id: 'nianiReturn', name: '돌아온 니아니', lines: nianiReturn },
  { id: 'sankaraniRiver', name: '상카라니강', lines: sankaraniRiver },
  { id: 'griotClosing', name: '다시 시작하는 노래', lines: griotClosing },
];
