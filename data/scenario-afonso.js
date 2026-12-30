import { sails, tide } from './battles/afonso/river.js';
import { at } from './battles/army.js';
import { altar, letters, monk, mother, ounces, rope, tent, thousand, women } from './stories/afonso/prince.js';
import { bath, bolt, fivedays, last, lie, nightmen, pact, queen, swimmer, today, wall } from './stories/afonso/king.js';
import { allariz, cerneja, sanmamede, seia, tui, valdevez } from './battles/afonso/minho.js';
import { ourique, trancoso, vineyard } from './battles/afonso/plain.js';
import { lisboa, santarem } from './battles/afonso/tagus.js';
import { alcacer, badajoz, campo, moura, sixty } from './battles/afonso/south.js';

// 아폰수 1세 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'altar', name: '제 손으로 찬 칼', lines: altar },
  { id: 'rope', name: '목에 건 밧줄', lines: rope },
  { id: 'sanmamede', name: '어머니의 깃발', battle: at(sanmamede, 1, 2) },
  { id: 'mother', name: '6월은 춥지 않다', lines: mother },
  { id: 'seia', name: '누이의 남편이 잠근 성', battle: at(seia, 2, 3) },
  { id: 'monk', name: '앙가리아라는 말', lines: monk },
  { id: 'cerneja', name: '두 사람이 뛰어든 까닭', battle: at(cerneja, 3, 4) },
  { id: 'letters', name: '두 통의 편지', lines: letters },
  { id: 'ourique', name: '둘러싸인 언덕', battle: at(ourique, 4, 5) },
  { id: 'women', name: '투구 속의 얼굴', lines: women },
  { id: 'thousand', name: '문밖으로 나온 원장', lines: thousand },
  { id: 'allariz', name: '보병이 던진 창', battle: at(allariz, 5, 6) },
  { id: 'valdevez', name: '놀러 온 기사들', battle: at(valdevez, 6, 7) },
  { id: 'tent', name: '한 천막의 점심', lines: tent },
  { id: 'trancoso', name: '불탄 자리에서 만난 사람들', battle: at(trancoso, 7, 8) },
  { id: 'vineyard', name: '배 일흔 척의 약속', battle: at(vineyard, 8, 9) },
  { id: 'ounces', name: '금 네 온스', lines: ounces },
  { id: 'lie', name: '벽 위의 우리 편', lines: lie },
  { id: 'santarem', name: '스물다섯이 올라간 벽', battle: at(santarem, 9, 10) },
  { id: 'pact', name: '빈자리가 남은 양피지', lines: pact },
  { id: 'wall', name: '코끼리와 사자의 숲', lines: wall },
  { id: 'lisboa', name: '바닷물이 드는 탑', battle: at(lisboa, 10, 11) },
  { id: 'fivedays', name: '세 개의 문, 닷새', lines: fivedays },
  { id: 'sixty', name: '갑옷을 두고 온 예순 명', battle: at(sixty, 11, 12) },
  { id: 'sails', name: '돛을 세는 나루', battle: at(sails, 12, 13) },
  { id: 'queen', name: '다른 왕비가 계신 곳', lines: queen },
  { id: 'tide', name: '강을 떠날 바람', battle: at(tide, 12, 13) },
  { id: 'alcacer', name: '배가 오지 않은 여름', battle: at(alcacer, 12, 13) },
  { id: 'campo', name: '바다를 건너온 북소리', battle: at(campo, 13, 14) },
  { id: 'nightmen', name: '비 오는 밤의 사다리', lines: nightmen },
  { id: 'moura', name: '우물이 있는 성', battle: at(moura, 14, 15) },
  { id: 'tui', name: '나는 교회를 범하였다', battle: at(tui, 15, 16) },
  { id: 'badajoz', name: '앞에도 뒤에도', battle: at(badajoz, 16, 17) },
  { id: 'bolt', name: '튀어나온 빗장', lines: bolt },
  { id: 'bath', name: '물이 따뜻한 마을', lines: bath },
  { id: 'swimmer', name: '이름을 적지 못한 사람', lines: swimmer },
  { id: 'last', name: '안쪽으로 열리는 문', lines: last },
  { id: 'today', name: '문을 연 이름, 문을 나간 이름', lines: today },
];
