// 전투의 연도와 휴가가 직접 한 일은 구분한다. 근거와 한계는 docs/history-h4-liao.md 참조.
const liao = (n, title) => ['요사 권' + n + ' ' + title, 'https://zh.wikisource.org/wiki/遼史/卷' + n];
const song = n => ['속자치통감장편 권' + n, 'https://zh.wikisource.org/wiki/續資治通鑑長編/卷0' + n];
const life = liao(83, '야율휴가전');
const mu = liao(7, '목종 본기');
const jing = liao(9, '경종 본기');
const sheng = n => liao(n, '성종 본기');
const east = song(27);

// 나이 계산에만 쓰는 설정 연도다. 사건 연도와 따로 둔다.
export const liaoYears = { ministerBowl: 955, xgShiwei: 965, wuguWinter: 966, motherAndSon: 982, restInTurns: 983, uwolIsComing: 989, cattleReturned: 994 };

export const liaoEvents = {
  xiuge: {
    yulinValley: [965, '965년 음력 7월', '상경 북쪽 유림욕', '소간 휘하 종군 · 현장 참여 추정', mu],
    wuguWinter: [null, '966년 겨울 무렵 · 추정', '오고부 방면', '소간 휘하 토벌군', life],
    cupOfWine: [967, '967년 음력 정월', '요나라 조정', '오고부 원정에 종군한 장수', mu],

    capitalBesieged: [979, '979년 음력 6월', '요 남경 일대', '오원군을 이끄는 구원군 지휘관', life],
    nightClimbers: [979, '979년', '요 남경 성벽', '구원군 지휘관 · 성 안은 야율학고가 방어', liao(83, '야율학고전')],
    twoTorches: [979, '979년', '요 남경으로 가는 길', '오원군을 이끄는 구원군 지휘관', life],
    gaolianghe: [979, '979년 음력 7월', '남경 고량하', '오원군을 이끄는 구원군 지휘관', jing],
    thirtyLi: [979, '979년 음력 7월', '고량하에서 탁주 방면', '송군을 추격한 오원군 지휘관', life],
    threeWounds: [979, '979년 음력 7월', '고량하 전투 직후의 요군 진영', '부상한 구원군 지휘관', life],
    cartToZhuozhou: [979, '979년 음력 7월', '탁주로 향하는 길', '수레로 추격한 오원군 지휘관', life],
    donkeyCart: [979, '979년 음력 7월', '탁주', '송 태종을 뒤쫓은 구원군 지휘관', jing],
    falseSurrender: [979, '979년', '만성', '한광사 휘하 부대 지휘관', life],
    manchengFirst: [979, '979년', '만성', '한광사 휘하 부대 지휘관', life],
    manchengHill: [979, '979년', '만성 인근 고지', '군대를 수습한 요군 지휘관', life],
    fiveCrimes: [979, '979년', '만성 전투 뒤 요 조정', '남쪽 수비를 맡은 북원대왕', life],

    waqiaoEast: [980, '980년 음력 11월', '와교관 동쪽', '북원대왕', jing],
    waqiaoWater: [980, '980년 음력 11월', '와교관 부근 물길', '정예 기병을 이끈 북원대왕', life],
    mozhouChase: [980, '980년 음력 11월', '와교관에서 막주까지', '송군을 추격한 북원대왕', jing],
    mozhouAgain: [980, '980년 음력 11월', '막주 방면', '북원대왕 · 직접 지휘는 불명', jing],
    goldenBowl: [980, '980년 겨울', '와교관 원정 뒤 요 조정', '우월에 오른 북원대왕', jing],
    motherAndSon: [null, '982년 가을~983년 정월', '요 남쪽 변경', '남면행군도통을 거쳐 남경유수', sheng(10)],
    wallBuilders: [983, '983년 음력 정월', '하북의 송군 축성지', '축성 방해 명령을 받은 남경유수', sheng(10)],

    heLingtuPlan: [986, '986년 봄', '요 남경 방면', '남쪽 방어를 맡은 우월', sheng(11)],
    betweenCamps: [986, '986년 봄', '탁주 방면 두 군영 사이', '요군의 남쪽 전선 지휘관', life],
    grainAmbush: [986, '986년 음력 3월', '고안·탁주 방면 보급로', '군량 수송을 막은 요군 지휘관', sheng(11)],
    mixinThree: [986, '986년 봄', '신성 일대', '요군 지휘관 · 현장 참여 불명', east],
    backToXiong: [986, '986년 봄', '백구하·웅주 방면', '남쪽 전선을 지키는 우월', life],
    fourDays: [986, '986년', '탁주로 향하는 길', '송군의 진격을 늦춘 기병 지휘관', life],
    wellOfMud: [986, '986년', '탁주로 향하는 길', '송군의 진격을 늦춘 기병 지휘관', life],
    zhuozhouBack: [986, '986년 음력 4월', '탁주', '탁주 방면 요군 지휘관', sheng(11)],
    qigouRain: [986, '986년 음력 5월', '기구관 북쪽', '조빈의 군대를 추격한 요군 지휘관', east],
    jumaFerry: [986, '986년 음력 5월', '거마하 나루', '요군 추격대 지휘관 · 현장 참여 불명', east],
    wagonRing: [986, '986년', '탁주에서 남쪽으로 이어진 퇴로', '송군 수레 대열을 포위한 지휘관', life],
    shaheSmoke: [986, '986년', '역주 동쪽 사하 강변', '요군 추격대 지휘관', life],
    quietRiver: [986, '986년 음력 5월', '거마하 나루', '요군 추격대 지휘관', east],
    moundOfDead: [986, '986년', '요 남경 방면', '전공으로 송국왕에 봉해진 장수', life],
    riverBorder: [986, '986년', '요나라 남쪽 전선', '황하까지 진격하자고 청한 송국왕', life],
    yangyeHead: [986, '986년 음력 7월', '요 남쪽 전선', '야율사진의 전과를 전달받은 송국왕', sheng(11)],

    wangduSnow: [986, '986년 음력 12월', '망도', '요군 선봉도통', sheng(11)],
    passBeforeJunzi: [986, '986년 겨울', '유정양의 합류 길목', '요군 선봉도통', life],
    frozenBows: [986, '986년 겨울', '군자관 일대', '요군 선봉도통', east],
    junziFrozen: [986, '986년 음력 12월', '군자관', '요군 선봉도통', east],
    emperorVisits: [988, '988년 음력 4월', '야율휴가의 집', '황제의 방문을 받은 송국왕', sheng(12)],
    yizhouScout: [988, '988년 음력 8월', '역주로 향하는 길', '소배압과 함께 정찰한 송국왕', sheng(12)],
    longWallPass: [988, '988년 음력 10월', '장성구', '요군을 이끈 송국왕', sheng(12)],
    beaconTower: [988, '988년 겨울', '당하 다리 부근 봉화대', '기병을 이끈 우월', ['송사 권272 형사전', 'https://zh.wikisource.org/wiki/宋史/卷272']],
    tangheRiders: [988, '988년 음력 11월', '당하 일대', '요군 지휘관 · 현장 참여 추정', song(29)],
    redPearl: [989, '989년 봄', '요 황실 장막', '재생례를 치른 우월 겸 송국왕', sheng(12)],
    shaheSummer: [989, '989년 여름', '역주 방면 사하 북쪽', '정예군을 이끈 송국왕', life],
    taizhouJune: [989, '989년 음력 6월', '태주', '소배압과 함께 출전한 송국왕', sheng(12)],
    xuheBreakfast: [989, '989년', '당하와 서하 사이', '송군 수송대를 노린 우월', song(30)],
    rainIce: [998, '998년 음력 12월', '요나라', '우월 겸 송국왕', sheng(14)]
  }
};
