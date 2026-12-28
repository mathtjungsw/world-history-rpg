// 같은 전투의 여러 국면은 사건의 시기와 장소를 공유한다. 세부 전술과 대사는 별도 표식을 따른다.
const phases = (ids,row) => Object.fromEntries(ids.split(' ').map(id => [id,row]));
const aks = (name,id) => ['한국민족문화대백과사전 · '+name,'https://encykorea.aks.ac.kr/Article/'+id];
const eulji = aks('을지문덕','E0042969');
const piye = ['피예 승전비','https://www.attalus.org/egypt/piye.html'];
const ahmose = ['에바나의 아들 아흐모세의 묘문','https://zenodo.org/records/1550970/files/article.pdf#page=15'];
const zhuge = ['삼국지 권35 제갈량전','https://zh.wikisource.org/wiki/三國志/卷35'];
const waterloo = role => [1815,'1815년 6월 18일','워털루 전장',role,
  ['영국 국립육군박물관 · 워털루 전투','https://www.nam.ac.uk/explore/battle-waterloo']];

export const contextEvents = {
  gyebaek: phases('threeCamps leftCamp sharedRice rightValley middleCamp nightCount fourVictories fathersAndSons twoYouths helmetOff horseReturns lastStand strengthGone',
    [660,'660년','황산벌','백제 달솔',aks('계백','E0003142')]),
  eulji: {
    ...phases('enemyCamp comeBackOnce yaluBoat',[612,'612년','압록수 일대','고구려 장군',eulji]),
    ...phases('firstRetreat hungryFaces burningCamp seventhLoss',[612,'612년','압록수에서 살수로 가는 길','고구려 장군',eulji]),
    squareMarch: [612,'612년','평양에서 살수로 가는 길','고구려 장군',eulji],
    salsu: [612,'612년','살수','고구려 장군',eulji],
    ...phases('nightAfter nightChase',[612,'612년','살수에서 압록수 방면','고구려 장군',eulji])
  },
  yeon: { sasu: [662,'662년','평양 인근 사수','고구려 대막리지',aks('사수전투','E0079561')] },
  jangbogo: { cheonghae: [828,'828년','완도 청해진','청해진대사',aks('장보고','E0048474')] },
  gangisik: { west: [598,'598년 · 전승','요서 방면','전승 속 고구려 장수',aks('강이식','E0001350')] },
  hodong: {
    ep128x0: [32,'32년 봄 · 설화','옥저','고구려 왕자',aks('호동왕자','E0063722')],
    ...phases('ep128x1 ep128x2',[32,'32년 · 설화','낙랑','고구려 왕자',aks('호동왕자','E0063722')])
  },
  piye: {
    ...phases('ep173x0 ep173x1',[null,'재위 21년 무렵','헤르모폴리스','쿠시의 왕',piye]),
    ep173x2: [null,'재위 21년 무렵','멤피스','쿠시의 왕',piye]
  },
  ahmoseI: {
    ep174x0: [null,'기원전 16세기','아바리스','이집트 파라오',ahmose],
    ep174x1: [null,'기원전 16세기','샤루헨','이집트 파라오',ahmose],
    ep174x2: [null,'기원전 16세기','누비아','이집트 파라오',ahmose],
    ep174x3: [null,'기원전 16세기','이집트 남부','이집트 파라오',ahmose]
  },
  liubang: { feng: [-209,'기원전 209년 무렵','풍읍','패공',['사기 권8 고조본기','https://zh.wikisource.org/wiki/史記/卷008']] },
  zhugeliang: {
    crossbowSilk: [208,'208년','시상','유비의 사절',zhuge],
    redCliffWind: [208,'208년','적벽 전역','동맹을 교섭한 사절',zhuge],
    chengduGate: [214,'214년','성도','유비군 군사',zhuge],
    baidiPromise: [223,'223년','영안','촉한 승상',zhuge],
    autumnWind: [234,'234년','오장원','촉한 승상',zhuge]
  },
  napoleon: phases('hougoumont lahaye plancenoit guard',waterloo('프랑스 황제')),
  wellington: phases('hougoumontGate laHaye erlonAttack greatSquares lastGuard',waterloo('연합군 지휘관'))
};
