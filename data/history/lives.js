import { thirtyEighthLives } from './group38.js';
import { thirtySeventhLives } from './group37.js';
import { thirtySixthLives } from './group36.js';
import { thirtyFifthLives } from './group35.js';
import { thirtyFourthLives } from './group34.js';
import { thirtyThirdLives } from './group33.js';
import { thirtyFirstLives } from './group31.js';
import { thirtiethLives } from './group30.js';
import { twentyNinthLives } from './group29.js';
import { twentyEighthLives } from './group28.js';
import { twentySeventhLives } from './group27.js';
import { twentySixthLives } from './group26.js';
import { twentyFifthLives } from './group25.js';
import { twentyFourthLives } from './group24.js';
import { twentyThirdLives } from './group23.js';
import { twentySecondLives } from './group22.js';
import { twentyFirstLives } from './group21.js';
import { twentiethLives } from './group20.js';
import { nineteenthLives } from './group19.js';
import { group32Lives } from './group32.js';
import { murongkeLife } from './group-murongke.js';
import { eighteenthLives } from './group18.js';
import { seventeenthLives } from './group17.js';
import { sixteenthLives } from './group16.js';
import { fifteenthLives } from './group15.js';
import { fourteenthLives } from './group14.js';
import { thirteenthLives } from './group13.js';
import { twelfthLives } from './group12.js';
import { eleventhLives } from './group11.js';
import { tenthLives } from './group10.js';
import { eighthLives } from './group8.js';
import { seventhLives } from './group7.js';
import { ninthLives } from './group9.js';
import { sixthLives } from './group6.js';
import { fifthLives } from './group5.js';
import { fourthLives } from './group4.js';
import { thirdLives } from './group3.js';
import { secondLives } from './group2.js';
import { references } from './refs.js';
import { sinSources } from './group1-sin.js';
import { ismailLife } from './group-ismail.js';
import { shershahLife } from './group-shershah.js';
import { tuobataoLife } from './group-tuobatao.js';
import { licunxuLife } from './group-licunxu.js';
import { rajendraLife } from './group-rajendra.js';
import { theodoricLife } from './group-theodoric.js';
import { clovisLife } from './group-clovis.js';
import { yusufLife } from './group-yusuf.js';
import { abdrahmanLife } from './group-abdrahman.js';
import { suppiluliumaLife } from './group-suppiluliuma.js';
import { samudraguptaLife } from './group-samudragupta.js';
import { ezanaLife } from './group-ezana.js';
import { henriIVLife } from './group-henriIV.js';
import { seleukosLife } from './group-seleukos.js';
import { kulteginLife } from './group-kultegin.js';
import { trinringLife } from './group-trinring.js';
import { ghoridLife } from './group-ghorid.js';
import { sonnialiLife } from './group-sonniali.js';
import { svyatoslavLife } from './group-svyatoslav.js';
import { charlesboldLife } from './group-charlesbold.js';
import { jagielloLife } from './group-jagiello.js';
import { askiaLife } from './group-askia.js';
import { jaumeLife } from './group-jaume.js';
import { davitLife } from './group-davit.js';
import { aloomaLife } from './group-alooma.js';
import { kaloyanLife } from './group-kaloyan.js';
import { afonsoLife } from './group-afonso.js';
import { ranjitLife } from './group-ranjit.js';
import { belaLife } from './group-bela.js';
import { dusanLife } from './group-dusan.js';
import { ahmadshahLife } from './group-ahmadshah.js';
import { ottokarLife } from './group-ottokar.js';
import { eupatorLife } from './group-eupator.js';
import { muminLife } from './group-mumin.js';
import { yaqubLife } from './group-yaqub.js';
import { elcidLife } from './group-elcid.js';
import { hayreddinC5Life } from './group-hayreddinC5.js';
import { doriaC5Life } from './group-doriaC5.js';
import { cordobaADLife } from './group-cordobaAD.js';
import { bayardLife } from './group-bayard.js';
import { cheokLife } from './group-cheok.js';
import { ganningLife } from './group-ganning.js';
import { masayukiLife } from './group-masayuki.js';
import { xenophonLife } from './group-xenophon.js';
import { bayezidYLife } from './group-bayezidY.js';
import { koxingaLife } from './group-koxinga.js';
import { aurelianLife } from './group-aurelian.js';
import { goseonjiLife } from './group-goseonji.js';
import { deruyterLife } from './group-deruyter.js';
import { philipLife } from './group-philip.js';
import { lythuongkietLife } from './group-lythuongkiet.js';
import { yanggyuLife } from './group-yanggyu.js';

// 영입 후 열람하는 인물별 해설. 본편 세이브나 승리 보고서를 합치지 않는다.
export const lives = {
  ismail:ismailLife,
  shershah:shershahLife,
  tuobatao:tuobataoLife,
  licunxu:licunxuLife,
  rajendra:rajendraLife,
  theodoric:theodoricLife,
  clovis:clovisLife,
  yusuf:yusufLife,
  abdrahman:abdrahmanLife,
  suppiluliuma:suppiluliumaLife,
  samudragupta:samudraguptaLife,
  ezana:ezanaLife,
  henriIV:henriIVLife,
  seleukos:seleukosLife,
  kultegin:kulteginLife,
  trinring:trinringLife,
  murongke:murongkeLife,
  ghorid:ghoridLife,
  sonniali:sonnialiLife,
  svyatoslav:svyatoslavLife,
  charlesbold:charlesboldLife,
  jagiello:jagielloLife,
  askia:askiaLife,
  jaume:jaumeLife,
  davit:davitLife,
  alooma:aloomaLife,
  kaloyan:kaloyanLife,
  afonso:afonsoLife,
  ranjit:ranjitLife,
  bela:belaLife,
  dusan:dusanLife,
  ahmadshah:ahmadshahLife,
  ottokar:ottokarLife,
  eupator:eupatorLife,
  mumin:muminLife,
  yaqub:yaqubLife,
  elcid:elcidLife,
  hayreddinC5:hayreddinC5Life,
  doriaC5:doriaC5Life,
  cordobaAD:cordobaADLife,
  bayard:bayardLife,
  cheok:cheokLife,
  ganning:ganningLife,
  masayuki:masayukiLife,
  xenophon:xenophonLife,
  bayezidY:bayezidYLife,
  koxinga:koxingaLife,
  aurelian:aurelianLife,
  goseonji:goseonjiLife,
  deruyter:deruyterLife,
  philip:philipLife,
  lythuongkiet:lythuongkietLife,
  yanggyu:yanggyuLife,
  ...seventhLives, ...eighthLives, ...group32Lives, ...twentyThirdLives, ...twentySecondLives, ...twentyFirstLives, ...twentiethLives, ...nineteenthLives, ...eighteenthLives, ...seventeenthLives, ...sixteenthLives, ...fifteenthLives, ...fourteenthLives, ...thirteenthLives, ...twelfthLives, ...eleventhLives, ...tenthLives, ...ninthLives, ...sixthLives, ...fifthLives,
  ...fourthLives,
  ...thirdLives,
  ...secondLives,
  kimjong:{
    title:'두만강에 고을을 세우고 고려의 역사를 쓰다',
    ties:[['세종','국경을 맡기되 성급한 출병에는 제동을 걸었다.','ep133order'],
      ['정인지','김종서와 함께 고려의 역사를 다시 정리했다.','ep133history'],
      ['단종과 숙부 수양대군','어린 왕을 보좌하던 좌의정은 왕의 숙부가 일으킨 정변에서 목숨을 잃었다.','farewell']],
    years:[['1418','강원도에서 농작물 피해 조사 결과를 다시 확인했다.'],
      ['1433~1441','함길도에 부임해 두만강 일대에 조선의 고을을 정비했다. 부령을 끝으로 육진이 갖춰진 때는 1449년이다.'],
      ['1451~1452','『고려사』에 이어 사건을 해마다 엮은 『고려사절요』를 올렸다.'],
      ['1453','계유정난으로 피살됐다. 1746년에 관직이 회복됐다.']],
    impact:'육진은 두만강을 따라 조선의 지배를 굳혔다. 남쪽에서 옮겨 온 주민과 터전을 떠난 여진 사람에게는 고향이 달라진 사건이었다.',
    question:'국경을 지킨 장수와 역사를 쓴 문신 중 어느 쪽이었을까?',
    reading:'그는 문과에 급제해 지방을 조사하고 군사를 지휘했으며 역사 편찬도 총괄했다. 그가 맡은 일을 함께 보아야 경계선 안팎에서 누구의 말이 기록됐는지 묻게 된다. 생년은 우리역사넷의 1383년설을 채택했다. 한국민족문화대백과사전은 1381년을 제시한다.',
    sources:[references.kimjong,['한국민족문화대백과사전 · 김종서','https://encykorea.aks.ac.kr/Article/E0010494'],['육진','https://encykorea.aks.ac.kr/Article/E0042168']]
  },
  ansiLord:{
    title:'기록에 남은 성, 뒤에 붙은 이름',
    ties:[['고연수와 고혜진','성 밖에서 구원군을 이끌었다. 이들이 패하자 성 안의 병력만으로 버텨야 했다.','ep134x0Story'],
      ['이세민','안시성을 공격한 당 태종이다. 같은 밤에 성 안에서는 밧줄을, 성 밖에서는 경계를 준비했다.','ep134nightStory'],
      ['김부식','수백 년 뒤 성주를 높이 평가하면서 이름이 전하지 않음을 아쉬워했다.','farewell']],
    years:[['645년 여름','당군이 안시성을 포위했다. 외부 구원군이 패했고 성 안에서 시도한 야습도 막혔다.'],
      ['645년 가을','당이 쌓은 토산이 무너지자 수비군이 그 위를 차지했다. 당은 사흘 동안 되찾지 못했다.'],
      ['음력 9월','추위와 군량 부족 속에 당군이 물러났다. 그 뒤 성주의 행적은 확인되지 않는다.']],
    impact:'성주에게 남은 시간은 곧 당 원정군이 잃는 시간이었다. 성벽을 다시 막고, 상대의 공격 거점까지 점령하면서 포위가 길어졌다.',
    question:'성주의 이름과 활약은 같은 기록에 나올까?',
    reading:'『삼국사기』가 전하는 것은 성을 지킨 지휘관과 수비군의 활동이다. 양만춘이라는 이름은 후대에 전해졌다. 토산 아래에 굴을 팠다는 주장도 붕괴 뒤 언덕을 점령한 기록과 구별해야 한다.',
    sources:[references.ansiLord,['삼국사기 · 안시성전투','https://contents.history.go.kr/front/hm/view.do?levelId=hm_014_0020'],['안시성전투','https://encykorea.aks.ac.kr/Article/E0034848']]
  },
  heukchi:{
    title:'임존성 안과 밖에서',
    ties:[['사타상여와 지수신','흑치상지와 사타상여는 당의 지원을 받고 지수신이 지키는 임존성을 쳤다.','ep135x1Story'],
      ['이경현','청해에서 패한 당군의 지휘관이다. 흑치상지의 야습을 틈타 병력을 수습했다.','ep135x2Story'],
      ['흑치준','옥중에서 숨진 아버지의 억울함을 호소하고 묘를 옮겼다.','farewell']],
    years:[['660~663','백제 멸망 뒤 임존성에서 저항했다. 뒤에 당에 귀순해 그 성을 공격했다.'],
      ['678~681','토번군과 싸우며 퇴로를 열고 보급을 끊었다. 하원에서는 경계와 군량 확보를 맡았다.'],
      ['686~687','양정에서 밤을 넘기고 황화퇴에서 돌궐군을 격파했다.'],
      ['689~699','모반 혐의로 투옥돼 숨졌다. 698년 누명이 풀리고 이듬해 이장됐다.']],
    impact:'백제 부흥군의 거점을 지킨 지휘관이 그 거점을 점령하는 데도 앞장섰다. 훗날 당의 변경에서 남긴 전공만 읽으면 이 전환을 놓치기 쉽다.',
    question:'같은 이름이 묘지명과 당의 역사서에서 어떻게 다르게 보일까?',
    reading:'가족이 남긴 묘지명에는 백제 시절 관등과 아들이 다시 장사 지낸 사연이 남았다. 당의 열전에는 전공과 군대 운영이 자세하다. 토번과 싸운 연대도 책마다 달라 양비천은 무렵으로 표시했다.',
    sources:[references.heukchi,['구당서 · 흑치상지전','https://zh.wikisource.org/wiki/舊唐書/卷109'],['신당서 · 흑치상지전','https://zh.wikisource.org/wiki/新唐書/卷110']]
  },
  daejo:{
    title:'추격이 멎은 뒤, 나라를 세우다',
    ties:[['걸걸중상','『신당서』가 대조영의 아버지로 적은 인물이다. 무리를 이끈 첫 단계에 관한 두 당서의 서술이 다르다.','opening'],
      ['걸사비우와 이해고','말갈의 걸사비우를 쓰러뜨린 이해고는 대조영의 무리까지 추격했다.','ep136x0Story'],
      ['대무예','대조영이 죽은 뒤 왕위를 이은 아들로, 발해의 무왕이다.','farewell']],
    years:[['696','거란의 반란으로 영주 일대에 혼란이 일었다.'],
      ['7세기 말','천문령에서 고구려 유민과 말갈 병력이 추격을 막았다. 게임에서 길목 방어와 반격으로 나눈 한 전투다.'],
      ['698년 무렵','동모산 일대에 자리를 잡고 진국을 세웠다.'],
      ['713~719','당의 발해군왕 책봉을 받았다. 719년 사망하고 아들 대무예가 이었다.']],
    impact:'추격군을 물리치고 여러 집단이 모일 거점을 마련했다. 군사를 보내 뒤쫓았던 당과는 이후 사절과 책봉이 오가는 관계를 맺었다.',
    question:'처음부터 대조영 한 사람이 모두 이끌었을까?',
    reading:'『구당서』는 대조영을 앞에 세우고 『신당서』는 걸걸중상에서 대조영으로 지휘가 넘어갔다고 썼다. 영주를 떠난 시점과 천문령에서 싸운 시점을 같은 해로 단정할 수도 없다.',
    sources:[references.daejo,['구당서 · 발해말갈','https://zh.wikisource.org/wiki/舊唐書/卷199下'],['신당서 · 발해','https://zh.wikisource.org/wiki/新唐書/卷219']]
  },
  sinrip:{
    title:'두만강에서 탄금대까지',
    ties:[['이박','신립과 힘을 합쳐 포위된 훈융진을 구했다.','ep137x0Story'],
      ['이제신','북병사로 여러 고을의 군사를 모아 세 갈래로 출동시켰다.','ep137samStory'],
      ['김여물','조령에서 막자는 의견을 냈지만 지휘관과 판단이 갈렸다. 끝내 충주에서 함께 숨졌다.','ep137x2Story']],
    years:[['1583년 초','경원성·훈융진을 구하고 두만강 너머로 추격했다. 이어 북병사의 명에 따라 출동했다.'],
      ['1583년 5월','종성을 구원했다. 이번에는 강가에서 추격을 멈췄다.'],
      ['1584~1587','함경도북병사에 올랐다. 뒤에 흥양에 출동했을 때는 왜선이 떠난 뒤였다.'],
      ['1592년 4월','삼도순변사로 충주에서 일본군에 맞섰다. 조선군은 패했고 신립은 전사했다.']],
    impact:'북방에서 구원에 성공한 신립은 충주에서 일본군의 진격을 저지하지 못했다. 조정이 피란길에 올랐고 수비군을 믿고 남은 주민도 피해를 입었다.',
    question:'탄금대에서 패한 까닭은 배수진 하나로 설명될까?',
    reading:'『선조수정실록』은 진 앞의 논과 정찰의 어려움을 전한다. 전투 장소가 적의 접근을 제한할 수도 있었다는 연구는 적정 판단과 진을 나간 시점에 주목한다. 지형을 고른 일과 그 위에서 내린 명령을 나누어 볼 수 있다.',
    sources:[sinSources.border,sinSources.chungju,sinSources.study]
  },
  ...twentyFourthLives,
  ...twentyFifthLives,
  ...twentySixthLives,
  ...twentyEighthLives,
  ...twentyNinthLives,...thirtiethLives,...thirtyFirstLives,...thirtyThirdLives,...thirtyFourthLives,...thirtyFifthLives,...thirtySixthLives,...thirtySeventhLives,...thirtyEighthLives,
  ...twentySeventhLives,
};
