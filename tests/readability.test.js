import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { nameLines, edges } from '../src/render/readability.js';
import { battleRatio } from '../src/render/stage.js';
import { Camera } from '../src/render/camera.js';

test('모든 장수 이름의 글자가 빠짐없이 최대 세 줄에 남는다',()=>{
  for(const {name} of Object.values(officers)) {
    const lines=nameLines(name);
    assert.ok(lines.length<=3 && lines.every(Boolean),name);
    assert.equal(lines.join('').replaceAll(' ',''),name.replaceAll(' ',''),name);
  }
  assert.deepEqual(nameLines('백인대장 마르쿠스 페트로니우스'),['백인대장','마르쿠스','페트로니우스']);
});

test('이동 가능 칸은 맞닿은 선을 숨기고 공격 대상과 대각선은 분리한다',()=>{
  const marks=[{x:1,y:1,kind:'move'},{x:2,y:1,kind:'move'},{x:2,y:2,kind:'move'},{x:1,y:2,kind:'attack'}];
  assert.deepEqual(edges(marks,'move').map(c=>c.mask),[13,3,14]);
  assert.deepEqual(edges(marks,null).map(c=>c.mask),[9,3,6,12]);
  assert.deepEqual(edges([marks[0],marks[2]],null).map(c=>c.mask),[15,15]);
});

test('고밀도 전장 배율 상한과 확대 단계별 터치 좌표 일치',()=>{
  assert.equal(battleRatio(3),2);
  assert.equal(battleRatio(1.5),1.5);
  for(const dpr of [1,1.5,2,3,4]) {
    const ratio=battleRatio(dpr);
    const cam=new Camera(15,12);
    cam.resize(360*ratio,552*ratio,ratio);
    for(const zoom of [0,1,2,1]) {
      cam.setZoom(zoom);
      cam.moveTo(7.5,6);
      assert.equal(cam.tile/ratio,24*2**zoom);
      assert.deepEqual(cam.cellAt(180*ratio,281*ratio),{x:7,y:6});
    }
  }
});
