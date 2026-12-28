import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Camera, ZOOM_MAP, ZOOM_CLOSE, ZOOM_TURN } from '../src/render/camera.js';
import { featureAt, focusMapCell, mapCell, mapGoals, paintRadar } from '../src/ui/field-map.js';

test('전장 전체 지도 · 320px에서는 25%로도 가려지는 양 끝을 직접 가리킬 수 있다',()=>{
  const camera=new Camera(15,12);
  camera.resize(640,880,2);
  camera.setZoom(ZOOM_MAP);
  assert.ok(camera.originX<0);
  const state={rows:Array(12).fill('.'.repeat(15))};
  for(const width of [280,316.625,460,673.5]) {
    const height=width*12/15;
    const canvas={getBoundingClientRect:()=>({left:19,top:47,width,height})};
    const cell=(x,y)=>mapCell(canvas,state,{clientX:19+x,clientY:47+y});
    assert.deepEqual(cell(0,0),{x:0,y:0});
    assert.deepEqual(cell(width/2,height/2),{x:7,y:6});
    assert.deepEqual(cell(width-.01,height-.01),{x:14,y:11});
    assert.equal(cell(width,0),null);
    assert.equal(cell(-1,0),null);
    assert.equal(cell(0,height+.01),null);
  }
});

test('전장 전체 지도 · 화면만 이동하고 이동 명령을 내리지 않으며 확대 중이던 배율을 유지한다',()=>{
  const calls=[];
  const stage={camera:new Camera(15,12),focus:(...args)=>calls.push(args)};
  const target=Object.freeze({id:'hero',x:14,y:11,acted:false});
  for (const z of [ZOOM_MAP,ZOOM_TURN,ZOOM_CLOSE]) {
    stage.camera.setZoom(z);
    focusMapCell(stage,target);
  }
  assert.deepEqual(calls,[ZOOM_TURN,ZOOM_TURN,ZOOM_CLOSE].map(z=>[{x:14,y:11},z]));
});

test('전장 전체 지도 · 문과 벽 구분, 개방 상태와 다리·나루 양 방향',()=>{
  const state={rows:['c.ccbBnN'],siege:{walls:[0],passages:[{cells:[[1,0],[2,0]],turn:2,open:false}]}};
  assert.deepEqual([...state.rows[0]].map((_,x)=>featureAt(state,x,0)),['wall','locked','locked','c','b','b','n','n']);
  state.siege.passages[0].open=true;
  assert.equal(featureAt(state,2,0),'open');
  state.siege={gate:[1,0],guard:'guard'};
  state.units=[{id:'guard',troops:3}];
  assert.equal(featureAt(state,1,0),'locked');
  state.units[0].troops=0;
  assert.equal(featureAt(state,1,0),'open');
});

test('전장 전체 지도 · 현재 목표와 다음 경유지, 일반 퇴로와 퇴각하지 않은 격파 대상을 구분한다',()=>{
  const state={route:{index:0,stages:[{cells:[[10,2]]},{cells:[[2,4],[2,5]]}]},
    win:[{type:'reach',cells:[[2,4],[2,5]]},{type:'defeatAll',units:['a','b']}],
    units:[{id:'a',troops:0,x:4,y:4},{id:'b',troops:10,x:6,y:3}]};
  assert.deepEqual(mapGoals(state),[{x:10,y:2,next:false},{x:2,y:4,next:true},{x:2,y:5,next:true}]);
  state.route.index=1;
  assert.deepEqual(mapGoals(state),[{x:2,y:4,next:false},{x:2,y:5,next:false}]);
  delete state.route;
  assert.deepEqual(mapGoals(state),[{x:2,y:4},{x:2,y:5},{x:6,y:3}]);
  state.units[1].x=7;
  assert.equal(mapGoals(state).at(-1).x,7);
});

test('전장 전체 지도 · 화면 범위와 목표 표식은 모서리에서 잘리지 않는다',()=>{
  const state={rows:Array(12).fill('....f.m........'),units:[],pickups:[],win:[{type:'reach',cells:[[14,11],[0,0]]}]};
  const camera=new Camera(15,12);
  for (const n of [12,48]) {
    const ctx={
      fillRect(){},beginPath(){},moveTo(){},lineTo(){},fill(){},save(){},restore(){},setLineDash(){},
      strokeRect(x,y,w,h){
        assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=15*n && y+h<=12*n);
      },
    };
    for (const [width,height] of [[320,420],[390,640],[844,390],[1280,720]]) {
      camera.resize(width,height);
      for (const zoom of [ZOOM_MAP,ZOOM_TURN,ZOOM_CLOSE]) {
        camera.setZoom(zoom);
        for (const x of [0,7,14]) {
          camera.moveTo(x,x);
          paintRadar(ctx,state,{},camera,'hero',n);
        }
      }
    }
  }
});
