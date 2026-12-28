import { coasts } from '../../data/history/coasts.js';
import { siteFor } from '../../data/history/sites.js';

const w = 640, h = 316;
const gold = '#ffd28a', mint = '#75fff0';
const radians = Math.PI / 180;

// 같은 비율로 연고지까지 넣을 수 없을 때만 비교 보기를 제공한다. 선을 이으면 실제 이동 경로처럼 보이므로 잇지 않는다.
export function mapFrame(home,loc,compare = false) {
  const center = loc ?? home;
  const lat = compare && loc ? (loc.lat+home.lat)/2 : center.lat;
  const lon = compare && loc ? (loc.lon+home.lon)/2 : center.lon;
  const correction = Math.cos(lat*radians);
  const span = loc ? Math.max(4.6,compare ? Math.abs(home.lat-loc.lat)*1.55 : 0,
    compare ? Math.abs(home.lon-loc.lon)*correction*h/w*1.5 : 0) : 30;
  const dy = span/2, dx = dy*w/h/correction;
  const project = p => [w/2+(p.lon-lon)*w/(2*dx),h/2-(p.lat-lat)*h/(2*dy)];
  const [x,y] = project(home);
  const local = coasts.find(({bounds:b})=>b && lon-dx>=b[0] && lat-dy>=b[1] && lon+dx<=b[2] && lat+dy<=b[3]);
  return { lon,lat,dx,dy,project,local,homeVisible:x>22 && x<w-22 && y>22 && y<h-22 };
}

const shapes = new Map();
function landPath(layer) {
  if (shapes.has(layer)) return shapes.get(layer);
  const path = new Path2D();
  for (const ring of layer.rings) {
    let x=0,y=0;
    for (let i=0;i<ring.length;i+=2) {
      x+=ring[i]; y+=ring[i+1];
      if (i) path.lineTo(x/100,y/100);
      else path.moveTo(x/100,y/100);
    }
    path.closePath();
  }
  shapes.set(layer,path);
  return path;
}

function paint(canvas,frame,home,loc) {
  const c = canvas.getContext('2d');
  const {lon,lat,dx,dy,project,local,homeVisible} = frame;
  const sea = c.createLinearGradient(0,0,w,h);
  sea.addColorStop(0,'#17465b');
  sea.addColorStop(1,'#102438');
  c.fillStyle = sea;
  c.fillRect(0,0,w,h);
  c.save();
  c.translate(w/2,h/2);
  c.scale(w/(dx*2),-h/(dy*2));
  c.translate(-lon,-lat);
  const land = landPath(local ?? coasts[0]);
  c.fillStyle = '#49635c';
  c.strokeStyle = '#9dae87';
  c.lineWidth = 2*dy/h;
  c.fill(land,'evenodd');
  c.stroke(land);
  c.restore();
  c.beginPath();
  const interval = dy < 4 ? 1 : dy < 12 ? 5 : 10;
  for (let i=Math.ceil((lon-dx)/interval)*interval;i<lon+dx;i+=interval) {
    const [x] = project({lon:i,lat});
    c.moveTo(x,0); c.lineTo(x,h);
  }
  for (let i=Math.ceil((lat-dy)/interval)*interval;i<lat+dy;i+=interval) {
    const [,y] = project({lon,lat:i});
    c.moveTo(0,y); c.lineTo(w,y);
  }
  c.strokeStyle = '#e6e6c32a';
  c.stroke();

  const [hx,hy] = project(home);
  const [tx,ty] = loc ? project(loc) : [-500,-500];
  const close = Math.hypot(tx-hx,ty-hy)<36;
  const label = (text,x,y,tint,above) => {
    c.font = 'bold 25px system-ui';
    c.textAlign = 'center';
    const bx = Math.max(64,Math.min(w-64,x));
    const by = above ? y-36 : y+45;
    c.fillStyle = '#0b1829ee';
    c.fillRect(bx-55,by-25,110,37);
    c.fillStyle = tint;
    c.fillText(text,bx,by+2);
  };
  if (homeVisible) {
    c.beginPath();
    c.arc(hx,hy,close?19:12,0,Math.PI*2);
    c.strokeStyle = '#132138';
    c.lineWidth = 5;
    c.stroke();
    c.fillStyle = gold;
    c.fill();
    label('연고지',hx,hy,gold,hy>h-65 || (hy>70 && hy<=ty));
  }
  if (loc) {
    c.save();
    c.translate(tx,ty);
    c.rotate(Math.PI/4);
    c.fillStyle = mint;
    c.fillRect(-11,-11,22,22);
    c.strokeStyle = '#0b2330';
    c.lineWidth = 5;
    c.strokeRect(-11,-11,22,22);
    c.restore();
    label('전장',tx,ty,mint,ty<hy);
  }
  c.fillStyle = '#ffedbb';
  c.textAlign = 'center';
  c.font = 'bold 22px Georgia';
  c.fillText('N',w-33,34);
  c.beginPath();
  c.moveTo(w-33,41); c.lineTo(w-22,75); c.lineTo(w-33,68); c.lineTo(w-44,75);
  c.fill();
}

function row(kind,text) {
  const p = document.createElement('p');
  p.className = 'map-'+kind;
  p.textContent = text;
  return p;
}

export function eventMap(book,step) {
  const loc = siteFor(book,step)?.loc;
  const box = document.createElement('div');
  box.className = 'event-map';
  const home = book.home;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.setAttribute('role','img');
  const frame = mapFrame(home,loc);
  function draw(compare) {
    const view = compare ? mapFrame(home,loc,true) : frame;
    canvas.setAttribute('aria-label',[loc && '전장 일대 '+loc.label,view.homeVisible && '연고지 '+home.name].filter(Boolean).join(' · '));
    paint(canvas,view,home,loc);
  }
  draw(false);
  box.append(canvas);
  if (loc) {
    box.append(row('site','◆ 전장 · '+loc.label));
    if (!frame.homeVisible) {
      const compare = document.createElement('button');
      compare.type = 'button';
      compare.textContent = '연고지와 함께 보기';
      let together = false;
      compare.onclick = () => {
        together = !together;
        draw(together);
        compare.textContent = together ? '전장 주변 보기' : '연고지와 함께 보기';
      };
      box.append(compare);
    }
  }
  box.append(row('home','● 연고지 · '+home.name));
  if (loc) {
    const link = document.createElement('a');
    link.className = 'source-link';
    link.href = loc.source[1];
    link.textContent = '위치 자료 · '+loc.source[0]+'\u00a0↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    box.append(row('note','현재 해안선을 기준으로 전장 일대를 표시했어요.'),link);
  } else {
    box.append(row('note','이 장면의 위치는 지도에 따로 표시하지 않아요.'));
  }
  return box;
}
