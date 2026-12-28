// 지도보기에서 지역을 확대한 그림의 자료(data/regions.js)를 만든다.
// 저작권이 없는 Natural Earth 1:10m 자료의 geojson이 든 폴더를 준다: ne_10m_land, ne_10m_minor_islands, ne_10m_lakes, ne_10m_rivers_lake_centerlines
// node tools/make-regions.mjs <폴더>
import { readFileSync, writeFileSync } from 'node:fs';

const COLS = 150; // 지역의 가로 칸 수

// view: 확대했을 때 보이는 곳, box: 세계지도에 칠하는 곳. [서, 남, 동, 북]
// short: 긴 이름을 줄인 것, tiny: 아주 좁은 화면에서만 쓰는 더 짧은 이름
// rivers: 이 등급까지의 강을 그린다. 등급은 클수록 작은 강이다.
const REGIONS = [
  { id: 'korea', name: '한국', view: [121.5, 32.8, 132.5, 42.6], box: [124, 33, 130.4, 43], rivers: 7 },
  { id: 'japan', name: '일본', view: [129, 30.4, 143, 42.6], box: [130.6, 30.5, 142, 42], rivers: 7 },
  { id: 'china', name: '중국과 이웃', short: '중국', view: [90, 18.5, 130, 51], box: [98, 19, 123.6, 51], rivers: 4 },
  { id: 'southeast', name: '동남아시아', short: '동남아', view: [92, 3, 113, 24], box: [97, 7, 109.4, 18.6], rivers: 5 },
  { id: 'steppe', name: '중앙아시아', tiny: '중앙아', view: [52, 28, 89, 51], box: [56, 31.5, 88, 48], rivers: 5 },
  { id: 'india', name: '인도', view: [63, 5, 97, 33], box: [67, 7, 92, 30.5], rivers: 5 },
  { id: 'levant', name: '중동', view: [25, 20, 60, 41], box: [31.3, 22, 55, 37], rivers: 5 },
  { id: 'mediterranean', name: '지중해', view: [6, 29.5, 33, 47.5], box: [9.4, 32, 31, 44], rivers: 4 },
  { id: 'maghreb', name: '이베리아와 마그레브', short: '마그레브', view: [-15, 26, 9, 44], box: [-13, 27, 7, 42.5], rivers: 5 },
  { id: 'europe', name: '서유럽', view: [-11.5, 42, 11, 56.5], box: [-11, 44.2, 9.2, 57], rivers: 5 },
  { id: 'easteurope', name: '동유럽', view: [10, 41, 54, 62], box: [15, 46, 50, 60], rivers: 4 },
  { id: 'americas', name: '아메리카', short: '미주', view: [-107, 2, -48, 47], box: [-105, 3, -52, 46], rivers: 3 },
  { id: 'westafrica', name: '서아프리카', tiny: '서아프', view: [-19, 3.5, 6, 21], box: [-17.5, 5, 4, 19], rivers: 5 },
  { id: 'southafrica', name: '동남부 아프리카', short: '동남부', tiny: '동남부', view: [10, -36, 48, 19], box: [11, -35, 46, 18], rivers: 5 },
  { id: 'andes', name: '안데스', view: [-84, -41, -60, 2], box: [-81, -40, -64, 0], rivers: 5 },
];

const folder = process.argv[2];
const read = (name) => JSON.parse(readFileSync(`${folder}/${name}.geojson`, 'utf8')).features.filter(({ geometry }) => geometry);
const ringsOf = ({ geometry: { type, coordinates } }) => (type === 'Polygon' ? coordinates : coordinates.flat());
const linesOf = ({ geometry: { type, coordinates } }) => (type === 'LineString' ? [coordinates] : coordinates);
const land = [...read('ne_10m_land'), ...read('ne_10m_minor_islands')].flatMap(ringsOf);
const lakes = read('ne_10m_lakes').filter(({ properties }) => properties.scalerank <= 4).flatMap(ringsOf);
const rivers = read('ne_10m_rivers_lake_centerlines');

function raster({ view: [west, south, east, north], rivers: rank }) {
  const wide = (east - west) / COLS;
  const high = wide * Math.cos(((south + north) / 2) * Math.PI / 180);
  const rows = Math.round((north - south) / high);
  const grid = () => Array.from({ length: rows }, () => new Uint8Array(COLS));
  // 칸의 가운데가 다각형 안에 있으면 칠한다.
  const fill = (rings) => {
    const cells = grid();
    cells.forEach((row, r) => {
      const lat = north - (r + 0.5) * high;
      const hits = [];
      for (const ring of rings) {
        for (let i = 1; i < ring.length; i += 1) {
          const [[ax, ay], [bx, by]] = [ring[i - 1], ring[i]];
          if ((ay > lat) !== (by > lat)) hits.push(ax + (lat - ay) / (by - ay) * (bx - ax));
        }
      }
      hits.sort((a, b) => a - b);
      for (let c = 0, k = 0; c < COLS; c += 1) {
        while (k < hits.length && hits[k] <= west + (c + 0.5) * wide) k += 1;
        row[c] = k % 2;
      }
    });
    return cells;
  };
  const ground = fill(land);
  const water = fill(lakes);
  for (const river of rivers.filter(({ properties }) => properties.scalerank <= rank)) {
    for (const line of linesOf(river)) {
      for (let i = 1; i < line.length; i += 1) {
        const [a, b] = [line[i - 1], line[i]].map(([lon, lat]) => [(lon - west) / wide, (north - lat) / high]);
        const steps = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 2) || 1;
        for (let s = 0; s <= steps; s += 1) {
          const [c, r] = [0, 1].map((k) => Math.floor(a[k] + (b[k] - a[k]) * s / steps));
          if (ground[r]?.[c]) water[r][c] = 1;
        }
      }
    }
  }
  return { rows, ground, water };
}

// 한 줄을 0과 1이 번갈아 이어지는 길이로 적는다. 줄 끝에 남는 0은 적지 않는다.
const runs = (row) => {
  const out = [];
  let [now, length] = [0, 0];
  for (const cell of row) {
    if (cell !== now) {
      out.push(length);
      [now, length] = [cell, 0];
    }
    length += 1;
  }
  if (now) out.push(length);
  return out.join(' ');
};
const text = (cells) => `\`\n${cells.map(runs).join('\n')}\``;

const body = REGIONS.map((region) => {
  const { rows, ground, water } = raster(region);
  return `  {
    id: '${region.id}', name: '${region.name}', ${region.short ? `short: '${region.short}', ` : ''}${region.tiny ? `tiny: '${region.tiny}', ` : ''}view: [${region.view.join(', ')}], box: [${region.box.join(', ')}], rows: ${rows},
    land: read(${text(ground)}),
    water: read(${text(water)}),
  },`;
}).join('\n');

writeFileSync(new URL('../data/regions.js', import.meta.url), `// 지도보기의 지역. tools/make-regions.mjs가 만들므로 직접 고치지 않는다.
// view: 확대했을 때 보이는 곳, box: 세계지도에 칠하는 곳. [서, 남, 동, 북]
// land와 water(강과 호수)는 위에서 아래로 한 줄씩이고, 비어 있는 칸과 칠하는 칸이 번갈아 이어지는 길이를 적었다.
// 저작권이 없는 Natural Earth 1:10m 자료를 바꾼 것이고, 지금의 해안선과 강이다.
export const COLS = ${COLS};
const read = (text) => text.slice(1).split('\\n').map((line) => (line ? line.split(' ').map(Number) : []));

export const REGIONS = [
${body}
];
`);
