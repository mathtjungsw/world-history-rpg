import { adapted, note, record } from './lines.js';

// records: 전투별 결과, summary: 결과를 적은 문장들
export const epilogue = (records, summary) => [
  record('고조본기', null, '경포와 싸울 때 유방은 날아온 화살에 맞았고, 돌아오는 길에 병이 났다. 병이 깊어지자 여후가 좋은 의원을 불렀다. 의원은 병을 고칠 수 있다고 했다.', { scene: 'palace' }),
  record('고조본기', 'liubang', '나는 평민으로 석 자 칼을 들고 천하를 얻었다. 이것이 하늘의 뜻이 아니겠느냐. 목숨은 하늘에 달렸으니, 편작이라도 무슨 소용이 있겠느냐!'),
  record('고조본기', null, '유방은 치료를 받지 않고 의원에게 황금을 주어 돌려보냈다.'),
  record('고조본기', 'lvhou', '폐하께서 돌아가신 뒤 소상국마저 죽으면, 누구에게 그 자리를 맡기면 좋겠습니까?'),
  record('고조본기', 'liubang', '조참이 좋소. 그다음은 왕릉인데, 조금 고지식하니 진평이 돕게 하시오. 주발은 무게가 있고 꾸밈이 없소. 유씨를 편안하게 할 사람은 반드시 주발일 것이오.'),
  record('고조본기', null, '여후가 그다음을 묻자 유방은 말했다. “그 뒤의 일은 당신도 알 바가 아니오.”'),
  record('고조본기', null, '기원전 195년 4월, 유방은 장락궁에서 세상을 떠났다.', { scene: 'night' }),
  record('번역등관열전', null, '팽성에서 살아남은 아들이 뒤를 이어 혜제가 되었다. 혜제와 여후는 하후영의 은혜를 잊지 않고, 궁궐 북쪽에서 으뜸가는 집을 내리며 ‘나와 가깝다’는 이름을 붙였다.', { scene: 'palace' }),
  adapted('xiahouying', records.pengcheng?.bonus[0]?.done
    ? '그날 강가에서 두 분을 태운 일은 지금 생각해도 잘한 일입니다.'
    : '그날 강가에서는 두 분을 놓쳤지만, 뒤쫓아 가 길에서 끝내 모시고 왔습니다.'),
  adapted('xiahouying', '사수의 정장 시절, 해가 기우는 줄도 모르고 떠들던 때가 엊그제 같습니다.', { scene: 'village' }),
  // 여덟 전투를 두 번에 나눠 보여 준다.
  ...[summary.slice(0, 4), summary.slice(4)].filter(({ length }) => length).map((part) => note(part.join('\n'))),
];
