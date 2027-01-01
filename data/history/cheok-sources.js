// 권수와 대목을 함께 표시한다. 위키문헌의 한문 전사본은 같은 권에 여러 기사가 이어진다.
const volume = (number,path,section) =>
  ['『고려사』 권'+number+' '+section,'https://zh.wikisource.org/wiki/高麗史/卷'+path];
const annals = section=>volume(12,'十二',section);
const yun = section=>volume(96,'九十六','윤관전 · '+section);
const lee = section=>volume(127,'一百二十七','이자겸전 · '+section);
const cheok = section=>volume(127,'一百二十七','척준경전 · '+section);

export const sources = {
  entry:['한국민족문화대백과사전 〈척준경〉','https://encykorea.aks.ac.kr/Article/E0055748'],
  life:cheok('곡주에서 여진 원정과 재상 임명까지'),
  jeong:annals('숙종 9년 2월 · 임간의 패전'),
  wine:yun('장춘역과 관문의 매복'),
  stone:yun('이관진과 석성 공격'),
  gahan:yun('가한촌 병목과 귀환'),
  yeong:yun('영주성 남쪽의 결사대'),
  aid:yun('왕자지 구원'),
  gil:yun('웅주 포위와 길주 구원'),
  ham:annals('예종 3년 8월 · 함주와 영주'),
  saji:annals('예종 3년 9월 · 사지령'),
  return:volume(13,'十三','예종 4년 · 아홉 성의 반환'),
  post:volume(14,'十四','예종 12~17년 · 척준경의 관직'),
  feb:lee('척준신과 척순의 죽음'),
  fire:lee('신봉문과 동화문, 좌액문'),
  rift:lee('남궁으로의 이동과 두 집안의 불화'),
  doctor:volume(98,'九十八','최사전전과 김향전'),
  may:lee('조의가 병부로 가져간 친서'),
  escort:lee('천복전에서 군기감까지'),
  court:volume(15,'十五','인종 2년 12월 · 중서시랑평장사 임명'),
  king:volume(15,'十五','인종 4년 2월과 5월 · 궁궐과 왕명'),
  exile:cheok('정지상의 상소와 곡주 귀향'),
};
