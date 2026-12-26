// node tools/review-walls.mjs > dist/walls.json
import { books, battles } from './simulate.mjs';
import { createBattle, canEnter } from '../src/battle/state.js';
import { officers } from '../data/officers.js';

const steps = [[1,0],[-1,0],[0,1],[0,-1]];
function inspect(book, {id,battle:d}) {
  const state = createBattle(d,officers);
  const walls = new Set(), gap = [], point = (x,y) => x+','+y;
  const isCastle = (x,y) => d.rows[y]?.[x] === 'c';
  for(const [y,row] of d.rows.entries()) for(let x=0;x<row.length;x++) {
    if (isCastle(x,y)) walls.add(point(x,y));
    else if (row[x] === '.' && ((isCastle(x-1,y)&&isCastle(x+1,y)) ||
      (isCastle(x,y-1)&&isCastle(x,y+1)))) gap.push([x,y]);
  }
  const count = walls.size;
  let largest = 0;
  for(const key of walls) {
    const cells=[key];
    walls.delete(key);
    for(const cell of cells) {
      const [x,y]=cell.split(',').map(Number);
      for(const [dx,dy] of steps) {
        const next=point(x+dx,y+dy);
        if(walls.delete(next)) cells.push(next);
      }
    }
    largest=Math.max(largest,cells.length);
  }
  const talk=[d.goal,...(d.turns??[]).flatMap(t=>(t.talk??[]).map(l=>l.text))];
  const hints=talk.filter(t=>/성벽|성문|성곽|성루|성 안|성 위|문을 (열|부|깨|뚫|지|막)|공성/.test(t));
  const fortified = [...d.units,...d.muster?.spots?.map(([x,y])=>({x,y}))??[]].filter(u=>isCastle(u.x,u.y)).length;
  const goals = d.win.filter(w=>w.type==='reach' && w.cells.some(([x,y])=>isCastle(x,y))).length;
  // 고정 부대, 지배 영역과 이동력은 제외하고 지형의 연결만 확인한다.
  function flood(u, block, shut=false) {
    const seen=new Set([point(u.x,u.y)]), queue=[u];
    for(const p of queue) for(const [dx,dy] of steps) {
      const x=p.x+dx,y=p.y+dy,k=point(x,y);
      if((shut && x===gap[0][0] && y===gap[0][1])||seen.has(k)||!canEnter(state,u,{x,y})||(block&&isCastle(x,y))) continue;
      queue.push({x,y});
      seen.add(k);
    }
    return seen;
  }
  let cut=false, bypass=false;
  if(count && !d.siege) for(const u of state.units.filter(u=>u.side===d.sides[0]&&!u.afloat)) {
    const open=flood(u,false),closed=flood(u,true);
    cut ||= state.units.some(t=>t.side!==u.side&&!isCastle(t.x,t.y)&&open.has(point(t.x,t.y))&&!closed.has(point(t.x,t.y)));
    if(!bypass && gap.length===1 && !isCastle(u.x,u.y) && point(u.x,u.y)!==gap[0].join(',')) {
      const sealed=flood(u,true,true), around=flood(u,false,true);
      bypass=state.units.some(t=>{
        const k=point(t.x,t.y);
        return t.side!==u.side && !isCastle(t.x,t.y) && closed.has(k) && !sealed.has(k) && around.has(k);
      });
    }
    if(cut && (gap.length!==1 || bypass)) break;
  }
  return {book:book.name,id,title:d.title,count,largest,gap,fortified,goals,cut,bypass,hints,deck:d.theme==='deck',siege:!!d.siege};
}
console.log(JSON.stringify(books.flatMap(book=>battles(book).map(s=>inspect(book,s))),null,2));
