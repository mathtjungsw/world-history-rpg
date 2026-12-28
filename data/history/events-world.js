// 기원전은 음수, 연대 미상·서로 다른 편년은 null. 원문 비교는 docs/history-h4-world.md에 남긴다.
const war = (title, slug) => ['History of War · ' + title, 'https://www.historyofwar.org/articles/' + slug + '.html'];

export const worldEvents = {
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
