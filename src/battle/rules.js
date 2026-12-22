// 전투 수치를 모아 둔다. 난이도를 조정할 때는 이 파일만 바꾼다.

export const SIDES = {
  han: { name: '한' },
  chu: { name: '초' },
  qin: { name: '진' },
  xiongnu: { name: '흉노' },
  qi: { name: '제' },
  carthage: { name: '카르타고' },
  rome: { name: '로마' },
  tribe: { name: '부족' },
  joseon: { name: '조선' },
  wa: { name: '왜' },
  jurchen: { name: '여진' },
  mongol: { name: '몽골' },
  steppe: { name: '초원 부족' }, // 전투마다 sideNames에 부족 이름을 적는다
  jin: { name: '금' },
  khwarezm: { name: '호라즘' },
};

// strong: 이 병과가 유리한 상대. 책략가와 치료사는 상성이 없고, 코끼리는 화살과 투창에 약하다.
// reach: 책략이 더 멀리 닿는 칸 수
export const TYPES = {
  infantry: { name: '보병', move: 4, range: 1, strong: ['cavalry'] },
  cavalry: { name: '기병', move: 6, range: 1, strong: ['archer', 'horsearcher'] },
  // 말을 달리며 활을 쏜다. 기병처럼 산에 들어가지 못하고, 바짝 붙어 싸우는 기병에게 약하다.
  horsearcher: { name: '궁기병', move: 5, range: 2, strong: ['infantry'] },
  archer: { name: '궁병', move: 4, range: 2, strong: ['infantry', 'elephant'] },
  elephant: { name: '코끼리', move: 4, range: 1, strong: ['cavalry'] },
  strategist: { name: '책략가', move: 4, range: 2, reach: 1 },
  healer: { name: '치료사', move: 4, range: 1, reach: 1 },
  // 배. 바다에서만 쓴다. 판옥선은 대포로 두 칸까지 치고, 거북선과 세키부네는 바로 옆에서 싸운다.
  panok: { name: '판옥선', move: 4, range: 2, strong: ['atake'] },
  turtle: { name: '거북선', move: 5, range: 1, strong: ['seki'] },
  seki: { name: '세키부네', move: 5, range: 1, strong: ['panok'] },
  atake: { name: '아타케부네', move: 4, range: 2 },
};

// 바다에 나온 장수가 타는 배. 장수 자료의 sea가 있으면 그 배를 타고, 책략가와 치료사는 배 위에서도 맡은 일이 같다.
export const shipOf = ({ type, sea }) => sea ?? (['strategist', 'healer'].includes(type) ? type : 'panok');

// cost: 이동 비용, cover: 지형 방어율, guard: 방어력 배율,
// fire: 화계 피해 배율, heal: 턴마다 회복하는 비율, blocks: 들어갈 수 없는 병과, water: 배만 다니는 곳
export const TERRAIN = {
  '.': { name: '평지', cost: 1, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [] },
  f: { name: '숲', cost: 2, cover: 0.2, guard: 1, fire: 1.5, heal: 0, blocks: [] },
  m: { name: '산', cost: 3, cover: 0.3, guard: 1, fire: 1, heal: 0, blocks: ['cavalry', 'horsearcher', 'elephant'] },
  r: { name: '강', cost: 3, cover: 0, guard: 0.8, fire: 1, heal: 0, blocks: ['elephant'] },
  c: { name: '성', cost: 1, cover: 0.4, guard: 1, fire: 1, heal: 0.05, blocks: [] },
  s: { name: '바다', cost: 1, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [], water: true },
  w: { name: '거센 물살', cost: 2, cover: 0, guard: 0.8, fire: 1, heal: 0, blocks: [], water: true },
};

export const COMBAT = {
  power: 0.3,
  strong: 1.25,
  weak: 0.8,
  counter: 0.7,
  level: 0.05, // 상대보다 레벨이 1 높을 때마다 더 주는 피해. 낮으면 그만큼 덜 준다
  levelMost: 0.5,
};

// target: 책략을 쓸 수 있는 상대
export const TACTICS = {
  fire: { name: '화계', target: 'enemy', range: 3, power: 0.2 },
  heal: { name: '회복', target: 'ally', range: 2, power: 0.3 },
  confuse: { name: '혼란', target: 'enemy', range: 3 },
};
