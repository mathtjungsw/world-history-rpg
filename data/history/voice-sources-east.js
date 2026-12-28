// 관계와 발언 방식의 근거. 각색 대사 자체를 원문으로 인용하지 않는다.
const source = (vol, name) => ['삼국지 권' + vol + ' ' + name, 'https://zh.wikisource.org/wiki/三國志/卷' + String(vol).padStart(2, '0')];
export const eastSources = {
  cao: source(1, '무제기'),
  huarong: source(1, '무제기 주 · 산양공재기'),
  yuan: source(6, '원소전'),
  he: source(17, '장합전'),
  xu: source(17, '서황전'),
  tong: source(18, '이통전'),
  liu: source(32, '선주전'),
  liang: source(35, '제갈량전'),
  zhan: source(35, '제갈량전 부록 · 제갈첨'),
  guan: source(36, '관우전'),
  fei: source(36, '장비전'),
  yun: source(36, '조운전'),
  rear: source(36, '조운전 주 · 운별전'),
  su: source(39, '마량전 주 · 양양기'),
  wei: source(44, '강유전'),
  yu: source(54, '주유전'),
  meng: source(54, '여몽전'),
  lu: source(58, '육손전'),
  novel: ['삼국지연의 제50회', 'https://zh.wikisource.org/wiki/三國演義/第050回'],
};
