import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group38-gustav.js';
import { commentary as explain, adapted as say } from './stories/lines.js';
import { at } from './battles/army.js';
import { bigStick, captainGars, coldWater, forgetMeNot, illeFaciet, littleBrook, manyGuns, ransom, seventeen } from './stories/gustav/youth.js';
import { brother, frozenWine, furBoots, greyHat, littleGirl, neSutor, neutralNeck, twoBullets } from './stories/gustav/baltic.js';
import { cannonAtBerlin, decemberLetter, dreamHair, magdeburg, smithMayor, snowKing, spadeAndPrayer, wetClothes } from './stories/gustav/germany.js';
import { calfCannon, hungryCity, mist, munich, naumburg, oldTilly, riddarholm, schoolmaster, whiteHorse, wineSoup, winterCourt } from './stories/gustav/lutzen.js';
import { christianopel, gdov, oland, vittsjo } from './battles/gustav/youth.js';
import { dirschau, mewe, riga, stuhm, wallhof } from './battles/gustav/baltic.js';
import { burgstall, frankfurt, gollnow, greifenhagen, werben } from './battles/gustav/oder.js';
import { alteveste, breitenfeld, freystadt, lech, lutzen, oppenheim, wurzburg } from './battles/gustav/lion.js';

// 구스타브 아돌프 편의 순서. 장수들을 대신 보낸 싸움은 이야기로 넘기고, 왕이 몸소 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'manyGuns', name: '대포가 제일 많은 배', lines: manyGuns },
  { id: 'bigStick', name: '큰 막대기', lines: bigStick },
  { id: 'illeFaciet', name: '저 아이가 해낼 것이다', lines: illeFaciet },
  { id: 'oland', name: '섬 위의 성, 보리홀름', battle: at(oland, 1, 3.25) },
  { id: 'christianopel', name: '덴마크 옷을 입은 오백 명', battle: at(christianopel, 4, 5.5) },
  { id: 'seventeen', name: '열일곱 살의 왕', lines: seventeen },
  { id: 'vittsjo', name: '얼음 호수', battle: at(vittsjo, 8, 11) },
  { id: 'ransom', name: '엘프스보리의 몸값', lines: ransom },
  { id: 'forgetMeNot', name: '물망초 편지', lines: forgetMeNot },
  { id: 'gdov', name: '호숫가의 요새 그도프', battle: at(gdov, 11, 12.5) },
  ...mission('gaPskov','호수 남쪽의 교역로','gdov','fort','hold','러시아군','성외 수비장',[
    explain('스웨덴 인명사전 · 1615년',null,'지난가을에는 호숫가의 그도프를 얻었다. 여름이 돌아오자 왕이 다시 바다를 건너왔다. 페이푸스호 남쪽 러시아의 교역로를 지키는 프스코프가 앞에 있다.',{scene:'gaStove'}),
    say('evertGA','그도프와 같은 눈으로 재시면 곤란합니다. 여기는 대포를 놓을 자리부터 다시 골라야 합니다.'),
    say('gustav','성 위의 사람도 우리가 어디에 삽을 꽂는지 보고 있겠지. 먼저 흙벽부터 쌓읍시다.')
  ],'성 밖에서 네 턴을 견뎌라. 참호를 파는 동안 앞줄을 지켜 주시오!'),
  { id: 'coldWater', name: '찬물과 불', lines: coldWater },
  { id: 'littleBrook', name: '이 개울', lines: littleBrook },
  { id: 'captainGars', name: '가르스 대위', lines: captainGars },
  ...mission('gaDuna','바다에서 온 배들','riga','river','hold','리가 수비군','하구 포대장',[
    explain('홀링스 69~70쪽',null,'리가로 가려면 다우가바강 하구의 뒤나뮌데를 지나야 했다. 요새의 대포가 물길을 겨누고 있었다.',{scene:'gaShips'}),
    say('karlGA','형님, 제 배는 포구를 다 지났습니다. 그런데 제 뒤에 오는 배가 자꾸만 멀어집니다.'),
    say('gustav','네 배를 먼저 보낸 건 뒤따르는 배의 밧줄을 받아 달라는 뜻이었네. 닻을 내려라.')
  ],'뒤따르는 짐배가 강을 거슬러 오를 때까지 네 턴 동안 물가를 지켜라!'),
  { id: 'riga', name: '리가의 참호', battle: at(riga, 14, 15.25) },
  { id: 'brother', name: '동생', lines: brother },
  { id: 'furBoots', name: '양말 두 켤레', lines: furBoots },
  { id: 'wallhof', name: '발호프의 눈밭', battle: at(wallhof, 16, 16.25) },
  { id: 'neutralNeck', name: '중립의 목', lines: neutralNeck },
  { id: 'mewe', name: '메베로 가는 보급 수레', battle: at(mewe, 18, 19.5) },
  ...mission('gaDanzig','모래톱을 벗어나라','dirschau','river','pair','폴란드군','물목 수비장',[
    explain('도지 126~127쪽',null,'1627년 봄, 단치히로 들어가는 비스와강 하구였다. 물목을 지키는 보루 가까이로 왕이 직접 탄 작은 배가 다가갔다.',{scene:'gaBoat'}),
    say('wrangelGA','창끝으로 바닥을 재던 자가 노를 거뒀습니다. 뒤의 배들이 저 배에 자꾸 부딪힙니다.'),
    say('gustav','한꺼번에 밀면 맨 앞의 배는 더 깊이 박힐 거요. 내 배를 저 틈으로 대시오.')
  ],'선봉과 물목 수비장의 사격을 끊어라. 모래톱 옆으로 배를 돌려야 한다!'),
  { id: 'twoBullets', name: '보트의 총알', lines: twoBullets },
  { id: 'dirschau', name: '디르샤우의 이틀', battle: at(dirschau, 20, 22) },
  { id: 'neSutor', name: '의사와 총알', lines: neSutor },
  { id: 'frozenWine', name: '언 술', lines: frozenWine },
  { id: 'stuhm', name: '슈툼의 좁은 길', battle: at(stuhm, 23, 18.75) },
  { id: 'greyHat', name: '빈으로 간 모자', lines: greyHat },
  { id: 'littleGirl', name: '어린 딸', lines: littleGirl },
  { id: 'spadeAndPrayer', name: '기도와 삽', lines: spadeAndPrayer },
  { id: 'snowKing', name: '눈의 왕과 늙은 공작', lines: snowKing },
  { id: 'gollnow', name: '골노의 매복', battle: at(gollnow, 24, 24.75) },
  ...mission('gaRibnitz','여울을 두고 돌아가다','gollnow','river','leader','황제군','여울 수비장',[
    explain('도지 174~175쪽',null,'메클렌부르크로 넘어가는 리프니츠의 여울을 보루가 막아섰다. 무거운 포를 싣고 와야 할 배는 궂은 날씨 탓에 발이 묶여 있었다.',{scene:'gaUsedom'}),
    say('banerGA','여울로 가면 저 말뚝 앞에서 한 줄로 서야 합니다. 한 사람씩 세어 가며 쏘기 좋지요.'),
    say('gustav','저들도 여울에서 우리를 기다릴 거요. 강어귀에 배다리를 둘 놓읍시다. 하나를 놓는 동안 다른 하나도 보일지 두고 봅시다.')
  ],'여울을 막은 보루를 돌아 수비장을 치시오. 두 갈래로 나아갈 길을 남겨 두시오!'),
  { id: 'decemberLetter', name: '12월의 편지', lines: decemberLetter },
  { id: 'greifenhagen', name: '그라이펜하겐의 성탄절', battle: at(greifenhagen, 25, 31.5) },
  ...mission('gaDemmin','탑 아래로 난 굴','greifenhagen','fort','leader','황제군','강변 보루장',[
    explain('플레처 · 도지 202~203쪽',null,'1631년 1월, 베르발데에서 프랑스가 스웨덴에 해마다 군사비를 보내기로 약속했다. 이듬달 황제군이 데민에서 물러날 길을 막으려 왕은 기병을 먼저 보냈다. 왼쪽 강변의 수비대는 뒤로 물러나 높은 탑 안에 버텼다.',{scene:'gaDemmin'}),
    say('leslieGA','성 위에서는 먼 곳까지 보일 텐데 탑 발치만 유난히 조용합니다.'),
    say('gustav','발밑은 볼 수 없으니 귀를 기울이겠지. 곡괭이 소리가 탑 안에 들리도록 합시다.')
  ],'강변의 보루장을 제압하라. 탑 아래 굴을 파는 병사들에게 적이 닿지 않게 하시오!'),
  { id: 'wetClothes', name: '젖은 옷', lines: wetClothes },
  { id: 'frankfurt', name: '프랑크푸르트 안 데어 오데르', battle: at(frankfurt, 29, 34) },
  ...mission('gaLandsberg','성에서 보이지 않는 포','frankfurt','fort','pair','황제군','외곽 요새장',[
    explain('도지 213~214쪽',null,'프랑크푸르트 동쪽의 란츠베르크. 골짜기 아래의 도시와 성을 지키는 열쇠는 외곽 요새였다. 왕은 그 요새를 뒤에서도 쏠 수 있도록 포를 옮겼다.',{scene:'gaSmith'}),
    say('hepburnGA','바퀴가 한 바퀴 돌 때마다 늪에서 장화를 한 짝씩 잃고 있습니다.'),
    say('gustav','발자국이 저 아래까지 이어진 건 보이오. 돌아올 때 그 자국을 또 밟을 수 있도록 흙 위에 널을 덧대시오.')
  ],'성 밖으로 나오는 선봉과 외곽 요새장을 치시오. 포를 돌릴 자리를 빼앗겨선 안 되오!'),
  { id: 'smithMayor', name: '시장이 된 대장장이', lines: smithMayor },
  { id: 'magdeburg', name: '마그데부르크', lines: magdeburg },
  { id: 'cannonAtBerlin', name: '베를린에 겨눈 대포', lines: cannonAtBerlin },
  { id: 'burgstall', name: '부르크슈탈의 밤', battle: at(burgstall, 32, 31) },
  { id: 'werben', name: '베르벤의 진영', battle: at(werben, 34, 35.75) },
  { id: 'dreamHair', name: '틸리의 머리카락', lines: dreamHair },
  { id: 'breitenfeld', name: '브라이텐펠트', battle: at(breitenfeld, 36, 34) },
  { id: 'wurzburg', name: '마리엔베르크의 새벽', battle: at(wurzburg, 38, 39.25) },
  { id: 'wineSoup', name: '투구에 끓인 수프', lines: wineSoup },
  { id: 'oppenheim', name: '오펜하임, 라인강을 건너다', battle: at(oppenheim, 39, 42.25) },
  ...mission('gaCastle','강 위를 내려다보는 성','oppenheim','fort','leader','에스파냐군','성채 수비장',[
    explain('도지 294쪽 · 라인강 서안',null,'먼저 강을 건넌 삼백 명을 따라 주력이 라인강 서안에 닿았다. 오펜하임 시가지 위에는 마인츠로 가는 길을 굽어보는 성채가 남았다.',{scene:'gaMainz'}),
    say('nilsGA','아래서 셀 때는 총구가 세 개였습니다. 성문 앞에 서니 일곱 개가 보입니다.'),
    say('gustav','강가에서 보던 수로 사람을 보내면 안 되겠군. 뒤에 선 부대도 올라오게 하시오.')
  ],'외곽을 돌아 성채 수비장을 치시오. 뒤에서 오는 부대가 지나갈 길을 터 두시오!'),
  { id: 'winterCourt', name: '마인츠의 겨울', lines: winterCourt },
  ...mission('gaDonau','도나우강 앞 언덕','lech','plain','pair','가톨릭 동맹군','언덕 진지장',[
    explain('도지 310~311쪽',null,'바이에른으로 향하는 길에 도나우뵈르트가 있었다. 그 앞 셸렌베르크 언덕의 보루가 도나우강으로 내려가는 길을 가로막았다.',{scene:'gaLechDawn'}),
    say('torstenGA','저 위의 대포는 강을 등졌습니다. 우리가 올라가는 동안 저들은 한 발짝도 움직일 필요가 없겠군요.'),
    say('gustav','그러니 우리 포가 먼저 입을 열어야겠소. 저 언덕을 얻고 나면 다음엔 다리가 필요하오.')
  ],'언덕의 선봉과 진지장을 격파하시오. 다리 쪽에 우리 포탄이 떨어져선 안 되오!'),
  { id: 'oldTilly', name: '늙은 틸리는 어디 있소', lines: oldTilly },
  { id: 'lech', name: '레흐강의 배다리', battle: at(lech, 42, 41.25) },
  ...mission('gaIngolstadt','돌다리 옆의 배다리','lech','fort','hold','바이에른군','남안 수비장',[
    explain('도지 318쪽',null,'잉골슈타트 앞에서 도나우강을 다시 만났다. 성에서 남쪽으로 난 돌다리 곁에 배다리가 하나 더 보였다. 그 끝에 새 보루가 있었다.',{scene:'gaIngolstadt'}),
    say('torstenGA','저 돌다리의 길이를 재어 왔더니 밤사이 겨눌 곳이 하나 더 늘었군요.'),
    say('gustav','두 다리로 나오는 사람보다 우리가 물러날 길부터 보시오. 강기슭에는 포를 돌릴 자리가 없네.')
  ],'보루 앞에 나간 병력이 돌아올 길을 네 턴 동안 지켜라!'),
  { id: 'calfCannon', name: '종아리 뒤의 포탄', lines: calfCannon },
  ...mission('gaRevetment','거두는 수비대','lech','fort','leader','바이에른군','교두보 수비장',[
    explain('도지 319~320쪽',null,'막시밀리안의 주력이 동쪽으로 떠난 뒤 남안 보루의 병력도 줄어들기 시작했다. 강 건너 성안에는 아직 수비군이 남아 있었다.',{scene:'gaIngolstadt'}),
    say('torstenGA','포구에서 장전봉을 뽑은 지 한참입니다. 뒤에 선 사람들이 포를 끌 밧줄을 가져왔습니다.'),
    say('gustav','포가 움직일 때 우리도 움직이세. 강 건너편을 살필 사람도 따로 남겨 두고.')
  ],'배다리 앞 교두보 수비장을 치시오. 성문까지 단숨에 쫓아가지는 마시오!'),
  { id: 'munich', name: '뮌헨의 묻힌 대포', lines: munich },
  { id: 'hungryCity', name: '굶주리는 도시', lines: hungryCity },
  { id: 'freystadt', name: '프라이슈타트에서 돌아오는 길', battle: at(freystadt, 44, 45.75) },
  { id: 'alteveste', name: '알테 페스테의 언덕', battle: at(alteveste, 46, 44.75) },
  { id: 'naumburg', name: '무릎 꿇은 사람들', lines: naumburg },
  ...mission('gaRippach','해질녘의 얕은 물','lutzen','river','pair','황제군','전초 기병장',[
    explain('도지 380~381쪽',null,'뤼첸으로 향하던 오후, 리파흐와 포제르나 부근의 개울에 닿았다. 이솔라니의 크로아티아 기병이 여울마다 자리를 잡고 있었다.',{scene:'gaMist'}),
    say('bernardGA','개울을 넘자마자 말이 달릴 자리가 보입니다. 조금만 서두르면 해가 있을 때 따라잡을 수도 있습니다.'),
    say('gustav','해가 우리 뒤에 남아 있다 해도 저들이 파 놓은 구덩이 안까지 비춰 주지는 못하오.')
  ],'선봉과 전초 기병장을 밀어내시오. 날이 어두워지기 전에 건널 자리부터 확보하시오!'),
  { id: 'mist', name: '안개 속의 찬송', lines: mist },
  { id: 'lutzen', name: '뤼첸의 안개', battle: at(lutzen, 47, 43.5) },
  { id: 'whiteHorse', name: '빈 안장', lines: whiteHorse },
  { id: 'schoolmaster', name: '선생이 짠 관', lines: schoolmaster },
  { id: 'riddarholm', name: '돌아온 왕', lines: riddarholm },
];
prepareCampaign(steps);
