import { isDeepStrictEqual } from 'node:util';
import { difficulty } from './target.mjs';

const metrics = ['attacks','safe','damage','taken','counters','counterDamage','heals',
  'healed','healExp','fire','confuse','signatures','waits','exp','retreats'];
const empty = () => Object.fromEntries(['sorties','levels',...metrics].map(k=>[k,0]));
const byType = rows => Object.fromEntries(rows.map(({id})=>[id,empty()]));
const keyOf = b => b.book+'/'+b.id;

function index(rows) {
  const map = new Map();
  for (const row of rows) {
    const key = keyOf(row);
    if (!row.book || !row.id || map.has(key)) throw Error('전투 ID 누락 또는 중복 · '+key);
    map.set(key,row);
  }
  return map;
}

function add(total, u, tries) {
  total.sorties += tries;
  total.levels += u.endLevel-u.startLevel;
  for (const k of metrics) {
    if (!Number.isFinite(u[k])) throw Error('측정 누락 · '+u.id+' '+k);
    total[k]+=u[k];
  }
}

// 같은 효과가 여러 레벨에서 반복된다. 한 번만 저장하고 각 조건에서 참조한다.
function compact(probes) {
  const keys = new Map(), profiles=[], conditions={};
  for (const {id,mode,level,name,...values} of probes) {
    const key = [id,mode,level].join('/');
    if (Object.hasOwn(conditions,key)) throw Error('실험 조건 중복 · '+key);
    const value = JSON.stringify(values);
    if (!keys.has(value)) {
      keys.set(value,profiles.length);
      profiles.push(values);
    }
    conditions[key]=keys.get(value);
  }
  return {conditions,profiles};
}

export function summarize(census,probes,rows,scope) {
  index(rows);
  if (scope.full && rows.length!==census.main) throw Error('본편 전수 검사 누락');
  const types=byType(census.types), corps=byType(census.corps);
  const totals={early:0,target:0,late:0,attempts:0,losses:0};
  const battles=rows.map(({book,hero,id,title,index,sea,losses,turns,units})=>{
    totals[difficulty(losses)]++;
    totals.attempts+=losses+1;
    totals.losses+=losses;
    const idle=[];
    const actions=empty();
    for (const u of units) {
      add(types[u.type],u,losses+1);
      add(actions,u,losses+1);
      // 특수 배정은 기본 병과에도 포함한다. 두 표의 출전 수를 합산하지 않는다.
      if (u.corps) add(corps[u.corps],u,losses+1);
      if (u.general && u.waits>0 && !(u.attacks+u.counters+u.fire+u.confuse+u.heals+u.signatures)) idle.push(u.name);
    }
    return {book,hero,id,index,title,sea,losses,turns,idle,...actions};
  });
  return {version:1,scope,totals,census,types,corps,battles,probes:compact(probes)};
}

function changes(before,after) {
  return [...new Set([...Object.keys(before),...Object.keys(after)])].filter(k=>!isDeepStrictEqual(before[k],after[k]));
}
function expand({conditions,profiles}) {
  return Object.fromEntries(Object.entries(conditions).map(([k,i])=>[k,profiles[i]]));
}

export function compare(before,after) {
  if (before.version!==1 || after.version!==1) throw Error('지원하지 않는 병종 기준표입니다.');
  const a=index(before.battles), b=index(after.battles);
  const added=[],missing=[],changed=[];
  let common=0;
  for (const [key,v] of b) {
    const prev=a.get(key);
    if (!prev) {added.push(key); continue;}
    common++;
    const fields=changes(prev,v);
    if (fields.length) changed.push({key,delta:Object.fromEntries(fields.map(k=>[k,[prev[k],v[k]]]))});
  }
  for (const key of a.keys()) if (!b.has(key)) missing.push(key);
  const same=common===a.size && common===b.size;
  const table=report=>Object.fromEntries([...report.census.types,...report.census.corps].map(row=>[row.id,row]));
  return {
    common,changed,
    added:before.scope.full ? added : [], removed:after.scope.full ? missing : [],
    outsideBefore:before.scope.full ? [] : added, outsideAfter:after.scope.full ? [] : missing,
    census:changes(table(before),table(after)),
    probes:changes(expand(before.probes),expand(after.probes)),
    // 표본과 전수의 총량은 비교하지 않는다.
    types:same ? changes(before.types,after.types) : null,
    corps:same ? changes(before.corps,after.corps) : null,
  };
}
