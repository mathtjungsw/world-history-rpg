import { mission, prepareMissions } from './campaigns/group29-missions.js';
import { adapted as A } from './stories/lines.js';
import { at } from './battles/army.js';
import { backToRiver, chengyangChase, linziGate, lixiaRaid, redFlags, riverRaiders, sandbags, thirtyMyriad } from './battles/hanxin/east.js';
import { anyiRaid, chencangRoad, dongzhang, jingAndSuo, weiKing, yanyuPass } from './battles/hanxin/west.js';
import { bellRoom, brokenPromise, cloudDream, falseKing, friendHead, handInYard, moreTheBetter, takenArmy, thirdOfWorld, thousandGold, tombOnHill } from './stories/hanxin/king.js';
import { altarDay, crawlUnder, eastSeat, launderedRice, longjuLaugh, moonChase, stolenSeal, supperAfter, moreTroops, threeInchTongue, unheardPlans, waterLesson, whiteColt } from './stories/hanxin/road.js';

// 한신 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 진창과 임치의 예전 전장은 이야기와 분리해 완독 뒤 재현할 수 있다.
export const steps = [
  { id: 'launderedRice', name: '빨래터의 밥', lines: launderedRice },
  { id: 'crawlUnder', name: '가랑이 밑으로', lines: crawlUnder },
  { id: 'unheardPlans', name: '창을 든 낭중', lines: unheardPlans },
  { id: 'moonChase', name: '달밤에 쫓아온 사람', lines: moonChase },
  { id: 'altarDay', name: '단 위에 오른 사람', lines: altarDay },
  { id: 'chencangRoad', name: '옛길로 돌아온 군대', battle: at(chencangRoad, 1, 2.75) },
  { id: 'jingAndSuo', name: '경현과 삭정 사이', battle: at(jingAndSuo, 3, 1.25) },
  { id: 'whiteColt', name: '문틈을 지나는 흰 망아지', lines: whiteColt },
  { id: 'dongzhang', name: '나무통으로 건넌 강', battle: at(dongzhang, 4, 3) },
  { id: 'anyiRaid', name: '비어 있던 안읍', battle: at(anyiRaid, 5, 1.5) },
  ...mission('hxQuyang','곡양으로 돌아온 위왕','weiKing','plain','pair','위군','위왕의 중군',[
    A(null,'안읍 소식이 나루에 닿았다. 서쪽을 향하고 있던 위나라 수레들이 하나둘씩 방향을 돌렸다.',{scene:'ferryBoats'}),
    A('caocan','저쪽에서 걷어 들인 깃발이 이쪽 길에서 다시 보입니다.'),
    A('hanxin','우리가 건너올 곳을 지키던 군사요. 이제는 저들이 올 곳을 우리가 골라야겠소.'),
  ],'곡양에서 위왕의 중군과 앞선 부대를 갈라놓으시오.'),
  { id: 'weiKing', name: '무원까지 쫓긴 왕', battle: at(weiKing, 7, 4) },
  { id: 'moreTroops', name: '삼만을 더 주십시오', lines: moreTroops },
  { id: 'yanyuPass', name: '알여의 하열', battle: at(yanyuPass, 7, 6.5, 'zhanger chenhe fukuan zhangcang guanying kongcong') },
  { id: 'supperAfter', name: '저녁은 이기고 나서', lines: supperAfter },
  ...mission('hxJingGate','대장의 깃발과 북','backToRiver','gorge','hold','조군','성채에서 나온 군사',[
    A(null,'강가로 먼저 나간 부대의 발소리가 잦아들었다. 정형 어귀에서는 말 한 필이 돌부리를 찼다.',{scene:'jingxingGorge'}),
    A('zhanger','깃발만 세워도 이 길로 우리가 나온다는 걸 다 알 텐데.'),
    A('hanxin','그러니 북도 치지요. 내 얼굴을 못 보는 자도 내가 나오는 줄 알아야 하오.'),
  ],'정형 어귀에서 조군을 끌어내는 동안 이 길을 지키시오.'),
  { id: 'backToRiver', name: '등 뒤의 강', battle: at(backToRiver, 9, 8.75) },
  { id: 'redFlags', name: '붉은 깃발 이천 폭', battle: at(redFlags, 11, 12, 'zhangcang chenhe fukuan guanying kongcong') },
  ...mission('hxXiangguo','양국까지 이어진 발자국','redFlags','plain','beat','조군','조왕의 호위대',[
    A(null,'붉은 깃발이 꽂힌 성채 뒤로 바큇자국이 이어졌다. 장이가 말에서 내려 쪼그려 앉았다.',{scene:'riverCampDusk'}),
    A('zhanger','내가 모셨던 왕의 수레도 바퀴 한쪽이 이만큼 닳았었지.'),
    A('hanxin','그때 일을 기억하는 사람이 앞장서 주어야겠소. 우리 군사는 이곳 길을 모르오.'),
  ],'양국으로 이어지는 길에서 조왕을 따르는 호위대를 저지하시오.'),
  { id: 'waterLesson', name: '병법에 있는 말', lines: waterLesson },
  { id: 'eastSeat', name: '동쪽을 보고 앉은 포로', lines: eastSeat },
  { id: 'riverRaiders', name: '황하를 건너온 기병', battle: at(riverRaiders, 14, 13.75) },
  ...mission('hxZhaoReinforce','강을 따라 두 번째 전갈','riverRaiders','fort','hold','초군','초군 기습대',[
    A(null,'성문 앞에 여물을 실은 수레가 섰다. 수레꾼은 한신이 말에 먹일 풀을 내리기도 전에 옆 고을의 서신을 내밀었다.',{scene:'nightMap'}),
    A('zhanger','어제 구해 준 고을에서 말먹이를 보냈소. 풀을 베며 저편에서 불이 오르는 걸 봤답니다.'),
    A('hanxin','이 편지를 가지고 간 길로 자네가 우리를 데려다주게.'),
  ],'초군의 거듭된 공격을 견뎌 성읍의 길목을 지키시오.'),
  { id: 'stolenSeal', name: '잠든 사이에 사라진 인장', lines: stolenSeal },
  { id: 'threeInchTongue', name: '세 치 혀와 칠십여 성', lines: threeInchTongue },
  { id: 'lixiaRaid', name: '술 냄새 나는 진영', battle: at(lixiaRaid, 15, 14.75) },
  { id: 'linziGate', name: '임치의 늦은 성문', battle: at(linziGate, 16, 14.25, 'lizuoche fukuan kongcong kuaitong guanying chenhe') },
  { id: 'longjuLaugh', name: '용저의 웃음', lines: longjuLaugh },
  ...mission('hxWeiLure','유수를 먼저 건넌 사람들','sandbags','river','hold','초군','용저의 선봉',[
    A(null,'동이 텄다. 강 건너에 선 초군 병사들 눈에는 밤새 한나라 군영에서 무슨 일이 있었는지 보이지 않았다.',{scene:'weiRiverCamps'}),
    A('caocan','이제 물이 얕아졌습니다. 남은 사람까지 다 건너게 할까요?'),
    A('hanxin','먼저 닿은 사람들만 싸울 거요. 이쪽 사람들은 우리가 돌아올 길을 보아 두시오.'),
  ],'유수에서 먼저 건넌 부대가 물러날 때까지 여울을 확보하시오.'),
  { id: 'sandbags', name: '모래주머니 일만 개', battle: at(sandbags, 18, 19.5, 'guanying lizuoche kongcong chenhe fukuan kuaitong') },
  { id: 'chengyangChase', name: '성양까지', battle: at(chengyangChase, 18, 14.5, 'lizuoche fukuan kongcong chenhe caocan kuaitong') },
  { id: 'falseKing', name: '왕을 대신할 사람', lines: falseKing },
  { id: 'thirdOfWorld', name: '셋으로 나눈 천하', lines: thirdOfWorld },
  ...mission('hxQiSouth','제왕이 다시 남쪽으로','chengyangChase','grove','beat','초군','초군 전위',[
    A(null,'제왕의 인장을 누른 자리에 작은 모래 한 알이 묻었다. 한신은 손가락으로 그것을 털어 내고 명령서를 내주었다.',{scene:'qiThrone'}),
    A('hanxin','수레바퀴에 묻어 온 유수 모래가 아직도 떨어지는구나.'),
    A(null,'밖에서 수레가 움직이기 시작했다. 이번에는 제나라에서 초나라 쪽으로 가는 길이었다.'),
  ],'초군의 전위를 밀어내고 남쪽으로 진군할 길을 여시오.'),
  { id: 'brokenPromise', name: '오지 않은 두 사람', lines: brokenPromise },
  ...mission('hxGaixiaFront','맨 앞줄에 선 제왕','thirtyMyriad','plain','hold','초군','항우의 전위',[
    A(null,'해하 벌판에서 서로 다른 빛깔의 깃발들이 줄지어 섰다. 각지의 군사들이 한자리에 모였다.',{scene:'camp'}),
    A('hanxin','어제 이곳에 온 군사에게도 같은 북소리가 들려야 한다. 북 치는 사람들을 여기로 부르라.'),
    A(null,'한신은 왼쪽과 오른쪽을 차례로 가리켰다. 두 쪽에서 모두 잘 보이는 곳에 자신의 깃발을 세우게 했다.'),
  ],'항우의 첫 공격을 받아 내며 양 날개가 움직일 시간을 버시오.'),
  { id: 'thirtyMyriad', name: '해하의 삼십만', battle: at(thirtyMyriad, 19, 16.75) },
  { id: 'takenArmy', name: '다시 가져간 군대', lines: takenArmy },
  { id: 'thousandGold', name: '밥 한 그릇의 값', lines: thousandGold },
  { id: 'friendHead', name: '찾아온 옛 벗', lines: friendHead },
  { id: 'cloudDream', name: '운몽으로 가는 수레', lines: cloudDream },
  { id: 'moreTheBetter', name: '많을수록 좋다', lines: moreTheBetter },
  { id: 'handInYard', name: '뜰에서 잡은 손', lines: handInYard },
  { id: 'bellRoom', name: '종을 매단 방', lines: bellRoom },
  { id: 'tombOnHill', name: '만 집이 들어설 언덕', lines: tombOnHill },
];
prepareMissions(steps);
