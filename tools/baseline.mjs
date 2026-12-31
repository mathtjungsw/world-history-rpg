import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { writeFileSync, mkdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { books, campaign } from './simulate.mjs';
import { difficulty } from './balance/target.mjs';

if (!isMainThread) {
  for (const i of workerData) parentPort.postMessage([i,campaign(books[i])]);
} else {
  const out = process.argv[2] ?? 'dist/baseline';
  mkdirSync(out,{recursive:true});
  const rows = [];
  const n = Math.min(5,availableParallelism());
  await Promise.all(Array.from({length:n},(_,k)=>new Promise((resolve,reject)=>{
    const worker = new Worker(new URL(import.meta.url),{workerData:books.map((_,i)=>i).filter(i=>i%n===k)});
    worker.on('message',([i,result])=>{
      rows[i]=result;
      console.log(books[i].id,result.length);
    });
    worker.on('error',reject);
    worker.on('exit',code=>code ? reject(Error('worker '+code)) : resolve());
  })));
  const all = rows.flat();
  writeFileSync(out+'/battles.jsonl', all.map(r=>JSON.stringify(r)).join('\n')+'\n');
  console.log('전투',all.length,'범위 밖',all.filter(r=>difficulty(r.losses)!=='target').length);
}
