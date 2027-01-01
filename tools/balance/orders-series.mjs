// node tools/balance/orders-series.mjs [--off|--on] > docs/balance/b12/series.json
// node tools/balance/orders-series.mjs --strategy > docs/balance/b12/strategy.json
// node tools/balance/orders-series.mjs --books=yaqub,yanggyu --on
// 추천 편성·초빙 없음. 선택한 설정을 첫 전투부터 유지하고, 별도 비교의 결과는 이월하지 않는다.
import { books, battles, simulate } from '../simulate.mjs';
import { officers } from '../../data/officers.js';
import { directOrders } from '../../src/battle/discipline.js';
import { rosterOf } from '../../src/battle/growth.js';
import { joinedRoster, recommended } from '../../src/battle/muster.js';
import { stalled } from '../../src/battle/progress.js';

const defaults = {autoSkill:false,autoStrategy:false,autoMedic:false,autoCover:false,autoFocus:false,autoCorps:false,autoTactics:false};
const medic = [[],['autoMedic']];
const ranged = [[],['autoFocus'],['autoCover'],['autoCover','autoFocus']];
const lineups = [{}];
for (const issos of ['perdikkas','krateros']) {
  for (const gaugamela of ['nikanor','koinos']) lineups.push({issos,gaugamela});
}
const strategy = [[],['autoStrategy'],['autoSkill'],['autoStrategy','autoSkill','autoCorps']];
const selection = process.argv.slice(2).find(arg=>arg.startsWith('--books='));
const chosen = selection?.slice('--books='.length).split(',');
if (chosen && (process.argv.includes('--strategy') || chosen.some(id=>!books.some(b=>b.id===id)))) {
  throw Error('--books에는 열전 ID를 쉼표로 구분해서 적고 --strategy와 따로 사용하세요.');
}
const cases = chosen ? chosen.map(id=>[id,[],[[]]]) : process.argv.includes('--strategy') ? [
  ['zhugeliang',['northPlain'],strategy],
  ['abumuslim',['strippedWing'],strategy],
  ['lijingTang',['ljWest'],strategy],
  ['simayi',['ep117x1','ep117x4','ep117x7','ep117x8'],strategy],
  ['gwonyul',['gyYong','gyUl'],strategy],
] : [
  ['hanxin',['anyiRaid'],medic],
  ['bayinnaung',['martaban'],medic],
  ['murongke',['pingguo'],medic],
  ['tecumseh',['tcMei'],ranged],
  ['napoleon',['reims'],ranged],
  ['alexander',['granikos','issos','gaugamela','massaga','axCarts'],[[],['autoCorps']],lineups],
];
// 신규 열전 검토에서는 199패까지 이어졌던 구판의 결과도 재현할 수 있도록 한다.
const cap = {losses:chosen ? 220 : 120,turns:120};

// 주요 전장은 첫 시도의 장수별 첫 표적, 전체 시도의 사격·회복·엄호 발동과 표적 변화를 관찰한다.
function fight(battle,roster,picks,enabled,trace) {
  const settings = {...defaults};
  for (const key of enabled) settings[key]=true;
  const log=[], first={}, counts={focus:0,heal:0,cover:0};
  let losses=0;
  const observer={
    start(s) {
      Object.assign(s,settings);
      directOrders(s,false);
    },
    turn(s) { if (stalled(s)) throw Error('정체'); },
    action(s,u,a,result) {
      if (!trace || u.side!==s.sides[0]) return;
      if (a.type==='wait') {
        if (u.guarding) counts.cover++;
        return;
      }
      const name=result.focus?'focus':(a.name??a.type);
      if (name==='focus'||name==='heal') counts[name]++;
      if (!losses && u.general && !first[u.id]) first[u.id]=[s.turn,name,a.target];
      log.push([losses+1,s.turn,u.id,name,a.target]);
    },
  };
  while (losses<cap.losses) {
    let attempt;
    try {
      attempt=simulate(battle,roster,picks,undefined,cap.turns,observer);
    } catch (e) {
      if (e.message!=='정체' && !e.message.endsWith(' 턴 제한 초과')) throw e;
      return {losses,stop:e.message,first,counts,log};
    }
    const {state,start}=attempt;
    if (start.some(([id,level,exp])=>roster[id]?.level!==level || roster[id].exp!==exp)) {
      throw Error(battle.title+' 레벨·경험치 이월 불일치');
    }
    const deployed=rosterOf(state);
    if (state.result==='win') return {losses,turns:state.turn,deployed,first,counts,log};
    roster={...roster,...deployed};
    losses++;
  }
  return {losses,stop:'패배 상한',first,counts,log};
}

// 앞선 전투로 생긴 성장 차이를 고정한 채 이번 전장에서만 설정을 끄고 다시 시도한다.
function comparison(normal,other,without) {
  const {losses,turns,stop,counts}=other;
  const n=Math.max(normal.log.length,other.log.length);
  let firstChange=null;
  for (let i=0;i<n;i++) {
    const a=normal.log[i], b=other.log[i];
    if (!a || !b || a.some((v,k)=>v!==b[k])) {
      firstChange={current:a??null,without:b??null};
      break;
    }
  }
  return {without,losses,turns,stop,counts,firstChange};
}

function run(book,focus,orders,replace,autoTactics,cache) {
  const enabled=autoTactics?[...orders,'autoTactics']:orders;
  const steps=battles(book);
  const watch=new Set(focus);
  for (const key of focus) {
    const at=steps.findIndex(s=>s.id===key);
    if (at<0) throw Error('전투 없음 · '+key);
    if (at>0) watch.add(steps[at-1].id);
  }
  const report={book:book.id,enabled,replace,cleared:0,low:0,high:0,max:0,losses:{},fields:{}};
  let roster={};
  for (const {id,battle} of steps) {
    const picks=recommended(battle,officers);
    if (replace[id]) {
      const at=picks.indexOf(replace[id]);
      if (at<0) throw Error(id+' 교체 대상 없음');
      picks[at]='attalosAg';
    }
    roster=joinedRoster(battle,officers,roster);
    // 아탈로스 교체 전처럼 설정·성장·편성까지 같은 구간만 재사용한다.
    function play(options) {
      const key=JSON.stringify([id,options,roster,picks]);
      if (!cache.has(key)) cache.set(key,fight(battle,roster,picks,options,watch.has(id)));
      return cache.get(key);
    }
    const result=play(enabled);
    const {losses,turns,stop,first,counts}=result;
    if (stop) {
      report.stopped={id,losses,stop};
      break;
    }
    report.losses[id]=losses;
    report.cleared++;
    if (losses<5) report.low++;
    if (losses>9) report.high++;
    if (losses>report.max) {report.max=losses; report.hardest=id;}
    if (watch.has(id)) {
      const growth={};
      for (const [key,end] of Object.entries(result.deployed)) {
        growth[key]=[roster[key].level,roster[key].exp,end.level,end.exp];
      }
      const field=report.fields[id]={title:battle.title,losses,turns,growth,counts,first};
      if (focus.includes(id)) {
        field.sameStart=[];
        for (const without of [orders,autoTactics?['autoTactics']:[]]) {
          if (!without.length) continue;
          const control=enabled.filter(key=>!without.includes(key));
          field.sameStart.push(comparison(result,play(control),without));
        }
      }
    }
    roster={...roster,...result.deployed};
  }
  return report;
}

const mode=process.argv.slice(2).find(arg=>arg!=='--strategy' && arg!==selection);
if (mode && !['--off','--on'].includes(mode)) throw Error('--off 또는 --on을 지정하세요.');
const runs=[];
for (const active of mode?[mode==='--on']:[false,true]) {
  for (const [id,focus,choices,selections=[{}]] of cases) {
    const book=books.find(b=>b.id===id);
    const cache=new Map();
    for (const replace of selections) for (const orders of choices) {
      const row=run(book,focus,orders,replace,active,cache);
      runs.push(row);
      const watched=chosen ? row.cleared+'전 · 최다 '+row.max+'패' :
        focus.map(key=>key+' '+(row.losses[key]??'미측정')).join(' · ');
      console.error(id,row.enabled.join('+')||'기본',Object.values(replace).join('+'),watched,row.stopped??'');
    }
  }
}
console.log(JSON.stringify({defaults,cap,runs}));
