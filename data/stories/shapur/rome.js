import { adapted, record } from '../lines.js';

// 마니를 만난 날에서 두라까지. 로마 쪽 글과 비문이 서로 다르게 말하는 곳은 두 쪽을 다 적었다.
const K = (by, text, more) => record('샤푸르의 비문', by, text, more);
const A = (by, text, more) => record('암미아누스', by, text, more);
const H = (by, text, more) => record('히스토리아 아우구스타', by, text, more);
const N = (by, text, more) => record('로마와 비잔티움의 기록', by, text, more);
const S = (by, text, more) => record('마니교의 기록', by, text, more);
const D = (by, text, more) => record('두라의 발굴', by, text, more);
const X = adapted;

export const paintedProphet = [
  S(null, '242년 무렵, 인도에서 돌아온 스물여섯 살쯤의 예언자 마니가 샤푸르를 만났다.', { scene: 'ssMani' }),
  X('maniProphet', '조로아스터는 페르시아에, 부처는 인도에, 예수는 서쪽에 갔습니다. 저는 한 나라가 아니라 온 세상에 왔습니다.'),
  X('kartir', '왕이시여, 불을 지키는 사제로서 말씀드립니다. 이 사람의 말은 달고, 단것은 이를 썩게 합니다.', {
    choices: [
      { text: '“어디서든 가르쳐도 좋다.”', reply: [X('maniProphet', '왕께 책을 한 권 바치겠습니다. 왕의 이름을 따서 샤부라간이라고 부르겠습니다.')] },
      { text: '“카르티르, 너도 네 불을 더 지펴라.”', reply: [X('kartir', '그러겠습니다. 불도 책도 오래가는 쪽이 이기겠지요.')] },
    ],
  }),
  S(null, '샤푸르는 마니의 가르침을 따르지는 않았지만, 나라 안에서 전해도 좋다고 허락했다. 마니는 왕에게 『샤부라간』을 바쳤다.'),
  X('shapur', '내 나라에는 이란 사람만 사는 것이 아니다. 믿음이 하나여야 할 까닭도 없지.'),
];

export const boyEmperor = [
  H(null, '로마의 황제 고르디아누스는 열세 살에 황제가 되었다. 나라를 이끈 것은 황제의 장인이자 근위대장인 티메시테우스였다.', { scene: 'ssRomanCamp' }),
  X('timesitheus', '폐하, 니시비스와 카르하이를 되찾으면 국경은 다시 조용해집니다. 거기서 멈추어야 합니다.'),
  X('gordian3', '크테시폰까지 갈 수는 없습니까? 알렉산드로스는 저만 할 때 벌써 왕이었습니다.'),
  X('timesitheus', '그분은 멈출 줄 몰랐기에 돌아오지 못했습니다.'),
  X('hormizdScribe', '저쪽에 좋은 어른이 한 분 있었던 게지. 우리 비문은 이때 진 일을 적지 않았네. 자네만 알고 있게.', { scene: 'ssTower' }),
];

export const fatherInLaw = [
  H(null, '티메시테우스는 이긴 그해에 병으로 죽었다. 뒤를 이은 근위대장 필리푸스가 약을 바꾸게 했다는 소문이 돌았다.', { scene: 'ssRomanCamp' }),
  H('gordian3', '원로원의 어른들이여, 우리는 안티오크에서 페르시아 왕들을 몰아냈고 카르하이와 여러 도시를 되찾았소. 모두 그분의 덕이오.'),
  X('philipArab', '폐하, 이제 강을 따라 내려가시지요. 배에 곡식이 가득합니다. …아마도요.'),
  X('shapur', '티메시테우스가 죽었다고? 아까운 사람이다. 제 황제에게 멈추라고 말해 줄 사람이 이제 없겠구나.', {
    scene: 'ssCtesiphon',
    choices: [
      { text: '“강어귀에서 기다린다.”', reply: [X('karenPeroz', '저들이 지칠 만큼 걷게 두시는 거군요. 미시케의 들판이라면 말이 달리기 좋습니다.')] },
      { text: '“길가의 풀을 모두 베어라.”', reply: [X('karenPeroz', '말도 사람도 먹을 것이 없는 길을 걷게 하겠습니다.')] },
    ],
  }),
];

export const halfMillion = [
  K(null, '고르디아누스 황제는 죽었다. 로마 사람들은 필리푸스를 황제로 세웠다.', { scene: 'ssRansom' }),
  K(null, '필리푸스 황제가 우리에게 와서 살려 달라고 빌고, 목숨 값으로 오십만 데나리우스를 바쳤다.'),
  A(null, '그러나 로마 사람들은 다르게 말한다. 젊은 고르디아누스는 이기고 있었는데, 근위대장 필리푸스의 무리에게 바로 그 자리에서 살해되었다고.'),
  X('philipArab', '왕이여, 나는 로마로 돌아가야 하오. 황제의 자리는 비워 두면 다른 사람이 앉는다오.', {
    choices: [
      { text: '“아르메니아에서 손을 떼라.”', reply: [X('philipArab', '…그리하겠소. 글로 적지는 맙시다. 로마에서 읽으면 곤란하니.')] },
      { text: '“황제는 어떻게 죽었는가?”', reply: [X('philipArab', '싸움터의 일이오. 그대가 죽였다고 적으시오. 나도 그렇게 말하겠소.')] },
    ],
  }),
  K(null, '우리는 이 일로 미시케를 ‘이긴 샤푸르’, 곧 페로즈샤푸르라고 이름 지었다.'),
];

export const armenianCrown = [
  X(null, '252년 무렵, 아르메니아의 왕이 죽고 어린 왕자 티리다테스가 로마로 달아났다.', { scene: 'ssArmenia' }),
  N(null, '조나라스는 로마가 달아난 티리다테스를 받아 주었고, 아르메니아가 페르시아 사람의 손에 들어갔다고 적는다.'),
  X('hormizdArdashir', '아버지, 저를 보내십시오. 저 산의 왕이 되어 로마의 문을 바깥에서 닫겠습니다.'),
  X('shapur', '호르미즈드, 저 나라는 파르티아 왕가의 피가 다스리던 곳이다. 사람들은 너를 도둑으로 볼 것이다.', {
    choices: [
      { text: '“도둑이 아님을 보여 주어라.”', reply: [X('hormizdArdashir', '세금부터 깎겠습니다. 제 동생들이 배 아파하겠군요.')] },
      { text: '“겨울을 먼저 배워라.”', reply: [X('hormizdArdashir', '눈이 말의 배까지 온다지요. 털옷부터 챙기겠습니다.')] },
    ],
  }),
  K(null, '황제는 다시 거짓말을 하고 아르메니아에 잘못을 저질렀다. 그래서 우리는 로마 사람의 땅을 쳤다.'),
];

export const mareadesGuide = [
  N(null, '안티오크의 시의원 마레아데스는 경주에 쓸 돈을 빼돌리다 쫓겨나 페르시아 왕에게 갔다고 한다.', { scene: 'ssMareades' }),
  X('mareades', '산 위로 가는 길이 있습니다. 양치기들만 아는 길이지요. 저녁이면 온 도시가 극장에 앉아 있을 겁니다.'),
  X('hormizdArdashir', '아버지, 저 사람의 눈은 도시가 아니라 우리 금고를 보고 있습니다.'),
  A(null, '극장에서 배우의 아내가 문득 말을 멈추고 위를 가리켰다.', { scene: 'ssTheatre' }),
  A('antiochActress', '내가 꿈을 꾸는 게 아니라면, 저기 페르시아 사람들이 있어요!'),
];

export const betterAntioch = [
  A(null, '마레아데스는 제 고향 사람들에게 재앙을 불러온 뒤, 산 채로 불태워졌다.', { scene: 'ssAntiochFire' }),
  K(null, '우리는 이 한 번의 전쟁에서 로마 사람의 성과 도시 서른일곱 곳을 불태우고 빼앗고 사람들을 끌고 갔다.'),
  X('antiochWeaver', '석 달을 걸었어요. 아이 신발이 다 닳아서, 제가 짜던 천을 찢어 발을 싸 주었지요.', { scene: 'ssCaptives' }),
  X('shapur', '너희가 살 도시를 짓겠다. 이름은 ‘샤푸르가 지은, 안티오크보다 나은 도시’다.', {
    choices: [
      { text: '“무엇이 필요한가?”', reply: [X('antiochWeaver', '베틀이요. 그리고… 이름은 좋을 대로 부르세요. 저는 그냥 안티오크라고 부를래요.')] },
      { text: '“길을 바둑판처럼 내어라.”', reply: [X('antiochWeaver', '고향의 길과 닮았네요. 그래서 더 슬픈지도 모르겠어요.')] },
    ],
  }),
  X('hormizdScribe', '그 도시가 군데샤푸르일세. 끌려온 사람들이 베를 짜고 집을 짓고, 훗날에는 의술로 이름난 곳이 되었다네.'),
];

export const camelsRiver = [
  N(null, '팔미라의 오다이나투스는 샤푸르가 로마를 크게 이긴 것을 보고, 낙타에 귀한 선물을 가득 실어 편지와 함께 보냈다.', { scene: 'ssCamels' }),
  N('palmyraEnvoy', '저희 주인은 한 번도 페르시아에 맞선 적이 없다고 적었습니다.'),
  N('shapur', '오다이나투스가 누구이기에 감히 주인에게 편지를 쓰느냐? 벌을 덜고 싶거든 손을 뒤로 묶고 와서 엎드리라고 해라.'),
  N(null, '샤푸르는 편지를 찢고, 선물을 모두 강에 던지게 했다.', { scene: 'ssGifts' }),
  X('vahunam', '왕이시여, 비단은 떠내려갔지만 말씀은 떠내려가지 않습니다. 저 사신이 다 외우고 갔습니다.'),
];

export const buriedStreet = [
  D(null, '두라는 다시 사람이 살지 않는 도시가 되었다. 로마군이 벽을 받치려고 쌓은 흙이 집과 신전을 덮었다.', { scene: 'ssDura' }),
  D(null, '흙 속에서 그림이 살아남았다. 모세와 에스더를 그린 유대인의 회당, 예수를 그린 작은 교회, 미트라의 굴이 한 거리에 나란히 있었다.', { scene: 'ssSynagogue' }),
  X('sapperMaster', '벽을 무너뜨리러 왔는데, 저 벽에 그림이 있더군요. 잠깐 등불을 들고 서 있었습니다.'),
  D(null, '회당의 벽에는 페르시아 말로 적은 구경꾼의 낙서도 남아 있다. “이 그림을 보고 칭찬했다.”'),
  X('hormizdScribe', '아무도 이 싸움을 글로 적지 않았네. 로마도, 우리도. 벽이 사람보다 많은 것을 기억하는군.'),
];
