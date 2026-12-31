import { fieldStrength } from './field-strength.js';

// 좌표는 0부터 세며, 나루와 다리는 일반 지형 비용을 따른다.
const changes = {
  // 강 두 줄을 모두 건널 수 있도록 물길의 같은 열을 잇는다.
  'ghorid/rudbar': { crossings:[[4,4,5,'N']] },
  'ghorid/tarainAgain': { crossings:[[10,5,5,'B']] },
  'ghorid/karasu': { crossings:[[2,4,5,'N'],[3,4,5,'N']], spot:[3,5,7] },
  'ghorid/jhelum': { crossings:[[2,4,5,'N']] },
  // 별도 재현. 바라리는 두 물길을 잇고 추천·대포 편성에서 모두 지나치게 길어진 공방을 줄인다.
  'ghorid/lahore': { crossings:[[2,4,5,'N'],[3,4,5,'N']] },
  'ahmadshah/barari': { cells:[[6,5,'N'],[6,8,'N']], strength:88 },
  'eupator/kabeira': { cells:[[1,5,'N']] },
  'charlesbold/neussField': { cells:[[12,6,'N']] },
  'henriIV/montdemarsan': { cells:[[1,7,'N']] },
  'henriIV/aisne': { crossings:[[2,4,5,'N']] },
  // 서문 앞의 해자에는 포병이 건널 나루를, 진주성 남문에는 같은 문지기가 지키는 두 번째 칸을 둔다.
  'suleiman/koszeg': { cells:[[7,4,'n'],[9,4,'f']] },
  'licunxu/zhenzhou': { cells:[[6,5,'f']], widen:[7,4] },
  'bayinnaung/openGate': { crossings:[[7,5,6,'B']], cells:[[5,7,'f']], position:['thammaBN',7,7] },
  // 두 날개의 구원 기병이 성 바깥으로 각각 나올 수 있는 숲길.
  'yusuf/aledo': { cells:[[2,5,'f'],[11,5,'f'],[10,6,'f']] },
  // 바뀐 교전과 성장 이월로 난이도 범위를 벗어난 후속전만 고정 병력으로 보정한다.
  'licunxu/yangliuDitch': { strength:99 },
  'suleiman/twoTowns': { strength:107 },
};

export function mobilityField(key, previous, officers) {
  const change = changes[key];
  if (!change) return previous;
  const grid = previous.rows.map(row=>[...row]);
  for (const [x,from,to,tile] of change.crossings??[]) {
    for (let y=from; y<=to; y++) grid[y][x]=tile;
  }
  for (const [x,y,tile] of change.cells??[]) grid[y][x]=tile;
  const battle = {...previous, rows:grid.map(row=>row.join('')), fieldVersion:(previous.fieldVersion??0)+1};
  if (change.spot) {
    const [i,x,y]=change.spot;
    const spots=previous.muster.spots.slice();
    spots[i]=[x,y];
    battle.muster={...previous.muster,spots};
  }
  if (change.position) {
    const [officer,x,y]=change.position;
    battle.units=previous.units.map(u=>u.officer===officer?{...u,x,y}:u);
  }
  if (change.widen) {
    const [x,y]=change.widen;
    const siege=structuredClone(previous.siege);
    siege.walls=siege.walls.filter(cell=>cell!==y*grid[0].length+x);
    siege.passages[0].cells.push([x,y]);
    battle.siege=siege;
  }
  if (change.strength) battle.units=fieldStrength(previous,officers,[change.strength]).units;
  Object.defineProperty(battle,'priorField',{value:previous});
  // 직전 판과 장수·임무가 같은 전장만, 패배 뒤 다시 편성할 때 신판으로 바꿀 수 있다.
  Object.defineProperty(battle,'retryVersion',{value:previous.fieldVersion??0});
  if (previous.priorRoute) Object.defineProperty(battle,'priorRoute',{value:previous.priorRoute});
  return battle;
}
