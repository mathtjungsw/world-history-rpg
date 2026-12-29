import assert from 'node:assert/strict';
import test from 'node:test';
import { about as sampled, sample, whole } from './sampling.js';
import { laneCenters, placeSpanNames } from '../src/ui/span-layout.js';
import { chronicles } from '../data/chronicles.js';
import { lifespan, yearIndex } from '../src/history-time.js';
import { COLS, REGIONS } from '../data/regions.js';
import { LAND, WORLD } from '../data/world.js';
import { areaAt, centuryGroups, spanCenturies, layoutRegion, layoutTimeline, layoutWorld, regionOf } from '../src/ui/atlas.js';

const apart = (a, b) => a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y;
const isLand = (lon, lat) => {
  let x = 0;
  return LAND[Math.floor(WORLD.north - lat)].some((length, i) => {
    x += length;
    return i % 2 === 1 && lon + 180 < x && lon + 180 >= x - length;
  });
};

test('세계지도: 땅 자료가 온 세계를 덮고, 이름난 곳의 땅과 바다가 맞다', () => {
  assert.equal(LAND.length, WORLD.north - WORLD.south);
  for (const row of LAND) assert.ok(row.reduce((sum, one) => sum + one, 0) <= WORLD.width);
  for (const [lon, lat] of [[2.35, 48.9], [127.5, 37.5], [105, 35], [25, 0], [-100, 40], [-60, -10], [134, -25], [95, 60]]) assert.ok(isLand(lon, lat), `${lon},${lat}`);
  for (const [lon, lat] of [[-30, 40], [-150, 0], [80, -20], [5, 38.5], [60, 74]]) assert.ok(!isLand(lon, lat), `${lon},${lat}`);
});

test('열전의 해와 자리: 태어나고 죽은 해가 소개 글과 같고, 자리가 땅에서 가깝다', () => {
  for (const { name, years, life: [born, died], home } of chronicles) {
    // 태어난 해만 모르면 ‘?~660년’, ‘?~기원전 257년’처럼 적는다
    const told = years.match(/\d+/g).map(Number);
    // 두 해를 다 모르면 ‘?~?, 612년에 활약’처럼 활약한 해를 적고, 그 해가 막대 안에 든다
    if (years.startsWith('?~?')) assert.ok(born <= told[0] && told[0] <= died, name);
    else assert.deepEqual((years.startsWith('?') ? [died] : [born, died]).map(Math.abs), told, name);
    assert.equal(born < 0, years.replace('?~', '').startsWith('기원전'), name);
    assert.ok(born < died, name);
    assert.ok(home.name, name);
    assert.ok([-1, 0, 1].some((x) => [-1, 0, 1].some((y) => isLand(home.lon + x, home.lat + y))), name);
  }
});

const isIn = (box, size) => box.x >= 0 && box.y >= 0 && box.x + box.w <= size.w && box.y + box.h <= size.h;

test('지역: 모든 열전이 한 지역에만 들고, 확대한 지도의 땅 가까이에 놓인다', () => {
  for (const { id, view, box, rows, land, water } of REGIONS) {
    assert.ok(view[0] <= box[0] && view[2] >= box[2], id);
    for (const cells of [land, water]) {
      assert.equal(cells.length, rows, id);
      for (const row of cells) assert.ok(row.reduce((sum, one) => sum + one, 0) <= COLS, id);
    }
  }
  for (const one of chronicles) {
    const { lon, lat, region } = one.home;
    const found = REGIONS.filter(({ id, view, box }) => {
      const [west, south, east, north] = region ? view : box;
      return (!region || id === region) && lon >= west && lon <= east && lat >= south && lat <= north;
    });
    assert.equal(found.length, 1, one.name);
    assert.equal(regionOf(one), found[0]);
    const { view: [west, south, east, north], rows, land } = found[0];
    const [col, row] = [(lon - west) / (east - west) * COLS, (north - lat) / (north - south) * rows].map(Math.floor);
    const filled = (c, r) => {
      let x = 0;
      return (land[r] ?? []).some((length, i) => (x += length) > c && c >= x - length && i % 2 === 1);
    };
    assert.ok([-3, 0, 3].some((c) => [-3, 0, 3].some((r) => filled(col + c, row + r))), one.name);
  }
});

test('지도보기: 세계지도의 지역 이름이 서로 겹치거나 칠한 곳을 가리지 않고, 칠한 곳을 누르면 그 지역이다', () => {
  for (let width = 260; width <= 940; width += 8) {
    const { regions, boxes, areas, pins, size } = layoutWorld(chronicles, width);
    assert.equal(regions.reduce((sum, { count }) => sum + count, 0), chronicles.length);
    boxes.forEach((box, i) => {
      const about = `${regions[i].name} ${width}`;
      assert.ok(isIn(box, size), about);
      assert.ok(boxes.every((other, k) => k === i || apart(box, other)), about);
      assert.ok(areas.every((area) => apart(box, area)), about);
      assert.equal(areaAt(areas, pins[i].x, pins[i].y), i, about);
    });
    areas.forEach((area, i) => assert.ok(areas.every((other, k) => k === i || apart(area, other)), `${regions[i].name} ${width}`));
  }
  const { areas, regions, size } = layoutWorld(chronicles, 302);
  const korea = areas[regions.findIndex(({ id }) => id === 'korea')];
  assert.equal(regions[areaAt(areas, korea.x + 2, korea.y - 8)].id, 'korea', '작은 곳은 조금 벗어나 눌러도 된다');
  assert.equal(areaAt(areas, size.w / 2, size.h - 2), -1, '먼바다는 아무 곳도 아니다');
});

test('지도보기: 확대한 지도에서 이름이 서로 겹치거나 점을 가리지 않고 모두 보인다', (t) => {
  t.diagnostic(sampled);
  const widths = Array.from({ length: 26 }, (_, i) => 260 + i * 12);
  for (const region of REGIONS) {
    // 새로 만드는 열전이 있는 지역은 모든 너비를 보고, 다른 지역은 가장 좁은 화면과 무작위로 뽑은 너비를 본다.
    const every = chronicles.some((one) => whole(one.id) && regionOf(one) === region);
    for (const width of every ? widths : [widths[0], ...sample(widths.slice(1), 3)]) {
      const { people, boxes, pins, size } = layoutRegion(region, chronicles, width);
      boxes.forEach((box, i) => {
        const about = `${people[i].name} ${width}`;
        assert.ok(isIn(box, size), about);
        assert.ok(boxes.every((other, k) => k === i || apart(box, other)), about);
        assert.ok(pins.every(({ x, y }) => apart(box, { x: x - 4, y: y - 4, w: 8, h: 8 })), about);
      });
    }
  }
});

test('이름표: 짧은 이름은 원래 이름에 들어 있는 말이다', () => {
  for (const { name, short } of chronicles) if (short) assert.ok(name.includes(short) && short.length < name.length, name);
});

test('연대보기: 어느 세기든 길이가 같고, 막대는 생애 또는 표시한 가정 구간에 맞는다', () => {
  const { names, years, height } = layoutTimeline(chronicles);
  const steps = years.slice(1).map(({ year, y }, i) => [year - years[i].year, y - years[i].y]);
  assert.ok(steps.every(([span, tall]) => span === 100 && tall === steps[0][1]));
  const long = steps[0][1] / 100;
  assert.equal(names.length, chronicles.length);
  for (const { one, top, life } of names) {
    assert.ok(Math.abs(top - (yearIndex(lifespan(one).start) - years[0].year) * long) <= 1, `${one.name}: 태어난 해`);
    assert.ok(Math.abs(life - (yearIndex(lifespan(one).end) - yearIndex(lifespan(one).start)) * long) <= 1, `${one.name}: 산 동안`);
    assert.ok(top + life <= height);
  }
});

test('연대보기: 막대도 이름도 서로 겹치지 않고, 이름은 태어난 해에서 멀리 밀리지 않는다', () => {
  const { names, height } = layoutTimeline(chronicles);
  names.forEach((name, i) => {
    assert.ok(i === 0 || names[i - 1].y + names[i - 1].h < name.y, `${name.one.name}: 이름`);
    assert.ok(i === 0 || names[i - 1].time.start <= name.time.start);
    for (const other of names.slice(i + 1)) {
      if (other.lane === name.lane) assert.ok(name.top + name.life < other.top, `${name.one.name}, ${other.one.name}: 막대`);
    }
    assert.ok(name.y >= 0 && name.y + name.h <= height);
    assert.ok(Math.abs(name.y - name.top) <= 150, `${name.one.name}: ${name.y - name.top}만큼 밀림`);
    assert.ok(name.x + name.w <= 300 - 78, `${name.one.name}: 좁은 휴대폰에서도 들어간다`);
  });
});

test('접은 세기의 인원 합계, 펼친 인물과 비율대로 본 인물이 일치한다', () => {
  const groups = centuryGroups(chronicles);
  const people = groups.flatMap(g=>g.people);
  assert.deepEqual(people.map(p=>p.one.id),layoutTimeline(chronicles).names.map(n=>n.one.id));
  assert.equal(new Set(people.map(p=>p.one.id)).size,chronicles.length);
  for (const {key,people} of groups) {
    assert.ok(people.length);
    for (const {one,time} of people) {
      assert.deepEqual(time,lifespan(one));
      assert.equal(Math.floor(yearIndex(time.start)/100),key);
    }
  }
  assert.ok(groups.find(g=>g.label==='17세기').people.some(p=>p.one.id==='peterI'));
});

test('세기 경계에서 0년 없이 100년과 101년, 기원전 연도도 구별한다', () => {
  const rows=[101,1,-1,100,-101,-100].map(n=>({id:'y'+n,life:[n,n],years:String(n)}));
  assert.deepEqual(centuryGroups(rows).map(g=>[g.label,g.people.map(p=>p.time.start)]),[
    ['기원전 2세기',[-101]],['기원전 1세기',[-100,-1]],['1세기',[1,100]],['2세기',[101]],
  ]);
});

test('비율대로 · 걸친 세기마다 한 번씩 같은 생애선에 있고 출생 요약과 구별된다',()=>{
  const rows=spanCenturies(chronicles);
  assert.equal(rows.at(-1).key-rows[0].key+1,rows.length);
  for (const one of chronicles) {
    const time=lifespan(one);
    const parts=rows.flatMap(row=>row.people.filter(p=>p.one===one).map(p=>({...p,key:row.key})));
    const start=yearIndex(time.start),end=yearIndex(time.end);
    assert.equal(parts.length,Math.floor(end/100)-Math.floor(start/100)+1,one.name);
    assert.equal(new Set(parts.map(p=>p.key)).size,parts.length,one.name);
    assert.equal(new Set(parts.map(p=>p.lane)).size,1,one.name);
    assert.equal(parts[0].key*100+parts[0].begin,start,one.name);
    assert.equal(parts.at(-1).key*100+parts.at(-1).end,end+1,one.name);
    assert.equal(parts.reduce((n,p)=>n+p.end-p.begin,0),end-start+1,one.name);
  }
  assert.deepEqual(rows.filter(row=>row.people.some(p=>p.one.id==='peterI')).map(r=>r.key),[16,17]);
  for(const {people} of rows) {
    const ends=new Map();
    for(const {lane,begin,end} of people) {
      assert.ok(begin>=0 && end<=100 && begin<end);
      assert.ok((ends.get(lane)??0)<=begin);
      ends.set(lane,end);
    }
  }
});

test('비율대로 · 기원전에서 서기로 넘어갈 때와 세기 첫해에 끝나는 생애도 빠지지 않는다',()=>{
  const rows=spanCenturies([{id:'a',name:'갑',life:[-1,1],years:'기원전 1~서기 1년'},
    {id:'b',name:'을',life:[100,101],years:'100~101년'}]);
  assert.deepEqual(rows.map(r=>[r.label,r.people.map(p=>[p.one.id,p.begin,p.end])]),[
    ['기원전 1세기',[['a',99,100]]],['1세기',[['a',0,1],['b',99,100]]],['2세기',[['b',0,1]]],
  ]);
  assert.deepEqual(spanCenturies([]),[]);
});

test('생애 막대는 화면 전체에 중앙부터 고르게 펼쳐진다', () => {
  assert.deepEqual(laneCenters(0), []);
  for (const n of [1,2,5,21,43]) {
    const lanes = laneCenters(n);
    assert.ok(Math.abs(lanes[0]-.5) <= .5/n + 1e-9);
    assert.deepEqual([...lanes].sort((a,b)=>a-b), Array.from({length:n},(_,i)=>(i+.5)/n));
  }
});

test('생애 막대 위에 놓는 이름은 짧은 생애와 긴 이름이 몰려도 서로 가리지 않는다', () => {
  const centers = laneCenters(21);
  const items = centers.map((x,i)=>({
    id:i,x,begin:i%2?99:0,end:i%2?100:1,w:i%3?92:158,h:i%3?44:58,
  }));
  const edge = {id:'경계',x:centers[0],begin:0,end:1,w:108,h:44};
  for (const width of [272,344,938]) {
    const {height,groups} = placeSpanNames([items,[edge],[]],width);
    assert.deepEqual(groups.map(g=>g.length),[21,1,0]);
    assert.equal(groups[1][0].center,groups[0].find(t=>t.id===0).center);
    for (const group of groups) {
      for (const [i,a] of group.entries()) {
        assert.ok(a.left>=0 && a.left+a.w<=width);
        assert.ok(a.left<=a.center && a.center<=a.left+a.w);
        assert.ok(a.y-a.h/2>=height/100 && a.y+a.h/2<=height*0.99);
        for (const b of group.slice(i+1))
          assert.ok(Math.abs(a.y-b.y)>=(a.h+b.h)/2 || a.left+a.w<=b.left || b.left+b.w<=a.left);
      }
    }
  }
});
