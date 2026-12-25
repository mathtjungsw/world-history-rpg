import { at } from './battles/army.js';
import { batoh, celadon, montwy, musketeer, runaways, storm, tombLine, twoOaths } from './stories/sobieski/youth.js';
import { barefoot, bisonBanner, crownOff, dismount, hanenko, kamieniec, rainNight } from './stories/sobieski/hetman.js';
import { elected, fourDaysBread, mountainMass, ragged, shield, sorcerer, twoDaggers } from './stories/sobieski/king.js';
import { christmasEve, cityKiss, garden, haystack, marietta, nineveh, queenLetter, stavaBene, trajanWall } from './stories/sobieski/sunset.js';
import { beresteczko, cudnow, slobodyszcza, warsaw } from './battles/sobieski/flood.js';
import { braclaw, kalnik, kalusz, komarno, niemirow, podhajce, podhajceNight } from './battles/sobieski/podolia.js';
import { bar, chocim, chocimBridge, leopol, trembowla, zurawno, zurawnoRiver } from './battles/sobieski/chocim.js';
import { esztergom, nussdorf, parkany, parkanyFirst, szecseny, vienna } from './battles/sobieski/vienna.js';
import { jazlowiec, pererita, steppe } from './battles/sobieski/evening.js';

// 얀 소비에스키 편의 순서. 몬트비처럼 말리다 진 싸움과 남이 이끈 싸움은 이야기로 넘기고, 소비에스키가 몸소 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'storm', name: '폭풍 속의 아이', lines: storm },
  { id: 'tombLine', name: '무덤에 새긴 글', lines: tombLine },
  { id: 'musketeer', name: '파리의 총사', lines: musketeer },
  { id: 'runaways', name: '신발을 던진 병사들', lines: runaways },
  { id: 'beresteczko', name: '베레스테치코의 안개', battle: at(beresteczko, 1, 1) },
  { id: 'batoh', name: '바토흐', lines: batoh },
  { id: 'twoOaths', name: '두 번의 맹세', lines: twoOaths },
  { id: 'warsaw', name: '바르샤바의 사흘', battle: at(warsaw, 4, 1) },
  { id: 'slobodyszcza', name: '슬로보디셰의 언덕', battle: at(slobodyszcza, 5, 7) },
  { id: 'cudnow', name: '추드누프의 수레 성', battle: at(cudnow, 7, 9.25) },
  { id: 'celadon', name: '셀라동과 아스트레', lines: celadon },
  { id: 'montwy', name: '몬트비의 늪', lines: montwy },
  { id: 'podhajce', name: '포드하이체의 흙벽', battle: at(podhajce, 11, 12.25) },
  { id: 'podhajceNight', name: '구덩이와 냄비의 밤', battle: at(podhajceNight, 12, 14.75) },
  { id: 'dismount', name: '말에서 내린 헤트만', lines: dismount },
  { id: 'crownOff', name: '왕관을 벗은 왕', lines: crownOff },
  { id: 'braclaw', name: '브라츠와프의 추격', battle: at(braclaw, 14, 19.75) },
  { id: 'kalnik', name: '칼니크의 연못 둑', battle: at(kalnik, 17, 26.25) },
  { id: 'hanenko', name: '들어 올린 헤트만', lines: hanenko },
  { id: 'kamieniec', name: '카미에니에츠', lines: kamieniec },
  { id: 'niemirow', name: '니에미루프의 긴 행렬', battle: at(niemirow, 20, 24) },
  { id: 'komarno', name: '코마르노의 끊어진 둑', battle: at(komarno, 22, 21.5) },
  { id: 'barefoot', name: '풀려난 사람들', lines: barefoot },
  { id: 'kalusz', name: '칼루시, 눕힌 깃발', battle: at(kalusz, 23, 29) },
  { id: 'bisonBanner', name: '황소 머리 깃발', lines: bisonBanner },
  { id: 'rainNight', name: '대포 받침에 앉은 밤', lines: rainNight },
  { id: 'chocim', name: '호침의 새벽', battle: at(chocim, 26, 28.75) },
  { id: 'chocimBridge', name: '호침의 다리', battle: at(chocimBridge, 29, 29.75) },
  { id: 'elected', name: '들판에서 뽑힌 왕', lines: elected },
  { id: 'bar', name: '바르의 성벽', battle: at(bar, 31, 33) },
  { id: 'leopol', name: '르부프, 한여름의 눈', battle: at(leopol, 34, 38.25) },
  { id: 'twoDaggers', name: '단검 두 자루', lines: twoDaggers },
  { id: 'trembowla', name: '트렘보블라를 구하다', battle: at(trembowla, 37, 40.75) },
  { id: 'zurawno', name: '주라브노의 흙벽', battle: at(zurawno, 39, 40.5) },
  { id: 'fourDaysBread', name: '나흘 치 빵', lines: fourDaysBread },
  { id: 'zurawnoRiver', name: '시비차 개울의 하루', battle: at(zurawnoRiver, 41, 43.5) },
  { id: 'sorcerer', name: '마법을 부리는 왕', lines: sorcerer },
  { id: 'shield', name: '하늘의 방패', lines: shield },
  { id: 'ragged', name: '적의 옷을 입는 부대', lines: ragged },
  { id: 'mountainMass', name: '산 위의 미사', lines: mountainMass },
  { id: 'nussdorf', name: '누스도르프의 포도밭', battle: at(nussdorf, 44, 48.25) },
  { id: 'vienna', name: '빈의 붉은 천막', battle: at(vienna, 48, 47.5) },
  { id: 'marietta', name: '천막에서 쓴 편지', lines: marietta },
  { id: 'cityKiss', name: '빈의 거리', lines: cityKiss },
  { id: 'queenLetter', name: '여왕의 편지', lines: queenLetter },
  { id: 'parkanyFirst', name: '파르카니의 패배', battle: at(parkanyFirst, 51, 54.75) },
  { id: 'haystack', name: '건초 더미 위의 왕', lines: haystack },
  { id: 'parkany', name: '파르카니의 다리', battle: at(parkany, 54, 58.75) },
  { id: 'esztergom', name: '에스테르곰의 바위', battle: at(esztergom, 56, 61.5) },
  { id: 'szecseny', name: '세체니의 흰 깃발', battle: at(szecseny, 59, 61.25) },
  { id: 'christmasEve', name: '크라쿠프의 성탄 전야', lines: christmasEve },
  { id: 'jazlowiec', name: '야즈워비에츠의 성', battle: at(jazlowiec, 62, 70) },
  { id: 'trajanWall', name: '책을 든 왕', lines: trajanWall },
  { id: 'steppe', name: '불타는 풀밭', battle: at(steppe, 66, 67.5) },
  { id: 'nineveh', name: '사십 일이 지나면', lines: nineveh },
  { id: 'pererita', name: '페레리타, 마지막 창', battle: at(pererita, 68, 69) },
  { id: 'garden', name: '빌라누프의 저녁', lines: garden },
  { id: 'stavaBene', name: '스타바 베네', lines: stavaBene },
];
