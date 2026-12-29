import { mission, prepareMissions } from './campaigns/group25-missions.js';
import { adapted as reply, record as reading } from './stories/lines.js';
import { at } from './battles/army.js';
import { dalan } from './battles/genghis/dalan.js';
import {
  alashai, bamiyan, bukhara, huailai, huihepu, keyimen, lingzhou, otrar, samarkand, taliqan, termez, yehuling,
} from './battles/genghis/empires.js';
import { indus } from './battles/genghis/indus.js';
import { jejeer } from './battles/genghis/jejeer.js';
import { juyong } from './battles/genghis/juyong.js';
import { kharakhaljid } from './battles/genghis/kharakhaljid.js';
import { koiten } from './battles/genghis/koiten.js';
import { merkit } from './battles/genghis/merkit.js';
import { naqu } from './battles/genghis/naqu.js';
import { buyiruk, hulaan, irtysh, jurkin, karadal, nemurges, onan, ulja } from './battles/genghis/tribes.js';
import {
  anda, arrowWound, ashes, cliff, epilogue, farewell, goldenBuddha, greatKhan, heirs, ironGate, lastRide, leap, longBeard, naya, parwan, unicorn,
  westward, wildFox,
} from './stories/genghis/empire.js';
import { abandoned, cangue, childhood, eightHorses, khan, moonlight, sableCoat } from './stories/genghis/rise.js';
import {
  archer, baljuna, cartWheel, emptyFires, falseFeast, gurkhan, jelmeNight, kettles, manyFires, silverCradle, threeDays,
} from './stories/genghis/war.js';

// 칭기즈 칸 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'childhood', name: '핏덩이를 쥔 아이', lines: childhood },
  { id: 'abandoned', name: '그림자밖에 벗이 없다', lines: abandoned },
  { id: 'cangue', name: '양털 수레', lines: cangue },
  { id: 'eight-horses', name: '여덟 마리의 말', lines: eightHorses },
  { id: 'sable-coat', name: '검은담비 외투', lines: sableCoat },
  { id: 'merkit', name: '메르키트 야습', battle: at(merkit, 1, -2.75) },
  { id: 'moonlight', name: '달빛 아래에서', lines: moonlight },
  { id: 'khan', name: '칭기즈 칸', lines: khan },
  { id: 'dalan', name: '달란 발주트 전투', battle: at(dalan, 2, -1.25) },
  { id: 'kettles', name: '꺾은 화살', lines: kettles },
  { id: 'ulja', name: '울자강 전투', battle: at(ulja, 3, 6.5) },
  { id: 'silver-cradle', name: '은 요람과 금고리', lines: silverCradle },
  { id: 'jurkin', name: '주르킨 전투', battle: at(jurkin, 7, 6) },
  ...mission("gmMona","모나차산의 가축 떼","jurkin","grove","strike","메르키트","토크토아의 본대",[
    reading("원사 권1 태조",null,"한때 아버지를 도왔던 옹 칸이 도망자 신세가 됐다. 테무친은 모나차산에서 토크토아가 이끄는 메르키트와 맞섰다.",{scene:'mongolCamp'}),
    reply("boorchu","옹 칸을 따라온 사람들 말에 안장이 하나뿐입니다. 나머지는 도중에 팔았다더군요."),
    reply('genghis',"한 사람에게 말 한 필을 준들 그 집 아이들은 무엇을 먹겠나. 가축을 모을 자리를 봐 두게."),
  ],"비탈에서 적의 중심을 끊어라."),
  { id: 'gurkhan', name: '열한 부족의 맹세', lines: gurkhan },
  { id: 'koiten', name: '쿠이텐 전투', battle: at(koiten, 9, 0.75, 'boorchu jurchedei belgutei huildar khasar mukhali subutai khubilai dodai') },
  { id: 'onan', name: '오논강 전투', battle: at(onan, 11, 12) },
  { id: 'jelme-night', name: '젤메의 밤', lines: jelmeNight },
  { id: 'archer', name: '화살을 쏜 사람', lines: archer },
  { id: 'nemurges', name: '달란 네무르게스 전투', battle: at(nemurges, 13, 12.75, 'jebe mukhali jurchedei subutai huildar jelme khasar khubilai chilaun borokhul') },
  { id: 'cart-wheel', name: '수레바퀴의 높이', lines: cartWheel },
  { id: 'buyiruk', name: '키질바시 호수 전투', battle: at(buyiruk, 14, 15.5, 'jebe boorchu jurchedei huildar mukhali khasar subutai chilaun borokhul khubilai') },
  { id: 'empty-fires', name: '빈 모닥불', lines: emptyFires },
  { id: 'hulaan', name: '홀라안 쿠트 구원전', battle: at(hulaan, 18, 17) },
  { id: 'false-feast', name: '거짓 잔치', lines: falseFeast },
  { id: 'kharakhaljid', name: '카라칼지드 사막 전투', battle: at(kharakhaljid, 18, 7.5, 'chilaun khubilai belgutei boorchu jelme mukhali borokhul subutai jebe dodai') },
  { id: 'baljuna', name: '발주나의 흙탕물', lines: baljuna },
  { id: 'jejeer', name: '제제에르 산의 기습', battle: at(jejeer, 19, 2.75) },
  { id: 'three-days', name: '사흘을 싸운 사람', lines: threeDays },
  { id: 'many-fires', name: '별보다 많은 불', lines: manyFires },
  { id: 'naqu', name: '나쿠 절벽 전투', battle: at(naqu, 22, -0.75) },
  { id: 'cliff', name: '절벽의 아침', lines: cliff },
  { id: 'karadal', name: '카라달 후자우르 전투', battle: at(karadal, 24, 24) },
  { id: 'naya', name: '거짓 없는 사람', lines: naya },
  { id: 'irtysh', name: '이르티시강 전투', battle: at(irtysh, 26, 26, 'mukhali khasar khubilai chilaun jelme dodai subutai boorchu jurchedei borokhul') },
  { id: 'anda', name: '안다의 마지막', lines: anda },
  ...mission("gmLijili","역길리 요새","keyimen","fort","strike","서하","요새 수비대",[
    reading("원사 권1 태조",null,"1205년 초원의 세력 다툼이 남쪽 국경으로 번졌다. 서하에서 처음 이름이 보이는 공격 목표는 역길리의 작은 요새였다.",{scene:'siege'}),
    reply("khubilai","말을 달리다 보면 벌써 반대쪽 벽이 보입니다. 굳이 저 안으로 들어가십니까?"),
    reply('genghis',"문 앞에 몰린 낙타부터 봐라. 저 작은 요새로 드나드는 길이 몇 개인지."),
  ],"성문을 지키는 부대를 꺾어라."),
  { id: 'great-khan', name: '아홉 꼬리의 흰 깃발', lines: greatKhan },
  { id: 'golden-buddha', name: '사막 너머의 나라', lines: goldenBuddha },
  ...mission("gmFirst","다시 사막을 건너","keyimen","fort","strike","서하","오라해성 수비대",[
    reading("신원사 권3 태조",null,"1207년 가을, 칸이 직접 서하로 내려갔다. 연대기에는 오라해라 불린 성이 나온다. 뒤에 다시 모습을 드러낼 이름이다.",{scene:'siege'}),
    reply("boorchu","작년에 나눠 받은 천 명의 이름을 다 외웠습니다. 이 사막의 우물은 아직 두 곳밖에 모릅니다."),
    reply('genghis',"그 두 곳을 아는 이를 앞에 세워라. 말이 많아도 마실 곳은 두 군데뿐이다."),
  ],"성으로 드는 길을 열어라."),
  ...mission("gmPrince","세자가 보낸 기병","keyimen","plain","pair","서하","세자의 본대",[
    reading("원사 권1 태조",null,"1209년, 칭기즈 칸이 다시 서하로 내려왔다. 임금 이안전은 도성에서 기다리지 않고 세자에게 군사를 내주어 맞서게 했다.",{scene:'mongolCamp'}),
    reply("khubilai","성벽은 보이지도 않는데 적의 깃발이 먼저 나왔습니다."),
    reply('genghis',"뒤에 성으로 통하는 길이 있을 것이다. 여기서 어디로 물러나는지 눈여겨보아라."),
  ],"세자의 본대와 선봉대를 밀어내라."),
  ...mission("gmReturn","두 번째 올라해성","keyimen","fort","strike","서하","올라해성 방어대",[
    reading("원사 권1 태조",null,"서하의 야전군을 밀어낸 칸은 올라해성으로 나아갔다. 지난 원정 때 들어갔던 곳에도 다시 수비대가 있었다.",{scene:'siege'}),
    reply("boorchu","지난번에 문짝이 부서졌던 곳입니다. 경첩에 녹도 안 슬었습니다."),
    reply('genghis',"우리가 돌아간 뒤 저들도 손을 놓고 있진 않았구나."),
  ],"올라해성의 방어대를 제압하라."),
  { id: 'keyimen', name: '극이문 전투', battle: at(keyimen, 28, 30.75, 'jebe mukhali dodai jafar subutai boorchu jurchedei khasar chilaun borokhul') },
  ...mission("gmFlood","중흥부의 물길","keyimen","river","hold","서하","도성 방어대",[
    reading("원사 권1 태조",null,"극이문 너머에 서하의 도읍 중흥부가 있었다. 몽골군은 성을 물에 잠기게 하려 황하의 물길을 바꾸기 시작했다.",{scene:'river'}),
    reply("khubilai","성벽보다 낮은 땅은 이쪽에도 있습니다. 저희 말 매어 둔 자리 말입니다."),
    reply('genghis',"고삐를 다 풀어라. 물살이 바뀌면 매어 둔 채로 잃는다."),
  ],"사람이 빠질 때까지 둑을 지켜라."),
  { id: 'wild-fox', name: '무너진 둑', lines: wildFox },
  { id: 'yehuling', name: '야호령 전투', battle: at(yehuling, 30, 31.5, 'jebe jurchedei boorchu borokhul tolui jafar khubilai subutai khasar chilaun') },
  { id: 'huihepu', name: '회하보 전투', battle: at(huihepu, 33, 38.25, 'mukhali chilaun dodai jafar tolui subutai jurchedei boorchu khubilai khasar') },
  ...mission("gmBai","백등성의 입구","huailai","fort","strike","금","백등성 수비대",[
    reading("신원사 권3 태조",null,"서경으로 가는 길에 백등성이 있었다. 금을 공격한 첫해의 전투 순서는 기록마다 달라 여기서는 야호령 전역 뒤에 엮었다.",{scene:'siege'}),
    reply("mukhali","저 성 너머로 가면 서경입니다. 먼저 간 자들이 성문 아래에 붙었습니다."),
    reply('genghis',"뒤따르는 말들이 저들을 밀어 버리지 않게 거리를 벌려라."),
  ],"문 앞의 수비대를 몰아내라."),
  ...mission("gmPass","밀곡구의 원군","huailai","gorge","pair","금","오둔양의 본대",[
    reading("신원사 권3 태조",null,"1212년 가을 칭기즈 칸이 서경을 포위하자 금나라 원군이 다가왔다. 골짜기 입구로 적을 끌어내는 임무는 따로 떼어 보낸 부대가 맡았다.",{scene:'mongolCamp'}),
    reply("mukhali","약속한 자리보다 더 물러납니다. 쫓기고 있는 것처럼 보입니다."),
    reply('genghis',"그래 보여야 뒤에서 오는 군사까지 골짜기에 들어오지. 맨 뒤 깃발을 봐라."),
  ],"원군의 본대와 선봉대를 갈라놓아라."),
  ...mission("gmWest","서경 성벽 아래","huailai","fort","hold","금","서경 수비대",[
    reading("원사 권1 태조",null,"밀곡구에서 원군을 물리치고 서경으로 돌아왔다. 성벽 아래까지 본대를 이끌고 간 칸의 머리 위로 화살이 쏟아졌다.",{scene:'siege'}),
    reply("jelme","오논강에서 목을 다치셨을 때도 제가 뒤에 있었습니다. 오늘은 앞에 서겠습니다."),
    reply('genghis',"네 뒤로 내가 숨으면 저 수많은 말이 어느 쪽으로 가겠느냐."),
  ],"성벽 밑의 군사들을 거둘 시간을 벌어라."),
  { id: 'arrow-wound', name: '서경의 화살', lines: arrowWound },
  ...mission("gmDex","덕흥부의 사다리","huailai","fort","strike","금","덕흥부 수비대",[
    reading("신원사 권3 태조",null,"1213년 음력 7월. 칭기즈 칸이 직접 대군을 이끌고 덕흥부를 포위했다. 왕자 툴루이와 사위 치구가 성벽 앞으로 나섰다.",{scene:'siege'}),
    reply("tolui","두 사람 몫의 사다리를 따로 주십시오. 한 사람이 막혀도 다른 쪽은 올라갈 수 있게요."),
    reply('genghis',"성을 넘거든 나부터 찾지 말고 다른 사다리부터 찾아라."),
  ],"두 길을 살피고 수비대장을 꺾어라."),
  { id: 'huailai', name: '회래 전투', battle: at(huailai, 36, 37.75, 'jebe jurchedei subutai khasar chilaun jelme mukhali boorchu khubilai jafar') },
  ...mission("gmRidge","오회령을 돌아서","huailai","gorge","strike","금","고개 방어대",[
    reading("원사 권1 태조",null,"금군은 거용관에 들어가 버텼다. 칸은 부대를 남겨 감시하게 하고 본대를 자형관으로 돌렸다. 오회령에서도 길을 막는 군사가 나타났다.",{scene:'mongolCamp'}),
    reply("tolui","정면에서 북소리가 날 때마다 저쪽도 대답합니다. 우리가 이리로 온 줄은 모르나 봅니다."),
    reply('genghis',"고개를 넘을 때까지는 모르게 해야 한다. 저 아래에 북을 남겨라."),
  ],"오회령의 길목을 열어라."),
  ...mission("gmZhuo","탁주와 역주의 성문","huailai","fort","pair","금","탁주 방어대",[
    reading("신원사 권3 태조",null,"오회령 너머 탁주와 역주가 있었다. 여러 갈래로 군사를 나누기 전까지 칸은 두 고을을 공격하는 본대를 지휘했다.",{scene:'siege'}),
    reply("tolui","성에서 나온 길이 또 다른 성으로 갑니다. 거기도 돌아가실 겁니까?"),
    reply('genghis',"한 번 돌아간 길을 이제 저들이 쓰려 할 게다. 그 길부터 맡아라."),
  ],"방어대와 선봉대를 함께 꺾어라."),
  { id: 'iron-gate', name: '쇳물로 막은 문', lines: ironGate },
  { id: 'juyong', name: '거용관 전투', battle: at(juyong, 38, 11.25) },
  { id: 'long-beard', name: '긴 수염의 선비', lines: longBeard },
  { id: 'heirs', name: '네 아들', lines: heirs },
  { id: 'otrar', name: '오트라르 공성전', battle: at(otrar, 41, 44.25, 'chagatai jochi jebe khubilai jafar chucai tolui subutai boorchu jurchedei') },
  { id: 'westward', name: '서쪽으로', lines: westward },
  { id: 'bukhara', name: '부하라 추격전', battle: at(bukhara, 45, 46) },
  { id: 'samarkand', name: '사마르칸트 전투', battle: at(samarkand, 47, 47.25) },
  { id: 'ashes', name: '잿더미가 된 도시', lines: ashes },
  { id: 'termez', name: '테르메즈 공성전', battle: at(termez, 50, 54.25, 'jelme ogedei jafar dodai tolui jurchedei khubilai chilaun shigi chucai') },
  { id: 'taliqan', name: '탈레칸 산성 공성전', battle: at(taliqan, 54, 58, 'boorchu jelme chucai dodai jurchedei khubilai chilaun shigi jafar') },
  { id: 'bamiyan', name: '바미안 공성전', battle: at(bamiyan, 58, 62, 'jurchedei khubilai chilaun dodai tolui boorchu jelme ogedei jafar chucai') },
  { id: 'parwan', name: '생쌀을 씹으며', lines: parwan },
  { id: 'indus', name: '인더스강 전투', battle: at(indus, 62, 30, 'jebe jurchedei jelme dodai chilaun chucai subutai boorchu khubilai jafar') },
  { id: 'leap', name: '강물로 뛰어든 사람', lines: leap },
  { id: 'unicorn', name: '뿔 하나 달린 짐승', lines: unicorn },
  { id: 'last-ride', name: '말에서 떨어진 칸', lines: lastRide },
  ...mission("gmBlack","흑수의 성들","alashai","fort","strike","서하","흑수 수비대",[
    reading("신원사 권3 태조",null,"낙마한 뒤 몸을 추스른 칸이 흑수 일대의 여러 성으로 군대를 이끌었다. 흑수의 성들을 장악하면 하란산으로 접근할 길이 열린다.",{scene:'siege'}),
    reply("tolui","아버지 말을 바꿔 두었습니다. 안장이 낮아서 오르기 편하실 겁니다."),
    reply('genghis',"네가 내릴 때도 좀 편하겠구나. 오늘은 네가 내 곁에 있어라."),
  ],"흑수의 성문을 확보하라."),
  { id: 'alashai', name: '하란산 전투', battle: at(alashai, 64, 64.25) },
  ...mission("gmLing","영주 포위전","lingzhou","fort","strike","서하","영주 방어대",[
    reading("원사 권1 태조",null,"1226년 겨울. 남쪽에서 서하 도성으로 통하는 길을 누르며 칭기즈 칸이 직접 영주를 공격했다. 강 건너에는 구원군이 모이고 있었다.",{scene:'siege'}),
    reply("tolui","저편 강둑에서 피운 불이 어제보다 많습니다. 성 안에서도 보일 겁니다."),
    reply('genghis',"성문을 살피는 자와 강둑을 지켜볼 자를 따로 세워라."),
  ],"원군이 이르기 전에 성의 방어대를 압박하라."),
  { id: 'lingzhou', name: '영주 전투', battle: at(lingzhou, 67, 68.5, 'jurchedei chilaun jelme shigi jafar chucai tolui subutai boorchu khubilai dodai') },
  ...mission("gmJi","적석주로 건너다","lingzhou","river","strike","금","나루 방어대",[
    reading("원사 권1 태조",null,"1227년 봄 칭기즈 칸은 서하의 왕성을 공격할 병력을 남겼다. 자신은 황하를 건너 적석주로 가는 군사를 이끌었다.",{scene:'river'}),
    reply("tolui","도성의 항복을 받으러 가시는 줄 알았습니다. 저희는 어디로 갑니까?"),
    reply('genghis',"항복할지는 저 안에서 결정할 일이다. 우리는 강을 건넌다."),
  ],"적석주로 건너는 길을 확보하라."),
  ...mission("gmDe","농덕에 친 마지막 진","huailai","fort","strike","금","덕순 수비대",[
    reading("원사 권1 태조",null,"1227년 음력 4월. 칸이 농덕에 진을 쳤을 때 덕순 등지에서 공격이 이어졌다. 금나라 절도사 애신 등이 고을을 지켰다.",{scene:'siege'}),
    reply("tolui","말에서 내리실 때마다 사람들이 이쪽을 살핍니다. 오늘은 막사 안에서 명령을 내리시지요."),
    reply('genghis',"저들도 성벽 위에서 이쪽을 볼 게다. 깃발을 내리지 마라."),
  ],"덕순의 수비대를 물리쳐라."),
  { id: 'farewell', name: '마지막 길', lines: farewell },
  { id: 'epilogue', name: '초원의 바람', lines: epilogue },
];
prepareMissions(steps);
