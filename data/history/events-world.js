// 기원전은 음수, 연대 미상·서로 다른 편년은 null. 원문 비교는 docs/history-h4-world.md에 남긴다.
const chinese = (title, path) => [title, 'https://zh.wikisource.org/wiki/' + path];
const qin = chinese('사기 권6 · 진시황본기', '史記/卷006');
const zhao = chinese('사기 권43 · 조세가', '史記/卷043');
const limu = chinese('사기 권81 · 염파인상여열전', '史記/卷081');
const annals6 = chinese('자치통감 권6 · 진기', '資治通鑑/卷006');
const annals7 = chinese('자치통감 권7 · 진기', '資治通鑑/卷007');
const tacitus = (section, path) => ['타키투스 『연대기』 ' + section, 'https://classics.mit.edu/Tacitus/annals.' + path + '.html'];
const war = (title, slug) => ['History of War · ' + title, 'https://www.historyofwar.org/articles/' + slug + '.html'];

export const worldEvents = {
  wangjian: {
    ep147x0: [-236, '기원전 236년', '조나라 알여', '진군 장수', qin],
    ep147x1: [-236, '기원전 236년', '조나라 업 일대', '업 공략에 나선 진군 장수', qin],
    ep147x2: [-229, '기원전 229년', '정형 고개', '진나라 상지군 지휘관', annals6],
    ep147x3: [-228, '기원전 228년', '조나라 수도 한단', '조나라 원정군 지휘관', annals6],
    ep147x4: [-227, '기원전 227년', '역수 서쪽', '연나라 원정군 지휘관', qin],
    ep147x5: [-224, '기원전 224년', '초나라 평여 방면', '초나라 원정에 복귀한 장군', annals7],
    ep147x6: [null, '기원전 224년 무렵 · 이설', '기남', '초군을 추격한 진군 지휘관', annals7],
  },
  limu: {
    ep148x0: [null, '전국 시대 말기 · 연도 미상', '대군·안문', '조나라 북방 수비대장', limu],
    ep148x1: [null, '전국 시대 말기 · 연도 미상', '조나라 북쪽 변경', '다시 부임한 북방 지휘관', limu],
    ep148x2: [null, '기원전 244년 또는 243년 · 이설', '연나라 무수·방성', '조나라 원정군 지휘관', limu],
    ep148x3: [-233, '기원전 233년', '의안·비하', '조나라 대장군', annals6],
    ep148x4: [-232, '기원전 232년', '번오', '조나라 무안군', zhao],
    ep148x5: [-229, '기원전 229년', '한단 방어 전선', '사마상과 함께 맞선 조군 대장', annals6],
  },
  germanicus: {
    ep158x0: [9, '서기 9년', '달마티아 스플로눔', '로마군 공성 지휘관', ['카시우스 디오 『로마사』 56권 11장', 'https://lexundria.com/dio/56/cy']],
    ep158x1: [14, '서기 14년', '라인강 동쪽 마르시족 땅', '라인강 군단 사령관', tacitus('1권 49~51장', '1.i')],
    ep158x2: [15, '서기 15년 봄', '카티족 중심지 마티움', '라인강 군단 사령관', ['타키투스 『연대기』 1권 55~56장', 'https://www.poetryintranslation.com/PITBR/Latin/AnnalsBookI-55to81.php']],
    ep158x3: [16, '서기 16년', '베저강 양안', '로마 원정군 사령관', tacitus('2권 9~11장', '2.ii')],
    ep158x4: [16, '서기 16년', '이디스타비소 평원', '로마 원정군 사령관', tacitus('2권 16~18장', '2.ii')],
    ep158x5: [16, '서기 16년', '앙그리바리족의 경계 방벽', '로마 원정군 사령관', tacitus('2권 19~22장', '2.ii')],
  },
  ney: {
    ep165x0: [1805, '1805년 10월 14일', '엘힝겐 다뉴브강 다리', '프랑스 제6군단장', war('엘힝겐 전투', 'battles_elchingen')],
    ep165x1: [1806, '1806년 10월 14일', '예나', '프랑스 제6군단장', war('예나 전투', 'battles_jena')],
    ep165x2: [1807, '1807년 2월 8일', '동프로이센 아일라우', '프랑스 제6군단장', war('아일라우 전투', 'battles_eylau')],
    ep165x3: [1807, '1807년 6월 14일', '프리틀란트', '프랑스 제6군단장', war('프리틀란트 전투', 'battles_friedland')],
    ep165x4: [1810, '1810년 9월 27일', '포르투갈 부사쿠 능선', '프랑스 제6군단장', war('부사쿠 전투', 'battles_bussaco')],
    ep165x5: [1811, '1811년 3월 12일', '포르투갈 헤디냐', '프랑스군 후위 지휘관', war('헤디냐 전투', 'combat_redinha')],
    ep165x6: [1812, '1812년 9월 7일', '보로디노', '프랑스 제3군단장', war('보로디노 전투', 'battles_borodino')],
    ep165x7: [1812, '1812년 11월', '크라스니·드네프르강', '러시아 원정군 후위 지휘관', war('제2차 크라스니 전투', 'battles_krasnyi_2nd')],
    ep165x8: [1813, '1813년 5월 2일', '뤼첸 일대', '프랑스 제3군단장', war('뤼첸 전투', 'battles_lutzen_1813')],
    ep165x9: [1813, '1813년 9월 6일', '데네비츠', '베를린 방면군 지휘관', war('데네비츠 전투', 'battles_dennewitz')],
    ep165x10: [1815, '1815년 6월 16일', '카트르브라 교차로', '프랑스군 좌익 지휘관', ['나폴레옹 재단 · 카트르브라의 네 원수', 'https://www.napoleon.org/en/magazine/publications/marshal-ney-quatre-bras-new-perspectives-opening-battle-waterloo-campaign']],
    ep165x11: [1815, '1815년 6월 18일', '워털루 전장', '기병 돌격을 이끈 원수', ['영국 국립육군박물관 · 워털루 전투', 'https://www.nam.ac.uk/explore/battle-waterloo']],
  },
};
