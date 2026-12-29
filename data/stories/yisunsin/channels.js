import { adapted, commentary, record } from '../lines.js';
import { events } from '../../history/group24-yisunsin.js';

const sea = { scene: 'joseonSea' };
const heard = (id, who, why) => ({ voice: ['현장', who, why, events[id][4]] });

export const hwajun = [
  record('임진장초 · 부산파왜병장', null, '9월 초하루, 몰운대를 돌자 샛바람이 거세졌다. 배를 부리기도 어려운 물결 너머로 큰 적선 다섯 척이 보였다.', sea),
  adapted('jeonggeol', '왼쪽 노가 자꾸 헛도는군. 바람이 노 끝을 물 밖으로 들어 올리네.', heard('yiHwajun', '노장 정걸', '몰운대의 거센 물결을 노를 젓는 군사들의 눈으로 그렸다.')),
  adapted('yisunsin', '앞배가 물결에 가리기 전에 북을 쳐 주시오. 맨 뒤에서도 같은 장단을 들으면 우리를 놓치지 않을 거요.'),
];

export const seopyeong = [
  record('임진장초 · 부산파왜병장', null, '다대포를 지나 서평포에 이르렀다. 물가에 다시 아홉 척이 나타났다.', sea),
  adapted('jeonggeol', '돛을 다 올리면 금방 지나칠 수는 있겠소. 그런데 돌아올 때도 이 길을 써야 할 텐데.', heard('yiSeopyeong', '전라 수군의 조방장', '잇달아 포구를 공격한 일을 놓고 두 장수가 귀로를 염려하는 대화를 꾸몄다.')),
  adapted('yisunsin', '부산에서 물을 거슬러 돌아올 때는 다들 지쳐 있겠지요. 지금 여기서 뱃머리를 돌립시다.'),
];

export const jeoryeong = [
  record('임진장초 · 부산파왜병장', null, '서평포를 지나자 절영도 앞에 적선 두 척이 있었다. 섬 너머가 부산이었다.', { scene: 'strait' }),
  adapted('jeonggeol', '저 둘이 부산으로 먼저 들어가겠소. 우리 작은 배를 내려놓을까요?'),
  adapted('yisunsin', '잠깐만요. 헤아려 오라는 사람이 도리어 쫓기게 둘 순 없지요. 저 두 척을 먼저 맡읍시다.', heard('yiJeoryeong', '전라좌수사', '절영도 교전과 부산 쪽으로 보낸 탐망선을 잇는 대화다.')),
];

export const rescue = [
  record('난중일기 · 계사년 2월 22일', null, '웅포에 다시 들어간 날, 발포와 가리포의 배가 얕은 물에 얹혔다. 적선이 진도 배까지 둘러쌌다.', sea),
  adapted('yimonggu', '진도 배가 아직 북을 칩니다. 저쪽에서 우리한테 자꾸 오지 말라는 손짓을 합니다.', heard('yiRescue', '구원에 나선 이몽구', '구원한 장수의 이름은 일기에 남았다. 북과 손짓은 위급한 거리를 보여 주는 연출이다.')),
  adapted('yisunsin', '나도 보았네. 물이 얕아서 그러는 게야. 자네가 깊은 쪽으로 돌아들게. 우린 여기서 자네 뒤를 지키지.'),
];

export const day = [
  record('난중일기 · 정유년 9월 7일', null, '밝은 대낮에 적선 열세 척이 벽파진으로 곧장 달려왔다. 통제사가 배를 몰아 나아갔다.', sea),
  adapted('anwi', '장군, 우리 뒤에 몇 척이나 있는지 저쪽에서도 벌써 다 세었을 겁니다.', heard('yiDay', '거제현령', '남은 배가 적었던 시기에 안위가 느꼈을 불안을 그린 장면이다.')),
  adapted('yisunsin', '멀리서 세고 돌아갈 줄 알았는데 여기까지 오는군. 물러설 때는 어느 쪽으로 가는지 우리도 보세.'),
];

export const jangdo = [
  commentary('순천시사 · 왜교성 전투', null, '9월 20일. 순천 왜교성 동쪽의 장도에 조선과 명의 수군이 함께 다가갔다. 육지에서는 유정의 군대가 성을 노리고 있었다.', sea),
  adapted('jinrin', '산 너머 육군의 깃발이 보이오? 물에서 보니 죄다 나무 같구려.', heard('yiJangdo', '명 수군 도독', '두 군이 함께 장도를 친 사실에 기대어 육군과 신호를 맞추기 어려운 상황을 그렸다.')),
  adapted('yisunsin', '성 안쪽에선 우리 돛이 훤히 보일 겁니다. 저들이 대비하기 전에 장도부터 칩시다.'),
];

export const myo = [
  commentary('순천시사 · 왜교성 전투', null, '11월, 연합 수군이 돌아와 묘도 부근을 막았다. 순천에서 고니시의 군사가 바다로 나서기 시작했다.', { scene: 'strait' }),
  adapted('jinrin', '어제까지는 우리가 안으로 들어가려 했는데, 이제는 저들이 밖으로 나오려 하는군.', heard('yiMyo', '명 수군 도독', '가을의 공성전과 겨울의 철수 저지전에서 달라진 목표를 대화로 풀었다.')),
  adapted('yisunsin', '갈 곳이 바뀌면 얕은 물도 달라 보이지요. 이번에는 저들이 물때를 기다릴 겁니다.'),
];
export const sally = [
  commentary('순천시사 · 왜교성 전투', null, '10월 초이틀 새벽. 성 북쪽과 서쪽의 육군이 신호를 기다렸다. 바다에서는 이순신의 군사가 연합 수군의 맨 앞에 섰다.', sea),
  adapted('jinrin', '나팔 소리가 이리 작게 들릴 줄이야. 저쪽에서 한 번 더 불 때까지 기다리겠소?', heard('yiSally', '명 수군 도독', '수륙 합동 공격에서 조선 수군이 선봉에 섰다. 두 지휘관의 대화는 각색했다.')),
  adapted('yisunsin', '산 아래 깃발이 움직입니다. 우리가 먼저 닿아야 성 위의 포가 바다 쪽으로도 돌아서겠지요.'),
];
