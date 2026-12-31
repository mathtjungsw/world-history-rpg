import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { officers } from '../data/officers.js';
import { books, battles } from './simulate.mjs';
import { series } from './balance/series.mjs';
import { census } from './balance/census.mjs';
import { matchups } from './balance/matchups.mjs';
import { summarize, compare } from './balance/report.mjs';

function positive(text) {
  const n=Number(text);
  if (!Number.isSafeInteger(n) || n<1) throw Error('1 이상의 정수가 필요합니다 · '+text);
  return n;
}

export function options(args) {
  const {values:v}=parseArgs({args,options:{
    full:{type:'boolean'},book:{type:'string',multiple:true,default:[]},limit:{type:'string'},
    jobs:{type:'string',default:'1'},tag:{type:'string',default:'balance'},
    compare:{type:'string'},strict:{type:'boolean'},
  }});
  if (v.full && (v.book.length || v.limit!==undefined)) throw Error('--full은 단독 범위입니다.');
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(v.tag)) throw Error('결과 폴더 이름에는 영문, 숫자, -, _를 사용하세요.');
  const limit=v.limit!==undefined ? positive(v.limit) : v.full || v.book.length ? Infinity : 1;
  return {ids:[...new Set(v.book)],limit,jobs:positive(v.jobs),tag:v.tag,compare:v.compare,strict:v.strict};
}

export function writeReport(rows,settings) {
  const {ids,limit,tag}=settings;
  const expected=books.filter(b=>!ids.length || ids.includes(b.id))
    .flatMap(b=>battles(b).slice(0,limit).map(s=>b.id+'/'+s.id));
  if (!rows.length || rows.length!==expected.length || rows.some((r,i)=>r.book+'/'+r.id!==expected[i])) {
    throw Error('연속 전투 목록이 현재 자료와 일치하지 않습니다.');
  }
  const scope={full:!ids.length && limit===Infinity,books:ids,limit:Number.isFinite(limit)?limit:null};
  const profile=matchups();
  const report=summarize(census(books,officers),profile,rows,scope);
  const {early,target,late,attempts}=report.totals;
  const diff=settings.compare ? compare(JSON.parse(readFileSync(settings.compare,'utf8')),report) : null;
  const dir=resolve('dist',tag);
  mkdirSync(dir,{recursive:true});
  const save=(file,s)=>writeFileSync(resolve(dir,file),s+'\n');
  save('battles.jsonl',rows.map(row=>JSON.stringify(row)).join('\n'));
  save('matchups.jsonl',profile.map(row=>JSON.stringify(row)).join('\n'));
  save('report.json',JSON.stringify(report));
  // 태그를 재사용해도 이전 비교 결과를 새 보고서로 오인하지 않게 한다.
  save('diff.json',JSON.stringify(diff,null,2));
  console.log('본편',rows.length,'전 ·',attempts,'회 시도 · 4패 이하',early,'· 5~9패',target,'· 10패 이상',late);
  console.log('조건 실험',profile.length,'행 · 결과',dir);
  if (diff) {
    console.log('공통',diff.common,'· 변화',diff.changed.length,'· 추가',diff.added.length,'· 제외',diff.removed.length,
      '· 비교 범위 밖',diff.outsideBefore.length+diff.outsideAfter.length);
  }
  if (settings.strict && (early+late || diff?.common===0)) process.exitCode=1;
  return report;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const settings=options(process.argv.slice(2));
  let last=0;
  const rows=await series({...settings,progress(done,total,id) {
    if (done-last>=100 || done===total) {
      console.log(done+'/'+total,id);
      last=done;
    }
  }});
  writeReport(rows,settings);
}
