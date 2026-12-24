import { at } from './battles/army.js';
import { baiTan, baiThan, dongBan, khaLy, luuThon, noiBang, tamTri, vanKiep } from './battles/tranhungdao/first.js';
import { namSach, nhiNgan, phucBinh } from './battles/tranhungdao/second.js';
import { bachDang, daiThan, maoLa, noiBangReturn, nuNhi, phuSon, thuyTrieu, trucDong } from './battles/tranhungdao/third.js';
import { arrowHead, basket, crushedOrange, cutMyHead, fatherWill, lanternNight, nightHorse, oldPeople, proclamation, riceBall, riverWoman, satThat, southGhost, staffTip, washing, waterWriting } from './stories/tranhungdao/dawn.js';
import { charcoalSeller, drilledBoat, easyYear, garden, lastCounsel, noTitles, redWater, robe, songFriends, stoneHorses, tideTable, twoSons } from './stories/tranhungdao/dusk.js';

// 쩐흥다오 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 쩐흥다오가 몸소 싸우거나 그의 지휘로 싸운 것만 담는다.
// 함뜨, 쯔엉즈엉, 떠이껫, 번돈처럼 다른 장수가 이긴 싸움은 이야기로 전한다.
export const steps = [
  { id: 'riverWoman', name: '룽 나루의 사공', lines: riverWoman },
  { id: 'fatherWill', name: '아버지의 유언', lines: fatherWill },
  { id: 'lanternNight', name: '보름밤의 소동', lines: lanternNight },
  { id: 'waterWriting', name: '물로 쓴 두 글자', lines: waterWriting },
  { id: 'arrowHead', name: '찻잔과 화살', lines: arrowHead },
  { id: 'washing', name: '재상을 씻기다', lines: washing },
  { id: 'crushedOrange', name: '으깨진 귤', lines: crushedOrange },
  { id: 'basket', name: '바구니 엮는 젊은이', lines: basket },
  { id: 'proclamation', name: '장수들에게 준 글', lines: proclamation },
  { id: 'oldPeople', name: '노인들의 대답', lines: oldPeople },
  { id: 'khaLy', name: '카리 고개의 첫 화살', battle: at(khaLy, 1, 2.75) },
  { id: 'dongBan', name: '동반 고개의 떤섬', battle: at(dongBan, 5, 7.25) },
  { id: 'noiBang', name: '노이방 관문, 여섯 갈래', battle: at(noiBang, 8, 10.25, 'nghienT luonguat dialo datuong yetkieu thikien phamngulao thienthanh lanRung') },
  { id: 'baiTan', name: '옛끼에우의 배', battle: at(baiTan, 11, 15.25) },
  { id: 'riceBall', name: '배 꼬리의 시', lines: riceBall },
  { id: 'luuThon', name: '예윤이 쓰러진 마을', battle: at(luuThon, 15, 19.25) },
  { id: 'vanKiep', name: '반끼엡, 날개를 편 배', battle: at(vanKiep, 20, 23.25, 'yetkieu tangT hienT datuong thikien thienthanh phamngulao dialo lanRung') },
  { id: 'satThat', name: '팔에 새긴 글자', lines: satThat },
  { id: 'baiThan', name: '빈탄, 임금의 배', battle: at(baiThan, 23, 23.5, 'nghienT khoaiN phamngulao datuong thikien thienthanh yetkieu tangT hienT dialo lanRung') },
  { id: 'cutMyHead', name: '먼저 제 머리를', lines: cutMyHead },
  { id: 'staffTip', name: '지팡이 끝의 쇠', lines: staffTip },
  { id: 'tamTri', name: '땀찌 앞바다의 일곱 척', battle: at(tamTri, 26, 27, 'nghienT hienT dialo thienthanh yetkieu phamngulao datuong lanRung') },
  { id: 'southGhost', name: '남쪽의 귀신', lines: southGhost },
  { id: 'nightHorse', name: '밤길의 말 한 필', lines: nightHorse },
  { id: 'songFriends', name: '송나라 옷을 입은 벗', lines: songFriends },
  { id: 'nhiNgan', name: '강 북쪽 언덕의 이만 명', battle: at(nhiNgan, 28, 33.25, 'phamngulao quoctoanT hienT dialo datuong thienthanh nghienT tangT thikien yetkieu lanRung') },
  { id: 'namSach', name: '남사익강의 추격', battle: at(namSach, 32, 36.25, 'tangT quoctoanT dialo thikien thienthanh lanRung phamngulao nghienT hienT yetkieu datuong') },
  { id: 'phucBinh', name: '반끼엡의 숲', battle: at(phucBinh, 36, 40.5, 'dialo phamngulao quoctungT quoctoanT thikien thienthanh tangT hienT datuong yetkieu lanRung') },
  { id: 'robe', name: '적장에게 덮은 옷', lines: robe },
  { id: 'twoSons', name: '두 아들의 대답', lines: twoSons },
  { id: 'easyYear', name: '올해 적은 쉽습니다', lines: easyYear },
  { id: 'maoLa', name: '마오라 포구', battle: at(maoLa, 39, 42.75, 'dialo datuong thikien hansieuT thienthanh lanRung phamngulao thucN nghienT tangT luonguat hatatnang yetkieu') },
  { id: 'phuSon', name: '푸선 산채', battle: at(phuSon, 42, 44.75, 'phamngulao hienT thucN hatatnang datuong hansieuT nghienT dialo luonguat yetkieu thikien thienthanh lanRung') },
  { id: 'daiThan', name: '다이탄 어귀', battle: at(daiThan, 45, 50, 'phamngulao hienT dialo yetkieu hansieuT lanRung khoaiN nghienT tangT hatatnang datuong thikien thienthanh') },
  { id: 'charcoalSeller', name: '숯장수 장군', lines: charcoalSeller },
  { id: 'tideTable', name: '물때를 아는 할머니', lines: tideTable },
  { id: 'trucDong', name: '쭉동 물굽이', battle: at(trucDong, 47, 51.25, 'nghienT hienT datuong thikien hansieuT thienthanh yetkieu khanhduT tangT thucN phamngulao dialo lanRung') },
  { id: 'thuyTrieu', name: '밀물, 지는 척', battle: at(thuyTrieu, 51, 55, 'khoaiN khanhduT nghienT tangT thikien lanRung hienT dialo phamngulao thienthanh') },
  { id: 'bachDang', name: '썰물, 바익당의 말뚝', battle: at(bachDang, 53, 55, 'yetkieu khanhduT phamngulao hienT datuong hansieuT nghienT lanRung tangT dialo thucN thikien thienthanh') },
  { id: 'redWater', name: '붉은 물', lines: redWater },
  { id: 'noiBangReturn', name: '다시 노이방에서', battle: at(noiBangReturn, 56, 59.5, 'phamngulao luonguat datuong hansieuT thienthanh lanRung hatatnang dialo tangT hienT quoctungT thucN yetkieu thikien') },
  { id: 'nuNhi', name: '느니 고개, 백 리의 길', battle: at(nuNhi, 59, 62.25, 'dialo hatatnang luonguat quoctungT thucN datuong nghienT khoaiN yetkieu hansieuT thienthanh lanRung') },
  { id: 'stoneHorses', name: '돌말의 발', lines: stoneHorses },
  { id: 'drilledBoat', name: '구멍 난 배', lines: drilledBoat },
  { id: 'noTitles', name: '쓰지 않은 권한', lines: noTitles },
  { id: 'lastCounsel', name: '마지막 물음', lines: lastCounsel },
  { id: 'garden', name: '반끼엡의 정원', lines: garden },
];
