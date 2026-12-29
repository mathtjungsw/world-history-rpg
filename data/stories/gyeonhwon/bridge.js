import { record, adapted } from '../lines.js';

// 따로 모아 둔 전투(data/archive)의 자리를 짧게 이어 주는 이야기. 내용은 그 전투의 기록에서 가져왔다.

export const yearsOfRetreat = [
  record('삼국사기', null, '932년 9월, 견훤이 보낸 상귀의 수군이 고려의 예성강에 들어가 사흘을 머물며 배 백 척을 불태웠다.', { scene: 'emptyHall' }),
  adapted('singeom', '상귀가 돌아올 때 사람들은 불에 탄 배가 몇 척이냐고 물었습니다. 제가 돌아오면 무얼 물으시겠습니까?'),
  adapted('gyeonhwon', '네가 데리고 나간 사람 가운데 몇이나 걸어서 돌아왔는지부터 묻겠다.'),
  record('고려사 열전', null, '그러나 이듬해 아들 신검은 신라를 구하러 온 유금필에게 자도에서 크게 졌다. 금달과 환궁 들 일곱 사람이 사로잡혔다.'),
];
