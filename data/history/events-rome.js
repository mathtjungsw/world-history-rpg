// 전쟁 기록에 적힌 시기와 게임에서 나이를 계산할 때만 쓸 기준 연도를 분리한다.
const crassus = ['플루타르코스 『크라수스전』', 'https://classics.mit.edu/Plutarch/crassus.html'];
const orodes = ['이란 백과사전 · 오로데스 2세', 'https://www.iranicaonline.org/articles/orodes-ii/'];
const dio = ['카시우스 디오 『로마사』 40권 23장', 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/40%2A.html'];
const carrhae = (place = '카레 일대', source = crassus) =>
  [-53, '기원전 53년', place, '파르티아군 지휘관', source];

export const romeEvents = {
  surena: {
    returnRoad: [null, '기원전 58~55년 내전 중', '파르티아 · 장소 미상', '오로데스의 복위를 도운 귀족', crassus],
    seleuciaWall: [null, '기원전 55년 무렵', '티그리스강의 셀레우키아', '오로데스 측 지휘관', orodes],
    wallTop: [null, '기원전 55년 무렵', '셀레우키아 성벽', '성벽을 먼저 오른 지휘관', orodes],
    winterTowns: [null, '기원전 54~53년 겨울', '메소포타미아의 주둔지', '파르티아군 지휘관', crassus],
    scoutsLost: carrhae(),
    drumsAndArmor: carrhae(),
    lightTroops: carrhae(),
    arrowCamels: carrhae(),
    publiusLured: carrhae(),
    gaulsBelow: carrhae(),
    sandHill: carrhae(),
    drumsAgain: carrhae(),
    abgarBehind: carrhae('카레 일대', dio),
    untilNight: carrhae(),
    twentySwords: carrhae('카레로 가는 길의 언덕'),
    marshDawn: carrhae('시나카 방면의 늪지'),
    octaviusDown: carrhae('시나카 아래 언덕'),
    goldenBridle: carrhae('시나카 부근 회담장'),
  },
};

export const romeYears = {
  surena: { returnRoad: -55, seleuciaWall: -55, wallTop: -55, winterTowns: -54 },
  spartacus: { ep119x6: -71 },
};
