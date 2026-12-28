// 전투별 연대와 근거. 편년 차이와 재구성 범위는 docs/history-h4-frontiers.md 참조.
const yuan = ['원사 권1 · 태조본기', 'https://zh.wikisource.org/wiki/元史/卷001'];
const jebe = ['이란 백과사전 · 제베', 'https://www.iranicaonline.org/articles/jaba-2/'];
const caucasus = ['다슈돈도그 · 몽골군의 캅카스 원정', 'https://brill.com/display/book/9789004192119/B9789004192119-s004.pdf#page=7'];
const jalal = ['이란 백과사전 · 잘랄 웃딘', 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsahi-mengbirni/'];
const tdv = ['튀르키예 이슬람 백과사전 · 잘랄 웃딘', 'https://islamansiklopedisi.org.tr/celaleddin-harizmsah'];
const siege = ['멕시코 국립자치대 · 틀라텔롤코의 함락', 'https://www.noticonquista.unam.mx/sites/default/files/2021-07/arriaga-tlatelolco-final.pdf'];
const canoe = ['멕시코 국립인류학역사연구소 · 호수 포위전', 'https://www.inah.gob.mx/images/boletines/2022/392/Boletin%20392.pdf#page=3'];
const chile = (title, id) => ['칠레 국립도서관 · ' + title, 'https://www.memoriachilena.gob.cl/602/w3-article-' + id + '.html'];
const lautaro = chile('라우타로', 721);

export const frontierEvents = {
  jebe: {
    ep166x0: [1211, '1211년', '금나라 거용관', '몽골군 장수', yuan],
    ep166x1: [1212, '1212년 겨울 · 원사 기준', '금나라 동경(요양)', '몽골군 장수', yuan],
    ep166x2: [1218, '1218년', '바다흐샨 접경', '쿠츨루크 추격군 지휘관', jebe],
    ep166x3: [1220, '1220년', '이란 북부', '수부타이와 추격군 지휘', jebe],
    ep166x4: [1221, '1221년', '코트만강 일대', '몽골군 매복 부대 지휘관', caucasus],
    ep166x5: [1222, '1222년', '캅카스 데르벤트 방면', '몽골 원정군 지휘관', caucasus],
  },
  jalal: {
    ep168x0: [1221, '1221년', '발리얀 성 부근', '호라즘 술탄', tdv],
    ep168x1: [1221, '1221년', '파르완', '호라즘 술탄', tdv],
    ep168x2: [1221, '1221년', '인더스강 기슭', '호라즘 술탄', jalal],
    ep168x3: [1225, '1225년 8월', '아르메니아 가르니', '호라즘 술탄', tdv],
    ep168x4: [1226, '1226년 · 첫 점령', '조지아 트빌리시', '호라즘 술탄', jalal],
    ep168x5: [null, '1227년 또는 1228년 · 이설', '이스파한 외곽', '호라즘 술탄', jalal],
    ep168x6: [1230, '1230년 · 함락', '반호 인근 아흘라트', '호라즘 술탄', jalal],
    ep168x7: [1230, '1230년 8월', '야스체멘', '호라즘 술탄', tdv],
  },
  cuauhtemoc: {
    ep179x0: [1521, '1521년 · 포위 초기', '테노치티틀란 둑길', '멕시카 통치자', siege],
    ep179x1: [1521, '1521년 6월 30일', '틀라텔롤코 진입로', '멕시카 통치자', siege],
    ep179x2: [1521, '1521년 7~8월', '틀라텔롤코', '멕시카 통치자', siege],
    ep179x3: [1521, '1521년 8월 13일', '텍스코코호', '멕시카 통치자', canoe],
  },
  lautaro: {
    ep180x0: [1553, '1553년 12월', '투카펠', '마푸체 전쟁 지도자', lautaro],
    ep180x1: [1554, '1554년 2월', '마리웨뉴', '마푸체 전쟁 지도자', lautaro],
    ep180x2: [1555, '1555년 말', '콘셉시온', '마푸체 전쟁 지도자', chile('콘셉시온', 95494)],
    ep180x3: [1556, '1556년 무렵', '페테로아', '마푸체 전쟁 지도자', lautaro],
    ep180x4: [1557, '1557년 4월', '마타키토강 기슭', '마푸체 전쟁 지도자', chile('라우타로의 죽음', 95496)],
  },
};
