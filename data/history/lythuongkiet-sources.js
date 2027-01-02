// 편년사에 묶여 있는 사건의 실제 시기는 사건표에서 따로 표시한다.
const vol3 = (section) => ['《대월사기전서》 본기 3권' + (section ? ' '+section : ''),
  'https://zh.wikisource.org/wiki/%E5%A4%A7%E8%B6%8A%E5%8F%B2%E8%A8%98%E5%85%A8%E6%9B%B8/%E6%9C%AC%E7%B4%80%E5%8D%B7%E4%B9%8B%E4%B8%89'];
const viet2 = (section) => ['《월사략》 중권' + (section ? ' '+section : ''),
  'https://zh.wikisource.org/wiki/%E8%B6%8A%E5%8F%B2%E7%95%A5/%E5%8D%B7%E4%B8%AD'];
const su = (section) => ['《송사》 446권 소함전' + (section ? ' '+section : ''),
  'https://zh.wikisource.org/wiki/%E5%AE%8B%E5%8F%B2/%E5%8D%B7446'];
const guo = (section) => ['《송사》 290권 곽규전' + (section ? ' '+section : ''),
  'https://zh.wikisource.org/wiki/%E5%AE%8B%E5%8F%B2/%E5%8D%B7290'];
const war = (section) => ['영문 위키백과 〈송·대월 전쟁〉' + (section ? ' '+section : ''),
  'https://en.wikipedia.org/wiki/Song%E2%80%93%C4%90%E1%BA%A1i_Vi%E1%BB%87t_war'];
const vi = (section) => ['베트남어 위키백과 〈리트엉끼엣〉' + (section ? ' '+section : ''),
  'https://vi.wikipedia.org/wiki/L%C3%BD_Th%C6%B0%E1%BB%9Dng_Ki%E1%BB%87t'];
const land = (section) => ['베트남어 위키백과 〈1075~1076년 송 원정〉' + (section ? ' '+section : ''),
  'https://vi.wikipedia.org/wiki/Chi%E1%BA%BFn_d%E1%BB%8Bch_%C4%91%C3%A1nh_T%E1%BB%91ng,_1075-1076'];
const cham = (section) => ['베트남어 위키백과 〈1069년 대월·참파 전쟁〉' + (section ? ' '+section : ''),
  'https://vi.wikipedia.org/wiki/Chi%E1%BA%BFn_tranh_Vi%E1%BB%87t%E2%80%93Chi%C3%AAm_(1069)'];
const liu = (section) => ['베트남어 위키백과 〈여월강 전투〉' + (section ? ' '+section : ''),
  'https://vi.wikipedia.org/wiki/Tr%E1%BA%ADn_Nh%C6%B0_Nguy%E1%BB%87t'];
const chron2 = (section) => ['《속자치통감장편》 272권' + (section ? ' '+section : ''),
  'https://zh.wikisource.org/wiki/%E7%BA%8C%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91%E9%95%B7%E7%B7%A8/%E5%8D%B7272'];
const c279 = (section) => ['《속자치통감장편》 279권' + (section ? ' '+section : ''),
  'https://zh.wikisource.org/wiki/%E7%BA%8C%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91%E9%95%B7%E7%B7%A8/%E5%8D%B7279'];

export const sources = {
  youth:vi('소년기와 후대 비문'),
  visit:vi('태종·성종을 섬긴 시절'),
  obit:vol3('인종 1105년 졸기'),
  march:viet2('성종 신무 원년 봄'),
  tu:cham('뚜마오강 전투'),
  catchKing:viet2('성종 신무 원년 여름'),
  cession:vol3('성종 1069년 7월'),
  court:vol3('성종 1072년·인종 즉위'),
  south:vol3('인종 1075년 참파 원정'),
  ban:vol3('인종 1075년 변경'),
  split:viet2('인종 을묘년 수륙 출병'),
  qin:vi('송 원정과 흠주'),
  lian:land('흠주와 염주'),
  siege:viet2('인종 을묘년 옹주 공방'),
  pass:vol3('인종 1075년조 곤륜관'),
  su:su(),
  raid:vol3('인종 1075년조 세 주의 포로'),
  war:war('송의 반격과 강화'),
  defense:liu('송의 도하 공격'),
  poem:vol3('인종 1076년조 여월강 전승'),
  night:viet2('인종 병진년조 야습'),
  guo:guo(),
  envoy:vol3('인종 1078년 사절'),
  province:vi('타인호아와 말년'),
  recall:vol3('인종 1101년 관직'),
  dien:vol3('인종 1103년 리작의 난'),
  last:vol3('인종 1104년 참파 전투'),
  relief:chron2('희녕 9년 옹주'),
  song:c279('희녕 말 부량강'),
};
