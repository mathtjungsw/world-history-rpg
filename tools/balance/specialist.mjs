// 추천 편성 기준표 밖의 선택 출전도 이전 전투에서 쌓은 경험치를 그대로 이어서 시험한다.
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { joinedRoster, recommended } from '../../src/battle/muster.js';
import { directOrders } from '../../src/battle/discipline.js';
import { rosterOf } from '../../src/battle/growth.js';
import { stalled } from '../../src/battle/progress.js';

const compare = process.argv.includes('--compare');
const revised = new Set(['leGate','leImmortals','leChange','leWide','leLast','sagalassos','issos','gaugamela','kossaioi']);

function run(id, autoCorps, replace = {}, prior = false) {
  const book = books.find(b => b.id === id);
  let roster = {};
  const report = {id,autoCorps,replace,prior,attempts:0,battles:0,losses:{},low:0,high:0,max:0};
  for (const {id:step,battle:current} of battles(book)) {
    const battle = prior && revised.has(step) ? current.priorField : current;
    const picks = recommended(battle, officers);
    if (replace[step]) {
      const at = picks.indexOf(replace[step]);
      if (at === -1) throw Error(step+' 교체 대상 없음');
      picks[at] = 'attalosAg';
    }
    roster = joinedRoster(battle,officers,roster);
    for (let losses = 0; ; losses++) {
      if (losses >= 80) throw Error(id+'/'+step+' 80회 내 승리 실패');
      const {state} = simulate(battle,roster,picks,undefined,60,{
        start(s) {
          s.autoCorps = autoCorps;
          directOrders(s,false);
        },
        turn(s) {
          if (stalled(s)) throw Error(id+'/'+step+' 정체');
        },
      });
      report.attempts++;
      roster = {...roster,...rosterOf(state)};
      if (state.result !== 'win') continue;
      if (revised.has(step)) {
        report.losses[step] = losses;
      }
      report.battles++;
      if (losses < 5) report.low++;
      if (losses > 9) report.high++;
      if (losses>report.max) { report.max = losses; report.hardest = step; }
      break;
    }
  }
  console.log(JSON.stringify(report));
}

// autoCorps만 바꾸며 고유 기술·책략가·치료사 등의 추가 자동 지휘는 기본값을 쓴다.
for (const autoCorps of [false,true]) {
  if (compare) {
    for (const id of ['leonidas','alexander']) {
      run(id,autoCorps,{},true);
      run(id,autoCorps);
    }
    continue;
  }
  run('leonidas',autoCorps);
  run('alexander',autoCorps);
  for (const issos of ['perdikkas','krateros']) {
    for (const gaugamela of ['nikanor','koinos']) run('alexander',autoCorps,{issos,gaugamela});
  }
}
