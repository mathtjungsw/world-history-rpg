// 영력제 연호와 원문 간지 표제. 위키문헌 본문의 열두 해 표기는 戊戍다.
const annals=(number,section)=>['양영 《선왕실록》 영력 '+number+'년','https://zh.wikisource.org/wiki/先王實錄#'+section];
export const sources = {
  bio:['브리태니커 「정성공」','https://www.britannica.com/biography/Zheng-Chenggong'],
  qing:['《청사고》 권224 정성공전','https://zh.wikisource.org/wiki/清史稿/卷224#鄭成功'],
  outer:['강일승 《대만외기》 권6','https://zh.wikisource.org/wiki/臺灣外紀/卷06'],
  early:['중국어 위키백과 「정성공」 · 초기 항청 활동','https://zh.wikipedia.org/wiki/鄭成功'],
  y3:annals(3,'永曆三年_己丑'),
  y4:annals(4,'四年_庚寅'),
  y5:annals(5,'五年_辛卯'),
  y6:annals(6,'六年_壬辰'),
  y7:annals(7,'七年_癸巳'),
  y8:annals(8,'八年_甲午'),
  y10:annals(10,'十年_丙申'),
  y11:annals(11,'十一年_丁酉'),
  y12:annals(12,'十二年_戊戍'),
  y13:annals(13,'十三年_己亥'),
  y14:annals(14,'十四年_庚子'),
  y15:annals(15,'十五年_辛丑'),
  siege:['영어 위키백과 「젤란디아 요새 포위전」 · 포위와 철수','https://en.wikipedia.org/wiki/Siege_of_Fort_Zeelandia#Siege'],
};
