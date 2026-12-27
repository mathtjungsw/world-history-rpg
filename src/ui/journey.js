import { LAND, WORLD } from '../../data/world.js';

export function milestones(book, index) {
  return book.steps.slice(0,index+1).map((step,i) =>
    (i === index ? '현재' : String(i+1).padStart(2,'0')) + '  ·  ' +
    (step.battle ? '전투' : '이야기') + '  ' + step.name).reverse();
}

export function journey(book, index) {
  const map = document.createElement('canvas');
  map.width = WORLD.width;
  map.height = WORLD.north - WORLD.south + 1;
  map.style.width = '100%';
  const ctx = map.getContext('2d');
  ctx.fillStyle = '#0c1a2e';
  ctx.fillRect(0,0,map.width,map.height);
  ctx.fillStyle = '#708b83';
  LAND.forEach((row,y) => {
    let x = 0;
    row.forEach((n,i) => {
      if (i%2) ctx.fillRect(x,y,n,1);
      x += n;
    });
  });
  ctx.beginPath();
  ctx.arc(book.home.lon+180,WORLD.north-book.home.lat,5,0,2*Math.PI);
  ctx.fillStyle = '#ffbd56';
  ctx.fill();
  ctx.strokeStyle = '#fff3ca';
  ctx.stroke();
  function row(text) {
    const element = document.createElement('article');
    element.textContent = text;
    return element;
  }
  const info = row([book.years,book.era,'● 연고지 '+book.home.name,'활동 지역 · '+book.place].join('\n'));
  info.style.whiteSpace = 'pre-line';
  info.style.lineHeight = '1.6';
  const items = milestones(book,index).map(row);
  items[0].style.color = '#ffd387';
  return [map,info,...items];
}
