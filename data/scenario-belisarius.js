import { mission, prepareMissions } from './campaigns/group30-missions.js';
import { adapted as A } from './stories/lines.js';
import { at } from './battles/army.js';
import { decimum, membresa, panormus, tricamarum } from './battles/belisarius/africa.js';
import { callinicum, daraFirstDay, daraHill, daraImmortals, firstRaid, mindouos, nikaGate } from './battles/belisarius/east.js';
import { caltrops, chettos, cistern, goldBracelet, nisibis, riverTower, sisauranon, twoTrumpets } from './battles/belisarius/late.js';
import { lastBridge, naples, oxTowers, plainBattle, vivarium, whiteFace } from './battles/belisarius/rome.js';
import { aqueduct, bathReady, dreamFlowers, easterFast, enoughNaples, firstBeard, gelimerLunch, goldCoins, lyreAndSponge, oneShip, purpleShroud, redSails, secretary, silentCircus, stopHere, twoGates, vanity, wineArrow } from './stories/belisarius/dawn.js';
import { blindBeggar, calledBack, crustOfBread, drySpring, emptyHouse, floatingMills, hillFires, huntersTent, keysAgain, lastSpring, letterFromItaly, noTriumph, oldHelmet, plotAndPardon, sausageFlag, sheepPasture, speechless, twoDaggers, westernCrown, womenAtGate } from './stories/belisarius/dusk.js';

// 벨리사리우스 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 벨리사리우스가 몸소 싸우거나 지휘한 싸움만 담는다.
// 리미니 구원길의 산중 교전과 싸움 없이 풀린 포위를 구별한다. 첫 약탈과 경마장의 옛 전장은 완독 뒤 재현으로 남긴다.
export const steps = [
  { id: 'firstBeard', name: '막 수염이 난 호위병', lines: firstBeard },
  { id: 'firstRaid', name: '페르사르메니아 습격', battle: at(firstRaid, 1, 2.25) },
  ...mission('blSecondRaid','다시 밟은 길','firstRaid','gorge','hold','사산조 페르시아','나르세스와 아라티우스의 부대',[
    A(null,'처음 넘어갔을 때 발굽에 깨진 돌멩이들이 그대로였다. 시타스가 고삐를 당겼다.',{scene:'firstBeard'}),
    A('sittas','저 골짜기 안에 사람 둘이 서 있소. 우리 뒤쪽에도 말 우는 소리가 나고.'),
    A('belisarius','앞에서 보이는 둘이 전부였으면 우리한테 먼저 등을 보였겠지. 뒤따라오는 사람들을 멈추시오.'),
  ],'두 형제의 공격을 받아 내며 뒤따르는 병사들이 길을 돌릴 시간을 버시오.'),
  { id: 'secretary', name: '적는 사람', lines: secretary },
  { id: 'mindouos', name: '짓다 만 요새', battle: at(mindouos, 3, 2.5) },
  { id: 'bathReady', name: '목욕물을 데워 두라', lines: bathReady },
  ...mission('blDaraDusk','뒤쫓지 않는 기병','daraFirstDay','plain','hold','사산조 페르시아','우익 기병대',[
    A(null,'다라 성 앞 도랑이 길게 꺾이는 곳에 오후의 그늘이 생겼다. 맞은편에서 기병 한 무리가 달려왔다.',{scene:'bathReady'}),
    A('buzes','저들이 뒤를 쫓아오면 한꺼번에 말머리를 돌릴 수 있습니다.'),
    A('belisarius','우리 도랑을 저쪽에서도 다 보고 있소. 얼마를 물러나든 신호를 볼 사람을 남겨 두시오.'),
  ],'부제스와 파라스의 왼쪽 전열에서 적 기병의 첫 공격을 버티시오.'),
  { id: 'daraFirstDay', name: '다라, 첫날의 두 사람', battle: at(daraFirstDay, 6, 6.5) },
  { id: 'daraHill', name: '언덕 뒤의 삼백 명', battle: at(daraHill, 8, 10, 'sunicas aigan leonB hermogenesD andreasB johnNic theoctistus procopiusC') },
  { id: 'daraImmortals', name: '불사대의 돌격', battle: at(daraImmortals, 9, 8.25, 'aigan ascan leonB hermogenesD procopiusC johnNic buzes pharas theoctistus') },
  { id: 'stopHere', name: '식은 목욕물', lines: stopHere },
  { id: 'easterFast', name: '겁쟁이라는 말', lines: easterFast },
  { id: 'callinicum', name: '칼리니쿰, 강을 등지고', battle: at(callinicum, 11, 10.75, 'leonB sunicas simmas hermogenesD procopiusC ascan theoctistus') },
  { id: 'purpleShroud', name: '왕의 옷은 좋은 수의', lines: purpleShroud },
  { id: 'nikaGate', name: '니카, 경마장의 문', battle: at(nikaGate, 13, 10.5) },
  { id: 'silentCircus', name: '조용해진 경마장', lines: silentCircus },
  { id: 'redSails', name: '붉은 돛', lines: redSails },
  { id: 'dreamFlowers', name: '꽃을 먹는 꿈', lines: dreamFlowers },
  { id: 'decimum', name: '열 번째 이정표', battle: at(decimum, 14, 12.75, 'leonB solomonB martinusB pharas theodorusC procopiusC aigan antoninaB uliaris althias') },
  { id: 'gelimerLunch', name: '겔리메르의 점심', lines: gelimerLunch },
  { id: 'tricamarum', name: '트리카마룸의 개울', battle: at(tricamarum, 15, 12.75, 'valerianB aigan althias antoninaB pharas procopiusC leonB martinusB uliaris solomonB theodorusC') },
  { id: 'wineArrow', name: '술과 화살', lines: wineArrow },
  { id: 'lyreAndSponge', name: '빵과 해면과 거문고', lines: lyreAndSponge },
  { id: 'vanity', name: '헛되고 헛되다', lines: vanity },
  { id: 'panormus', name: '돛대 위의 활', battle: at(panormus, 16, 19) },
  { id: 'goldCoins', name: '집정관의 마지막 날', lines: goldCoins },
  { id: 'oneShip', name: '배 한 척', lines: oneShip },
  { id: 'membresa', name: '멤브레사의 바람', battle: at(membresa, 19, 18.5, 'martinusB ildiger theodorusC procopiusC theoctistus leonB trajanB althias') },
  { id: 'aqueduct', name: '호기심 많은 병사', lines: aqueduct },
  { id: 'naples', name: '나폴리, 마른 수도관', battle: at(naples, 22, 28.75, 'ennesI bessasB constantinus antoninaB valerianB trajanB leonB photiusB peranius procopiusC') },
  { id: 'enoughNaples', name: '이겼으면 되었다', lines: enoughNaples },
  { id: 'twoGates', name: '두 개의 성문', lines: twoGates },
  { id: 'whiteFace', name: '얼굴이 흰 말', battle: at(whiteFace, 25, 24, 'leonB peranius valentinusB photiusB antoninaB theoctistus constantinus trajanB bessasB') },
  { id: 'crustOfBread', name: '빵 한 조각', lines: crustOfBread },
  { id: 'oxTowers', name: '소가 끄는 탑', battle: at(oxTowers, 27, 26.5, 'constantinus bessasB antoninaB procopiusC theoctistus photiusB leonB peranius valentinusB principius ennesI') },
  { id: 'vivarium', name: '옛 짐승 우리', battle: at(vivarium, 29, 30.75, 'leonB trajanB ennesI constantinus antoninaB procopiusC principius tarmutus valentinusB theoctistus') },
  { id: 'floatingMills', name: '물 위의 방앗간', lines: floatingMills },
  ...mission('blQuiver','마지막 화살 한 발','oxTowers','plain','hold','동고트군','언덕의 추격대',[
    A(null,'살라리아 문 위에서 병사들이 큰 쇠뇌의 시위를 당겼다. 아래에는 트라야누스가 이백 기를 이끌고 서 있었다.',{scene:'crustOfBread'}),
    A('trajanB','한 사람에게 화살을 몇 대씩 줄까요?'),
    A('belisarius','다들 같은 수를 주게. 다 쏜 자는 말머리를 돌려 이 문으로 달려오게. 마지막 한 발은 우리가 쏘지.'),
  ],'성벽 아래로 돌아오는 기병의 등 뒤를 지켜 고트군의 추격을 막으시오.'),
  ...mission('blFiveHundred','사흘 만에 같은 언덕으로','oxTowers','grove','beat','동고트군','다시 나선 고트 기병대',[
    A(null,'로마군이 몇 번이고 기병을 내보내자 비티게스도 오백 기를 골라 보냈다. 베사스의 군사들이 그들을 에워싸고 등 뒤에서 활을 쐈다.',{scene:'crustOfBread'}),
    A(null,'사흘 뒤, 같은 쪽에서 다시 말발굽 소리가 들렸다. 이번에는 여러 진영의 군사들이 섞여 있었다.'),
    A('belisarius','저쪽에서도 사흘 내내 저 언덕을 보았겠지. 마르티누스와 발레리아누스를 이리로 부르게.'),
  ],'다시 다가온 고트 기병대를 막아 성벽에 발붙이지 못하게 하시오.'),
  { id: 'plainBattle', name: '평원의 큰 싸움', battle: at(plainBattle, 32, 31, 'leonB trajanB bessasB martinusB valerianB mundilas constantinus peranius longinusI antoninaB theoctistus') },
  ...mission('blFlaminia','닫아 놓은 문','oxTowers','gorge','pair','동고트군','고트 진영의 수비대',[
    A(null,'구원 부대가 오는 길에 고트군이 몰리면 위험했다. 한밤중에 돌 깨는 소리가 났다. 포위가 시작되자 틀어막았던 플라미니아 문이었다.',{scene:'twoGates'}),
    A('trajanB','그때 제가 안으로 굴려 들였던 돌입니다. 이제야 빼는군요.'),
    A('belisarius','자네가 나갈 문은 저쪽 핀치아 문이야. 적이 자네를 뒤쫓는 게 보일 때까지 난 여기서 기다리겠네.'),
  ],'고트군을 양쪽 문 사이로 유인하고 좁은 길의 선봉대와 수비대를 밀어내시오.'),
  { id: 'twoDaggers', name: '단검 두 자루', lines: twoDaggers },
  { id: 'lastBridge', name: '물비우스 다리의 아침', battle: at(lastBridge, 34, 37.75) },
  ...mission('blRidge','리미니에서 하루 거리','twoTrumpets','gorge','beat','동고트군','산길의 고트 병사들',[
    A(null,'리미니에서 온 편지가 손에 닿았다. 요한의 군대가 먹을 식량은 며칠치뿐이었다. 길은 바다와 해안, 산으로 나뉘었다.',{scene:'hillFires'}),
    A('belisarius','산길에서 깃발을 눕히지 마라. 이 길로 누가 오는지 보이게 하라.'),
    A(null,'굽이를 돌아서자 뜻밖에 한 무리의 고트 병사들이 길 가운데 서 있었다.'),
  ],'산길에서 마주친 고트 병사들을 밀어내고 리미니로 내려갈 길을 여시오.'),
  { id: 'hillFires', name: '산 위의 불', lines: hillFires },
  { id: 'drySpring', name: '말라 버린 샘', lines: drySpring },
  ...mission('blAuxEast','말뚝을 반쯤 박았을 때','twoTrumpets','plain','hold','동고트군','성에서 내려온 부대',[
    A(null,'라벤나로 가는 길 위에 오시모가 있었다. 성을 에워싸려니 한 부대에서 다음 부대로 소리쳐도 들리지 않을 만큼 자리가 벌어졌다.',{scene:'drySpring'}),
    A('procopiusC','저 길로 따로 내려오는 사람들, 우리 천막을 향해 옵니다.'),
    A('belisarius','망치 내려놓고 방패 들어라! 말뚝은 그냥 두어라. 이 자리를 다시 찾을 수 있게.'),
  ],'천막을 세우는 동안 성에서 뛰쳐나온 고트군을 동쪽 비탈 아래에서 막으시오.'),
  { id: 'twoTrumpets', name: '두 개의 나팔', battle: at(twoTrumpets, 36, 37.75, 'valerianB martinusB trajanB ildiger antoninaB theoctistus leonB ennesI peranius') },
  { id: 'cistern', name: '부서지지 않는 저수조', battle: at(cistern, 38, 35.25) },
  { id: 'westernCrown', name: '서쪽의 왕관', lines: westernCrown },
  { id: 'womenAtGate', name: '성문에 앉은 여자들', lines: womenAtGate },
  { id: 'noTriumph', name: '개선식이 없는 귀향', lines: noTriumph },
  { id: 'nisibis', name: '니시비스 앞의 박밭', battle: at(nisibis, 39, 38, 'trajanB johnGlut martinusB theoctistus procopiusC buzes leonB arethas goths541 valerianB') },
  { id: 'sausageFlag', name: '소시지를 매단 깃발', lines: sausageFlag },
  { id: 'sisauranon', name: '시사우라논', battle: at(sisauranon, 40, 44.25) },
  { id: 'huntersTent', name: '사냥 나온 장군', lines: huntersTent },
  { id: 'emptyHouse', name: '돌림병과 빈집', lines: emptyHouse },
  { id: 'letterFromItaly', name: '사람도 말도 돈도 없이', lines: letterFromItaly },
  { id: 'riverTower', name: '강을 오르는 탑', battle: at(riverTower, 42, 40.25) },
  { id: 'speechless', name: '말을 잃은 장군', lines: speechless },
  { id: 'sheepPasture', name: '양 떼의 풀밭', lines: sheepPasture },
  ...mission('blPortus','빈 도시 앞의 천 명','caltrops','grove','pair','동고트군','길옆의 복병',[
    A(null,'로마에 사람이 남아 있지 않다는 말은 들었다. 무너진 벽이 얼마나 남았는지는 누구도 말해 주지 못했다.',{scene:'sheepPasture'}),
    A('belisarius','천 명만 데려가겠네. 문을 보러 가는 길이야. 성에 들어가 머무를 양식은 싣지 말게.'),
    A(null,'포르투스를 떠나 도시 앞에 이르자 길 양편에서 갑자기 무장한 병사들이 일어섰다.'),
  ],'로마로 가는 길의 복병과 선봉대를 물리치고 포르투스로 돌아갈 길을 확보하시오.'),
  { id: 'caltrops', name: '문이 없는 로마', battle: at(caltrops, 44, 34, 'diogenesB antoninaB theoctistus valerianB bessasB leonB procopiusC martinusB') },
  ...mission('blRescue','너무 멀리 나간 사람들','caltrops','plain','beat','동고트군','포위에 나선 기병대',[
    A(null,'밤에 뿌려 둔 마름쇠를 거두자 다시 적이 왔다. 문에서 싸우던 로마 병사들이 이번에는 적을 쫓아 벌판으로 나갔다.',{scene:'twoGates'}),
    A('belisarius','저 친구들이 벌써 저기까지 갔나?'),
    A(null,'벽 아래를 지나가는 병사들이 고개를 끄덕였다. 성문에서 내려다보니 돌아오는 길을 향해 고트군이 양쪽으로 갈라지고 있었다.'),
  ],'추격에 나간 아군이 고립되기 전에 돌아오는 길을 끊으려는 고트 기병을 물리치시오.'),
  { id: 'goldBracelet', name: '금팔찌를 찬 기수', battle: at(goldBracelet, 45, 45, 'leonB cononI antoninaB theoctistus martinusB valerianB procopiusC bessasB') },
  { id: 'keysAgain', name: '두 번째 열쇠', lines: keysAgain },
  { id: 'oldHelmet', name: '늙은 투구', lines: oldHelmet },
  { id: 'chettos', name: '켓토스, 삼백 명', battle: at(chettos, 47, 37.5, 'gubulgudu diogenesB theoctistus antoninaB procopiusC athenodorus trajanB') },
  { id: 'calledBack', name: '돌아오라는 명', lines: calledBack },
  { id: 'plotAndPardon', name: '빈 마당', lines: plotAndPardon },
  { id: 'lastSpring', name: '마지막 봄', lines: lastSpring },
  { id: 'blindBeggar', name: '전설 속의 눈먼 거지', lines: blindBeggar },
];
prepareMissions(steps);
