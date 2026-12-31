// node tools/balance/growth.mjs dist/b11-final/battles.jsonl > dist/growth.json
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { corps } from '../../src/battle/corps.js';
import { EXP } from '../../src/battle/growth.js';
import { TYPES } from '../../src/battle/rules.js';

const levels = [10,20,30,40,50,70,90];
const group = name => ({name, tracks:new Map(), sorties:0});
const groups = definitions => new Map(Object.entries(definitions).map(([id,d])=>[id,group(d.name)]));

// 한 행은 같은 전투의 첫 도전부터 승리까지다. 재도전 횟수를 레벨 도달 횟수에 곱하지 않는다.
function add(g,key,u,attempts) {
  if (!g.tracks.has(key)) g.tracks.set(key,[]);
  g.tracks.get(key).push(u);
  g.sorties += attempts;
}

function summary({name,tracks,sorties},all) {
  const result = {name, officers:tracks.size, slots:0, sorties, gained:0, exp:0, medianGain:null, maxLevel:null};
  const gains = [];
  for (const key of ['reached','entry','earned','inherited','later','opportunities','starts']) {
    result[key] = levels.map(()=>0);
  }
  for (const [key,units] of tracks) {
    const first = all.tracks.get(key)[0], last = units.at(-1);
    result.slots += units.length;
    result.maxLevel = Math.max(result.maxLevel,last.endLevel);
    // 역할을 바꾼 사이에 오른 레벨은 그 전투 당시의 역할에만 더한다.
    const growth = units.reduce((n,u)=>n+u.endLevel-u.startLevel,0);
    gains.push(growth);
    result.gained += growth;
    for (const u of units) result.exp += u.exp;
    levels.forEach((level,i)=>{
      if (last.endLevel < level) return;
      result.reached[i]++;
      if (first.startLevel >= level) result.entry[i]++;
      else if (units.some(u=>u.startLevel < level && u.endLevel >= level)) {
        result.earned[i]++;
        if (last.startLevel >= level) result.later[i]++;
      } else result.inherited[i]++; // 다른 역할에서 도달한 뒤 이 역할로 출전
      if (last.startLevel >= level) result.opportunities[i]++;
      for (const u of units) if (u.startLevel >= level) result.starts[i]++;
    });
  }
  if (gains.length) {
    gains.sort((a,b)=>a-b);
    result.medianGain = (gains[Math.floor((gains.length-1)/2)] + gains[Math.floor(gains.length/2)])/2;
  }
  return result;
}

export function growthSummary(rows) {
  const all = group('전체 장수'), heroes = group('주인공'), books = new Map();
  const types = groups(TYPES), special = groups(corps);
  const supportAfloat = groups({strategist:TYPES.strategist,healer:TYPES.healer});
  const index = new Map(), seen = new Set();
  let attempts = 0;
  for (const row of rows) {
    const {book,hero,id,losses} = row;
    const mission = book+'/'+id;
    if (!book || !id || seen.has(mission) || row.index !== (index.get(book)??0)+1) {
      throw Error('전투 누락·중복 또는 순서 오류 · '+mission);
    }
    if (!Number.isSafeInteger(losses) || losses < 0) throw Error('패배 수 오류 · '+mission);
    seen.add(mission);
    index.set(book,row.index);
    attempts += losses+1;
    if (!books.has(book)) books.set(book,group(hero));
    const present = new Set();
    for (const u of row.units) {
      if (!u.general) continue;
      const key = book+'/'+u.officer;
      if (!u.officer || present.has(key)) throw Error('장수 누락·중복 · '+mission+' '+key);
      present.add(key);
      const prev = all.tracks.get(key)?.at(-1);
      if (prev && (prev.endLevel!==u.startLevel || prev.endExp!==u.startExp)) {
        throw Error('레벨·경험치 이월 불일치 · '+mission+' '+key);
      }
      if (![u.startLevel,u.endLevel,u.startExp,u.endExp,u.exp].every(Number.isSafeInteger) ||
          u.startLevel<1 || u.exp<0 || [u.startExp,u.endExp].some(n=>n<0 || n>=EXP.level) ||
          u.exp !== (u.endLevel-u.startLevel)*EXP.level+u.endExp-u.startExp) {
        throw Error('성장량 오류 · '+mission+' '+key);
      }
      if (!types.has(u.type) || (u.corps && (u.afloat || corps[u.corps]?.type!==u.type))) {
        throw Error('병종 오류 · '+mission+' '+key);
      }
      const targets = [all,books.get(book),types.get(u.type)];
      if (book===u.officer) targets.push(heroes);
      if (u.corps) targets.push(special.get(u.corps));
      if (u.afloat && supportAfloat.has(u.type)) targets.push(supportAfloat.get(u.type));
      for (const g of targets) add(g,key,u,losses+1);
    }
  }
  const table = map=>Object.fromEntries([...map].map(([id,g])=>[id,summary(g,all)]));
  return {levels,battles:rows.length,attempts,all:summary(all,all),heroes:summary(heroes,all),
    types:table(types),corps:table(special),supportAfloat:table(supportAfloat),books:table(books)};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {books,battles} = await import('../simulate.mjs');
  const rows = readFileSync(process.argv[2],'utf8').trim().split(/\r?\n/).map(JSON.parse);
  const expected = books.flatMap(b=>battles(b).map(s=>b.id+'/'+s.id));
  if (rows.length!==expected.length || rows.some((r,i)=>r.book+'/'+r.id!==expected[i])) {
    throw Error('전체 본편 전투 기록이 필요합니다.');
  }
  console.log(JSON.stringify(growthSummary(rows)));
}
