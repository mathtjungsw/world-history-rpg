// 전투별 연대와 근거. 편년 차이와 재구성 범위는 docs/history-h4-frontiers.md 참조.
const yuan = ['원사 권1 · 태조본기', 'https://zh.wikisource.org/wiki/元史/卷001'];
const jebe = ['이란 백과사전 · 제베', 'https://www.iranicaonline.org/articles/jaba-2/'];
const caucasus = ['다슈돈도그 · 몽골군의 캅카스 원정', 'https://brill.com/display/book/9789004192119/B9789004192119-s004.pdf#page=7'];
const jalal = ['이란 백과사전 · 잘랄 웃딘', 'https://www.iranicaonline.org/articles/jalal-al-din-kvarazmsahi-mengbirni/'];
const tdv = ['튀르키예 이슬람 백과사전 · 잘랄 웃딘', 'https://islamansiklopedisi.org.tr/celaleddin-harizmsah'];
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
};
