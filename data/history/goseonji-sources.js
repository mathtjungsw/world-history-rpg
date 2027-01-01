// 위키문헌의 한문 원문. 연대와 참전자가 다른 대목은 docs/goseonji.md에 따로 적었다.
const volume = (name,book,num,section) => [
  '《'+name+'》 권'+Number.parseInt(num,10)+ ' '+section,
  'https://zh.wikisource.org/wiki/'+book+'/卷'+num,
];
const old = (n,title)=>volume('구당서','舊唐書',n,title);
const song = (n,title)=>volume('신당서','新唐書',n,title);
const chronicle = (n,title)=>volume('자치통감','資治通鑑',n,title);

export const sources = {
  old:old(104,'고선지전'),
  feng:old(104,'봉상청전'),
  new:song(135,'고선지·봉상청전'),
  li:old(109,'이사업전'),
  liNew:song(138,'이사업전'),
  duan:song(153,'단수실전'),
  annals:song('005','현종기'),
  west:song('221下','서역전'),
  march:chronicle(215,'소발률 원정'),
  westwar:chronicle(216,'갈사·석국과 탈라스'),
  rebel:chronicle(217,'안녹산의 난과 동관'),
  talas:['탈라스 전투 · 양군 지휘관 개설','https://en.wikipedia.org/wiki/Battle_of_Talas'],
};
