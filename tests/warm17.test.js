import {test} from 'node:test';
import assert from 'node:assert/strict';

test('중복 그림은 한 번만 준비하고, 장면 종료와 앱 숨김 뒤에는 작업을 중단한다',async t=>{
  const tasks=[];
  const events={};
  const images=[];
  const doc={
    addEventListener:(name,fn)=>{events[name]=fn;},
    createElement:()=>({getContext:()=>({putImageData:data=>images.push(data.width)})})
  };
  for(const [key,value] of Object.entries({document:doc,requestIdleCallback:fn=>tasks.push(fn),
    ImageData:class {constructor(data,width){this.width=width;}}})){
    const prev=Object.getOwnPropertyDescriptor(globalThis,key);
    globalThis[key]=value;
    t.after(()=>{if(prev)Object.defineProperty(globalThis,key,prev);else delete globalThis[key];});
  }
  const {warmArt}=await import('../src/art/index.js?warm17');
  const village=['scene:village',384],camp=['scene:camp',384];
  warmArt([village,village]);
  tasks.shift()();
  assert.deepEqual(images,[384]);
  assert.equal(tasks.length,0);
  warmArt([camp]);
  warmArt([]);
  tasks.shift()();
  assert.equal(tasks.length,0);
  warmArt([camp]);
  doc.hidden=true;
  events.visibilitychange();
  tasks.shift()();
  assert.deepEqual(images,[384]);
});
