// 『아나바시스』 H. G. Dakyns 영역본의 권·장별 앵커. 제1권 앞에는 서문이 있다.
const book = (volume,chapter) => {
  const anchor = [0,3,14,21,27,36,45,52][volume]+chapter;
  return ['크세노폰 『아나바시스』 '+volume+'권 '+chapter+'장',
    'https://www.gutenberg.org/cache/epub/1170/pg1170-images.html#link2H_4_'+String(anchor).padStart(4,'0')];
};

export const sources = {
  a13:book(1,3),
  a14:book(1,4),
  a18:book(1,8),
  a21:book(2,1),
  a25:book(2,5),
  a31:book(3,1),
  a32:book(3,2),
  a33:book(3,3),
  a34:book(3,4),
  a35:book(3,5),
  a41:book(4,1),
  a42:book(4,2),
  a43:book(4,3),
  a44:book(4,4),
  a45:book(4,5),
  a46:book(4,6),
  a47:book(4,7),
  a48:book(4,8),
  a51:book(5,1),
  a52:book(5,2),
  a53:book(5,3),
  a54:book(5,4),
  a58:book(5,8),
  a63:book(6,3),
  a64:book(6,4),
  a65:book(6,5),
  a71:book(7,1),
  a73:book(7,3),
  a74:book(7,4),
  a77:book(7,7),
  a78:book(7,8),
  hell:['크세노폰 『헬레니카』 4권 3장','https://www.gutenberg.org/cache/epub/1174/pg1174-images.html#link2H_4_0005'],
  bio:['브리태니커 「크세노폰」 · 원정과 추방','https://www.britannica.com/biography/Xenophon'],
  life:['리비우스 「크세노폰」 · 생애와 저술','https://www.livius.org/articles/person/xenophon/'],
};
