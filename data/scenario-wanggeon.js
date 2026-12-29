import { mission, prepareMissions } from './campaigns/group26-missions.js';
import { adapted } from './stories/lines.js';
import { at } from './battles/army.js';
import { cheongju, geumseong, sahwajin, yangju, yangsanRescue } from './battles/wanggeon/early.js';
import { hwanseongilRevolt, jomul2 } from './battles/wanggeon/founding.js';
import { byeongsan, jeosubong } from './battles/wanggeon/hold.js';
import { deokjinpo, jindo, najuSiege, neungchang, yeomhae } from './battles/wanggeon/sea.js';
import { balseong, illicheon, ilmosan, jungun, unju934 } from './battles/wanggeon/unify.js';
import { geunpum, gongsan, mariseong, samnyeon, ungju, unju927, yongju } from './battles/wanggeon/war.js';
import { buyBack, cheongjuMen, eatMeat, fanAndHorse, fatherAndSon, golamFeast, heungdalGate, jimyoTemple, newName, poseokBowl, twoHostages, twoLetters } from './stories/wanggeon/kingdom.js';
import { balhaePrince, camelBridge, exileIsland, floatingLife, geumsanTemple, jikdalWord, lastKing, lastRequest, lostChoi, sangbu, secretLetter, seorabeolTears, tenLessons, twoFathers } from './stories/wanggeon/unify.js';
import { barleyEar, droppedBrush, falseAccuser, fiveClouds, goldenTower, halfBeans, ladyKang, milletField, oldMirror, steadyHands, unripeMelon, willowRest, youngLord } from './stories/wanggeon/youth.js';
import { exileReturns } from './stories/wanggeon/bridge.js';

// 왕건 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'milletField', name: '기장 심을 땅', lines: milletField },
  { id: 'youngLord', name: '스무 살 성주', lines: youngLord },
  { id: 'yangju', name: '양주와 견주', battle: at(yangju, 1, -52, 'sinsunggyeom baehyeongyeong bokjigyeom geomsik hongyu ieom wangsingnyeom baksulhui') },
  ...mission('wgGwang','세 고을 중 광주','cheongju','fort','strike','광주 방어군','성문 수비대',[
    adapted(null,'궁예가 왕건에게 광주와 충주, 청주를 치게 했다. 왕건이 송악에서 맡았던 작은 성과는 크기가 달랐다.',{scene:'fortBuild'}),
    adapted('wanggeon','내가 처음 쌓은 성에서는 문 하나를 지킬 사람도 아쉬웠지.'),
    adapted('wanggeon','이번에는 저 문 안에서 내 발소리를 세고 있겠구나.'),
  ],'광주의 성문 앞 수비대를 물리치시오.'),
  ...mission('wgDang','당성으로 가는 길','cheongju','gorge','pair','당성 방어군','길목 수비대',[
    adapted(null,'같은 원정에서 당성도 공격 대상이었다. 여러 고을을 평정했다는 한 줄 사이에 이름조차 남기지 못한 사람들이 길을 걸었다.',{scene:'fortBuild'}),
    adapted('wanggeon','뒤에 남은 사람들이 짐을 다시 매느라 대열에서 처졌다.'),
    adapted('wanggeon','그들을 두고 다음 고을로 넘어갈 수는 없다. 기다렸다 함께 간다.'),
  ],'길을 가로막는 수비대와 선봉대를 물리치시오.'),
  ...mission('wgGoe','괴양의 숲길','cheongju','grove','strike','괴양 방어군','고을 방어대',[
    adapted(null,'궁예가 내린 명령에는 괴양이라는 고을도 들어 있었다. 어느 고을을 먼저 쳤는지는 기록에 남지 않았다.',{scene:'borderRoad'}),
    adapted('wanggeon','우리가 지나온 곳은 종이 위에 먹으로 점 하나 찍어 놓으면 그만이지.'),
    adapted('wanggeon','여기 사는 사람들에겐 이 고을이 온 세상이겠지. 민가로 들어가지 마라.'),
  ],'숲길 너머 괴양 방어대를 제압하시오.'),
  { id: 'cheongju', name: '충주와 청주', battle: at(cheongju, 2, 1.25) },
  { id: 'geumseong', name: '금성, 뒤에서 온 배', battle: at(geumseong, 4, 3.25) },
  ...mission('wgPorts','금성 너머 여러 군현','geumseong','bay','pair','서남해 연안군','포구의 수비선',[
    adapted(null,'금성을 얻은 왕건은 인근의 군현들까지 공격했다. 『고려사』에는 그 수가 열 곳이 넘었다고만 남았다.',{scene:'najuNight'}),
    adapted('wanggeon','우리가 떠나자마자 길이 끊기면 금성을 얻은들 무슨 소용인가.'),
    adapted('wanggeon','나루마다 배를 댈 수 있게 해야 한다. 돌아갈 때도 같은 물길을 쓸 테니.'),
  ],'포구의 수비선과 선봉선을 밀어내시오.'),
  { id: 'yangsanRescue', name: '김인훈의 다급한 편지', battle: at(yangsanRescue, 6, 3.25, 'ieom sinsunggyeom bokjigyeom yugeumpil jonghui geomsik hongyu baehyeongyeong wangsingnyeom baksulhui') },
  { id: 'goldenTower', name: '바다에 선 구층 금탑', lines: goldenTower },
  ...mission('wgSahwa','세 번의 북소리','sahwajin','plain','hold','견훤의 군대','견훤군 전위',[
    adapted(null,'906년 상주 사화진. 궁예는 왕건과 검식 등에게 군사 삼천을 맡겼다. 견훤과의 싸움은 한 차례에 끝나지 않았다.',{scene:'borderRoad'}),
    adapted('geomsik','진을 떠나는 발자국이 줄었습니다. 저들이 길을 돌려 다시 오고 있습니다.'),
    adapted('wanggeon','북을 세 번 울리시오. 먼저 나간 군사부터 돌아오게 하시오.'),
  ],'대열을 다시 갖출 때까지 첫 공격을 견디시오.'),
  { id: 'sahwajin', name: '사화진, 견훤을 만나다', battle: at(sahwajin, 8, 8.25, 'sinsunggyeom ieom hongyu yugeumpil baehyeongyeong jonghui bokjigyeom taepyeong wangsingnyeom baksulhui') },
  { id: 'willowRest', name: '버드나무 아래에서', lines: willowRest },
  { id: 'yeomhae', name: '염해현, 오월로 가는 배', battle: at(yeomhae, 10, 8.75, 'gimeon ieom baehyeongyeong bokjigyeom jonghui geomsik taepyeong gangseonhil gimjaewon heuksang sinsunggyeom hongyu wangsingnyeom baksulhui') },
  { id: 'jindo', name: '진도와 고이도', battle: at(jindo, 12, 11) },
  ...mission('wgMokpo','목포에 늘어선 뱃머리','deokjinpo','strait','strike','견훤의 수군','선두의 지휘선',[
    adapted(null,'나주 포구로 향하는 길에 목포에서 덕진포까지 이어진 견훤의 전선이 나타났다. 어느 배 하나 쉬이 뚫을 틈이 없었다.',{scene:'greatShips'}),
    adapted('gimeon','저 뒤에도 배가 있습니다. 앞줄이 물러나도 곧 뒷줄이 밀고 올 겁니다.'),
    adapted('wanggeon','뒷배가 앞으로 나오려면 앞배가 길을 내야 하오. 그 자리를 보시오.'),
  ],'배들이 맞물린 곳에서 선두의 지휘선을 물리치시오.'),
  { id: 'deokjinpo', name: '덕진포의 불바다', battle: at(deokjinpo, 14, 15.75, 'ieom heuksang sinsunggyeom baehyeongyeong hongyu jonghui taepyeong gangseonhil gimjaewon bokjigyeom wangsingnyeom baksulhui geomsik') },
  { id: 'steadyHands', name: '게으르지 말라', lines: steadyHands },
  { id: 'neungchang', name: '압해도의 수달', battle: at(neungchang, 18, 20.5, 'gimeon ieom baehyeongyeong wangsingnyeom geomsik jonghui taepyeong gangseonhil gimjaewon heuksang sinsunggyeom bokjigyeom hongyu baksulhui') },
  { id: 'najuSiege', name: '나주성의 열흘', battle: at(najuSiege, 20, 19, 'ieom gimjaewon sinsunggyeom baehyeongyeong bokjigyeom gimeon taepyeong gangseonhil heuksang hongyu wangsingnyeom baksulhui geomsik') },
  { id: 'fiveClouds', name: '다섯 빛깔 구름', lines: fiveClouds },
  { id: 'falseAccuser', name: '아지태의 고자질', lines: falseAccuser },
  { id: 'droppedBrush', name: '떨어뜨린 붓', lines: droppedBrush },
  { id: 'halfBeans', name: '콩이 반 섞인 밥', lines: halfBeans },
  { id: 'ladyKang', name: '바른말을 한 사람', lines: ladyKang },
  { id: 'oldMirror', name: '낡은 거울의 글', lines: oldMirror },
  { id: 'unripeMelon', name: '참외를 따러 간 부인', lines: unripeMelon },
  { id: 'barleyEar', name: '보리 이삭', lines: barleyEar },
  { id: 'newName', name: '나라 이름은 고려', lines: newName },
  { id: 'hwanseongilRevolt', name: '환선길의 난', battle: at(hwanseongilRevolt, 24, 21.75, 'wangsingnyeom sinsunggyeom ieom yeomsang baehyeongyeong baksulhui taepyeong geomsik hongyu') },
  { id: 'buyBack', name: '되찾아 준 이름들', lines: buyBack },
  { id: 'cheongjuMen', name: '청주 사람들', lines: cheongjuMen },
  { id: 'golamFeast', name: '골암진의 잔치', lines: golamFeast },
  { id: 'fatherAndSon', name: '아버지가 아들에게', lines: fatherAndSon },
  { id: 'eatMeat', name: '고기 한 그릇', lines: eatMeat },
  { id: 'fanAndHorse', name: '부채와 말', lines: fanAndHorse },
  { id: 'jomul2', name: '조물군, 두 임금이 맞서다', battle: at(jomul2, 25, 25.75, 'sinsunggyeom ieom baksulhui choieung geomsik hongyu baehyeongyeong yugeumpil baksumun gimnak bokjigyeom gyeongwon neungdal yeomsang') },
  { id: 'twoHostages', name: '두 볼모', lines: twoHostages },
  { id: 'yongju', name: '용주', battle: at(yongju, 26, 27.25, 'sinsunggyeom ieom baksugyeong choieung baksumun gimnak hongyu baehyeongyeong baksulhui yugeumpil bokjigyeom gyeongwon neungdal geomsik gonghwon') },
  { id: 'unju927', name: '운주 성 아래', battle: at(unju927, 29, 29) },
  { id: 'geunpum', name: '근품성', battle: at(geunpum, 32, 29.75, 'hongyu choieung baksulhui baksumun gyeongwon sinsunggyeom ieom baksugyeong gimnak baehyeongyeong yugeumpil bokjigyeom neungdal geomsik gonghwon') },
  { id: 'ungju', name: '이기지 못한 웅주', battle: at(ungju, 33, 33.5, 'ieom baehyeongyeong baksulhui bokjigyeom neungdal sinsunggyeom baksugyeong gimnak hongyu choieung yugeumpil baksumun gyeongwon geomsik gonghwon') },
  { id: 'heungdalGate', name: '흥달이 연 문', lines: heungdalGate },
  { id: 'mariseong', name: '마리성의 수오', battle: at(mariseong, 35, 36.5, 'sinsunggyeom baksugyeong hongyu bokjigyeom gyeongwon ieom gimnak baehyeongyeong choieung baksulhui yugeumpil baksumun neungdal geomsik gonghwon') },
  { id: 'poseokBowl', name: '늦은 구원군', lines: poseokBowl },
  ...mission('wgIntercept','견훤을 가로막은 오천 기','gongsan','gorge','hold','후백제군','귀환 부대',[
    adapted(null,'경애왕이 죽었다. 구원군을 먼저 보낸 왕건은 이제 몸소 정예 기병 오천을 이끌고 돌아가는 견훤을 공산에서 가로막았다.',{scene:'poseokGarden'}),
    adapted('sinsunggyeom','길을 막은 건 우리인데 양쪽 비탈에서 말발굽 소리가 납니다.'),
    adapted('wanggeon','말을 세우시오. 앞에 놓인 짐수레에 정신을 팔 때가 아니오.'),
  ],'후백제군의 반격을 버티며 뒤따라오는 대열을 지키시오.'),
  { id: 'gongsan', name: '공산 동수', battle: at(gongsan, 37, 38.5, 'ieom yugeumpil baehyeongyeong gyeongwon baksugyeong hongyu baksulhui choieung bokjigyeom neungdal') },
  { id: 'jimyoTemple', name: '지묘사의 등불', lines: jimyoTemple },
  { id: 'twoLetters', name: '편지 두 통', lines: twoLetters },
  { id: 'samnyeon', name: '넘지 못한 삼년산성', battle: at(samnyeon, 38, 38, 'ieom choieung bokjigyeom gyeongwon geomsik yugeumpil baksugyeong hongyu baehyeongyeong choijimong baksulhui baksumun neungdal gonghwon gimcheol') },
  { id: 'jeosubong', name: '저수봉을 넘어', battle: at(jeosubong, 40, 40.5, 'ieom baehyeongyeong choijimong baksumun gyeongwon baksugyeong hongyu choieung baksulhui bokjigyeom neungdal gonghwon gimcheol geomsik') },
  { id: 'byeongsan', name: '고창 병산', battle: at(byeongsan, 43, 44.25) },
  { id: 'seorabeolTears', name: '임해전의 눈물', lines: seorabeolTears },
  { id: 'exileIsland', name: '곡도로 간 장군', lines: exileIsland },
  { id: 'jikdalWord', name: '직달의 대답', lines: jikdalWord },
  { id: 'ilmosan', name: '일모산성', battle: at(ilmosan, 45, 41.75, 'baksulhui hongyu choijimong gonghwon gyeongwon ieom baksugyeong baehyeongyeong baksumun wangchung neungdal gimcheol') },
  { id: 'exileReturns', name: '귀양에서 돌아온 장군', lines: exileReturns },
  { id: 'lostChoi', name: '최응의 빈자리', lines: lostChoi },
  { id: 'balhaePrince', name: '발해에서 온 사람들', lines: balhaePrince },
  { id: 'balseong', name: '발성의 포위', battle: at(balseong, 47, 44, 'yugeumpil ieom baksulhui hongyu gonghwon choijimong baehyeongyeong gyeongwon baksumun wangchung wangmu neungdal gimcheol gongjik') },
  { id: 'unju934', name: '운주, 진을 치기 전에', battle: at(unju934, 48, 45.25) },
  { id: 'geumsanTemple', name: '금산사의 아침', lines: geumsanTemple },
  { id: 'sangbu', name: '다시 만난 두 사람', lines: sangbu },
  { id: 'lastKing', name: '천 년을 접다', lines: lastKing },
  { id: 'secretLetter', name: '박영규의 편지', lines: secretLetter },
  { id: 'lastRequest', name: '견훤의 부탁', lines: lastRequest },
  { id: 'illicheon', name: '일리천', battle: at(illicheon, 49, 47, 'ieom choijimong baehyeongyeong gyeongwon baksumun wangchung yugeumpil baksugyeong baksulhui hongyu gonghwon wangmu neungdal gimcheol wangsingnyeom') },
  { id: 'jungun', name: '신검의 중군', battle: at(jungun, 51, 48, 'yugeumpil ieom baehyeongyeong baksumun wangmu neungdal gimcheol baksugyeong baksulhui hongyu choijimong gyeongwon wangchung gongjik wangsunsik geungjun') },
  { id: 'twoFathers', name: '황산의 절', lines: twoFathers },
  { id: 'camelBridge', name: '만부교의 낙타', lines: camelBridge },
  { id: 'tenLessons', name: '열 가지 가르침', lines: tenLessons },
  { id: 'floatingLife', name: '덧없는 인생', lines: floatingLife },
];
prepareMissions(steps);
