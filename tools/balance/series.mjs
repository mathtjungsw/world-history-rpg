import { Worker, workerData, parentPort } from 'node:worker_threads';
import { books, battles } from '../simulate.mjs';
import { measureCampaign } from './campaign.mjs';

if (workerData?.balanceSeries) {
  parentPort.on('message', ({index,limit}) => {
    parentPort.postMessage({index, rows:measureCampaign(books[index],{limit})});
  });
}

// 경험치 이월을 지키기 위해 열전 안에서는 첫 전투부터 순서대로 진행한다.
// 긴 열전부터 배정하고 출력할 때는 원본의 열전 순서로 복구한다.
export async function series({ids=[],limit=Infinity,jobs=1,progress=()=>{}}={}) {
  const wanted = new Set(ids);
  const queue = books.map((book,index)=>({index,id:book.id,n:Math.min(limit,battles(book).length)}))
    .filter(b=>b.n && (!wanted.size || wanted.has(b.id))).sort((a,b)=>b.n-a.n);
  for (const id of wanted) {
    if (!queue.some(b=>b.id===id)) throw Error('본편 전투가 없는 열전 또는 잘못된 ID · '+id);
  }
  if (!queue.length) throw Error('검사할 전투가 없습니다.');
  const rows=[], total=queue.reduce((n,b)=>n+b.n,0);
  let done=0;
  function accept({index,rows:result}) {
    rows[index]=result;
    done+=result.length;
    progress(done,total,books[index].id);
  }
  if (jobs===1 || queue.length===1) {
    for (const {index} of queue) accept({index,rows:measureCampaign(books[index],{limit})});
  } else {
    const pool=Array.from({length:Math.min(jobs,queue.length)},()=>new Worker(new URL(import.meta.url),{execArgv:[],workerData:{balanceSeries:true}}));
    try {
      await Promise.all(pool.map(worker=>new Promise((resolve,reject)=>{
        const next=()=>{
          const task=queue.shift();
          if (!task) return resolve();
          worker.postMessage({index:task.index,limit});
        };
        worker.on('error',reject);
        worker.on('exit',code=>reject(Error('검사 작업자 종료 · '+code)));
        worker.on('message',message=>{accept(message);next();});
        next();
      })));
    } finally {
      await Promise.all(pool.map(worker=>worker.terminate()));
    }
  }
  if (done!==total) throw Error('전투 누락 · '+done+'/'+total);
  return rows.flat();
}
