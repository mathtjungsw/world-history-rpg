import { jassarwal, dilawar, gujratFirst, sujanpur, bandFort, kasurAgain, doladhi, dipalpur, multanTown, sialkot } from './battles/ranjit/expeditions.js';
import { at } from './battles/army.js';
import { coin, condole, elephant, fever, flood, guns, pond, shops, turban } from './stories/ranjit/young.js';
import { chair, diamond, french, green, guests, hunger, kalian, line, litter, palm, tour } from './stories/ranjit/king.js';
import { blank, grain, questions, shine, today } from './stories/ranjit/old.js';
import { akalgarh, batala, chiniot, gujrat, lahore, miani } from './battles/ranjit/doab.js';
import { amritsar, jhang, kasur, kasurfort, mansurpur, naraingarh } from './battles/ranjit/city.js';
import { kangra, rajauri, tosha } from './battles/ranjit/hills.js';
import { daska, mankera, multan, naushera, sahiwal } from './battles/ranjit/south.js';

// 란지트 싱 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'elephant', name: '코끼리 위의 아이', lines: elephant },
  { id: 'fever', name: '물러난 군대', lines: fever },
  { id: 'miani', name: '강물이 먼저 온 싸움', battle: at(miani, 1, 2) },
  { id: 'flood', name: '떠내려간 천막', lines: flood },
  { id: 'guns', name: '강바닥의 대포', lines: guns },
  { id: 'lahore', name: '아침 여덟 시의 문', battle: at(lahore, 2, 3) },
  { id: 'shops', name: '아무도 털지 않은 도시', lines: shops },
  { id: 'batala', name: '장모님의 깃발', battle: at(batala, 3, 4) },
  { id: 'jassarwal', name: '문 안의 사람들', battle: at(jassarwal, 3, 4) },
  { id: 'dilawar', name: '같은 이름의 두 사람', battle: at(dilawar, 3, 4) },
  { id: 'coin', name: '이름 없는 동전', lines: coin },
  { id: 'gujratFirst', name: '두 번 두드린 도시', battle: at(gujratFirst, 4, 5) },
  { id: 'akalgarh', name: '가두지 못한 사람', battle: at(akalgarh, 4, 5) },
  { id: 'gujrat', name: '사흘은 들에서, 하루는 문에서', battle: at(gujrat, 5, 6) },
  { id: 'condole', name: '조문하러 온 사람', lines: condole },
  { id: 'sujanpur', name: '몇 문을 실었을까', battle: at(sujanpur, 5, 6) },
  { id: 'bandFort', name: '두 달째의 말먹이', battle: at(bandFort, 5, 6) },
  { id: 'turban', name: '바꿔 쓴 터번', lines: turban },
  { id: 'chiniot', name: '갈대밭 옆의 성', battle: at(chiniot, 6, 7) },
  { id: 'kasur', name: '맨 앞에 선 두 사람', battle: at(kasur, 7, 8) },
  { id: 'amritsar', name: '비 오는 날의 두 문', battle: at(amritsar, 8, 9) },
  { id: 'pond', name: '비 그친 연못', lines: pond },
  { id: 'kasurAgain', name: '길을 끊은 대가', battle: at(kasurAgain, 8, 9) },
  { id: 'jhang', name: '처음 쏘아 보는 대포', battle: at(jhang, 9, 10) },
  { id: 'guests', name: '쫓기는 손님과 쫓는 손님', lines: guests },
  { id: 'doladhi', name: '하룻밤의 주인', battle: at(doladhi, 10, 11) },
  { id: 'mansurpur', name: '망원경으로 본 것', battle: at(mansurpur, 10, 11) },
  { id: 'palm', name: '사프란 손도장', lines: palm },
  { id: 'kasurfort', name: '한 달 동안 닫힌 문', battle: at(kasurfort, 11, 12) },
  { id: 'dipalpur', name: '새 주인의 나이', battle: at(dipalpur, 11, 12) },
  { id: 'multanTown', name: '한 도시의 두 겹 문', battle: at(multanTown, 11, 12) },
  { id: 'naraingarh', name: '이긴 뒤에 돌아보면', battle: at(naraingarh, 12, 13) },
  { id: 'kalian', name: '두 번째 사람', lines: kalian },
  { id: 'sialkot', name: '이레 동안 버틴 문', battle: at(sialkot, 12, 13) },
  { id: 'line', name: '줄을 선 오백 명', lines: line },
  { id: 'kangra', name: '두 사람에게 약속한 성', battle: at(kangra, 13, 14) },
  { id: 'sahiwal', name: '밤에 되돌아온 군대', battle: at(sahiwal, 14, 15) },
  { id: 'multan', name: '땅속에서 만난 사람들', battle: at(multan, 15, 16) },
  { id: 'daska', name: '고집이라는 별명', battle: at(daska, 16, 17) },
  { id: 'hunger', name: '밥을 굶은 두 사람', lines: hunger },
  { id: 'tour', name: '성을 구경시켜 준 날', lines: tour },
  { id: 'rajauri', name: '눈 오기 전의 고개', battle: at(rajauri, 17, 18) },
  { id: 'diamond', name: '한 시간의 침묵', lines: diamond },
  { id: 'tosha', name: '말리던 사람의 말', battle: at(tosha, 18, 19) },
  { id: 'chair', name: '비워 둔 의자', lines: chair },
  { id: 'green', name: '초록 옷을 입은 노인', lines: green },
  { id: 'litter', name: '덮개를 씌운 가마', lines: litter },
  { id: 'mankera', name: '물을 싣고 온 낙타', battle: at(mankera, 19, 20) },
  { id: 'french', name: '읽지 못하는 편지', lines: french },
  { id: 'naushera', name: '해 질 때까지 두 언덕', battle: at(naushera, 20, 21) },
  { id: 'shine', name: '얼굴의 빛', lines: shine },
  { id: 'grain', name: '열린 곳간', lines: grain },
  { id: 'questions', name: '질문이 많은 노인', lines: questions },
  { id: 'blank', name: '빈 종이의 손도장', lines: blank },
  { id: 'today', name: '바랜 사프란', lines: today },
];
