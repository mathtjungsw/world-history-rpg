import { cellas, cervello, montcada, peniscola, ponsano } from './battles/jaume/sieges.js';
import { at } from './battles/army.js';
import { countess, gonio, huesca, lantern, monzon, supper, sword } from './stories/jaume/boy.js';
import { bandage, empty, fires, snow, stars, swallow, trench, vow } from './stories/jaume/nest.js';
import { banner, figs, queen, soldWheat, torches } from './stories/jaume/city.js';
import { lastSword, lyon, nightRoad, returned, todayDay } from './stories/jaume/elder.js';
import { ahones, albarracin, albelda, balaguer, linyola, lizana } from './battles/jaume/youth.js';
import { arta, inca, mallorca, portopi, santaponsa } from './battles/jaume/isle.js';
import { boatella, burriana, moncada, museros, russafa } from './battles/jaume/coast.js';
import { alcala, biar, brigola, calabuig, murcia, rugat, xativa } from './battles/jaume/south.js';

// 하이메 1세 편의 순서. 레벨은 싸움의 차례에 따라 정한 게임용 값이다.
export const steps = [
  { id: 'monzon', name: '하루 치 빵', lines: monzon },
  { id: 'gonio', name: '빌린 사슬옷', lines: gonio },
  { id: 'lizana', name: '무릎까지 묻힌 사람', battle: at(lizana, 1, 2) },
  { id: 'albarracin', name: '다 아는 비밀', battle: at(albarracin, 2, 3) },
  { id: 'sword', name: '제 손으로 찬 칼', lines: sword },
  { id: 'cervello', name: '열사흘째의 언덕', battle: at(cervello, 2, 3) },
  { id: 'montcada', name: '사흘 치 양식', battle: at(montcada, 3, 4) },
  { id: 'peniscola', name: '바다에 남긴 길', battle: at(peniscola, 3, 4) },
  { id: 'ahones', name: '안장 위의 추격', battle: at(ahones, 3, 4) },
  { id: 'ponsano', name: '밀을 실어 가던 길', battle: at(ponsano, 3, 4) },
  { id: 'cellas', name: '여드레를 빌려 주다', battle: at(cellas, 4, 5) },
  { id: 'huesca', name: '양을 사 오는 밤', lines: huesca },
  { id: 'countess', name: '볼로냐에서 배운 말', lines: countess },
  { id: 'albelda', name: '안 온 사람들', battle: at(albelda, 4, 5) },
  { id: 'linyola', name: '말리는 사람', battle: at(linyola, 5, 6) },
  { id: 'balaguer', name: '기름 먹인 나뭇단', battle: at(balaguer, 6, 7) },
  { id: 'supper', name: '마르텔 집의 저녁밥', lines: supper },
  { id: 'lantern', name: '망토 속의 등불', lines: lantern },
  { id: 'santaponsa', name: '늦게 내린 왕', battle: at(santaponsa, 7, 8) },
  { id: 'portopi', name: '사자도 표범도 아니다', battle: at(portopi, 8, 9) },
  { id: 'stars', name: '별이 뜬 뒤의 밥', lines: stars },
  { id: 'trench', name: '안장에 실은 돌', lines: trench },
  { id: 'mallorca', name: '그해의 마지막 새벽', battle: at(mallorca, 9, 10) },
  { id: 'empty', name: '여드레 동안 혼자', lines: empty },
  { id: 'inca', name: '앞서 가 버린 보병', battle: at(inca, 10, 11) },
  { id: 'arta', name: '점심 먹는 동안', battle: at(arta, 10, 11) },
  { id: 'fires', name: '삼백 개의 불', lines: fires },
  { id: 'snow', name: '모렐랴의 눈', lines: snow },
  { id: 'bandage', name: '찢은 셔츠', lines: bandage },
  { id: 'burriana', name: '치즈 한 조각', battle: at(burriana, 11, 12) },
  { id: 'moncada', name: '탑 하나, 천백 명', battle: at(moncada, 12, 13) },
  { id: 'museros', name: '물렛가락 화살', battle: at(museros, 13, 14) },
  { id: 'swallow', name: '천막의 제비', lines: swallow },
  { id: 'vow', name: '백 번 뒤척인 밤', lines: vow },
  { id: 'figs', name: '무화과나무 아래', lines: figs },
  { id: 'russafa', name: '콩밭 앞의 만 명', battle: at(russafa, 14, 15) },
  { id: 'torches', name: '북소리와 오백 개의 횃불', lines: torches },
  { id: 'boatella', name: '이마의 화살', battle: at(boatella, 15, 16) },
  { id: 'banner', name: '탑 위의 깃발', lines: banner },
  { id: 'queen', name: '왕비의 눈물', lines: queen },
  { id: 'xativa', name: '천막을 짓는 사람', battle: at(xativa, 16, 17) },
  { id: 'biar', name: '노인 둘의 약속', battle: at(biar, 17, 18) },
  { id: 'rugat', name: '서른다섯과 일곱 무리', battle: at(rugat, 18, 19) },
  { id: 'soldWheat', name: '밀을 판 사람', lines: soldWheat },
  { id: 'alcala', name: '성을 사냥하는 사람', battle: at(alcala, 19, 20) },
  { id: 'nightRoad', name: '오리우엘라의 자정', lines: nightRoad },
  { id: 'murcia', name: '화살이 닿는 천막', battle: at(murcia, 20, 21) },
  { id: 'brigola', name: '왕이 던진 돌', battle: at(brigola, 21, 22) },
  { id: 'returned', name: '돌아온 배', lines: returned },
  { id: 'lyon', name: '펄쩍 뛴 말', lines: lyon },
  { id: 'calabuig', name: '마지막 진영', battle: at(calabuig, 22, 23) },
  { id: 'lastSword', name: '손에서 놓은 것', lines: lastSword },
  { id: 'todayDay', name: '말뚝 하나', lines: todayDay },
];
