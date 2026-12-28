import { earlyRoutes } from './routes-early.js';
import { middleRoutes } from './routes-middle.js';
import { lateRoutes } from './routes-late.js';
import { routeLines } from './route-lines.js';
import { routeLevels } from './route-levels.js';

const routes = { ...earlyRoutes, ...middleRoutes, ...lateRoutes };
const labels = {
  break:'돌파', relief:'구원', escort:'호위', retreat:'철수', delay:'지연', siege:'공성',
  ford:'도하', flank:'우회', pursuit:'추격', raid:'기습', rescue:'구출', defend:'다리 방어', canoe:'카누 대피',
};
const stage = (name, action, cells, hold=0) => ({ name, action, cells, hold });
const pair = (x,y) => [[x,y],[x,y+1]];

// 같은 모히 전장을 서로 다른 지휘관의 시점으로 본다. 하류의 나루는 뗏목 도하를 표현한다.
const mohi = [
  '...f.rr..ff.', '....rrr...f.', '..f..bb.....',
  '.....bb..f..', '....fdd.....', '...f.dd..f..',
  '.....nn..ff.', '..f..nn.....', 'm....dd...m.',
];
const special = {
  'zhangliao/ep120x8': {
    kind:'rescue', brief:'포위망에 남은 병사들을 구한 뒤, 함께 합비 쪽으로 돌아오세요.',
    rows:[
      'mmm...f..mmm','..f....f....','c....mf...f.',
      'c..f....f...','.....f......','c..m......f.',
      'c....ff.....','..f.m.....mm','mm..ff..f..m',
    ],
    stages:[stage('포위된 병사','구출',pair(8,4)), stage('합비 쪽 길목','귀환',[[1,3],[1,4],[1,5]])],
    line:'저 안에서 아직 내 이름을 부른다. 돌아갈 때도 한 대열이다!',
    victory:'구출 후 귀환',
  },
  'batu/ep167x5': {
    kind:'defend', rows:mohi, brief:'상류 다리를 두고 싸우는 선발대를 도우세요. 표시 밖에서 행동을 마치면 방어 횟수가 초기화됩니다.',
    stages:[stage('상류 다리','방어',pair(6,2),2)],
    line:'먼저 건넌 자들이 밀린다. 다리 위에서 대열을 받쳐라!', victory:'다리 방어 성공',
  },
  'subutai/mohi': {
    kind:'flank', rows:mohi, brief:'상류 다리에 적의 시선이 쏠린 틈에 하류에서 뗏목으로 건너 배후로 돌아가세요.',
    stages:[stage('하류 뗏목 나루','도하',pair(6,6)), stage('적진 뒤편','진입',pair(10,2))],
    line:'상류의 함성이 여기까지 들린다. 뗏목이 닿는 대로 저들의 뒤로 돈다!', victory:'하류 우회 성공',
  },
  'cuauhtemoc/ep179x3': {
    kind:'canoe', brief:'뒤처진 카누와 합류해 대피할 물길을 여세요. 다른 배의 대피를 돕는 상황은 게임에서 각색했습니다.',
    rows:[
      '....ssss....','..sssssssss.','ssss..ssssss',
      'ssssssssssss','ssssss..ssss','sss.ssssssss',
      'ssssssssssss','.sssss..sss.','...ss....s..',
    ],
    stages:[stage('뒤처진 카누','합류',[[4,6],[5,6]]),stage('호수 쪽 물목','호위',pair(10,3))],
    line:'노를 들고 우리 배를 보여 줘라. 뒤따르는 배들이 길을 잃지 않게!', victory:'대피로 확보',
  },
};

// 전술 지도 좌표다. 실제 방위나 사료로 확인한 부대 위치를 뜻하지 않는다.
// 산·물·성벽은 목표로 삼지 않는다. 위아래 통로 중 원 지형과 맞는 쪽을 고른다.
const sideExits = new Set([
  'pyrrhus/pyBen','nader/nsSam','pompey/gpSuc','pompey/gpClu','pompey/gpPha',
  'alfred/afRead','alfred/afMer','bruce/rbMet','bruce/rbElg','bruce/rbCar',
  'shingen/tsUe','tecumseh/tcBuc','simayi/ep117x4','hamilcar/ep118x5','peterI/ep126x0',
  'haraldIII/ep129x0','sunjian/ep141x5','antonius/ep156x4','skanderbeg/ep160x3',
  'ney/ep165x9','uzunAq/ep172x2','nzinga/ep177x0','cortesC5/ep178x3','alaung/ep182x8',
]);

function plan([kind, name, brief], data, key) {
  const rows = [...data.rows];
  const clear = (x,y) => data.sea ? rows[y][x]==='s' : '.f'.includes(rows[y][x]);
  const approach = (x,order) => {
    const y = order.find(y => clear(x,y) && clear(x,y+1));
    if (y != null) return pair(x,y);
    return pair(x,3);
  };
  const upper = [1,2,3,4,5], lower = [6,5,4,3,2];
  const high = rows[2].slice(6).includes('m') || rows[1].includes('c');
  const near = high ? lower : upper;
  const far = high ? upper : lower;
  let stages, siege;
  switch (kind) {
    case 'retreat':
      // 협곡에서는 산줄기 사이로 난 바깥 길을 찾는다. 물가에서는 물 쪽 출구를 쓴다.
      {
        const edge = !sideExits.has(key) ? null : [8,0].find(y=>clear(8,y) && clear(9,y));
        const exit = data.sea || rows.some(r=>r.includes('s')) ? approach(10,lower)
          : edge==null ? approach(10,far) : [[8,edge],[9,edge]];
        stages = [stage(name,'철수',exit)];
      }
      break;
    case 'break':
      stages = [stage(name,'돌파',approach(11,near))];
      break;
    case 'relief':
      stages = [stage(name,'합류',approach(9,rows.some(r=>r.includes('r')) ? [3,5,4] : [4,3,2,5]))];
      break;
    case 'delay':
      stages = [stage(name,'사수',approach(8,[3,4,2,5]),1)];
      break;
    case 'escort':
      stages = [stage(data.sea ? '호위할 배' : '호위 대열','합류',approach(4,[4,3,5,2])),
        stage(name,'호위',approach(10,near))];
      break;
    case 'pursuit':
      stages = [stage('선발대 흔적','확인',approach(6,far)),stage(name,'추격',approach(11,near))];
      break;
    case 'raid':
      stages = [stage('잠입로','진입',approach(5,near)),stage(name,'기습',approach(9,[3,4,5,2]))];
      break;
    case 'flank':
      stages = [stage('측면 길목','통과',approach(6,near)),stage(name,'진입',approach(10,far))];
      break;
    case 'ford': {
      // 여울·빙판은 얕은 강 지형으로 남기고, 중장비도 지날 수 있는 길을 두 칸 둔다.
      const bridge = name.includes('목교');
      const shallow = /여울|얕은|빙판/.test(name+brief);
      const y = rows[0][5]==='r' ? 3 : 5;
      for (let i=0; i<rows.length; i++) {
        const cross = i===y || i===y+1;
        const tile = cross ? (bridge ? 'b' : shallow && i===y ? 'r' : 'n') : 'd';
        rows[i] = rows[i].replace(/r/g,'.').slice(0,5)+tile+tile+rows[i].replace(/r/g,'.').slice(7);
      }
      stages = [stage(name,'도하',pair(name==='인더스 물가' ? 7 : 8,y))];
      break;
    }
    case 'siege': {
      // 성벽을 통과할 수 있는 곳은 두 칸 너비의 문뿐이다. 성 밑·포위진은 문 바깥이 목표다.
      const outside = /아래|성 밑|포위진|포대 터/.test(name);
      const walls = [];
      for (let y=0; y<rows.length; y++) {
        const gate = y===3;
        rows[y] = rows[y].replace(/c/g,'.').slice(0,8)+(gate?'.':'c')+rows[y].replace(/c/g,'.').slice(9);
        if (y!==3 && y!==4) walls.push(y*12+8);
      }
      siege = {version:1,walls,passages:[{name:'성문',cells:pair(8,3)}]};
      stages = [stage(name,'확보',pair(outside ? 7 : 9,3))];
      break;
    }
  }
  return { kind, brief, rows, stages, siege, victory:labels[kind]+' 성공' };
}

// 강이나 성벽 위에 놓일 수 있는 수비대만 가까운 강둑·성문 옆으로 옮긴다.
function formation(data, {rows,kind}, levels, key) {
  let enemy = 0;
  const occupied = new Set(data.units.map(p=>p.x+','+p.y));
  return data.units.map(u=>{
    if (u.side===data.sides[0]) return u;
    let {x,y} = u;
    // 인더스에서는 한 부대가 강 건너에서 진로를 막지 않고 뒤를 쫓는다.
    if (key==='jalal/ep168x2' && x===5 && y===3) { x=4; y=5; }
    const blocked = (x,y) => rows[y][x]==='d' || (kind==='ford' && rows[y][x]==='r')
      || (kind==='siege' && x===8 && y!==3 && y!==4);
    if (blocked(x,y)) {
      const nearby = rows.flatMap((row,j)=>[...row].flatMap((tile,i)=>
        i>=4 && '.f'.includes(tile) && !occupied.has(i+','+j)
          ? [{x:i,y:j,dist:Math.abs(x-i)+Math.abs(y-j)}] : []));
      const spot = nearby.sort((a,b)=>a.dist-b.dist)[0];
      x=spot.x; y=spot.y;
      occupied.add(x+','+y);
    }
    return { ...u,x,y,level:levels ? levels[enemy++] : u.level };
  });
}

export function installRoutes(book) {
  for (const [i,step] of book.steps.entries()) {
    const key = book.id+'/'+step.id;
    const data = step.battle;
    if (!data) continue;
    const levels = routeLevels[key];
    if (!special[key] && !routes[key]) {
      if (levels) {
        let next = 0;
        const units = data.units.map(u => u.side===data.sides[0] ? u : { ...u, level:levels[next++] });
        const battle = { ...data,units,routeLevels:true };
        Object.defineProperty(battle,'priorRoute',{value:data});
        book.steps[i] = { ...step, battle };
      }
      continue;
    }
    const mission = special[key] ?? plan(routes[key],data,key);
    const {kind,brief,rows,stages,siege,victory,line} = mission;
    const leader = book.name;
    const route = { kind, label:labels[kind], brief, stages, leader, unit:data.focus };
    const task = stages.map(s=>s.name+' '+(s.hold ? '적 차례 '+s.hold+'회 방어' : s.action)).join(' → ');
    const goal = ['목표: '+task,...data.goal.split(' · ').slice(1)].join(' · ');
    const instruction = leader+' 부대로 '+task+'. 표시 칸 중 한 곳에서 행동을 마치세요.';
    const turns = data.turns.map((t,j)=>({
      ...t, talk:t.talk.map((p,k)=> k ? p : { ...p, text:j===0 ? instruction : line ?? routeLines[key] ?? p.text }),
    }));
    const battle = {
      ...data, route, rows, goal, turns,
      units:formation(data,mission,levels,key),
      win:[{...data.win[0],cells:stages.at(-1).cells}],
      ...(siege && {siege}),
      victory:{title:victory,verb:victory},
    };
    // 이전 전투는 불러올 때만 참조한다. 전투 저장과 새 지도 순회에 옛 자료를 중복하지 않는다.
    Object.defineProperty(battle,'priorRoute',{value:data});
    book.steps[i] = { ...step, battle };
  }
}
