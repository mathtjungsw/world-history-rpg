// 전역을 여러 임무로 나눈 곳은 같은 연대를 공유한다. 출처의 차이는 docs/history-h4-qin.md 참고.
const shi = (volume, title) => ['사기 권' + volume + ' ' + title, 'https://zh.wikisource.org/wiki/史記/卷' + String(volume).padStart(3, '0')];
const bai = shi(73, '백기왕전열전');
const qin = shi(5, '진본기');
const table = shi(15, '육국연표');
const canal = ['수경주 권28 면수', 'https://zh.wikisource.org/wiki/水經注/28'];
const yique = [-293, '기원전 293년', '이궐', '진나라 좌경', bai];
const hua = '기원전 274~273년경';
const cp = '장평의 진군 상장군';

export const qinEvents = {
  baiqi: {
    xinchengGate: [-294, '기원전 294년', '한나라 신성', '진나라 좌서장', bai],
    yiqueDecoy: yique,
    yiqueFlank: yique,
    yiqueChase: yique,
    fiveTowns: [-293, '기원전 293년', '이궐 일대 다섯 성', '이궐에서 승리한 좌경', bai],
    anyiEast: [null, '기원전 293년 무렵', '안읍 동쪽에서 간하까지', '진나라 국위', bai],
    yuanWall: [-292, '기원전 292년', '위나라 원성', '진나라 대량조', qin],
    sixtyTowns: [null, '기원전 292년설·289년설', '위나라의 여러 성', '위나라 원정군 지휘관', bai],
    wanForge: [-292, '기원전 292년', '초나라 완', '진의 초나라 공격군 장수로 추정', qin],
    yuanAgain: [null, '기원전 291년 무렵', '위나라 원성', '객경 사마조와 함께 공성 지휘', bai],
    guanglangHill: [null, '기원전 286년설·280년설', '조나라 광랑성', '조나라 원정군 지휘관', qin],
    dengTown: [-279, '기원전 279년', '초나라 등성', '진나라 대량조', qin],
    longCanal: [-279, '기원전 279년', '언성 서쪽 장곡수', '언성 수공을 지휘한 대량조', canal],
    yanWater: [-279, '기원전 279년', '초나라 언성', '초나라 원정군을 이끈 대량조', canal],
    yingGate: [-278, '기원전 278년', '초나라 수도 영', '진나라 대량조', qin],
    yilingFire: [-278, '기원전 278년', '초나라 이릉', '영을 점령한 원정군 지휘관', bai],
    jinglingMarsh: [-278, '기원전 278년', '초나라 경릉', '동쪽으로 진격한 진군 지휘관', table],
    wuGorge: [null, '기원전 278~277년 무렵', '초나라 무·검중', '열전에서 평정을 맡은 무안군', bai],
    twoTowns: [-276, '기원전 276년', '위나라의 두 성', '위나라를 공격한 무안군', qin],
    huayangMarch: [null, hua, '화양 방면', '화양으로 진군한 무안군', table],
    mangmaoFlight: [null, hua, '화양', '위나라 망묘에 맞선 무안군', bai],
    yellowRiver: [null, hua, '황하 물가', '조나라 가언과 싸운 무안군', bai],
    xingWall: [-264, '기원전 264년', '한나라 형성', '한나라 원정군을 이끈 무안군', bai],
    taihangRoad: [-263, '기원전 263년', '남양의 태항산 길', '산길 차단을 지휘한 무안군', bai],
    yewangSurrender: [-262, '기원전 262년', '한나라 야왕', '한나라 전선의 무안군', bai],
    falseRetreat: [-260, '기원전 260년', '장평 전선', '몰래 임명된 진나라 상장군', bai],
    behindArmy: [-260, '기원전 260년', '장평의 조군 후방', cp, bai],
    betweenWalls: [-260, '기원전 260년', '장평의 조군 보루 사이', cp, bai],
    lightTroops: [-260, '기원전 260년', '장평 포위망', cp, bai],
    reliefRoad: [-260, '기원전 260년', '장평으로 통하는 보급로', cp, bai],
    lastCharge: [-260, '기원전 260년 가을', '장평의 진군 보루', cp, bai],
  },
};

// 단일 연도를 확정하기 어려운 임무의 게임 나이 전용 기준. 역사 연대 표시에는 쓰지 않는다.
export const qinYears = {
  anyiEast: -293, sixtyTowns: -292, yuanAgain: -291, guanglangHill: -280,
  wuGorge: -277, huayangMarch: -273, mangmaoFlight: -273, yellowRiver: -273,
};
